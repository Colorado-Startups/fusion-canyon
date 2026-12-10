import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import worker from "../../src/worker";

const DIST_DIR = resolve(import.meta.dirname, "../../dist");

function createAssetsStub() {
  return {
    async fetch(request: Request): Promise<Response> {
      const url = new URL(request.url);
      const rel = url.pathname.replace(/^\/+/, "");
      const target = resolve(DIST_DIR, rel);
      if (!target.startsWith(DIST_DIR) || !existsSync(target)) {
        return new Response("Not found", { status: 404 });
      }
      const bytes = readFileSync(target);
      return new Response(bytes, { status: 200 });
    },
  };
}

const MODERN_VERSION = "2026-07-28";
const MODERN_META = {
  "io.modelcontextprotocol/protocolVersion": MODERN_VERSION,
  "io.modelcontextprotocol/clientInfo": { name: "fc-unit", version: "1.0.0" },
  "io.modelcontextprotocol/clientCapabilities": {},
};

async function mcpModern(method: string, params: Record<string, unknown> = {}, originHost = "https://fusioncanyon.co") {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "MCP-Protocol-Version": MODERN_VERSION,
    "Mcp-Method": method,
  };
  if (typeof params.name === "string") headers["Mcp-Name"] = params.name;
  const req = new Request(`${originHost}/mcp`, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params: { ...params, _meta: MODERN_META } }),
  });
  return worker.fetch(req, { ASSETS: createAssetsStub() });
}

async function mcpLegacy(method: string, params: Record<string, unknown> = {}) {
  const req = new Request("https://fusioncanyon.co/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
  });
  return worker.fetch(req, { ASSETS: createAssetsStub() });
}

async function parseRpc(res: Response): Promise<any> {
  const txt = await res.text();
  if (txt.trimStart().startsWith("{")) return JSON.parse(txt);
  const data = txt
    .split("\n")
    .filter((l) => l.startsWith("data:"))
    .map((l) => l.slice(5).trim())
    .join("");
  return JSON.parse(data);
}

