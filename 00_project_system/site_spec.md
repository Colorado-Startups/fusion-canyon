# Site spec · fusioncanyon.co

*Live on Cloudflare Workers. Steps: [`tasks.md`](tasks.md). Scores: [Quality page](https://colorado-startups.github.io/fusion-canyon/).*

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFF2E8","primaryTextColor":"#001970","primaryBorderColor":"#001970","lineColor":"#001970","textColor":"#001970"}}}%%
flowchart LR
  Src["02_substance/sources_2026-09-22.md<br/>data/cs-regions.json<br/>03_deliverables/map/"] --> Build["Astro 7 (site/)"]
  Build --> Routes["7 pages + /data/*.json<br/>/llms.txt + Markdown twins"]
  Build --> Worker["Cloudflare Worker<br/>/mcp + /media/*"]
  Routes --> Live["fusioncanyon.co"]
  Worker --> Live
```

## Decided

| Topic | Decision | Source |
|---|---|---|
| Cities | Core: `Fort Collins`, `Loveland`, `Windsor`, `Greeley` (`98 sq mi`, `8` roads, expanded 2026-12-11); nearby: `Timnath`, `Wellington`, `Berthoud`, `Johnstown`, `Evans`, `Estes Park` | [`data/cs-regions.json`](../data/cs-regions.json) |
| Name rule | `"Named for the canyon, built on the plain."` Copy never places the region inside a canyon; Cache la Poudre supplies Fort Collins and the plain | Region data note |
| Tagline | `"Build for fusion."` (owner, 2026-11-16) | Owner decision |
| Look | Light only (`Brand v5`, decision 69). Phoenix crest (decision 72, replacing two-walls mark); `"the place of stars"` added; Fusion Canyon uses Alpenglow (`#FF9B5A`, `#9A4901`) on Navy (`#001970`) | [Brand guide](https://colorado-startups.github.io/brand/) |
| Fantasy | Plasma phoenix from the crest's ring of fire; the Poudre Gate at the canyon mouth | Brand v5 |
| Relation | Joint Colorado Startups and Colorado Compute corridor; one of six regions; sister corridor Photon Mountain, about 50 miles south on I-25 | [Colorado Startups](https://coloradostartups.org/regions/fusion-canyon/) |
| Directory | Organizations inside the corridor, on a fusion supply chain link, or in regional energy | [`site/src/lib/orgs.ts`](../site/src/lib/orgs.ts) |

## Routes (`7` pages)

| Route | Job | Main action |
|---|---|---|
| `/` | Corridor overview and live KPIs | Fly the Poudre |
| `/map/` | Interactive corridor boundary and pins | Explore the live map |
| `/directory/` | Facilities, supply chain, energy, ecosystem resources | Filter organizations |
| `/fusion/` | Laser fusion physics, shot counter, supply gaps, timeline | Fire one shot |
| `/sources/` | Claim-by-claim provenance table and open downloads | Download open data |
| `/about/` | Joint mission, sister region, honesty rules | Join the region |
| `/ai/` | `/mcp` connector card, `llms.txt`, Markdown twins | Connect AI client |

## Source & data layout

| File | Holds |
|---|---|
| [`02_substance/sources_2026-09-22.md`](../02_substance/sources_2026-09-22.md) | Canonical verified fact table with primary URLs |
| [`03_deliverables/map/fusion_canyon_corridor.geojson`](../03_deliverables/map/fusion_canyon_corridor.geojson) | `98 sq mi` `8`-road polygon and `13` corridor point sites |
| [`data/cs-regions.json`](../data/cs-regions.json) | Synced snapshot from `coloradostartups.org/data/regions.json` |
| [`site/src/lib/facts.ts`](../site/src/lib/facts.ts) | Typed `FACTS`, `TIMELINE`, `SUPPLY_CHAIN`, `HONESTY_RULES`, `FOUR_QUESTIONS` |
| [`site/src/lib/orgs.ts`](../site/src/lib/orgs.ts), [`regions.ts`](../site/src/lib/regions.ts), [`map.ts`](../site/src/lib/map.ts) | Directory orgs, 6-region leaderboard metrics, corridor map loader |
| [`site/src/lib/data.ts`](../site/src/lib/data.ts), [`twins.ts`](../site/src/lib/twins.ts), [`ai.ts`](../site/src/lib/ai.ts) | `/data/*` endpoints, Markdown twins, AI client configuration |
| [`site/src/mcp/server.ts`](../site/src/mcp/server.ts) | Read-only MCP endpoint at `/mcp` |

## Honesty rules

| Rule | Guard |
|---|---|
| No grid power today | Every surface states no laser fusion machine puts electricity on a grid today |
| Status verbs stay strict | `"Substantial completion"` never becomes `"operating"` |
| Company figures labeled | Staff and funding from company releases say company-reported |
| Zero superlatives | Never write `"leads"`, `"first"`, or `"world class"` without a primary source |
| No regional dollar figure | No dollar size claim exists for Northern Colorado's fusion economy |
| Math labeled arithmetic | Derived numbers (`864,000` shots/day at `10 Hz`, `~3,000,000x`, `~1.06 million years`) say arithmetic |

## Stack & targets

| Area | Specification |
|---|---|
| Framework & host | Astro 7 static build in [`site/`](../site/) on Cloudflare Workers Static Assets (`$0` Free plan) |
| Worker routes | `/mcp` (Streamable HTTP MCP) and `/media/*` (byte-range `.mp4`/`.webm` video loops) |
| Map engine | MapLibre GL JS loaded on interaction |
| Verification | Git Crafter Quality/Process dashboards, Vitest (`npm test`), and Lighthouse mobile checks |

<details><summary>The four AI benchmark questions</summary>

1. Which laser facilities operate in the corridor today, and how powerful are they?
2. What opens next, and when?
3. Does any laser fusion machine put power on a grid today?
4. How do Fusion Canyon and Photon Mountain fit together?

</details>
