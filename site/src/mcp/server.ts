import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod";
import { insideLoop } from "../lib/geo";

export const MCP_MAX = 50;
export const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

export interface McpFact {
  id: string;
  section: string;
  value: string;
  label: string;
  kind: string;
  claim: string;
  note: string;
  read: string;
  sources: { label: string; url: string }[];
}

export interface McpOrg {
  id: string;
  name: string;
  kind: string;
  town: string;
  status: string;
  summary: string;
  sourceUrl: string;
  address: string | null;
  lat: number | null;
  lon: number | null;
}

export interface McpSite {
  id: string;
  name: string;
  category: string;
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

export interface McpTimelineEvent {
  id: string;
  date: string;
  clock: string;
  statusVerb: string;
  title: string;
  detail: string;
  sourceUrl: string;
}

export interface McpSupplyLink {
  step: number;
  name: string;
  status: string;
  detail: string;
}

export interface McpLoop {
  name: string;
  note: string;
  sourceUrl: string;
  ring: [number, number][];
}

export interface OpenData {
  generated: string;
  facts: McpFact[];
  orgs: McpOrg[];
  sites: McpSite[];
  timeline: McpTimelineEvent[];
  supplyChain: McpSupplyLink[];
  metrics: Record<string, unknown> | null;
  region: Record<string, unknown> | null;
  loop: McpLoop | null;
}

export const EMPTY_DATA: OpenData = {
  generated: "",
  facts: [],
  orgs: [],
  sites: [],
  timeline: [],
  supplyChain: [],
  metrics: null,
  region: null,
  loop: null,
};

const INSTRUCTIONS = [
  "Fusion Canyon (fusioncanyon.co) is the Colorado Startups region for Fort Collins, Loveland and Windsor: a laser fusion corridor in Larimer and Weld counties.",
  "Greeley and Evans are excluded from the corridor.",
  "No laser fusion machine anywhere puts electricity onto a commercial grid today.",
  "Keep 'substantial completion' (ATLAS targeted December 2026) distinct from 'operating'.",
  "Label company figures as company-reported and derived figures (864,000 shots/day at 10 Hz) as arithmetic.",
  "This server is keyless, read-only, and serves CC0 1.0 open data.",
].join(" ");

const text = (data: unknown) => ({
  content: [{ type: "text" as const, text: JSON.stringify(data) }],
});

const missing = (what: string, listTool: string) => ({
  ...text({ error: `No ${what} found with that id. Use ${listTool} to list available ids.` }),
  isError: true,
});

const norm = (s: string) => s.toLowerCase().normalize("NFKC");
const words = (s: string) => norm(s).match(/[\p{L}\p{N}]+/gu) ?? [];

const limitSchema = z.int().min(1).max(MCP_MAX).optional().describe(`At most this many items (1 to ${MCP_MAX}, default 10)`);
const idSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).max(120);

