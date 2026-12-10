import { describe, expect, it } from "vitest";
import { aiSnippets } from "../../src/lib/ai";
import { dataCatalogNode, faqNode, serializeGraph, siteGraph } from "../../src/lib/jsonld";
import { buildTwins } from "../../src/lib/twins";

describe("ai snippets, jsonld, and markdown twins", () => {
  it("builds all 7+ app connectors including Antigravity", () => {
    const s = aiSnippets("https://fusioncanyon.co");
    expect(s.mcp).toBe("https://fusioncanyon.co/mcp");
    expect(s.apps.length).toBeGreaterThanOrEqual(8);
    const ag = s.apps.find((a) => a.id === "antigravity-gemini")!;
    expect(ag.command).toBe("agy mcp add --type http fusion-canyon https://fusioncanyon.co/mcp");
    expect(JSON.parse(ag.configJson!).mcpServers["fusion-canyon"].serverUrl).toBe("https://fusioncanyon.co/mcp");
  });

  it("serializes schema.org JSON-LD graph safely", () => {
    const raw = serializeGraph([...siteGraph(), dataCatalogNode(), faqNode()]);
    const parsed = JSON.parse(raw);
    expect(parsed["@graph"].length).toBeGreaterThanOrEqual(5);
    expect(raw.includes("<")).toBe(false);
  });

  it("builds all 7 Markdown twins without dropped towns or em dashes", () => {
    const twins = buildTwins();
    expect([...twins.keys()].sort()).toEqual([
      "/about/index.md",
      "/ai/index.md",
      "/directory/index.md",
      "/fusion/index.md",
      "/index.md",
      "/map/index.md",
      "/sources/index.md",
    ]);
    for (const [path, md] of twins) {
      expect(md.includes("\u2014"), `${path} em dash`).toBe(false);
      expect(md.includes(" \u2013 "), `${path} spaced en dash`).toBe(false);
    }
  });
});
