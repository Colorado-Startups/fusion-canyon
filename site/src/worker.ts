// Cloudflare Worker in front of /mcp and /media/* for fusioncanyon.co.
// All other routes serve directly from Cloudflare Workers static assets.
import { createMcpHandler, localhostAllowedHostnames, originValidationResponse } from "@modelcontextprotocol/server";
import { buildServer, EMPTY_DATA, type McpSite, type OpenData } from "./mcp/server";
import { type AssetsBinding, handleMedia } from "./worker/media";

export interface Env {
  ASSETS?: AssetsBinding;
}

const SITE_HOSTS = ["fusioncanyon.co", "www.fusioncanyon.co"];
const MAX_BODY_BYTES = 64 * 1024;

let cachedData: OpenData | null = null;
let inFlightData: Promise<OpenData> | null = null;

export function securityHeaders(hostname: string, cacheControl = "no-store"): Record<string, string> {
  const headers: Record<string, string> = {
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cache-Control": cacheControl,
  };
  if (hostname.toLowerCase().endsWith(".workers.dev")) {
    headers["X-Robots-Tag"] = "noindex";
  }
  return headers;
}

function applySecurityHeaders(response: Response, hostname: string, cacheControl = "no-store"): Response {
  const out = new Response(response.body, response);
  for (const [k, v] of Object.entries(securityHeaders(hostname, cacheControl))) {
    out.headers.set(k, v);
  }
  return out;
}

async function fetchJson(assets: AssetsBinding, path: string): Promise<any> {
  const res = await assets.fetch(new Request(`https://assets.invalid/data/${path}`));
  if (!res.ok) throw new Error(`/data/${path}: HTTP ${res.status}`);
  return res.json();
}

function loadOpenData(assets: AssetsBinding | undefined): Promise<OpenData> {
  if (!assets) return Promise.resolve(EMPTY_DATA);
  if (cachedData) return Promise.resolve(cachedData);
  inFlightData ??= Promise.all([
    fetchJson(assets, "facts.json"),
    fetchJson(assets, "orgs.json"),
    fetchJson(assets, "timeline.json"),
    fetchJson(assets, "supply-chain.json"),
    fetchJson(assets, "metrics.json"),
    fetchJson(assets, "region.json"),
    fetchJson(assets, "map.geojson"),
  ])
    .then(([factsDoc, orgsDoc, timelineDoc, supplyDoc, metricsDoc, regionDoc, mapGeo]) => {
      const features: any[] = Array.isArray(mapGeo.features) ? mapGeo.features : [];
      const slugify = (s: string) =>
        String(s)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      const sites: McpSite[] = features
        .filter((f) => f.geometry?.type === "Point")
        .map((f) => ({
          id: slugify(f.properties.name),
          name: String(f.properties.name),
          category: String(f.properties.category),
          town: String(f.properties.town),
          note: String(f.properties.note),
          sourceUrl: String(f.properties.source_url),
          address: f.properties.address ? String(f.properties.address) : null,
          coordSource: String(f.properties.coord_source),
          coordDetail: String(f.properties.coord_detail),
          lat: Number(f.geometry.coordinates[1]),
          lon: Number(f.geometry.coordinates[0]),
          far: Boolean(f.properties.far),
        }));
      const poly = features.find((f) => f.geometry?.type === "Polygon");
      const loop = poly
        ? {
            name: String(poly.properties.name),
            note: String(poly.properties.note),
            sourceUrl: String(poly.properties.source_url),
            ring: poly.geometry.coordinates[0] as [number, number][],
          }
        : null;
      const loaded: OpenData = {
        generated: String(factsDoc.generated ?? ""),
        facts: Array.isArray(factsDoc.facts) ? factsDoc.facts : [],
        orgs: Array.isArray(orgsDoc.orgs) ? orgsDoc.orgs : [],
        sites,
        timeline: Array.isArray(timelineDoc.events) ? timelineDoc.events : [],
        supplyChain: Array.isArray(supplyDoc.links) ? supplyDoc.links : [],
        metrics: metricsDoc ?? null,
        region: regionDoc ?? null,
        loop,
      };
      cachedData = loaded;
      return loaded;
    })
    .catch((err) => {
      console.error(JSON.stringify({ msg: "mcp: open data load failed", err: String(err) }));
      return EMPTY_DATA;
    })
    .finally(() => {
      inFlightData = null;
    });
  return inFlightData;
}

function isAllowedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return (
    SITE_HOSTS.includes(lower) ||
    localhostAllowedHostnames().includes(lower) ||
    lower.endsWith(".workers.dev")
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();

    if (url.pathname.startsWith("/media/")) {
      return handleMedia(request, env.ASSETS, (res, cache) => applySecurityHeaders(res, host, cache));
    }

    if (url.pathname !== "/mcp") {
      return env.ASSETS ? env.ASSETS.fetch(request) : new Response("Not found.", { status: 404 });
    }

    if (!isAllowedHost(host)) {
      return applySecurityHeaders(
        Response.json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Host not allowed" } }, { status: 403 }),
        host,
      );
    }

    const originRejected = originValidationResponse(request, [...SITE_HOSTS, ...localhostAllowedHostnames(), host]);
    if (originRejected) {
      return applySecurityHeaders(originRejected, host);
    }

    const accept = request.headers.get("Accept") ?? "";
    if (request.method === "GET") {
      if (accept.includes("text/html")) {
        return applySecurityHeaders(new Response(null, { status: 303, headers: { Location: "/ai/" } }), host);
      }
      return applySecurityHeaders(
        Response.json(
          { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Method not allowed. Use POST." } },
          { status: 405, headers: { Allow: "POST" } },
        ),
        host,
      );
    }

    if (request.method !== "POST") {
      return applySecurityHeaders(
        Response.json(
          { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Method not allowed. Use POST." } },
          { status: 405, headers: { Allow: "POST" } },
        ),
        host,
      );
    }

    const data = await loadOpenData(env.ASSETS);
    try {
      const handler = createMcpHandler(() => buildServer(data), {
        legacy: "stateless",
        responseMode: "json",
        maxRequestBodySize: MAX_BODY_BYTES,
        onerror: (err) => console.error(JSON.stringify({ msg: "mcp", err: err.message })),
      });
      const res = await handler.fetch(request);
      return applySecurityHeaders(res, host);
    } catch (err) {
      console.error(JSON.stringify({ msg: "mcp failed", err: String(err) }));
      return applySecurityHeaders(
        Response.json({ jsonrpc: "2.0", id: null, error: { code: -32603, message: "unavailable" } }, { status: 503 }),
        host,
      );
    }
  },
};
