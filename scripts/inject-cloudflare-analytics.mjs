import fs from "node:fs";
import path from "node:path";

const SNIPPET =
  "<!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{\"token\": \"33d62ec127fd4b4ca32d52695fe35f24\"}'></script><!-- End Cloudflare Web Analytics -->";

const outDir = path.join(process.cwd(), "out");

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) inject(full);
  }
}

function inject(file) {
  const html = fs.readFileSync(file, "utf8");
  if (html.includes("static.cloudflareinsights.com/beacon.min.js")) {
    throw new Error(`Cloudflare beacon already present in ${file}`);
  }
  const idx = html.lastIndexOf("</body>");
  if (idx === -1) {
    throw new Error(`No </body> in ${file}`);
  }
  fs.writeFileSync(file, html.slice(0, idx) + SNIPPET + html.slice(idx));
}

walk(outDir);
console.log("Injected Cloudflare Web Analytics beacon into HTML pages");
