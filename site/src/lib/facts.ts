export type FactSection =
  | "Operating today"
  | "Opening 2026"
  | "On the horizon"
  | "Place and scale"
  | "Context";

export type FactKind =
  | "measured"
  | "reported"
  | "company-reported"
  | "arithmetic"
  | "absence"
  | "approximate";

export interface FactSource {
  label: string;
  url: string;
}

export interface Fact {
  id: string;
  section: FactSection;
  value: string;
  label: string;
  kind: FactKind;
  claim: string;
  note: string;
  read: string;
  sources: FactSource[];
}

export const FACTS: readonly Fact[] = [
  {
    id: "aleph-peak-power",
    section: "Operating today",
    value: "0.85 PW",
    label: "ALEPH peak power",
    kind: "reported",
    claim: "ALEPH is a 0.85 PW, 800 nm Ti:sapphire laser at CSU's Advanced Beam Laboratory, with a 30 fs pulse and focused intensity of 6.5x10^21 W/cm^2.",
    note: "Operating today. Open to outside researchers through LaserNetUS; burst-mode repetition up to 3.3 Hz.",
    read: "2026-11-12",
    sources: [
      { label: "LaserNetUS, ABL", url: "https://lasernetus.org/facilities/abl" },
      { label: "CSU, ALEPH", url: "https://lasers.colostate.edu/aleph/" },
    ],
  },
  {
    id: "aleph-pulse-fs",
    section: "Operating today",
    value: "30 fs",
    label: "ALEPH pulse duration (800 nm)",
    kind: "reported",
    claim: "ALEPH delivers up to 26 J in a 30 fs pulse at 800 nm (frequency-doubled 400 nm mode is up to 10 J at 45 fs).",
    note: "Corrected 2026-11-12 to distinguish the 800 nm 30 fs fundamental mode from the 400 nm 45 fs mode.",
    read: "2026-11-12",
    sources: [
      { label: "LaserNetUS, ABL", url: "https://lasernetus.org/facilities/abl" },
      { label: "CSU, ALEPH", url: "https://lasers.colostate.edu/aleph/" },
    ],
  },
  {
    id: "aleph-burst-hz",
    section: "Operating today",
    value: "3.3 Hz",
    label: "ALEPH burst-mode shot rate",
    kind: "reported",
    claim: "ALEPH fires in burst-mode repetition up to 3.3 Hz (3.3 shots per second).",
    note: "LaserNetUS facility listing.",
    read: "2026-11-12",
    sources: [{ label: "LaserNetUS, ABL", url: "https://lasernetus.org/facilities/abl" }],
  },
  {
    id: "rise-hub-award",
    section: "Operating today",
    value: "$16M",
    label: "DOE RISE hub (4 years)",
    kind: "reported",
    claim: "RISE hub, $16M over four years, co-led by CSU and SLAC, announced December 2023 as one of three hubs in DOE's $42M IFE award.",
    note: "Funded by the U.S. Department of Energy.",
    read: "2026-11-12",
    sources: [
      { label: "DOE IFE hubs", url: "https://www.energy.gov/articles/doe-announces-42-million-inertial-fusion-energy-hubs" },
      { label: "CSU Engineering", url: "https://engr.source.colostate.edu/csu-to-lead-doe-funded-multi-institution-hub-to-advance-laser-driven-fusion-energy/" },
    ],
  },
  {
    id: "marvel-funding",
    section: "Operating today",
    value: "EUR 385M",
    label: "Marvel Fusion funding (company-reported)",
    kind: "company-reported",
    claim: "Marvel Fusion, founded 2019 in Munich with Fort Collins operations, reports EUR 385M in private equity (EUR 170M) and public funding (EUR 215M).",
    note: "Company-reported across Munich and Fort Collins.",
    read: "2026-11-12",
    sources: [{ label: "Marvel Fusion, About us", url: "https://www.marvelfusion.com/about-us" }],
  },
  {
    id: "marvel-staff",
    section: "Operating today",
    value: "120+",
    label: "Marvel Fusion staff (company-reported)",
    kind: "company-reported",
    claim: "Marvel Fusion reports 120+ people across Munich and Fort Collins.",
    note: "Company-reported; updated 2026-11-12 from roughly 75.",
    read: "2026-11-12",
    sources: [{ label: "Marvel Fusion, About us", url: "https://www.marvelfusion.com/about-us" }],
  },
  {
    id: "atlas-cost",
    section: "Opening 2026",
    value: "$160M",
    label: "ATLAS facility partnership",
    kind: "reported",
    claim: "ATLAS is a $160M CSU and Marvel Fusion public-private partnership on the Foothills Campus; topped out May 2026 with substantial completion targeted December 2026.",
    note: "Substantial completion targeted December 2026, not operating. October 2024 groundbreaking stated $150M; May and November 2026 releases state $160M.",
    read: "2026-11-12",
    sources: [
      { label: "CSU topping out (May 2026)", url: "https://source.colostate.edu/csu-tops-out-one-of-worlds-most-advanced-laser-research-facilities-on-track-for-2026-completion/" },
      { label: "Marvel Fusion (Nov 2026)", url: "https://www.marvelfusion.com/newsroom/marvel-fusion-wins-second-us-department-of-energy-infuse-award" },
      { label: "McCarthy construction", url: "https://www.mccarthy.com/insights/csu-breaks-ground-on-advanced-technology-lasers-for-applications-and-science-atlas" },
    ],
  },
  {
    id: "atlas-shot-rate",
    section: "Opening 2026",
    value: "10 Hz",
    label: "ATLAS target shot rate",
    kind: "reported",
    claim: "ATLAS is planned to house at least three multi-petawatt laser systems targeting ten shots per second (10 Hz); one is an ALEPH upgrade and two are planned from Marvel Fusion.",
    note: "Substantial completion targeted December 2026.",
    read: "2026-11-12",
    sources: [
      { label: "CSU topping out", url: "https://source.colostate.edu/csu-tops-out-one-of-worlds-most-advanced-laser-research-facilities-on-track-for-2026-completion/" },
      { label: "Marvel Fusion PPP", url: "https://www.marvelfusion.com/newsroom/marvel-fusion-and-colorado-state-university-enter-public-private-partnership" },
    ],
  },
  {
    id: "atlas-structure",
    section: "Opening 2026",
    value: "590 tons",
    label: "ATLAS structural steel",
    kind: "reported",
    claim: "ATLAS construction includes 590 tons of structural steel and 7,355 cubic yards of concrete.",
    note: "CSU May 2026 topping-out release.",
    read: "2026-11-12",
    sources: [
      { label: "CSU topping out", url: "https://source.colostate.edu/csu-tops-out-one-of-worlds-most-advanced-laser-research-facilities-on-track-for-2026-completion/" },
    ],
  },
  {
    id: "colorado-siemens-loi",
    section: "Opening 2026",
    value: "June 2026",
    label: "Colorado, Marvel, Siemens LOI",
    kind: "reported",
    claim: "Colorado, Marvel Fusion, and Siemens Energy signed a letter of intent in June 2026 covering R&D, RISE and VEGA hub links, supply chain, and talent.",
    note: "Followed by Colorado Fusion Week in July 2026.",
    read: "2026-11-12",
    sources: [
      { label: "Office of the Governor", url: "https://governorsoffice.colorado.gov/governor/news/governor-polis-celebrates-colorado-fusion-week-highlights-colorados-leadership-fusion-energy" },
      { label: "Marvel Fusion LOI", url: "https://www.marvelfusion.com/newsroom/marvel-fusion-the-state-of-colorado-and-siemens-energy-sign-letter-of-intent" },
    ],
  },
  {
    id: "grid-power-today",
    section: "On the horizon",
    value: "0 W",
    label: "Laser fusion power on a grid today",
    kind: "absence",
    claim: "No laser fusion machine anywhere puts electricity onto a commercial grid today.",
    note: "Stated as an absence; anchors the entire site.",
    read: "2026-11-12",
    sources: [{ label: "Source record (checked 2026-11-12)", url: "https://github.com/Colorado-Startups/fusion-canyon/blob/main/02_substance/sources_2026-09-22.md" }],
  },
  {
    id: "shots-per-day",
    section: "On the horizon",
    value: "864,000",
    label: "Shots per day at 10 Hz (arithmetic)",
    kind: "arithmetic",
    claim: "864,000 shots per day per machine at 10 Hz.",
    note: "Arithmetic (10 x 86,400 seconds per day), not a vendor claim.",
    read: "2026-11-12",
    sources: [{ label: "Source record (arithmetic)", url: "https://github.com/Colorado-Startups/fusion-canyon/blob/main/02_substance/sources_2026-09-22.md" }],
  },
  {
    id: "pulse-ratio-years",
    section: "On the horizon",
    value: "~1 million yr",
    label: "1 s scaled vs 30 fs pulse (arithmetic)",
    kind: "arithmetic",
    claim: "If a 30 femtosecond pulse lasted one second, one second would be about 1.06 million years.",
    note: "Arithmetic (1 s / 30 fs = 3.33x10^13), not a vendor claim.",
    read: "2026-11-12",
    sources: [{ label: "Source record (arithmetic)", url: "https://github.com/Colorado-Startups/fusion-canyon/blob/main/02_substance/sources_2026-09-22.md" }],
  },
  {
    id: "rawhide-capacity",
    section: "On the horizon",
    value: "280 MW",
    label: "Rawhide Unit 1 retiring by 2030",
    kind: "reported",
    claim: "Rawhide Unit 1, a 280 MW net coal unit about 25 miles north of Fort Collins near Wellington, retires from coal generation by 2030 under Platte River Power Authority's 100% noncarbon policy.",
    note: "Unit 1 represents over half of PRPA generation; transmission interconnection, water, and crew stay.",
    read: "2026-11-12",
    sources: [
      { label: "PRPA retirement release", url: "https://prpa.org/news-releases/platte-river-to-retire-rawhide-unit-1-by-2030/" },
      { label: "PRPA Rawhide station", url: "https://prpa.org/generation/rawhide-energy-station/" },
    ],
  },
  {
    id: "aleph-vs-rawhide",
    section: "On the horizon",
    value: "~3,000,000x",
    label: "ALEPH peak vs Rawhide Unit 1 (arithmetic)",
    kind: "arithmetic",
    claim: "ALEPH's 0.85 PW peak power is about 3.04 million times Rawhide Unit 1's 280 MW net capacity, for 30 femtoseconds.",
    note: "Arithmetic (0.85 PW / 280 MW = 3.04 million), not continuous energy.",
    read: "2026-11-12",
    sources: [{ label: "Source record (arithmetic)", url: "https://github.com/Colorado-Startups/fusion-canyon/blob/main/02_substance/sources_2026-09-22.md" }],
  },
  {
    id: "fort-collins-elev",
    section: "Place and scale",
    value: "5,003 ft",
    label: "Fort Collins elevation",
    kind: "measured",
    claim: "Fort Collins sits at 5,003 ft on the open plain (USGS GNIS 204673); Cameron Pass sits at 10,276 ft (GNIS 177252); Poudre Canyon mouth is 5,220 ft (USGS streamgage 06752000).",
    note: "The corridor is named for the canyon and built on the plain.",
    read: "2026-11-12",
    sources: [
      { label: "USGS streamgage 06752000", url: "https://waterservices.usgs.gov/nwis/site/?format=rdb&sites=06752000&siteOutput=expanded" },
      { label: "USFS Cameron Pass", url: "https://www.fs.usda.gov/r02/arp/recreation/cameron-pass-winter-recreation" },
    ],
  },
  {
    id: "core-population",
    section: "Place and scale",
    value: "387,699",
    label: "Core cities 2020 Census population",
    kind: "measured",
    claim: "Core cities 2020 Census population totals 387,699 (Fort Collins 169,810; Loveland 76,378; Windsor 32,716; Greeley 108,795). Core plus six nearby towns (Timnath, Wellington, Berthoud, Johnstown, Evans, Estes Park) totals 460,937.",
    note: "Greeley added to core and Evans kept nearby per 2026-12-11 owner boundary decision. Fort Collins, Loveland, Windsor, and five nearby towns read 2026-11-16 from Census PL 94-171 (P1_001N); Greeley (108,795) and Evans (22,165) verified 2026-12-11 from US Census TIGERweb 2020 layer 25 (POP100).",
    read: "2026-12-11",
    sources: [
      { label: "U.S. Census 2020 PL 94-171", url: "https://data.census.gov/table?q=P1&y=2020&d=DEC%20Redistricting%20Data%20%28PL%2094-171%29&g=0400000US08$1600000" },
      { label: "U.S. Census TIGERweb 2020 Places (POP100)", url: "https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Places_CouSub_ConCity_SubMCD/MapServer/25" },
    ],
  },
  {
    id: "photon-mountain-dist",
    section: "Place and scale",
    value: "~50 mi",
    label: "Distance south to Photon Mountain",
    kind: "approximate",
    claim: "Fort Collins sits about 50 miles north of the Photon Mountain core along Interstate 25.",
    note: "Approximate map distance along I-25.",
    read: "2026-11-12",
    sources: [{ label: "Source record", url: "https://github.com/Colorado-Startups/fusion-canyon/blob/main/02_substance/sources_2026-09-22.md" }],
  },
  {
    id: "xcimer-denver-context",
    section: "Context",
    value: "74,000 sq ft",
    label: "Xcimer Phoenix laser bay (Denver)",
    kind: "reported",
    claim: "Xcimer Energy operates its Phoenix laser system in a 74,000 sq ft Denver facility as of June 2026; DOE approved Athena preconceptual design in June 2026.",
    note: "Context site in Denver, outside the Northern Colorado corridor loop.",
    read: "2026-11-12",
    sources: [
      { label: "Xcimer Energy", url: "https://xcimer.energy/news/xcimer-energy-announces-the-start-of-operations-for-phoenix-a-prototype-system-for-industrial-scale-laser-fusion-architecture/" },
    ],
  },
];

