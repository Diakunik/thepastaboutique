import fs from "node:fs";
import path from "node:path";

export function loadFinderParts() {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", "finder.html"), "utf8");
  const styles = [...raw.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const scripts = [...raw.matchAll(/<script(?![^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1])
    .join("\n");
  const html = raw
    .replace(/<style>[\s\S]*?<\/style>/g, "")
    .replace(/<script(?![^>]*type="application\/ld\+json")[^>]*>[\s\S]*?<\/script>/g, "")
    .trim();
  return { styles, scripts, html };
}
