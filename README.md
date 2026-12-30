# Plasma Prairie

<img src="https://raw.githubusercontent.com/Colorado-Startups/brand/v6.1.0/dist/crests/plasma-prairie-512.png" alt="Plasma Prairie crest" width="72">

The Colorado Startups region for Fort Collins, Loveland, Windsor and Greeley: a laser fusion corridor in Larimer and Weld counties. Named for the Front Range shortgrass prairie and plasma/fusion energy (Brand Decision 152).

[![Map of Plasma Prairie: the 98 sq mi loop of US-287, CO-14, I-25, CO-392, CO-257, US-34 Bus, US-85 and US-34 around Fort Collins, Loveland, Windsor and Greeley](https://coloradostartups.org/maps/plasma-prairie.svg)](https://plasma-prairie.coloradostartups.org/map/)

a [Colorado Startups](https://coloradostartups.org) and Colorado Compute project · [Brand guide (`v6.1.0`)](https://colorado-startups.github.io/brand/)

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFF2E8","primaryTextColor":"#001970","primaryBorderColor":"#001970","lineColor":"#001970","textColor":"#001970"}}}%%
flowchart LR
  Data["02_substance/<br/>Region hubs"] --> Web["Colorado-Startups/website<br/>@cs/region"]
  Map["03_deliverables/map/<br/>GeoJSON"] --> Web
  Web --> Worker["Cloudflare Workers<br/>plasma-prairie.coloradostartups.org · /mcp"]
  Map --> Pages["GitHub Pages<br/>/map/ · Quality · Process"]
  Gates["quality/ · tools/voice_lint.py"] -.-> Pages
```

## Live KPIs

| Metric | Value | Source |
|---|---|---|
| Live site | [`https://plasma-prairie.coloradostartups.org`](https://plasma-prairie.coloradostartups.org) (`@cs/region`, `/mcp`, `$0` spend) | [website/sites/plasma-prairie](https://github.com/Colorado-Startups/website/tree/main/sites/plasma-prairie) |
| Tagline | `"Build for fusion."` (set 2026-11-16) | [`00_project_system/site_spec.md`](00_project_system/site_spec.md) |
| Corridor loop | `98 sq mi` (`1.03x` Silicon Valley, `24.9 mi` span, `8` roads: `US-287`, `CO-14`, `I-25`, `CO-392`, `CO-257`, `US-34 Bus`, `US-85`, `US-34`) | [Geo method](https://github.com/Colorado-Startups/website/blob/main/data/geo/README.md) |
| Cities | Core: `Fort Collins`, `Loveland`, `Windsor`, `Greeley`; nearby: `Timnath`, `Wellington`, `Berthoud`, `Johnstown`, `Evans`, `Estes Park` | [`coloradostartups.org/data/regions.json`](https://coloradostartups.org/data/regions.json) |
| Population | `387,699` core (`460,937` with nearby towns) | [U.S. Census 2020](02_substance/sources_2026-09-22.md) |
| Region Games feed | Live 7-region activity leaderboard and metrics | [`coloradostartups.org/data/regions.json`](https://coloradostartups.org/data/regions.json) |
| Sister corridor | Photon Mountain, about 50 miles south on I-25 (one of seven regions) | [`00_project_system/site_spec.md`](00_project_system/site_spec.md) |
| Planning | [Wiki](https://github.com/Colorado-Startups/plasma-prairie/wiki) · [Project #8](https://github.com/orgs/Colorado-Startups/projects/8) · [Issues](https://github.com/Colorado-Startups/plasma-prairie/issues) · [Connector role](https://coloradostartups.org/get-involved/plasma-prairie-connector/) | Live trackers |
| Brand & Hero Agents | Pinned to [`Colorado-Startups/brand@v6.1.0`](https://github.com/Colorado-Startups/brand/releases/tag/v6.1.0) (Decisions 147, 152, and 153). Colorado Startups keepers and Colympus teammates on `plasma-prairie.coloradostartups.org` are Hero Agents powered by AI and run by Colorado Startups, with human review. | [Brand guide](https://colorado-startups.github.io/brand/) |

## Components

| Directory | Role | Key command or entry |
|---|---|---|
| [`02_substance/`](02_substance/), [`website/sites/plasma-prairie`](https://github.com/Colorado-Startups/website/tree/main/sites/plasma-prairie) | Verified source facts and live shared `@cs/region` runtime | `ci / ci-ok` |
| [`00_project_system/`](00_project_system/) | Site spec, honesty rules, and tracker links | [`site_spec.md`](00_project_system/site_spec.md), [`tasks.md`](00_project_system/tasks.md) |
| [`02_substance/`](02_substance/) | Verified source record with primary links | [`sources_2026-09-22.md`](02_substance/sources_2026-09-22.md) |
| [`03_deliverables/map/`](03_deliverables/map/) | GeoJSON boundary and `13`-site corridor map | [`plasma_prairie_corridor.geojson`](03_deliverables/map/plasma_prairie_corridor.geojson) |
| [`quality/`](quality/), [`tools/`](tools/) | GitHub Pages Quality dashboard and voice lint | `python3 -I tools/voice_lint.py` |

## Start here

| Link | Purpose |
|---|---|
| [`https://plasma-prairie.coloradostartups.org`](https://plasma-prairie.coloradostartups.org) | Live corridor site: operating lasers, opening milestones, grid horizon, and `/mcp` |
| [`Colorado-Startups/fusion-reactor`](https://github.com/Colorado-Startups/fusion-reactor) | **Community joint project (Fusion Reactor):** open-source clean fusion reactor blueprints across Open Lab / Micro, Modular Block, and Utility Plant ([3D explorer](https://colorado-startups.github.io/fusion-reactor/), [Project #66](https://github.com/orgs/Colorado-Startups/projects/66)) |
| [Corridor map](https://colorado-startups.github.io/plasma-prairie/map/) | Interactive `13`-site map and `98 sq mi` loop with primary sources |
| [`02_substance/sources_2026-09-22.md`](02_substance/sources_2026-09-22.md) | Sourced fact table behind every number on the site |
| [Plasma Prairie Connector](https://coloradostartups.org/get-involved/plasma-prairie-connector/) | Volunteer connector role on Colorado Startups |
| [Quality page](https://colorado-startups.github.io/plasma-prairie/) · [Process page](https://colorado-startups.github.io/plasma-prairie/process.html) | Live repository health built by [Git Crafter](https://github.com/SoulCraft-Org/git-crafter) |

## Help

| Need | Go to |
|---|---|
| Fix a fact, add a site, or contribute | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Share an idea | [Discussions](https://github.com/Colorado-Startups/plasma-prairie/discussions) |
| Report a security issue | [`SECURITY.md`](SECURITY.md) |

## License

Use anything here for any purpose, with no permission and no credit needed.

| Work | Terms |
|---|---|
| Content: prose, graphics and data | [CC0 1.0](LICENSE), a public domain dedication |
| Code | `CC0-1.0 OR 0BSD`, your choice: [CC0 1.0](LICENSE) or [0BSD](LICENSES/0BSD.txt) |

0BSD is offered for code because it is OSI approved and needs no notice.

### Exceptions

Third-party material keeps its own terms.

| Item | Where | Terms |
|---|---|---|
| Linked pages and external names | [`02_substance/`](02_substance/), [`03_deliverables/map/`](03_deliverables/map/) | Owned by respective publishers; CC0 covers only our table and compilation |
| Git Crafter files (`quality/`, `.github/`, `tools/voice_lint.py`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `GOVERNANCE.md`, `MAINTAINERS.md`, `SECURITY.md`, `SUPPORT.md`, `CODE_OF_CONDUCT.md`). | listed | [Apache-2.0](https://github.com/SoulCraft-Org/git-crafter/blob/main/LICENSE) from SoulCraft-Org/git-crafter. |
| Brand media (`dist/social/plasma-prairie.jpg`, `fortcollins.jpg`, `dist/regions/plasma-prairie.jpg`, `fusion.{mp4,webm}`). | [`Colorado-Startups/website`](https://github.com/Colorado-Startups/website) + `Colorado-Startups/brand` | Photo derivatives use Charles Willgren ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)). Crests and seal are CC0 1.0. |
| Map data, fonts, and tiles (`plasma_prairie_corridor.geojson`). | [`03_deliverables/map/`](03_deliverables/map/) | GeoJSON is CC0 1.0 (US Census, USGS GNIS, EIA). Basemap loads OpenFreeMap (OpenMapTiles, OSM ODbL), Mapterhorn, MapLibre GL, and Google Fonts (`Archivo`, `DM Mono`, SIL OFL 1.1). |