describe("Worker /mcp and /media/*", () => {
  it("handles GET HTML redirect -> /ai/, GET non-HTML -> 405 Allow: POST, and invalid Origin/Host -> 403", async () => {
    const htmlGet = await worker.fetch(
      new Request("https://fusioncanyon.co/mcp", { method: "GET", headers: { Accept: "text/html,application/xhtml+xml" } }),
      { ASSETS: createAssetsStub() },
    );
    expect(htmlGet.status).toBe(303);
    expect(htmlGet.headers.get("Location")).toBe("/ai/");
    expect(htmlGet.headers.get("Strict-Transport-Security")).toBe("max-age=31536000; includeSubDomains");
    expect(htmlGet.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(htmlGet.headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(htmlGet.headers.get("Cache-Control")).toBe("no-store");
    expect(htmlGet.headers.get("X-Robots-Tag")).toBeNull();

    const apiGet = await worker.fetch(
      new Request("https://fusion-canyon-site.coloradostartups.workers.dev/mcp", {
        method: "GET",
        headers: { Accept: "application/json" },
      }),
      { ASSETS: createAssetsStub() },
    );
    expect(apiGet.status).toBe(405);
    expect(apiGet.headers.get("Allow")).toBe("POST");
    expect(apiGet.headers.get("X-Robots-Tag")).toBe("noindex");

    const badOrigin = await worker.fetch(
      new Request("https://fusioncanyon.co/mcp", {
        method: "POST",
        headers: { Origin: "https://evil.example", "Content-Type": "application/json" },
        body: "{}",
      }),
      { ASSETS: createAssetsStub() },
    );
    expect(badOrigin.status).toBe(403);

    const badHost = await worker.fetch(
      new Request("https://evil.example/mcp", { method: "POST", body: "{}" }),
      { ASSETS: createAssetsStub() },
    );
    expect(badHost.status).toBe(403);
  });

  it("exposes exactly 11 read-only MCP tools over 2026-07-28 and 2025 fallback", async () => {
    const discRes = await mcpModern("server/discover");
    expect(discRes.status).toBe(200);
    const disc = await discRes.json();
    expect(disc.result.capabilities.tools).toEqual({ listChanged: false });

    const listRes = await mcpModern("tools/list");
    expect(listRes.status).toBe(200);
    const tools = (await listRes.json()).result.tools;
    expect(tools.length).toBe(11);
    expect(tools.map((t: any) => t.name).sort()).toEqual([
      "get_fact",
      "get_metrics",
      "get_org",
      "get_site",
      "get_supply_chain",
      "list_facts",
      "list_orgs",
      "list_sites",
      "list_timeline",
      "region_info",
      "search",
    ]);
    for (const tool of tools) {
      expect(tool.annotations).toEqual({
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
        openWorldHint: false,
      });
    }

    // Legacy 2025 stateless fallback
    const legacyInit = await mcpLegacy("initialize", {
      protocolVersion: "2025-11-25",
      capabilities: {},
      clientInfo: { name: "legacy-client", version: "1.0.0" },
    });
    expect(legacyInit.status).toBe(200);
    const legacyInitJson = await parseRpc(legacyInit);
    expect(legacyInitJson.result.serverInfo.name).toBe("fusion-canyon");
  });

  it("executes all 11 read-only MCP tools accurately against built dist data", async () => {
    const callTool = async (name: string, args: Record<string, unknown> = {}) => {
      const res = await mcpModern("tools/call", { name, arguments: args });
      expect(res.status).toBe(200);
      const body = await res.json();
      expect(body.result.isError).not.toBe(true);
      return JSON.parse(body.result.content[0].text);
    };

    const searchOut = await callTool("search", { query: "ALEPH" });
    expect(searchOut.total).toBeGreaterThan(0);

    const searchZeroW = await callTool("search", { query: "0 W" });
    expect(searchZeroW.total).toBeGreaterThan(0);
    expect(searchZeroW.results[0].id).toBe("grid-power-today");

    const searchPunct = await callTool("search", { query: "..." });
    expect(searchPunct.total).toBe(0);
    expect(searchPunct.results).toEqual([]);

    const sitesOut = await callTool("list_sites", { category: "Operating" });
    expect(sitesOut.total).toBeGreaterThan(0);

    const siteOut = await callTool("get_site", { id: sitesOut.sites[0].id });
    expect(siteOut.id).toBe(sitesOut.sites[0].id);

    const orgsOut = await callTool("list_orgs", { kind: "laser_facility" });
    expect(orgsOut.total).toBeGreaterThan(0);

    const windsorOrgs = await callTool("list_orgs", { town: "Windsor" });
    expect(windsorOrgs.total).toBe(0);

    const orgOut = await callTool("get_org", { id: orgsOut.orgs[0].id });
    expect(orgOut.id).toBe(orgsOut.orgs[0].id);

    const factsOut = await callTool("list_facts", { section: "Operating today" });
    expect(factsOut.total).toBeGreaterThan(0);

    const factOut = await callTool("get_fact", { id: "aleph-peak-power" });
    expect(factOut.value).toBe("0.85 PW");

    const timelineOut = await callTool("list_timeline", { clock: "opening_2026" });
    expect(timelineOut.total).toBeGreaterThan(0);

    const chainOut = await callTool("get_supply_chain", {});
    expect(chainOut.links.length).toBe(6);

    const metricsOut = await callTool("get_metrics", {});
    expect(metricsOut.region.activity.rank).toBe(3);

    const regionIn = await callTool("region_info", { lat: 40.53, lon: -105.02 });
    expect(regionIn.inside_loop).toBe(true);
    const regionOut = await callTool("region_info", { lat: 39.78, lon: -104.86 });
    expect(regionOut.inside_loop).toBe(false);
  });

  it("serves /media/* with byte-range 206 support and scoped noindex", async () => {
    const full = await worker.fetch(
      new Request("https://fusioncanyon.co/media/crest-fusion-canyon.mp4", { method: "GET" }),
      { ASSETS: createAssetsStub() },
    );
    expect(full.status).toBe(200);
    expect(full.headers.get("Accept-Ranges")).toBe("bytes");
    expect(full.headers.get("Content-Type")).toBe("video/mp4");
    expect(full.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(full.headers.get("X-Robots-Tag")).toBeNull();
    const totalLen = Number(full.headers.get("Content-Length"));
    expect(totalLen).toBeGreaterThan(1000);

    const partial = await worker.fetch(
      new Request("https://fusion-canyon-site.coloradostartups.workers.dev/media/crest-fusion-canyon.mp4", {
        method: "GET",
        headers: { Range: "bytes=0-99" },
      }),
      { ASSETS: createAssetsStub() },
    );
    expect(partial.status).toBe(206);
    expect(partial.headers.get("Content-Range")).toBe(`bytes 0-99/${totalLen}`);
    expect(partial.headers.get("Content-Length")).toBe("100");
    expect(partial.headers.get("X-Robots-Tag")).toBe("noindex");
    expect((await partial.arrayBuffer()).byteLength).toBe(100);

    const head = await worker.fetch(
      new Request("https://fusioncanyon.co/media/crest-fusion-canyon.webm", { method: "HEAD" }),
      { ASSETS: createAssetsStub() },
    );
    expect(head.status).toBe(200);
    expect(head.headers.get("Content-Type")).toBe("video/webm");
    expect((await head.arrayBuffer()).byteLength).toBe(0);

    const badRange = await worker.fetch(
      new Request("https://fusioncanyon.co/media/crest-fusion-canyon.mp4", {
        method: "GET",
        headers: { Range: "bytes=99999999-" },
      }),
      { ASSETS: createAssetsStub() },
    );
    expect(badRange.status).toBe(416);

    const missing = await worker.fetch(
      new Request("https://fusioncanyon.co/media/nonexistent.mp4", { method: "GET" }),
      { ASSETS: createAssetsStub() },
    );
    expect(missing.status).toBe(404);

    for (const traversalPath of [
      "/media/%2e%2e%2fdata%2ffacts.json",
      "/media/%252e%252e/data/facts.json",
      "/media/..%5c..%5cdata/facts.json",
      "/media/sub/file.mp4",
      "/media/%ZZ",
      "/media/foo%00bar.mp4",
    ]) {
      const blocked = await worker.fetch(
        new Request(`https://fusioncanyon.co${traversalPath}`, { method: "GET" }),
        { ASSETS: createAssetsStub() },
      );
      expect(blocked.status, traversalPath).toBe(404);
    }
  });
});