const BY_ID = new Map(FACTS.map((f) => [f.id, f]));

export function fact(id: string): Fact {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`Unknown fact id: ${id}`);
  return found;
}

export interface SupplyLink {
  step: number;
  name: string;
  status: "present" | "partial" | "missing";
  detail: string;
}

export const SUPPLY_CHAIN: readonly SupplyLink[] = [
  { step: 1, name: "Driver", status: "present", detail: "ALEPH (0.85 PW operating) and ATLAS (three multi-PW systems, substantial completion targeted Dec 2026)." },
  { step: 2, name: "People", status: "present", detail: "CSU laser researchers, DOE RISE hub, Fort Collins engineering shops, and Marvel Fusion US staff." },
  { step: 3, name: "Final optics", status: "partial", detail: "Front Range precision optics and thin-film coating firms (including KRI, Intlvac, Shanghai Optics); large-aperture damage resistance at 10 Hz remains open." },
  { step: 4, name: "Targets", status: "missing", detail: "864,000 targets per day per machine at 10 Hz; nobody manufactures fusion targets at that rate today." },
  { step: 5, name: "Shot data & diagnostics", status: "missing", detail: "Real-time 10 Hz shot diagnostics, target tracking, and closed-loop beam control." },
  { step: 6, name: "Siting & water", status: "missing", detail: "Permitting, cooling water, and grid interconnection planning ahead of the 2030s and 2040s." },
];

