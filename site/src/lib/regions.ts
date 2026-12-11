import rawRegions from "../../../data/cs-regions.json" with { type: "json" };

export const REGION_ID = "fusion-canyon";
export const CORE_CITIES = ["Fort Collins", "Loveland", "Windsor", "Greeley"] as const;
export const DROPPED_TOWNS = [] as const;
const DROPPED_SET = new Set<string>(DROPPED_TOWNS);

export interface CsRegionCounts {
  startups: number;
  investors: number;
  events: number;
  resources: number;
}

export interface CsRegionActivity {
  score: number;
  rank: number;
  totalRegions: number;
  formula: string;
  asOf: string;
}

export interface CsRegionGeography {
  areaSqMi: number;
  spanMi: number;
  vsSiliconValley: number;
  roads: string[];
}

export interface CsRegionEntry {
  id: string;
  name: string;
  summary: string;
  url: string;
  cities: string[];
  nearby?: string[];
  resources: string[];
  siteUrl?: string;
  repoUrl?: string;
  boardUrl?: string;
  mcpUrl?: string;
  counts: CsRegionCounts;
  activity: CsRegionActivity;
  geography?: CsRegionGeography;
}

export const SILICON_VALLEY_LOOP_SQ_MI = 95;

export function loadAllRegions(): CsRegionEntry[] {
  const list = Array.isArray(rawRegions) ? (rawRegions as CsRegionEntry[]) : [];
  return [...list].sort((a, b) => a.activity.rank - b.activity.rank);
}

export function loadFusionCanyonRegion(): {
  id: string;
  name: string;
  summary: string;
  cities: readonly string[];
  nearby: string[];
  droppedTowns: readonly string[];
  counts: CsRegionCounts;
  activity: CsRegionActivity;
  geography: CsRegionGeography;
  resourceSlugs: string[];
  siteUrl: string;
  repoUrl: string;
  boardUrl: string;
  mcpUrl: string;
} {
  const regions = loadAllRegions();
  const fc = regions.find((r) => r.id === REGION_ID);
  if (!fc) throw new Error(`data/cs-regions.json is missing ${REGION_ID}`);
  const nearby = (fc.nearby ?? []).filter((t) => !DROPPED_SET.has(t));
  const geography: CsRegionGeography = fc.geography ?? {
    areaSqMi: 98,
    spanMi: 24.9,
    vsSiliconValley: 1.03,
    roads: ["US-287", "CO-14", "I-25", "CO-392", "CO-257", "US-34 Bus", "US-85", "US-34"],
  };
  return {
    id: fc.id,
    name: fc.name,
    summary: fc.summary,
    cities: CORE_CITIES,
    nearby,
    droppedTowns: DROPPED_TOWNS,
    counts: fc.counts,
    activity: fc.activity,
    geography,
    resourceSlugs: fc.resources ?? [],
    siteUrl: fc.siteUrl ?? "https://fusioncanyon.co",
    repoUrl: fc.repoUrl ?? "https://github.com/Colorado-Startups/fusion-canyon",
    boardUrl: fc.boardUrl ?? "https://github.com/orgs/Colorado-Startups/projects/8",
    mcpUrl: fc.mcpUrl ?? "https://fusioncanyon.co/mcp",
  };
}
