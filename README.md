# Fusion Canyon

The Colorado Startups region for Fort Collins, Loveland, Windsor and Greeley: a laser fusion corridor in Larimer and Weld counties. Named for the canyon, built on the plain.

[![Map of Fusion Canyon: the 98 sq mi loop of US-287, CO-14, I-25, CO-392, CO-257, US-34 Bus, US-85 and US-34 around Fort Collins, Loveland, Windsor and Greeley](https://coloradostartups.org/maps/fusion-canyon.svg)](https://colorado-startups.github.io/fusion-canyon/map/)

a [Colorado Startups](https://coloradostartups.org) project

Brand: [Colorado Startups brand guide](https://colorado-startups.github.io/brand/)

**Status:** the site for `fusioncanyon.co` is being built. The owner set the tagline, "Build for fusion.", the mark and the palette on 2026-11-16. The plan is [`00_project_system/site_spec.md`](00_project_system/site_spec.md).

## Architecture and workflow

```mermaid
flowchart LR
  Plan["00_project_system/ (site_spec.md, tasks.md)"] --> Sources["02_substance/ (sourced facts, 2026-09-22)"]
  Sources --> Vision["03_deliverables/fusion_canyon_vision.html"]
  Sources --> Map["03_deliverables/map/ (GeoJSON corridor and MapLibre)"]
  Vision --> Pages["GitHub Pages (Quality, Process, /map/)"]
  Map --> Pages
  Lint["tools/voice_lint.py and quality/"] -.-> Pages
```

| Component | Purpose | Key files and commands |
|---|---|---|
| `00_project_system/` | Site specification and work queue for `fusioncanyon.co` | `00_project_system/site_spec.md`, `00_project_system/tasks.md` |
| `02_substance/` | Sourced fact records with one row and one link per claim | `02_substance/sources_2026-09-22.md` |
| `03_deliverables/` | Vision HTML page and GeoJSON corridor map (13 sites) | `03_deliverables/fusion_canyon_vision.html`, `03_deliverables/map/fusion_canyon_corridor.geojson` |
| `docs/`, root docs | Project context, governance, contributing, and kept pages | `project_context.md`, `CONTRIBUTING.md`, `AGENTS.md`, `CLAUDE.md` |
| `quality/`, `tools/` | Quality and Process page config and CI Markdown voice lint | `quality/config.json`, `python3 -I tools/voice_lint.py` |
| `site/`, `data/` | Astro 7 site for `fusioncanyon.co` and Cloudflare Worker (`/mcp`, `/media/*`) | `site/wrangler.jsonc`, `npm run check && npm run build && npm test` |

| Start here | What it is |
|---|---|
| [`03_deliverables/fusion_canyon_vision.html`](03_deliverables/fusion_canyon_vision.html) | The vision page: what operates today, what opens next, and what is honestly far off |
| [Corridor map](https://colorado-startups.github.io/fusion-canyon/map/) | 13 sites and the proposed 98 sq mi boundary (US-287, CO-14, I-25, CO-392, CO-257, US-34 Bus, US-85, US-34). Each pin links its source. Data: [`03_deliverables/map/fusion_canyon_corridor.geojson`](03_deliverables/map/fusion_canyon_corridor.geojson) |
| [`02_substance/`](02_substance/) | The source record: one row and one link per claim |
| [`project_context.md`](project_context.md) | The one-page brief and its honesty rules |
| [Quality, Speed and Consumption page](https://colorado-startups.github.io/fusion-canyon/) and [Process page](https://colorado-startups.github.io/fusion-canyon/process.html) | How the repo scores, built by [Git Crafter](https://github.com/SoulCraft-Org/git-crafter) |

## Help

| You want to | Go to |
|---|---|
| Fix a fact, add a site, or weigh in on the name | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Ask a question or share an idea | [Discussions](https://github.com/Colorado-Startups/fusion-canyon/discussions) |
| Report a security problem | [`SECURITY.md`](SECURITY.md) |

## License

Use anything here for any purpose, with no permission and no credit needed.

| What | Terms |
|---|---|
| Content: prose, graphics and data | [CC0 1.0](LICENSE), a public domain dedication |
| Code | `CC0-1.0 OR 0BSD`, your choice: [CC0 1.0](LICENSE) or [0BSD](LICENSES/0BSD.txt) |

0BSD is offered for code because it is OSI approved and needs no notice.

### Exceptions

These terms cover only work Colorado Startups owns.
Third-party material keeps its own terms.

| Item | Where | Terms |
|---|---|---|
| Linked pages and the names of companies, universities and agencies | `02_substance/`, `03_deliverables/` | Each belongs to its owner. The links and facts are listed for reference; CC0 does not cover the linked works |
| Files adapted from Git Crafter templates: `quality/`, `.github/`, `tools/voice_lint.py`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, `GOVERNANCE.md`, `MAINTAINERS.md`, `SECURITY.md`, `SUPPORT.md`, `CODE_OF_CONDUCT.md` | listed | [Apache-2.0](https://github.com/SoulCraft-Org/git-crafter/blob/main/LICENSE), from SoulCraft-Org/git-crafter |
| Brand v5.0.0-rc.3 social card and Fort Collins image (`fusion-canyon-social.jpg`, `fortcollins.jpg`, and `fusion.{mp4,webm}`) | `site/public/art/`, `site/public/media/` | Derived from photo by Charles Willgren ([CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)); crests and seal are CC0 1.0 |

The vision page loads Archivo and DM Mono from Google Fonts (SIL OFL 1.1) at view time; the repo holds no font files or images as of 2026-11-15.
Its map data, `03_deliverables/map/fusion_canyon_corridor.geojson`, is Colorado Startups' own work under CC0. Its pins come from the US Census Geocoder, USGS GNIS, EIA or the owner. Its boundary is traced from US Census TIGERweb road lines. The basemap tiles load at view time from OpenFreeMap (OpenMapTiles, OpenStreetMap) and terrain from Mapterhorn, each credited on the map.
Add a row here when a third-party file arrives.
