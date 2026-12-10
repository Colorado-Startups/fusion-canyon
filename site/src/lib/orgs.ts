import { corridorSites } from "./map";
import { loadFusionCanyonRegion } from "./regions";

export type OrgKind = "laser_facility" | "supply_chain" | "energy_grid" | "institution" | "ecosystem_resource";

export interface DirectoryOrg {
  id: string;
  name: string;
  kind: OrgKind;
  town: string;
  status: string;
  summary: string;
  sourceUrl: string;
  address: string | null;
  lat: number | null;
  lon: number | null;
}

const SITE_KIND_MAP: Record<string, OrgKind> = {
  "aleph-laser-csu-advanced-beam-laboratory": "laser_facility",
  "atlas-facility-csu-foothills-campus": "laser_facility",
  "advanced-energy-fort-collins-site": "supply_chain",
  "woodward-global-headquarters": "supply_chain",
  "broadcom-fort-collins": "supply_chain",
  "rawhide-energy-station": "energy_grid",
  "colorado-state-university-main-campus": "institution",
  "kaufman-robinson-kri": "supply_chain",
  "intlvac-thin-film-corporation": "supply_chain",
  "shanghai-optics-midwest-office": "supply_chain",
  "xcimer-energy": "laser_facility",
};

const EXTRA_ORGS: DirectoryOrg[] = [
  {
    id: "marvel-fusion-fort-collins",
    name: "Marvel Fusion (US operations)",
    kind: "laser_facility",
    town: "Fort Collins",
    status: "Operating (company-reported)",
    summary: "Munich-based laser fusion company with Fort Collins operations partnering with CSU on the $160M ATLAS facility. Company reports 120+ staff and EUR 385M raised globally.",
    sourceUrl: "https://www.marvelfusion.com/about-us",
    address: null,
    lat: null,
    lon: null,
  },
  {
    id: "doe-rise-hub",
    name: "RISE Inertial Fusion Energy Hub (CSU & SLAC)",
    kind: "institution",
    town: "Fort Collins",
    status: "Operating",
    summary: "$16M over four years DOE-funded multi-institution inertial fusion energy hub co-led by Colorado State University and SLAC National Accelerator Laboratory.",
    sourceUrl: "https://www.energy.gov/articles/doe-announces-42-million-inertial-fusion-energy-hubs",
    address: "900 Oval Drive, Fort Collins, CO 80521",
    lat: 40.57737,
    lon: -105.0807,
  },
];

const slugToTitle = (slug: string) =>
  slug
    .split("-")
    .map((w) => (w === "csu" || w === "cpa" || w === "llc" || w === "microvc" ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");

export function directoryOrgs(): DirectoryOrg[] {
  const siteOrgs: DirectoryOrg[] = corridorSites()
    .filter((s) => s.category !== "Landform")
    .map((s) => ({
      id: s.id,
      name: s.name,
      kind: SITE_KIND_MAP[s.id] ?? "supply_chain",
      town: s.town,
      status: s.far ? `${s.category} (Denver context)` : s.category,
      summary: s.note,
      sourceUrl: s.sourceUrl,
      address: s.address,
      lat: s.lat,
      lon: s.lon,
    }));

  const region = loadFusionCanyonRegion();
  const seen = new Set([...siteOrgs.map((o) => o.id), ...EXTRA_ORGS.map((o) => o.id)]);
  const ecosystemOrgs: DirectoryOrg[] = region.resourceSlugs
    .filter((slug) => !seen.has(slug))
    .map((slug) => ({
      id: slug,
      name: slugToTitle(slug),
      kind: "ecosystem_resource",
      town: "Corridor (Fort Collins / Loveland / Windsor)",
      status: "Listed on coloradostartups.org",
      summary: "Colorado Startups corridor directory resource.",
      sourceUrl: `https://coloradostartups.org/regions/fusion-canyon/#${slug}`,
      address: null,
      lat: null,
      lon: null,
    }));

  return [...siteOrgs, ...EXTRA_ORGS, ...ecosystemOrgs];
}