export interface TimelineEvent {
  id: string;
  date: string;
  clock: "operating" | "opening_2026" | "horizon_2030_plus";
  statusVerb: "funded" | "broke_ground" | "topped_out" | "signed" | "completion_targeted" | "coal_retires" | "speculative";
  title: string;
  detail: string;
  sourceUrl: string;
}

export const TIMELINE: readonly TimelineEvent[] = [
  {
    id: "rise-2023",
    date: "2023-12",
    clock: "operating",
    statusVerb: "funded",
    title: "DOE RISE hub announced",
    detail: "$16M over four years, co-led by CSU and SLAC.",
    sourceUrl: "https://www.energy.gov/articles/doe-announces-42-million-inertial-fusion-energy-hubs",
  },
  {
    id: "atlas-groundbreaking-2024",
    date: "2024-10",
    clock: "operating",
    statusVerb: "broke_ground",
    title: "ATLAS broke ground at CSU Foothills Campus",
    detail: "CSU and Marvel Fusion public-private laser facility.",
    sourceUrl: "https://source.colostate.edu/csu-marvel-fusion-groundbreaking-laser-facility/",
  },
  {
    id: "atlas-topped-out-2026",
    date: "2026-05",
    clock: "operating",
    statusVerb: "topped_out",
    title: "ATLAS topped out",
    detail: "590 tons structural steel, 7,355 cu yd concrete, $160M project.",
    sourceUrl: "https://source.colostate.edu/csu-tops-out-one-of-worlds-most-advanced-laser-research-facilities-on-track-for-2026-completion/",
  },
  {
    id: "colorado-loi-2026",
    date: "2026-06",
    clock: "operating",
    statusVerb: "signed",
    title: "Colorado, Marvel Fusion, and Siemens Energy letter of intent",
    detail: "Signed June 2026 on R&D, RISE/VEGA hubs, supply chain, and talent.",
    sourceUrl: "https://governorsoffice.colorado.gov/governor/news/governor-polis-celebrates-colorado-fusion-week-highlights-colorados-leadership-fusion-energy",
  },
  {
    id: "atlas-completion-2026",
    date: "2026-12",
    clock: "opening_2026",
    statusVerb: "completion_targeted",
    title: "ATLAS substantial completion targeted",
    detail: "Three multi-petawatt lasers targeting 10 Hz repetition; substantial completion, not yet operating.",
    sourceUrl: "https://source.colostate.edu/csu-tops-out-one-of-worlds-most-advanced-laser-research-facilities-on-track-for-2026-completion/",
  },
  {
    id: "rawhide-retirement-2030",
    date: "2030",
    clock: "horizon_2030_plus",
    statusVerb: "coal_retires",
    title: "Rawhide Unit 1 retires coal generation",
    detail: "280 MW net coal unit near Wellington exits by 2030; interconnection, water, and crew remain.",
    sourceUrl: "https://prpa.org/news-releases/platte-river-to-retire-rawhide-unit-1-by-2030/",
  },
  {
    id: "first-grid-plant-2040s",
    date: "2040s",
    clock: "horizon_2030_plus",
    statusVerb: "speculative",
    title: "First commercial laser fusion grid power (horizon)",
    detail: "No laser fusion machine puts electricity on a grid today.",
    sourceUrl: "https://github.com/Colorado-Startups/fusion-canyon/blob/main/02_substance/sources_2026-09-22.md",
  },
];

