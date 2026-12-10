// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const DIST_DIR = resolve(import.meta.dirname, "../../dist");

function domOf(relPath: string): Document {
  const html = readFileSync(resolve(DIST_DIR, relPath), "utf8");
  return new DOMParser().parseFromString(html, "text/html");
}

describe("built HTML pages DOM", () => {
  it("renders visual-first homepage with Brand v5.0.0-rc.3 attributes, #3 of 6 badge, 4-way tally, and tagline", () => {
    const doc = domOf("index.html");
    expect(doc.documentElement.getAttribute("data-region")).toBe("fusion-canyon");
    const text = doc.body.textContent ?? "";
    expect(text).toContain("Build for fusion.");
    expect(text).toContain("#3 of 6");
    expect(text).toContain("Fort Collins, Loveland, Windsor");
    expect(text).toContain("Greeley and Evans are out.");
    expect(text).toContain("113 sq mi");
    expect(doc.querySelector("video source[src='/media/fusion.mp4']")).not.toBeNull();
  });

  it("renders /ai/ with 7+ AI apps including Antigravity serverUrl and agy CLI", () => {
    const doc = domOf("ai/index.html");
    const text = doc.body.textContent ?? "";
    for (const app of ["Claude", "Claude Code", "OpenCode", "Devin Desktop", "Zed Desktop", "Goose Desktop", "Copilot Desktop", "Antigravity"]) {
      expect(text).toContain(app);
    }
    expect(text).toContain("agy mcp add --type http fusion-canyon https://fusioncanyon.co/mcp");
    expect(text).toContain("~/.gemini/config/mcp_config.json");
    expect(text).toContain('"serverUrl": "https://fusioncanyon.co/mcp"');
  });

  it("renders /map/, /directory/, /fusion/, /sources/, /about/", () => {
    const mapDoc = domOf("map/index.html");
    expect(mapDoc.querySelector("[data-live-press]")).not.toBeNull();
    expect(mapDoc.querySelectorAll("#sites tbody tr").length).toBe(13);

    const dirDoc = domOf("directory/index.html");
    expect(dirDoc.body.textContent).toContain("Add your organisation");

    const fusionDoc = domOf("fusion/index.html");
    expect(fusionDoc.body.textContent).toContain("No laser fusion machine anywhere puts electricity onto a commercial grid today.");
    expect(fusionDoc.body.textContent).toContain("864,000");

    const sourcesDoc = domOf("sources/index.html");
    expect(sourcesDoc.body.textContent).toContain("/data/facts.json");

    const aboutDoc = domOf("about/index.html");
    expect(aboutDoc.body.textContent).toContain("Colorado Startups and Colorado Compute");
  });
});
