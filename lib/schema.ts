import { CATEGORIES, SITE_NAME, SITE_URL, articlePath, categoryPath, type ArticleMeta, type CategorySlug } from "./site";

export const AUTHOR_NAME = "Nicola Consoli";
export const DATE_PUBLISHED = "2026-12-26";
export const DATE_MODIFIED = "2026-12-27";
export const LOGO_URL = `${SITE_URL}/brand/logo_wordmark_black.png`;

export const BEST_GUIDE_ITEMS: Record<string, string[]> = {
  "best-pasta-machines-for-home-cooks": [
    "Marcato Atlas 150 Classic",
    "Imperia iPasta La Classica (SP-150)",
    "KitchenAid 3-Piece Pasta Roller & Cutter Set (KSMPRA)",
    "Philips 7000 Series Pasta Maker",
  ],
  "best-kitchenaid-pasta-attachments": [
    "KitchenAid 3-Piece Pasta Roller & Cutter Set (KSMPRA)",
    "KitchenAid 3-in-1 Metal Pasta Attachment (KSM3MPA)",
    "KitchenAid Pasta Roller (KSMPSA)",
    "KitchenAid Gourmet Pasta Press (KSMPEXTA)",
  ],
  "best-kitchen-knives-for-italian-cooking": [
    "ZWILLING Pro 8-inch / 20 cm Chef's Knife",
    "Wüsthof Classic 8\" Chef's Knife",
    "Victorinox Fibrox Chef's Knife Extra Wide, 8 in",
    "Coltellerie Berti \"Intero\" Chef's Knife",
    "Wüsthof Mincing Knife (Mezzaluna)",
    "Victorinox Swiss Classic Bread Knife, 21 cm",
  ],
  "best-japanese-chef-knives": [
    "MIYABI Birchwood SG2 8-inch Chef's Knife",
    "Sakai Takayuki Damascus Gyuto 210mm",
    "Tojiro Classic Gyuto 210 mm (F-808)",
    "Global G-2 Cook's Knife 20 cm",
    "Yuzu Gyuto Knife",
  ],
  "best-home-pizza-ovens": [
    "Ooni Koda 16",
    "Ooni Koda 12",
    "Gozney Arc",
    "Gozney Roccbox",
    "Breville / Sage Smart Oven Pizzaiolo",
    "Ooni Volt 12",
    "Ninja Woodfire Outdoor Oven",
  ],
  "best-countertop-convection-ovens": [
    "Breville Smart Oven Air Fryer Pro (BOV900)",
    "Sage Smart Oven Air Fryer XL (BOV905)",
    "Ninja Foodi 10-in-1 Multifunction Oven (DT200UK)",
    "Ninja Prestige Smart XL Air Fryer & Countertop Oven (DT501)",
    "De'Longhi Sfornatutto Chef (EO34302)",
    "SMEG Countertop Combi Steam Oven (COF01)",
  ],
  "best-built-in-kitchen-ovens": [
    "Bosch Serie 8 Built-in Oven (HBG7764B1)",
    "SMEG Classic Pyrolytic Single Oven (SOP6302TX)",
    "Bosch Serie 6 Built-in Oven (HBG578EB7)",
    "SMEG Classic SteamOne Oven (SOP6302S2PN)",
    "SMEG Victoria Single Oven (SF6905N1)",
  ],
  "best-cutting-boards-for-knives": [
    "Sonder Los Angeles Welton End Grain Walnut Cutting Board",
    "John Boos Maple Chopping Block, End Grain (CCB2015-225)",
    "HexClad Walnut Cutting Board, Large",
    "Kiso Hinoki Japanese Natural Wood Cutting Board, Professional Grade",
    "Hasegawa Cutting Board 440 x 290 mm",
  ],
  "best-wooden-pasta-boards-spianatoia": [
    "Tagliapasta Multilayer Birch Wood Pastry Board, 90 x 50 cm",
    "Tagliapasta Multilayer Birch Wood Pasta Cutting Board, 90 x 59 cm",
    "Tagliapasta Poplar Wood Pastry Board, 70 x 50 cm",
    "John Boos Maple Pastry Prep Board (R-Board Series)",
    "Sonder Los Angeles Highland XL Edge Grain Teak Cutting Board",
  ],
  "best-chitarra-pasta-cutter": [
    "Tagliapasta Pasta Guitar 46 x 22 x 9 cm (TP-E2009)",
    "Tagliapasta Small Pasta Guitar 20 x 38 x 8 cm (TP-297)",
    "Tagliapasta Beech Rolling Pin (TP-E85/32)",
    "Marcato Atlas 150 Chitarra Attachment",
  ],
  "best-corzetti-stamp": [
    "Tagliapasta Flower-Shaped Corzetti Stamp (TP-C5101)",
    "Tagliapasta Lily-Shaped Corzetti Stamp (TP-C5103)",
    "Tagliapasta Wheat Ear Corzetti Stamp (TP-C5102)",
    "Tagliapasta Edelweiss Corzetti Stamp (TP-C5104)",
    "Tagliapasta Heart-Shaped Motif Corzetti Stamp (TP-PC50)",
  ],
  "best-gnocchi-board-garganelli": [
    "Tagliapasta Wooden Board with Counter Stop (TP-E88CF)",
    "Tagliapasta Standard Beechwood Rigagnocchi (TP-E88)",
    "Tagliapasta Rigagnocchi with Storage Box (TP-298)",
    "Tagliapasta Double-Use Cutting & Rigagnocchi Board (TP-PC382 / TP-PC382CF)",
    "Marcato Rigagnocchi",
  ],
  "best-ravioli-mold": [
    "Tagliapasta 24-Piece Square Ravioli Mold, 47 x 47 mm (TP-E42)",
    "Tagliapasta 24-Piece Square Ravioli Mold, 40 x 40 mm (TP-E47)",
    "Tagliapasta 24-Piece Triangular Ravioli Mold, 50 mm (TP-E162)",
    "Tagliapasta 48-Piece Mini Square Mold, 25 x 25 mm (TP-E45)",
    "Tagliapasta Round Aluminum Stamp, 48 mm (TP-C2204)",
    "Tagliapasta Round Brass Stamp, 50 mm (TP-AM/STELLA50)",
  ],
  "best-pasta-cutter-wheel": [
    "Tagliapasta Double Steel Wheel, Smooth + Serrated (TP-326)",
    "Tagliapasta Single Serrated Steel Wheel (TP-302)",
    "Tagliapasta Single Smooth Steel Wheel (TP-301)",
    "Tagliapasta Brass Cut-and-Seal Wheel, 9 mm (TP-164OT)",
    "Tagliapasta Steel & POM Cut-and-Seal Wheel, 14 mm (TP-332)",
    "Tagliapasta Single Serrated POM Plastic Wheel, 40 mm (TP-329)",
  ],
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function articleBreadcrumb(meta: ArticleMeta, title: string) {
  const category = CATEGORIES[meta.category];
  return breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: category.name, path: categoryPath(meta.category) },
    { name: title, path: articlePath(meta.slug) },
  ]);
}

export function categoryBreadcrumb(slug: CategorySlug) {
  const category = CATEGORIES[slug];
  return breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: category.name, path: categoryPath(slug) },
  ]);
}

export function categoryCollectionJsonLd(
  slug: CategorySlug,
  articles: { slug: string; title: string }[],
) {
  const category = CATEGORIES[slug];
  const url = `${SITE_URL}${categoryPath(slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.description,
    url,
    mainEntity: {
      "@type": "ItemList",
      name: `${category.name} guides`,
      numberOfItems: articles.length,
      itemListElement: articles.map((article, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}${articlePath(article.slug)}`,
        name: article.title,
      })),
    },
  };
}

export function itemListJsonLd(slug: string, title: string) {
  const items = BEST_GUIDE_ITEMS[slug];
  if (!items) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    numberOfItems: items.length,
    itemListElement: items.map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
    })),
  };
}
