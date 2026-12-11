import rawGeoJsonText from "../../../03_deliverables/map/fusion_canyon_corridor.geojson?raw";
export { insideLoop } from "./geo";
import { DROPPED_TOWNS } from "./regions";

const rawGeoJson = JSON.parse(rawGeoJsonText) as {
  type: string;
  name?: string;
  license?: string;
  features: Array<{
    type: string;
    properties: Record<string, unknown>;
    geometry: { type: string; coordinates: any };
  }>;
};

export type SiteCategory = "Operating" | "Opening 2026" | "Changing by 2030" | "Landform" | "Context";

export interface CorridorSite {
  id: string;
  name: string;
  category: SiteCategory;
  town: string;
  note: string;
  sourceUrl: string;
  address: string | null;
  coordSource: string;
  coordDetail: string;
  lat: number;
  lon: number;
  far: boolean;
}

export interface CorridorBoundary {
  name: string;
  note: string;
  sourceUrl: string;
  coordSource: string;
  coordDetail: string;
  ring: [number, number][];
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const DROPPED_RE = DROPPED_TOWNS.length > 0 ? new RegExp(`\\b(${DROPPED_TOWNS.join("|")})\\b`, "i") : null;

export function loadCorridorGeoJson() {
  return rawGeoJson;
}

export function corridorSites(): CorridorSite[] {
  const features = (rawGeoJson as { features: any[] }).features ?? [];
  return features
    .filter((f) => f.geometry?.type === "Point")
    .map((f) => {
      const p = f.properties;
      const [lon, lat] = f.geometry.coordinates as [number, number];
      if (DROPPED_RE?.test(String(p.town ?? ""))) {
        throw new Error(`Corridor site lists dropped town: ${p.town}`);
      }
      return {
        id: slugify(p.name),
        name: String(p.name),
        category: p.category as SiteCategory,
        town: String(p.town),
        note: String(p.note),
        sourceUrl: String(p.source_url),
        address: p.address ? String(p.address) : null,
        coordSource: String(p.coord_source),
        coordDetail: String(p.coord_detail),
        lat,
        lon,
        far: Boolean(p.far),
      };
    });
}

export function corridorBoundary(): CorridorBoundary {
  const features = (rawGeoJson as { features: any[] }).features ?? [];
  const poly = features.find((f) => f.geometry?.type === "Polygon");
  if (!poly) throw new Error("fusion_canyon_corridor.geojson missing boundary Polygon");
  return {
    name: String(poly.properties.name),
    note: String(poly.properties.note),
    sourceUrl: String(poly.properties.source_url),
    coordSource: String(poly.properties.coord_source),
    coordDetail: String(poly.properties.coord_detail),
    ring: poly.geometry.coordinates[0] as [number, number][],
  };
}