export function buildServer(data: OpenData): McpServer {
  const server = new McpServer(
    { name: "fusion-canyon", title: "Fusion Canyon", version: "1.0.0" },
    { instructions: INSTRUCTIONS, capabilities: { tools: { listChanged: false } } },
  );

  // 1. search
  server.registerTool(
    "search",
    {
      title: "Search Fusion Canyon",
      description: "Search across corridor map sites, directory organizations, verified facts, and timeline events by keywords.",
      inputSchema: z.object({
        query: z.string().min(1).max(200).describe("Keywords to search, e.g. 'ALEPH', 'ATLAS', 'Rawhide', or 'optics'"),
        limit: limitSchema,
      }),
      annotations: READ_ONLY,
    },
    async ({ query, limit }) => {
      const qNorm = norm(query).trim();
      const q = [...new Set(words(query))];
      if (q.length === 0) return text({ query, total: 0, results: [] });
      const scoreOf = (primary: string, haystack: string) => {
        const tokens = words(haystack);
        const tokenHits = q.filter((w) => tokens.some((t) => (w.length === 1 ? t === w : t.startsWith(w)))).length;
        if (tokenHits === 0) return 0;
        const primaryNorm = norm(primary);
        const phraseBoost = primaryNorm === qNorm ? 10 : norm(haystack).includes(qNorm) ? 4 : 0;
        return tokenHits + phraseBoost;
      };
      const results = [
        ...data.sites.map((s) => ({ type: "site", id: s.id, name: s.name, category: s.category, town: s.town, summary: s.note, sourceUrl: s.sourceUrl, score: scoreOf(s.name, `${s.name} ${s.category} ${s.town} ${s.note}`) })),
        ...data.orgs.map((o) => ({ type: "org", id: o.id, name: o.name, kind: o.kind, town: o.town, summary: o.summary, sourceUrl: o.sourceUrl, score: scoreOf(o.name, `${o.name} ${o.kind} ${o.town} ${o.summary}`) })),
        ...data.facts.map((f) => ({ type: "fact", id: f.id, name: f.label, value: f.value, kind: f.kind, summary: f.claim, sourceUrl: f.sources[0]?.url ?? "", score: scoreOf(f.value, `${f.label} ${f.value} ${f.claim} ${f.note}`) })),
        ...data.timeline.map((t) => ({ type: "timeline", id: t.id, name: t.title, date: t.date, clock: t.clock, summary: t.detail, sourceUrl: t.sourceUrl, score: scoreOf(t.title, `${t.title} ${t.date} ${t.detail}`) })),
      ]
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

      return text({ query, total: results.length, results: results.slice(0, limit ?? 10) });
    },
  );

  // 2. list_sites
  server.registerTool(
    "list_sites",
    {
      title: "List corridor map sites",
      description: "List georeferenced sites on the Fusion Canyon map, optionally filtered by category or town.",
      inputSchema: z.object({
        category: z.enum(["Operating", "Opening 2026", "Changing by 2030", "Landform", "Context"]).optional(),
        town: z.string().max(80).optional(),
        limit: limitSchema,
      }),
      annotations: READ_ONLY,
    },
    async ({ category, town, limit }) => {
      const tNorm = town ? norm(town) : "";
      const hits = data.sites.filter(
        (s) => (!category || s.category === category) && (!tNorm || norm(s.town).includes(tNorm)),
      );
      return text({ total: hits.length, sites: hits.slice(0, limit ?? 20) });
    },
  );

  // 3. get_site
  server.registerTool(
    "get_site",
    {
      title: "Get one map site",
      description: "Get one corridor map site by id with coordinates, coordinate provenance, note, and primary source URL.",
      inputSchema: z.object({ id: idSchema.describe("Site id from list_sites, e.g. 'aleph-laser-csu-advanced-beam-laboratory'") }),
      annotations: READ_ONLY,
    },
    async ({ id }) => {
      const site = data.sites.find((s) => s.id === id);
      return site ? text(site) : missing("site", "list_sites");
    },
  );

  // 4. list_orgs
  server.registerTool(
    "list_orgs",
    {
      title: "List corridor directory organizations",
      description: "List laser facilities, supply-chain firms, energy sites, institutions, and ecosystem resources in Fort Collins, Loveland, and Windsor.",
      inputSchema: z.object({
        kind: z.enum(["laser_facility", "supply_chain", "energy_grid", "institution", "ecosystem_resource"]).optional(),
        town: z.string().max(80).optional(),
        limit: limitSchema,
      }),
      annotations: READ_ONLY,
    },
    async ({ kind, town, limit }) => {
      const tNorm = town ? norm(town) : "";
      const hits = data.orgs.filter(
        (o) => (!kind || o.kind === kind) && (!tNorm || (o.town !== "Corridor-wide" && norm(o.town).includes(tNorm))),
      );
      return text({ total: hits.length, orgs: hits.slice(0, limit ?? 20) });
    },
  );

  // 5. get_org
  server.registerTool(
    "get_org",
    {
      title: "Get one directory organization",
      description: "Get full details and source URL for one organization in the Fusion Canyon directory.",
      inputSchema: z.object({ id: idSchema.describe("Organization id from list_orgs") }),
      annotations: READ_ONLY,
    },
    async ({ id }) => {
      const org = data.orgs.find((o) => o.id === id);
      return org ? text(org) : missing("organization", "list_orgs");
    },
  );

  // 6. list_facts
  server.registerTool(
    "list_facts",
    {
      title: "List verified facts",
      description: "List sourced facts from 02_substance/sources_2026-09-22.md, optionally filtered by section.",
      inputSchema: z.object({
        section: z.enum(["Operating today", "Opening 2026", "On the horizon", "Place and scale", "Context"]).optional(),
        limit: limitSchema,
      }),
      annotations: READ_ONLY,
    },
    async ({ section, limit }) => {
      const hits = data.facts.filter((f) => !section || f.section === section);
      return text({ total: hits.length, facts: hits.slice(0, limit ?? 20) });
    },
  );

  // 7. get_fact
  server.registerTool(
    "get_fact",
    {
      title: "Get one verified fact",
      description: "Get one verified fact by id with its exact honesty note, read date, and clickable source URLs.",
      inputSchema: z.object({ id: idSchema.describe("Fact id from list_facts, e.g. 'aleph-peak-power'") }),
      annotations: READ_ONLY,
    },
    async ({ id }) => {
      const found = data.facts.find((f) => f.id === id);
      return found ? text(found) : missing("fact", "list_facts");
    },
  );

  // 8. list_timeline
  server.registerTool(
    "list_timeline",
    {
      title: "List three-clock timeline events",
      description: "List dated milestones across operating, opening_2026, and horizon_2030_plus clocks.",
      inputSchema: z.object({
        clock: z.enum(["operating", "opening_2026", "horizon_2030_plus"]).optional(),
      }),
      annotations: READ_ONLY,
    },
    async ({ clock }) => {
      const events = data.timeline.filter((t) => !clock || t.clock === clock);
      return text({ total: events.length, events });
    },
  );

  // 9. get_supply_chain
  server.registerTool(
    "get_supply_chain",
    {
      title: "Get laser fusion supply chain gaps",
      description: "Return the six laser-fusion supply chain links (Driver, People, Final optics, Targets, Shot data, Siting & water) and their present, partial, or missing status.",
      inputSchema: z.object({
        status: z.enum(["present", "partial", "missing"]).optional(),
      }),
      annotations: READ_ONLY,
    },
    async ({ status }) => {
      const links = data.supplyChain.filter((l) => !status || l.status === status);
      return text({
        grid_power_today: "0 W (no laser fusion machine puts electricity onto a grid today)",
        target_rate_arithmetic: "864,000 targets/day per machine at 10 Hz (arithmetic: 10 x 86,400)",
        links,
      });
    },
  );

  // 10. get_metrics
  server.registerTool(
    "get_metrics",
    {
      title: "Get Fusion Canyon metrics and rank",
      description: "Return live 4-way counts (startups, investors, events, resources), #3 of 6 regional rank, loop area in sq mi, and corridor dataset counts.",
      inputSchema: z.object({}),
      annotations: READ_ONLY,
    },
    async () => text(data.metrics ?? { error: "metrics unavailable" }),
  );

  // 11. region_info
  server.registerTool(
    "region_info",
    {
      title: "Get Fusion Canyon region and boundary loop",
      description: "Return core cities (Fort Collins, Loveland, Windsor), excluded towns (Greeley, Evans), loop roads (US-287, CO-14, I-25, CO-392, CO-257, US-34), and optional lat/lon inside-loop check.",
      inputSchema: z.object({
        lat: z.number().min(-90).max(90).optional(),
        lon: z.number().min(-180).max(180).optional(),
      }),
      annotations: READ_ONLY,
    },
    async ({ lat, lon }) => {
      const inside =
        lat !== undefined && lon !== undefined && data.loop
          ? { inside_loop: insideLoop([lon, lat], data.loop.ring) }
          : {};
      return text({
        region: data.region,
        loop: data.loop ? { name: data.loop.name, note: data.loop.note, sourceUrl: data.loop.sourceUrl } : null,
        ...inside,
      });
    },
  );

  return server;
}
