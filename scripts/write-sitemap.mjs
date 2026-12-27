import fs from "node:fs";
import path from "node:path";

const SITE = "https://thepastaboutique.com";
const routes = [
  "/",
  "/finder/",
  "/comparisons/",
  "/about/",
  "/editorial-standards/",
  "/affiliate-disclosure/",
  "/privacy-policy/",
  "/cookie-policy/",
  "/contact/",
  "/category/pasta/",
  "/category/knives/",
  "/category/ovens/",
  "/category/boards/",
  "/category/care/",
  "/articles/best-pasta-machines-for-home-cooks/",
  "/articles/marcato-atlas-150-vs-imperia/",
  "/articles/best-kitchenaid-pasta-attachments/",
  "/articles/best-kitchen-knives-for-italian-cooking/",
  "/articles/best-japanese-chef-knives/",
  "/articles/german-vs-french-vs-japanese-chef-knives/",
  "/articles/best-home-pizza-ovens/",
  "/articles/ooni-vs-gozney-pizza-oven/",
  "/articles/best-countertop-convection-ovens/",
  "/articles/best-built-in-kitchen-ovens/",
  "/articles/best-cutting-boards-for-knives/",
  "/articles/best-wooden-pasta-boards-spianatoia/",
  "/articles/how-to-clean-and-maintain-a-pasta-machine/",
  "/articles/how-to-care-for-and-season-a-wooden-cutting-board/",
  "/articles/how-to-sharpen-and-care-for-japanese-kitchen-knives/",
  "/articles/how-to-season-and-clean-a-home-pizza-oven/",
  "/articles/marcato-atlas-150-vs-kitchenaid-pasta-attachment/",
  "/articles/zwilling-pro-vs-wusthof-classic/",
  "/articles/victorinox-fibrox-vs-wusthof-classic/",
  "/articles/end-grain-vs-edge-grain-cutting-board/",
  "/articles/pasta-board-or-pasta-machine/",
  "/articles/best-chitarra-pasta-cutter/",
  "/articles/best-corzetti-stamp/",
  "/articles/marcato-atlas-150-vs-atlas-180/",
  "/articles/best-gnocchi-board-garganelli/",
  "/articles/wusthof-classic-vs-classic-ikon/",
  "/articles/best-ravioli-mold/",
  "/articles/best-pasta-cutter-wheel/",
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${SITE}${route === "/" ? "/" : route}</loc>
    <lastmod>2026-12-27</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(process.cwd(), "public", "sitemap.xml"), xml);
console.log(`Wrote sitemap with ${routes.length} routes`);
