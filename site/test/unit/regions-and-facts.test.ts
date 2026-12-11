import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { buildDataFiles } from "../../src/lib/data";
import { FACTS, fact, FOUR_QUESTIONS, SUPPLY_CHAIN, TIMELINE } from "../../src/lib/facts";
import { corridorBoundary, corridorSites, insideLoop } from "../../src/lib/map";
import { directoryOrgs } from "../../src/lib/orgs";
import { DROPPED_TOWNS, loadAllRegions, loadFusionCanyonRegion } from "../../src/lib/regions";

describe("regions and facts", () => {
  it("reads Fusion Canyon rank, 4-way counts, and geography dynamically from cs-regions.json", () => {
    const region = loadFusionCanyonRegion();
    const all = loadAllRegions();

    expect(all.length).toBe(6);
    expect(region.id).toBe("fusion-canyon");
    expect(region.cities).toEqual(["Fort Collins", "Loveland", "Windsor", "Greeley"]);
    expect(region.activity.rank).toBe(3);
    expect(region.activity.totalRegions).toBe(6);
    expect(region.geography.areaSqMi).toBeGreaterThan(0);
    expect(region.counts.startups).toBeGreaterThanOrEqual(0);
    expect(region.counts.investors).toBeGreaterThanOrEqual(0);
    expect(region.counts.events).toBeGreaterThanOrEqual(0);
    expect(region.counts.resources).toBeGreaterThan(0);

    for (const dropped of DROPPED_TOWNS) {
      expect(region.cities).not.toContain(dropped);
      expect(region.nearby).not.toContain(dropped);
    }
  });

  it("excludes dropped towns from map sites and directory orgs and formats ecosystem URLs", () => {
    const sites = corridorSites();
    const orgs = directoryOrgs();
    expect(sites.length).toBe(13);
    for (const dropped of DROPPED_TOWNS) {
      const re = new RegExp(`\\b${dropped}\\b`, "i");
      for (const s of sites) expect(re.test(s.town)).toBe(false);
      for (const o of orgs) expect(re.test(o.town)).toBe(false);
    }
    const eco = orgs.filter((o) => o.kind === "ecosystem_resource");
    expect(eco.length).toBeGreaterThan(0);
    for (const o of eco) {
      expect(o.town).toBe("Corridor-wide");
      expect(o.sourceUrl).toBe(`https://coloradostartups.org/ecosystem-canvas/?region=fusion-canyon#r-${o.id}`);
    }
  });

  it("checks point-in-polygon for the corridor loop", () => {
    const boundary = corridorBoundary();
    // Fort Collins Harmony/Ziegler inside the 98 sq mi loop
    expect(insideLoop([-105.02, 40.53], boundary.ring)).toBe(true);
    // Greeley inside the eastern US-34 Bus / US-85 / US-34 spur
    expect(insideLoop([-104.772887, 40.417205], boundary.ring)).toBe(true);
    // Denver (Xcimer) is far south outside the loop
    expect(insideLoop([-104.86843, 39.78257], boundary.ring)).toBe(false);
  });

  it("ensures every fact has sources, read date, and valid lookup", () => {
    expect(FACTS.length).toBeGreaterThanOrEqual(15);
    expect(SUPPLY_CHAIN.length).toBe(6);
    expect(TIMELINE.length).toBeGreaterThanOrEqual(6);
    expect(FOUR_QUESTIONS.length).toBe(4);
    for (const f of FACTS) {
      expect(fact(f.id).id).toBe(f.id);
      expect(f.read).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(f.sources.length).toBeGreaterThanOrEqual(1);
      for (const s of f.sources) {
        expect(s.url).toMatch(/^https:\/\//);
      }
    }
  });

  it("produces consistent SHA-256 hashes in /data/index.json", () => {
    const files = buildDataFiles();
    const manifest = JSON.parse(files.get("index.json")!);
    expect(manifest.files.length).toBe(files.size - 1);
    for (const entry of manifest.files) {
      const rel = String(entry.path).replace(/^\/data\//, "");
      const body = files.get(rel);
      expect(body).toBeDefined();
      const digest = createHash("sha256").update(body!).digest("hex");
      expect(entry.sha256).toBe(digest);
    }
  });
});
