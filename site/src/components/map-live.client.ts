import cssUrl from "maplibre-gl/dist/maplibre-gl.css?url";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";

const BASE_STYLE = "https://tiles.openfreemap.org/styles/positron";
const TERRAIN_TILES = ["https://tiles.mapterhorn.com/{z}/{x}/{y}.webp"];
const CAT_COLORS: Record<string, string> = {
  Operating: "#067272",
  "Opening 2026": "#9A4901",
  "Changing by 2030": "#C3002F",
  Landform: "#0568A4",
  Context: "#384C8F",
};

function ensureStylesheet(doc: Document, href: string): Promise<void> {
  const existing = doc.head.querySelector<HTMLLinkElement>(`link[rel="stylesheet"][href="${href}"]`);
  if (existing?.sheet) return Promise.resolve();
  existing?.remove();
  return new Promise((resolve, reject) => {
    const link = Object.assign(doc.createElement("link"), { rel: "stylesheet", href });
    link.addEventListener("load", () => resolve());
    link.addEventListener("error", () => reject(new Error(`Failed to load ${href}`)));
    doc.head.append(link);
  });
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function openLiveMap(doc: Document): Promise<void> {
  const container = doc.querySelector<HTMLElement>("[data-live-map]");
  const status = doc.querySelector<HTMLElement>("[data-live-status]");
  const fitBtn = doc.querySelector<HTMLButtonElement>("[data-live-fit]");
  const terrainBtn = doc.querySelector<HTMLButtonElement>("[data-live-terrain]");
  if (!container || !status || container.dataset.state) return;

  const say = (msg: string) => {
    status.textContent = msg;
  };

  if (!doc.createElement("canvas").getContext("webgl2")) {
    say("WebGL2 is unavailable in this browser; the schematic SVG and site list below carry the same data.");
    return;
  }

  container.dataset.state = "loading";
  say("Loading MapLibre and corridor GeoJSON...");

  try {
    const [maplibre, , geoRes] = await Promise.all([
      import("maplibre-gl"),
      ensureStylesheet(doc, cssUrl),
      fetch("/data/map.geojson"),
    ]);
    if (!geoRes.ok) throw new Error(`/data/map.geojson HTTP ${geoRes.status}`);
    const geojson = await geoRes.json();

    maplibre.setWorkerUrl(workerUrl);
    container.hidden = false;

    const poly = geojson.features.find((f: any) => f.geometry?.type === "Polygon");
    const ring: [number, number][] = poly ? poly.geometry.coordinates[0] : [[-105.08, 40.40], [-104.87, 40.59]];
    const bounds = new maplibre.LngLatBounds(ring[0], ring[0]);
    for (const pt of ring) bounds.extend(pt);

    const map = new maplibre.Map({
      container,
      style: BASE_STYLE,
      bounds,
      fitBoundsOptions: { padding: 36 },
      maxPitch: 75,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibre.NavigationControl({ visualizePitch: true }), "top-left");
    map.addControl(new maplibre.ScaleControl({ unit: "imperial" }), "bottom-left");

    map.on("load", () => {
      container.dataset.state = "open";
      say("Live map loaded. Click any site pin for its verified source.");

      map.addSource("fc-corridor", { type: "geojson", data: geojson });
      map.addSource("fc-terrain", {
        type: "raster-dem",
        tiles: TERRAIN_TILES,
        encoding: "terrarium",
        tileSize: 512,
        maxzoom: 12,
        attribution: "<a href='https://mapterhorn.com/attribution'>Mapterhorn</a>",
      });

      map.addLayer({
        id: "fc-boundary-fill",
        type: "fill",
        source: "fc-corridor",
        filter: ["==", ["geometry-type"], "Polygon"],
        paint: { "fill-color": "#FF9B5A", "fill-opacity": 0.18 },
      });

      map.addLayer({
        id: "fc-boundary-line",
        type: "line",
        source: "fc-corridor",
        filter: ["==", ["geometry-type"], "Polygon"],
        paint: { "line-color": "#001970", "line-width": 3 },
      });

      map.addLayer({
        id: "fc-sites",
        type: "circle",
        source: "fc-corridor",
        filter: ["==", ["geometry-type"], "Point"],
        paint: {
          "circle-radius": 7,
          "circle-stroke-width": 2,
          "circle-stroke-color": "#FFFFFF",
          "circle-color": [
            "match",
            ["get", "category"],
            "Operating", CAT_COLORS.Operating,
            "Opening 2026", CAT_COLORS["Opening 2026"],
            "Changing by 2030", CAT_COLORS["Changing by 2030"],
            "Landform", CAT_COLORS.Landform,
            CAT_COLORS.Context,
          ],
        },
      });

      map.on("click", "fc-sites", (e) => {
        const feat = e.features?.[0];
        if (!feat || feat.geometry.type !== "Point") return;
        const p = feat.properties ?? {};
        const coords = feat.geometry.coordinates as [number, number];
        const html = `
          <div style="color:#001970;font-size:14px;max-width:260px;">
            <div style="font-size:11px;text-transform:uppercase;color:#9A4901;font-weight:700;">${escapeHtml(String(p.category ?? ""))}</div>
            <strong>${escapeHtml(String(p.name ?? ""))}</strong>
            <div style="font-size:12px;color:#384C8F;margin-bottom:6px;">${escapeHtml(String(p.town ?? ""))}</div>
            <p style="margin:0 0 8px;">${escapeHtml(String(p.note ?? ""))}</p>
            <a href="${escapeHtml(String(p.source_url ?? "#"))}" target="_blank" rel="noopener">Source</a>
          </div>
        `;
        new maplibre.Popup().setLngLat(coords).setHTML(html).addTo(map);
      });

      map.on("mouseenter", "fc-sites", () => {
        map.getCanvas().style.cursor = "pointer";
      });
      map.on("mouseleave", "fc-sites", () => {
        map.getCanvas().style.cursor = "";
      });

      if (fitBtn) {
        fitBtn.hidden = false;
        fitBtn.addEventListener("click", () => map.fitBounds(bounds, { padding: 36 }));
      }
      if (terrainBtn) {
        terrainBtn.hidden = false;
        terrainBtn.addEventListener("click", () => {
          const next = terrainBtn.getAttribute("aria-pressed") !== "true";
          terrainBtn.setAttribute("aria-pressed", String(next));
          if (next) {
            map.setTerrain({ source: "fc-terrain", exaggeration: 1.5 });
            map.easeTo({ pitch: 52 });
          } else {
            map.setTerrain(null);
            map.easeTo({ pitch: 0 });
          }
        });
      }
    });
  } catch (err) {
    console.error("live map failed:", err);
    container.hidden = true;
    delete container.dataset.state;
    say("Map tiles failed to load; use the schematic SVG and site table below.");
  }
}
