import type { APIRoute } from "astro";
import { buildTwins } from "../lib/twins";

export function llmsFullTxt(): string {
  return [...buildTwins().values()].join("\n---\n\n");
}

export const GET: APIRoute = () =>
  new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
