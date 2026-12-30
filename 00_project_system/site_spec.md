# Site spec · plasma-prairie.coloradostartups.org

*Live on Cloudflare Workers. Steps: [`tasks.md`](tasks.md). Scores: [Quality page](https://colorado-startups.github.io/plasma-prairie/).*

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFF2E8","primaryTextColor":"#001970","primaryBorderColor":"#001970","lineColor":"#001970","textColor":"#001970"}}}%%
flowchart LR
  Src["02_substance/sources_2026-09-22.md<br/>03_deliverables/map/<br/>Colorado-Startups Hubs"] --> Build["Colorado-Startups/website (@cs/region)"]
  Build --> Routes["7 pages + /data/*.json<br/>/llms.txt + Markdown twins"]
  Build --> Worker["Cloudflare Worker<br/>/mcp + /media/*"]
  Routes --> Live["plasma-prairie.coloradostartups.org"]
  Worker --> Live
```

## Decided

| Topic | Decision | Source |
|---|---|---|
| Cities | Core: `Fort Collins`, `Loveland`, `Windsor`, `Greeley` (`98 sq mi`, `8` roads, expanded 2026-12-11); nearby: `Timnath`, `Wellington`, `Berthoud`, `Johnstown`, `Evans`, `Estes Park` | [`coloradostartups.org/data/regions.json`](https://coloradostartups.org/data/regions.json) |
| Name rule | `"Named for the Front Range shortgrass prairie and plasma/fusion energy (Brand Decision 152)."` Copy never places the region inside a canyon; Cache la Poudre supplies Fort Collins and the plain | Region data note |
| Tagline | `"Build for fusion."` (owner, 2026-11-16) | Owner decision |
| Look | Light only (`Brand v6.1.0`, decisions 69, 152, and 153). Phoenix crest (decision 72, replacing two-walls mark); `"the place of stars"` added; Plasma Prairie uses Alpenglow (`#FF9B5A`, `#9A4901`) on Navy (`#001970`) | [Brand guide](https://colorado-startups.github.io/brand/) |
| Hero Agents | Keepers and Colympus teammates on `plasma-prairie.coloradostartups.org` (nav, footer, search, community, quests) are Hero Agents powered by AI and run by Colorado Startups. They can make mistakes, and people review their work. | Brand Decisions 147, 152, and 153 (`v6.1.0`) |
| Fantasy | Plasma phoenix from the crest's ring of fire | Brand v6.1.0 |
| Relation | Joint Colorado Startups and Colorado Compute corridor; one of seven regions; sister corridor Photon Mountain, about 50 miles south on I-25 | [Colorado Startups](https://coloradostartups.org/regions/plasma-prairie/) |
| Directory | Organizations inside the corridor, on a fusion supply chain link, or in regional energy | [`sites/plasma-prairie/pack/anchors.json`](https://github.com/Colorado-Startups/website/blob/main/sites/plasma-prairie/pack/anchors.json) |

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
| [`region/` & `sites/plasma-prairie/`](https://github.com/Colorado-Startups/website/tree/main/sites/plasma-prairie) | Live Astro 7 build, anchors pack, Markdown twins, and `/mcp` Worker in `Colorado-Startups/website` |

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
| Framework & host | Shared `@cs/region` Astro build in `Colorado-Startups/website` on Cloudflare Workers (`$0` Free plan) |
| Worker routes | `/mcp` (Streamable HTTP MCP) served from `fusion-canyon-site` Worker |
| Map engine | MapLibre GL JS (3D terrain & extruded buildings) loaded on interaction |
| Verification | `tools/voice_lint.py`, GeoJSON schema validation, and `Colorado-Startups/website` contract suite |

<details><summary>The four AI benchmark questions</summary>

1. Which laser facilities operate in the corridor today, and how powerful are they?
2. What opens next, and when?
3. Does any laser fusion machine put power on a grid today?
4. How do Plasma Prairie and Photon Mountain fit together?

</details>
