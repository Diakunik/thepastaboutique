import fs from "node:fs";
import path from "node:path";

const redirects = {
  "/pasta-machines/": "/category/pasta/",
  "/cutlery/": "/category/knives/",
  "/cookware/": "/category/ovens/",
  "/pasta-tools/": "/category/boards/",
  "/ingredients/": "/",
  "/gifts/": "/about/",
  "/pasta-machines/best-pasta-machines-for-home-cooks/": "/articles/best-pasta-machines-for-home-cooks/",
  "/pasta-machines/marcato-atlas-150-vs-imperia/": "/articles/marcato-atlas-150-vs-imperia/",
  "/pasta-machines/best-kitchenaid-pasta-attachments/": "/articles/best-kitchenaid-pasta-attachments/",
  "/pasta-machines/how-to-clean-and-maintain-a-pasta-machine/": "/articles/how-to-clean-and-maintain-a-pasta-machine/",
  "/cutlery/best-kitchen-knives-for-italian-cooking/": "/articles/best-kitchen-knives-for-italian-cooking/",
  "/cutlery/best-japanese-chef-knives/": "/articles/best-japanese-chef-knives/",
  "/cutlery/german-vs-french-vs-japanese-chef-knives/": "/articles/german-vs-french-vs-japanese-chef-knives/",
  "/cutlery/best-cutting-boards-for-knives/": "/articles/best-cutting-boards-for-knives/",
  "/cutlery/how-to-care-for-and-season-a-wooden-cutting-board/": "/articles/how-to-care-for-and-season-a-wooden-cutting-board/",
  "/cutlery/how-to-sharpen-and-care-for-japanese-kitchen-knives/": "/articles/how-to-sharpen-and-care-for-japanese-kitchen-knives/",
  "/cookware/best-home-pizza-ovens/": "/articles/best-home-pizza-ovens/",
  "/cookware/ooni-vs-gozney-pizza-oven/": "/articles/ooni-vs-gozney-pizza-oven/",
  "/cookware/best-countertop-convection-ovens/": "/articles/best-countertop-convection-ovens/",
  "/cookware/best-built-in-kitchen-ovens/": "/articles/best-built-in-kitchen-ovens/",
  "/cookware/how-to-season-and-clean-a-home-pizza-oven/": "/articles/how-to-season-and-clean-a-home-pizza-oven/",
  "/pasta-tools/best-wooden-pasta-boards-spianatoia/": "/articles/best-wooden-pasta-boards-spianatoia/",
};

const outDir = path.join(process.cwd(), "out");
for (const [from, to] of Object.entries(redirects)) {
  const dir = path.join(outDir, from.replace(/^\//, "").replace(/\/$/, ""));
  fs.mkdirSync(dir, { recursive: true });
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Redirecting</title>
  <link rel="canonical" href="https://thepastaboutique.com${to}">
  <meta http-equiv="refresh" content="0; url=${to}">
  <script>location.replace(${JSON.stringify(to)});</script>
</head>
<body>
  <p><a href="${to}">Continue to ${to}</a></p>
</body>
</html>
`;
  fs.writeFileSync(path.join(dir, "index.html"), html);
}
console.log(`Wrote ${Object.keys(redirects).length} legacy redirects`);
