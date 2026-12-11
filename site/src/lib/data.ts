import { createHash } from "node:crypto";
import { FACTS, FOUR_QUESTIONS, HONESTY_RULES, SUPPLY_CHAIN, TIMELINE } from "./facts";
import { corridorBoundary, corridorSites, loadCorridorGeoJson } from "./map";
import { directoryOrgs } from "./orgs";
import { loadAllRegions, loadFusionCanyonRegion, SILICON_VALLEY_LOOP_SQ_MI } from "./regions";

export const SITE = "https://fusioncanyon.co";
export const LICENSE = "https://creativecommons.org/publicdomain/zero/1.0/";
export const GENERATED_DATE = "2026-12-11";

const json = (v: unknown) => `${JSON.stringify(v, null, 2)}\n`;
const csvCell = (v: string) => (/[",\r\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);

export function mediaType(path: string): string {
  const ext = path.split(".").pop();
  if (ext === "csv") return "text/csv";
  if (ext === "geojson") return "application/geo+json";
  return "application/json";
}

export function buildMetrics() {
  const region = loadFusionCanyonRegion();
  const orgs = directoryOrgs();
  const sites = corridorSites();
  const allRegions = loadAllRegions();

  const tally = (keys: string[]) =>
    Object.fromEntries(keys.map((k) => [k, orgs.filter((o) => o.kind === k).length]));

  return {
    generated: GENERATED_DATE,
    license: LICENSE,
    region: {
      id: region.id,
      name: region.name,
      cities: region.cities,
      nearby: region.nearby,
      dropped_towns: region.droppedTowns,
      counts: region.counts,
      activity: region.activity,
      geography: {
        ...region.geography,
        siliconValleySqMi: SILICON_VALLEY_LOOP_SQ_MI,
      },
      all_regions: allRegions.map((r) => ({
        id: r.id,
        name: r.name,
        rank: r.activity.rank,
        score: r.activity.score,
        counts: r.counts,
      })),
    },
    corridor: {
      facts_total: FACTS.length,
      sites_total: sites.length,
      orgs_total: orgs.length,
      orgs_by_kind: tally([
        "laser_facility",
        "supply_chain",
        "energy_grid",
        "institution",
        "ecosystem_resource",
      ]),
      timeline_events: TIMELINE.length,
      supply_chain_links: SUPPLY_CHAIN.length,
    },
  };
}

export function buildCatalog() {
  const datasets = [
    {
      name: "Fusion Canyon verified facts",
      paths: ["facts.json"],
      description: "Verified laser fusion, energy, and corridor facts from 02_substance/sources_2026-09-22.md, each with source links and honesty notes.",
    },
    {
      name: "Fusion Canyon corridor directory",
      paths: ["orgs.json", "orgs.csv", "orgs.geojson"],
      description: "Corridor facilities, supply-chain companies, institutions, and Colorado Startups directory resources across Fort Collins, Loveland, Windsor, and Greeley.",
    },
    {
      name: "Fusion Canyon timeline and supply chain",
      paths: ["timeline.json", "supply-chain.json"],
      description: "Three-clock timeline events and the six-link laser fusion supply chain gap analysis.",
    },
    {
      name: "Fusion Canyon region metrics and map",
      paths: ["metrics.json", "region.json", "map.geojson"],
      description: "Live 4-way counts, #3 of 6 activity rank, road-loop area, and the 13-site corridor GeoJSON layer.",
    },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "DataCatalog",
    name: "Fusion Canyon open data",
    description: "Open data behind fusioncanyon.co under CC0 1.0.",
    url: `${SITE}/data/catalog.json`,
    license: LICENSE,
    dateModified: GENERATED_DATE,
    dataset: datasets.map((d) => ({
      "@type": "Dataset",
      name: d.name,
      description: d.description,
      url: `${SITE}/data/${d.paths[0]}`,
      license: LICENSE,
      isAccessibleForFree: true,
      dateModified: GENERATED_DATE,
      distribution: d.paths.map((p) => ({
        "@type": "DataDownload",
        contentUrl: `${SITE}/data/${p}`,
        encodingFormat: mediaType(p),
      })),
    })),
  };
}

export function buildDataFiles(): Map<string, string> {
  const region = loadFusionCanyonRegion();
  const boundary = corridorBoundary();
  const orgs = directoryOrgs();
  const geoOrgs = orgs.filter((o) => o.lat !== null && o.lon !== null);
  const csvRows = [
    ["id", "name", "kind", "town", "status", "address", "lat", "lon", "source_url"],
    ...orgs.map((o) => [
      o.id,
      o.name,
      o.kind,
      o.town,
      o.status,
      o.address ?? "",
      o.lat === null ? "" : String(o.lat),
      o.lon === null ? "" : String(o.lon),
      o.sourceUrl,
    ]),
  ];

  const files = new Map<string, string>([
    ["facts.json", json({ generated: GENERATED_DATE, license: LICENSE, honesty_rules: HONESTY_RULES, facts: FACTS, four_questions: FOUR_QUESTIONS })],
    ["orgs.json", json({ generated: GENERATED_DATE, license: LICENSE, orgs })],
    ["orgs.csv", csvRows.map((r) => `${r.map(csvCell).join(",")}\r\n`).join("")],
    [
      "orgs.geojson",
      json({
        type: "FeatureCollection",
        license: LICENSE,
        features: geoOrgs.map((o) => ({
          type: "Feature",
          geometry: { type: "Point", coordinates: [o.lon, o.lat] },
          properties: { id: o.id, name: o.name, kind: o.kind, town: o.town, status: o.status, source_url: o.sourceUrl },
        })),
      }),
    ],
    ["timeline.json", json({ generated: GENERATED_DATE, license: LICENSE, events: TIMELINE })],
    ["supply-chain.json", json({ generated: GENERATED_DATE, license: LICENSE, links: SUPPLY_CHAIN })],
    ["region.json", json({ generated: GENERATED_DATE, license: LICENSE, ...region, boundary: { name: boundary.name, note: boundary.note, sourceUrl: boundary.sourceUrl } })],
    ["metrics.json", json(buildMetrics())],
    ["map.geojson", json(loadCorridorGeoJson())],
    ["catalog.json", json(buildCatalog())],
  ]);

  const manifest = {
    generated: GENERATED_DATE,
    license: LICENSE,
    files: [...files.entries()].map(([path, body]) => ({
      path: `/data/${path}`,
      mediaType: mediaType(path),
      sha256: createHash("sha256").update(body).digest("hex"),
    })),
  };
  files.set("index.json", json(manifest));
  return files;
}
