import type { APIRoute } from "astro";
import { buildDataFiles, mediaType, SITE } from "../lib/data";
import { DESCRIPTION, TAGLINE } from "../lib/jsonld";
import { liveLinks } from "../lib/nav";

const REPO = "https://github.com/Colorado-Startups/fusion-canyon";

export function llmsTxt(): string {
  const pages = [{ href: "/", label: "Home" }, ...liveLinks()];
  const files = [...buildDataFiles().keys()];
  const url = (p: string) => new URL(p, SITE).href;
  const twin = (href: string) => (href === "/" ? "/index.md" : `${href}index.md`);

  return [
    "# Fusion Canyon",
    "",
    `> ${TAGLINE} ${DESCRIPTION}`,
    "",
    "## Pages",
    "",
    ...pages.map((p) => `- [${p.label}](${url(twin(p.href))}): Markdown twin of ${url(p.href)}`),
    "",
    "## Open data (CC0 1.0)",
    "",
    ...files.map((f) => `- [${f}](${url(`/data/${f}`)}): ${mediaType(f)}`),
    "",
    "## Tools and discovery",
    "",
    `- [MCP server](${url("/mcp")}): Keyless, read-only Streamable HTTP server (11 tools)`,
    `- [MCP server card](${url("/.well-known/mcp/server-card.json")}): SEP-2127 server card`,
    `- [API catalog](${url("/.well-known/api-catalog")}): RFC 9727 linkset`,
    `- [AI catalog](${url("/.well-known/ai-catalog.json")}): AI discovery catalog`,
    `- [Full text](${url("/llms-full.txt")}): Combined Markdown twins for offline context`,
    "",
    "## Optional",
    "",
    `- [Source repository](${REPO}): Substance records, GeoJSON corridor, and Astro site`,
    `- [CC0 1.0 license](https://creativecommons.org/publicdomain/zero/1.0/): Content and open data`,
    "",
  ].join("\n");
}

export const GET: APIRoute = () =>
  new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
