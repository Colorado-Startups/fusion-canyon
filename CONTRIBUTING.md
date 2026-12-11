# Contributing

Thank you for helping. Every contribution follows the workflow below, and AI agents handle routine checks and reviews.

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFF2E8","primaryTextColor":"#001970","primaryBorderColor":"#001970","lineColor":"#001970","textColor":"#001970"}}}%%
flowchart LR
  I["Idea in Discussions"] --> A["Issue"] --> F["Fork and branch"] --> PR["Pull request"]
  PR --> C["CI checks"] --> R["AI review"]
  R --> M{"Paths"}
  M -->|content| S["Squash merge"]
  M -->|code or rules| B["Rebuilt with credit"]
```

## 1. Start

| Need | Action |
|---|---|
| Propose a feature or idea | Open a [Discussion in Ideas](https://github.com/Colorado-Startups/fusion-canyon/discussions/categories/ideas) |
| Report a wrong fact or bug | Open an issue with the bug form |
| Report a security vulnerability | Use [`SECURITY.md`](SECURITY.md); never a public issue |
| Pick up an open fix | Browse [`good first issue`](https://github.com/Colorado-Startups/fusion-canyon/labels/good%20first%20issue) or [Issues](https://github.com/Colorado-Startups/fusion-canyon/issues) |

## What helps most

| Work | Target files |
|---|---|
| Source or correct a verified fact with a primary link | [`02_substance/sources_2026-09-22.md`](02_substance/sources_2026-09-22.md), [`site/src/lib/facts.ts`](site/src/lib/facts.ts) |
| Add a corridor site with a `source_url` from US Census Geocoder, USGS, or the owner (never OpenStreetMap) | [`03_deliverables/map/fusion_canyon_corridor.geojson`](03_deliverables/map/fusion_canyon_corridor.geojson) |
| Weigh in on positioning, the tagline `"Build for fusion."`, and the mark | [Discussions, Ideas](https://github.com/Colorado-Startups/fusion-canyon/discussions/categories/ideas) |

## 2. Check locally

```bash
git clone https://github.com/<you>/fusion-canyon
cd fusion-canyon
python3 -I tools/voice_lint.py $(git ls-files '*.md')
npm run check && npm run build && npm test
```

## 3. Rules & license

| Rule | Why |
|---|---|
| One change per pull request | Small PRs review fast |
| Attribute every figure in its sentence or row | Pages state only what sources say |
| No em dashes or spaced en dashes | CI and `voice_lint.py` block them |
| Sign off commits (`git commit -s`) | Required by the DCO check |
| No secrets or personal contact data | The repository is public |
| Disclose AI assistance | Reviewers check AI-written changes with care |

Content is [CC0 1.0](LICENSE); code is `CC0-1.0 OR 0BSD`. By contributing you offer your change on those terms.

## 4. Review and merge

| Pull request paths | Merge path |
|---|---|
| Content and data in `02_substance/` and `03_deliverables/map/` | Reviewed by an AI agent and squash-merged after checks pass |
| Any other path (`site/`, `.github/`, `tools/`, `quality/`, `AGENTS.md`, `CLAUDE.md`, health docs) | Orchestrator rebuilds with `Co-authored-by` credit or a maintainer reviews |

Agents never approve a pull request. Fork workflows wait for maintainer approval and receive no secrets.
