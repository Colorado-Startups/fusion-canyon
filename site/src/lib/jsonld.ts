import { buildCatalog, LICENSE, SITE } from "./data";
import { FOUR_QUESTIONS } from "./facts";
import { CORE_CITIES } from "./regions";

export type Node = Record<string, unknown>;

export const TAGLINE = "Build for fusion.";
export const DESCRIPTION =
  "Fusion Canyon is the Colorado Startups region for Fort Collins, Loveland, Windsor, and Greeley: a laser fusion corridor in Larimer and Weld counties. Named for the canyon, built on the plain.";
export const ORG_ID = `${SITE}/#org`;
export const WEBSITE_ID = `${SITE}/#website`;
export const PLACE_ID = `${SITE}/#region`;

const abs = (path: string) => new URL(path, SITE).href;

const BUILT_BY: Node[] = [
  { "@type": "Organization", name: "Colorado Startups", url: "https://coloradostartups.org" },
  { "@type": "Organization", name: "Colorado Compute", url: "https://coloradoai.us" },
];

export function siteGraph(): Node[] {
  return [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "Fusion Canyon",
      url: abs("/"),
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
      creator: BUILT_BY,
      license: LICENSE,
    },
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Fusion Canyon",
      url: abs("/"),
      description: DESCRIPTION,
      slogan: TAGLINE,
      logo: abs("/art/crest-512.png"),
      image: abs("/art/fusion-canyon-social.jpg"),
      areaServed: { "@id": PLACE_ID },
      sameAs: ["https://github.com/Colorado-Startups/fusion-canyon"],
    },
    {
      "@type": "Place",
      "@id": PLACE_ID,
      name: "Fusion Canyon corridor",
      description: DESCRIPTION,
      address: { "@type": "PostalAddress", addressRegion: "CO", addressCountry: "US" },
      containsPlace: CORE_CITIES.map((name) => ({ "@type": "City", name })),
    },
  ];
}

export function dataCatalogNode(): Node {
  const { "@context": _ctx, ...cat } = buildCatalog();
  return {
    ...cat,
    "@id": abs("/data/#catalog"),
    publisher: { "@id": ORG_ID },
    dataset: cat.dataset.map((d) => ({
      ...d,
      creator: { "@id": ORG_ID },
      spatialCoverage: { "@id": PLACE_ID },
      includedInDataCatalog: { "@id": abs("/data/#catalog") },
    })),
  };
}

export function faqNode(): Node {
  return {
    "@type": "FAQPage",
    mainEntity: FOUR_QUESTIONS.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${q.answer} Sources: ${q.sources.map((s) => `${s.label} (${s.url})`).join("; ")}`,
      },
    })),
  };
}

export const serializeGraph = (nodes: Node[]): string =>
  JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replaceAll("<", "\\u003c");
