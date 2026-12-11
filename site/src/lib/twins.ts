import { aiSnippets } from "./ai";
import { SITE } from "./data";
import { DELIBERATELY_NOT_CLAIMED, FACTS, FOUR_QUESTIONS, HONESTY_RULES, SUPPLY_CHAIN, TIMELINE } from "./facts";
import { TAGLINE } from "./jsonld";
import { corridorBoundary, corridorSites } from "./map";
import { directoryOrgs } from "./orgs";
import { loadFusionCanyonRegion, SILICON_VALLEY_LOOP_SQ_MI } from "./regions";

export function buildTwins(): Map<string, string> {
  const region = loadFusionCanyonRegion();
  const boundary = corridorBoundary();
  const sites = corridorSites();
  const orgs = directoryOrgs();
  const s = aiSnippets(SITE);

  const twins = new Map<string, string>();

  twins.set(
    "/index.md",
    [
      "# Fusion Canyon",
      "",
      `> ${TAGLINE}`,
      "",
      `The Colorado Startups region for ${region.cities.join(", ")}. Named for the canyon, built on the plain.`,
      "",
      `- Rank: #${region.activity.rank} of ${region.activity.totalRegions} Colorado Startups regions (score ${region.activity.score} as of ${region.activity.asOf})`,
      `- 4-way tally: ${region.counts.startups} startups, ${region.counts.investors} investors, ${region.counts.events} upcoming events, ${region.counts.resources} non-investor resources`,
      `- Road loop: ${region.geography.roads.join(", ")} (${region.geography.areaSqMi} sq mi, ${region.geography.vsSiliconValley}x Silicon Valley's ${SILICON_VALLEY_LOOP_SQ_MI} sq mi loop)`,
      ...(region.droppedTowns.length > 0 ? [`- Excluded towns: ${region.droppedTowns.join(" and ")} are out of the corridor`] : []),
      "",
      "## Four core questions",
      "",
      ...FOUR_QUESTIONS.flatMap((q) => [
        `### ${q.n}. ${q.question}`,
        q.answer,
        `Sources: ${q.sources.map((src) => `[${src.label}](${src.url})`).join(", ")}`,
        "",
      ]),
    ].join("\n"),
  );

  twins.set(
    "/map/index.md",
    [
      "# Fusion Canyon corridor map",
      "",
      `Boundary: ${boundary.name}. ${boundary.note}`,
      "",
      "## Sites",
      "",
      ...sites.map(
        (site) => `- **${site.name}** (${site.category}, ${site.town}, ${site.lat.toFixed(5)} N, ${Math.abs(site.lon).toFixed(5)} W): ${site.note} [Source](${site.sourceUrl})`,
      ),
      "",
    ].join("\n"),
  );

  twins.set(
    "/directory/index.md",
    [
      "# Fusion Canyon directory",
      "",
      `Core cities: ${region.cities.join(", ")}. Nearby: ${region.nearby.join(", ")}.${region.droppedTowns.length > 0 ? ` Excluded: ${region.droppedTowns.join(", ")}.` : ""}`,
      "",
      ...orgs.map((o) => `- **${o.name}** (${o.kind}, ${o.town}, ${o.status}): ${o.summary} [Source](${o.sourceUrl})`),
      "",
    ].join("\n"),
  );

  twins.set(
    "/fusion/index.md",
    [
      "# Laser fusion and its gaps",
      "",
      "No laser fusion machine anywhere puts electricity onto a commercial grid today.",
      "",
      "## Six supply chain links",
      "",
      ...SUPPLY_CHAIN.map((l) => `${l.step}. **${l.name}** (${l.status}): ${l.detail}`),
      "",
      "## Three clocks timeline",
      "",
      ...TIMELINE.map((t) => `- **${t.date}** [${t.clock} / ${t.statusVerb}]: ${t.title}. ${t.detail} [Source](${t.sourceUrl})`),
      "",
    ].join("\n"),
  );

  twins.set(
    "/sources/index.md",
    [
      "# Sources and open data",
      "",
      "## Honesty rules",
      "",
      ...HONESTY_RULES.map((r) => `- ${r}`),
      "",
      "## Verified facts",
      "",
      ...FACTS.map(
        (f) => `- **${f.value}** (${f.label}, ${f.kind}, read ${f.read}): ${f.claim} Sources: ${f.sources.map((src) => `[${src.label}](${src.url})`).join(", ")}`,
      ),
      "",
      "## Deliberately not claimed",
      "",
      ...DELIBERATELY_NOT_CLAIMED.map((d) => `- ${d}`),
      "",
    ].join("\n"),
  );

  twins.set(
    "/about/index.md",
    [
      "# About Fusion Canyon",
      "",
      "Fusion Canyon is a joint project of Colorado Startups and Colorado Compute.",
      "",
      `- Site: ${SITE}`,
      `- Repository: ${region.repoUrl}`,
      `- Project board: ${region.boardUrl}`,
      "- Content license: CC0 1.0 Public Domain Dedication",
      "- Code license: CC0-1.0 OR 0BSD",
      "",
    ].join("\n"),
  );

  twins.set(
    "/ai/index.md",
    [
      "# Use Fusion Canyon with your AI",
      "",
      `Free, keyless, read-only MCP server (Streamable HTTP 2026-07-28 with 2025 fallback): ${s.mcp}`,
      "",
      `- \`llms.txt\`: ${s.llms}`,
      `- \`api-catalog\`: ${s.apiCatalog}`,
      `- \`server-card.json\`: ${s.serverCard}`,
      `- \`ai-catalog.json\`: ${s.aiCatalog}`,
      `- Antigravity CLI: \`agy mcp add --type http fusion-canyon ${s.mcp}\``,
      "",
      "## Supported clients",
      "",
      ...s.apps.map((a) => `- **${a.name}**: ${a.command ? `\`${a.command}\`` : a.steps?.join(" -> ")}`),
      "",
    ].join("\n"),
  );

  return twins;
}
