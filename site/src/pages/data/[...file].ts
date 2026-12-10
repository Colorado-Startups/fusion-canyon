import type { APIRoute } from "astro";
import { buildDataFiles, mediaType } from "../../lib/data";

const files = buildDataFiles();

export const getStaticPaths = () =>
  [...files.keys()].map((file) => ({ params: { file } }));

export const GET: APIRoute = ({ params }) => {
  const name = params.file;
  const body = name ? files.get(name) : undefined;
  if (!name || !body) return new Response("Not found.", { status: 404 });
  return new Response(body, { headers: { "Content-Type": mediaType(name) } });
};
