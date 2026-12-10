import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ROBOTS } from "../../src/pages/robots.txt";
import { securityTxt } from "../../src/pages/.well-known/security.txt";
import { llmsTxt } from "../../src/pages/llms.txt";

const SITE_DIR = resolve(import.meta.dirname, "../..");
const read = (p: string) => readFileSync(resolve(SITE_DIR, p), "utf8");

function parseHeaders(text: string): Map<string, Record<string, string>> {
  const rules = new Map<string, Record<string, string>>();
  let current: Record<string, string> | undefined;
  for (const line of text.split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (!/^\s/.test(line)) {
      current = {};
      rules.set(line.trim(), current);
      continue;
    }
    const idx = line.indexOf(":");
    if (!current || idx < 0) throw new Error(`Invalid header line: ${line}`);
    current[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
  }
  return rules;
}

describe("_headers, .well-known, robots, and built pages", () => {
  const rules = parseHeaders(read("public/_headers"));

  it("scopes X-Robots-Tag: noindex strictly to workers.dev and sets security headers", () => {
    const globalHeaders = rules.get("/*")!;
    expect(globalHeaders["Strict-Transport-Security"]).toBe("max-age=31536000; includeSubDomains");
    expect(globalHeaders["X-Content-Type-Options"]).toBe("nosniff");
    expect(globalHeaders["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(globalHeaders["X-Robots-Tag"]).toBeUndefined();

    expect(rules.get("https://fusion-canyon-site.coloradostartups.workers.dev/*")).toEqual({
      "X-Robots-Tag": "noindex",
    });

    for (const key of rules.keys()) {
      expect(key.split("*").length).toBeLessThanOrEqual(2);
    }
  });

  it("ships all three .well-known files with valid JSON and canonical URLs", () => {
    const apiCatalog = JSON.parse(read("public/.well-known/api-catalog"));
    expect(apiCatalog.linkset[0].anchor).toBe("https://fusioncanyon.co/.well-known/api-catalog");

    const serverCard = JSON.parse(read("public/.well-known/mcp/server-card.json"));
    expect(serverCard.description.length).toBeLessThanOrEqual(100);
    expect(serverCard.remotes[0].url).toBe("https://fusioncanyon.co/mcp");
    expect(serverCard.remotes[0].supportedProtocolVersions).toContain("2026-07-28");

    const aiCatalog = JSON.parse(read("public/.well-known/ai-catalog.json"));
    expect(aiCatalog.specVersion).toBe("0.9");
    expect(aiCatalog.entries[0].url).toBe("https://fusioncanyon.co/.well-known/mcp/server-card.json");
  });

  it("generates robots.txt, security.txt, and llms.txt", () => {
    expect(ROBOTS).toContain("Content-Signal: search=yes, ai-input=yes, ai-train=yes");
    expect(ROBOTS).toContain("Sitemap: https://fusioncanyon.co/sitemap-index.xml");
    expect(securityTxt(new Date("2026-12-10T00:00:00Z"))).toContain("Canonical: https://fusioncanyon.co/.well-known/security.txt");
    expect(llmsTxt()).toContain("https://fusioncanyon.co/mcp");
  });

  it("builds dist/ with zero inline scripts and zero em/en dashes", () => {
    const dist = resolve(SITE_DIR, "dist");
    expect(existsSync(dist)).toBe(true);
    const files = readdirSync(dist, { recursive: true, encoding: "utf8" });
    const htmlFiles = files.filter((f) => f.endsWith(".html"));
    expect(htmlFiles.length).toBeGreaterThanOrEqual(8);

    for (const file of htmlFiles) {
      const html = readFileSync(resolve(dist, file), "utf8");
      const tags = html.match(/<script\b[^>]*>/gi) ?? [];
      for (const tag of tags) {
        expect(tag, file).toMatch(/\ssrc=|type="application\/ld\+json"/i);
      }
      expect(html.includes("\u2014"), `${file} has em dash`).toBe(false);
      expect(html.includes(" \u2013 "), `${file} has spaced en dash`).toBe(false);
    }

    expect(existsSync(resolve(dist, "sitemap-index.xml"))).toBe(true);
    expect(existsSync(resolve(dist, "index.md"))).toBe(true);
    expect(existsSync(resolve(dist, "llms.txt"))).toBe(true);
  });
});
