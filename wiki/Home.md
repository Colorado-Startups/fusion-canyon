<img src="https://raw.githubusercontent.com/Colorado-Startups/brand/v6.1.0/dist/crests/plasma-prairie-512.png" alt="Plasma Prairie crest" width="96">

# Plasma Prairie Wiki

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFF2E8","primaryTextColor":"#001970","primaryBorderColor":"#001970","lineColor":"#001970","textColor":"#001970"}}}%%
flowchart LR
  SRC["02_substance/ + site_spec.md<br/>plasma_prairie_corridor.geojson"] --> WEB["Colorado-Startups/website<br/>@cs/region"]
  MAP["03_deliverables/map/<br/>13-site GeoJSON"] --> PAGES["GitHub Pages<br/>/map/ + Quality"]
  WEB --> LIVE["plasma-prairie.coloradostartups.org<br/>+ /mcp"]
  LIVE --> FR["Colorado-Startups/fusion-reactor<br/>Project #66"]
```

[![Map of Plasma Prairie: eight-road loop covering 98 sq mi](https://coloradostartups.org/maps/plasma-prairie.svg)](https://plasma-prairie.coloradostartups.org/map/)

## Live KPIs

| Metric | Value | Source |
| --- | --- | --- |
| Live domain | [`plasma-prairie.coloradostartups.org`](https://plasma-prairie.coloradostartups.org) (`HTTP/2 200`, `/mcp`) | Cloudflare Worker (`fusion-canyon-site`) |
| Footprint and loop | `98 sq mi`, `1.03x` SV, `24.9 mi` span, `8` US Census roads | [`03_deliverables/map/plasma_prairie_corridor.geojson`](https://github.com/Colorado-Startups/plasma-prairie/blob/main/03_deliverables/map/plasma_prairie_corridor.geojson) |
| Core cities | Fort Collins, Loveland, Windsor, Greeley | [`coloradostartups.org/data/regions.json`](https://coloradostartups.org/data/regions.json) |
| Network | One of `7` Colorado Startups regions | [`coloradostartups.org/regions/plasma-prairie/`](https://coloradostartups.org/regions/plasma-prairie/) |
| Joint moonshot | [`Colorado-Startups/fusion-reactor`](https://github.com/Colorado-Startups/fusion-reactor) ([3D explorer](https://colorado-startups.github.io/fusion-reactor/), [Project #66](https://github.com/orgs/Colorado-Startups/projects/66)) | Live open-source repo |
| Brand & Hero Agents | [`brand@v6.1.0`](https://github.com/Colorado-Startups/brand/releases/tag/v6.1.0) (Decisions 147, 152, and 153); `#001970` Navy floor | [Brand guide](https://colorado-startups.github.io/brand/) |
| Project tracking | [Project #8](https://github.com/orgs/Colorado-Startups/projects/8) · [Issues](https://github.com/Colorado-Startups/plasma-prairie/issues) · [Discussions](https://github.com/Colorado-Startups/plasma-prairie/discussions) | Live trackers |

## How to edit this wiki

| Step | Detail |
| --- | --- |
| Source | Edit Markdown under [`wiki/`](https://github.com/Colorado-Startups/plasma-prairie/tree/main/wiki) via pull request |
| Publish | [`.github/workflows/wiki.yml`](https://github.com/Colorado-Startups/plasma-prairie/blob/main/.github/workflows/wiki.yml) mirrors `wiki/` on merge to `main` |
| Direct edits | Restricted to collaborators; PRs keep pages versioned and linted |

## Canonical docs

- [`README.md`](https://github.com/Colorado-Startups/plasma-prairie#readme)
- [`00_project_system/site_spec.md`](https://github.com/Colorado-Startups/plasma-prairie/blob/main/00_project_system/site_spec.md)
- [`00_project_system/tasks.md`](https://github.com/Colorado-Startups/plasma-prairie/blob/main/00_project_system/tasks.md)
- [`02_substance/sources_2026-09-22.md`](https://github.com/Colorado-Startups/plasma-prairie/blob/main/02_substance/sources_2026-09-22.md)
- [`CONTRIBUTING.md`](https://github.com/Colorado-Startups/plasma-prairie/blob/main/CONTRIBUTING.md)
