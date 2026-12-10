import type { APIRoute } from "astro";

export function securityTxt(now = new Date()): string {
  const expires = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 364));
  return [
    "Contact: https://github.com/Colorado-Startups/fusion-canyon/security/advisories/new",
    `Expires: ${expires.toISOString()}`,
    "Preferred-Languages: en",
    "Canonical: https://fusioncanyon.co/.well-known/security.txt",
    "",
  ].join("\n");
}

export const GET: APIRoute = () =>
  new Response(securityTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