export const HONESTY_RULES: readonly string[] = [
  "No laser fusion machine anywhere puts power on a grid today.",
  "Substantial completion never becomes operating.",
  "Company figures (such as Marvel Fusion headcount and funding) are labeled company-reported.",
  "No unattributed superlatives (leads, first, world class) without a primary source.",
  "No dollar figure for the Northern Colorado fusion economy, because none exists.",
  "Derived figures (864,000 shots/day, ~1 million year pulse ratio, 3,000,000x peak ratio) are labeled as arithmetic.",
];

export const DELIBERATELY_NOT_CLAIMED: readonly string[] = [
  "Fuel cycle specifics for Marvel Fusion targets (not verified to a primary source).",
  "CSU total enrollment or unverified employer headcounts.",
  "Any aggregate dollar size for the Northern Colorado fusion economy.",
];

export interface FourQuestion {
  n: number;
  question: string;
  answer: string;
  sources: FactSource[];
}

export const FOUR_QUESTIONS: readonly FourQuestion[] = [
  {
    n: 1,
    question: "Which laser facilities operate in the corridor today, and how powerful are they?",
    answer:
      "ALEPH at Colorado State University's Advanced Beam Laboratory on the Foothills Campus operates today at 0.85 PW peak power (800 nm Ti:sapphire, 30 fs pulse, up to 26 J, burst-mode up to 3.3 Hz), open to outside researchers via LaserNetUS.",
    sources: [
      { label: "LaserNetUS, ABL", url: "https://lasernetus.org/facilities/abl" },
      { label: "CSU, ALEPH", url: "https://lasers.colostate.edu/aleph/" },
    ],
  },
  {
    n: 2,
    question: "What opens next, and when?",
    answer:
      "The $160M ATLAS facility on CSU's Foothills Campus (a CSU and Marvel Fusion partnership) topped out in May 2026 and targets substantial completion in December 2026, with at least three multi-petawatt laser systems targeting 10 Hz.",
    sources: [
      { label: "CSU topping out", url: "https://source.colostate.edu/csu-tops-out-one-of-worlds-most-advanced-laser-research-facilities-on-track-for-2026-completion/" },
      { label: "Marvel Fusion", url: "https://www.marvelfusion.com/newsroom/marvel-fusion-wins-second-us-department-of-energy-infuse-award" },
    ],
  },
  {
    n: 3,
    question: "Does any laser fusion machine put power on a grid today?",
    answer:
      "No. No laser fusion machine anywhere puts electricity onto a commercial grid today. Building to 10 Hz commercial operation requires closing supply-chain gaps including 864,000 targets per day per machine (arithmetic: 10 x 86,400).",
    sources: [
      { label: "Fusion Canyon source record", url: "https://github.com/Colorado-Startups/fusion-canyon/blob/main/02_substance/sources_2026-09-22.md" },
    ],
  },
  {
    n: 4,
    question: "How do Fusion Canyon and Photon Mountain fit together?",
    answer:
      "They sit roughly 50 miles apart along I-25 as sister Colorado Startups and Colorado Compute corridors: Photon Mountain (Boulder, Golden, Arvada, Denver) builds computing with light, while Fusion Canyon (Fort Collins, Loveland, Windsor, Greeley) builds the high-power lasers and future power systems.",
    sources: [
      { label: "Colorado Startups", url: "https://coloradostartups.org/regions/fusion-canyon/" },
      { label: "Photon Mountain", url: "https://photonmountain.co" },
    ],
  },
];
