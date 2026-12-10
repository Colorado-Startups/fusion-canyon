// Clean /media/* byte-range handler for iPhone/Safari and desktop video playback.

export interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

const MIME_BY_EXT: Record<string, string> = {
  mp4: "video/mp4",
  webm: "video/webm",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

function mimeTypeFor(pathname: string): string {
  const ext = pathname.split(".").pop()?.toLowerCase() ?? "";
  return MIME_BY_EXT[ext] ?? "application/octet-stream";
}

function parseRange(header: string, size: number): { start: number; end: number } | "invalid" {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match) return "invalid";
  const [, rawStart, rawEnd] = match;
  if (!rawStart && !rawEnd) return "invalid";

  if (!rawStart) {
    const suffix = Number(rawEnd);
    if (!Number.isFinite(suffix) || suffix <= 0) return "invalid";
    const start = Math.max(0, size - suffix);
    return { start, end: size - 1 };
  }

  const start = Number(rawStart);
  const end = rawEnd ? Math.min(Number(rawEnd), size - 1) : size - 1;
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= size || end < start) {
    return "invalid";
  }
  return { start, end };
}

export async function handleMedia(
  request: Request,
  assets: AssetsBinding | undefined,
  applyHeaders: (res: Response, cacheControl?: string) => Response,
): Promise<Response> {
  if (request.method === "OPTIONS") {
    return applyHeaders(
      new Response(null, {
        status: 204,
        headers: { Allow: "GET, HEAD, OPTIONS" },
      }),
      "public, max-age=3600",
    );
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return applyHeaders(
      new Response("Method not allowed.", { status: 405, headers: { Allow: "GET, HEAD, OPTIONS" } }),
      "no-store",
    );
  }

  const url = new URL(request.url);
  let decodedPath: string;
  try {
    decodedPath = decodeURIComponent(url.pathname);
  } catch {
    return applyHeaders(new Response("Not found.", { status: 404 }), "no-store");
  }
  if (
    decodedPath.includes("..") ||
    decodedPath.includes("\\") ||
    decodedPath.includes("\0") ||
    !/^\/media\/[a-z0-9._-]+$/i.test(decodedPath)
  ) {
    return applyHeaders(new Response("Not found.", { status: 404 }), "no-store");
  }
  if (!assets) {
    return applyHeaders(new Response("Media assets unavailable.", { status: 503 }), "no-store");
  }

  // Fetch the underlying static asset cleanly without letting ASSETS do partial rewriting before we control headers.
  const assetReq = new Request(new URL(decodedPath, url.origin), { method: "GET" });
  const assetRes = await assets.fetch(assetReq);
  if (!assetRes.ok) {
    return applyHeaders(new Response("Media not found.", { status: assetRes.status === 404 ? 404 : 502 }), "no-store");
  }

  const bytes = new Uint8Array(await assetRes.arrayBuffer());
  const total = bytes.byteLength;
  const contentType = assetRes.headers.get("Content-Type") || mimeTypeFor(decodedPath);
  const rangeHeader = request.headers.get("Range");

  if (!rangeHeader) {
    return applyHeaders(
      new Response(request.method === "HEAD" ? null : bytes, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Content-Length": String(total),
          "Accept-Ranges": "bytes",
        },
      }),
      "public, max-age=3600",
    );
  }

  const parsed = parseRange(rangeHeader, total);
  if (parsed === "invalid" || total === 0) {
    return applyHeaders(
      new Response(null, {
        status: 416,
        headers: {
          "Content-Range": `bytes */${total}`,
          "Accept-Ranges": "bytes",
        },
      }),
      "no-store",
    );
  }

  const { start, end } = parsed;
  const slice = bytes.subarray(start, end + 1);
  return applyHeaders(
    new Response(request.method === "HEAD" ? null : slice, {
      status: 206,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(slice.byteLength),
        "Content-Range": `bytes ${start}-${end}/${total}`,
        "Accept-Ranges": "bytes",
      },
    }),
    "public, max-age=3600",
  );
}
