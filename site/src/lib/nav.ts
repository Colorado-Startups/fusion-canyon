export type NavLink = { href: string; label: string };

export const NAV: readonly NavLink[] = [
  { href: "/map/", label: "Map" },
  { href: "/directory/", label: "Directory" },
  { href: "/fusion/", label: "Fusion" },
  { href: "/sources/", label: "Sources" },
  { href: "/ai/", label: "AI & MCP" },
  { href: "/about/", label: "About" },
];

const PAGES = Object.keys(import.meta.glob("../pages/**/*.astro"));

export function pageExists(href: string, pages: readonly string[] = PAGES): boolean {
  const path = href.replace(/^\/|\/$/g, "");
  const files = path ? [`../pages/${path}.astro`, `../pages/${path}/index.astro`] : ["../pages/index.astro"];
  return files.some((f) => pages.includes(f));
}

export function liveLinks(pages: readonly string[] = PAGES): NavLink[] {
  return NAV.filter((link) => pageExists(link.href, pages));
}
