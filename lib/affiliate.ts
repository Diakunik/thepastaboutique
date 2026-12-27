export const AMAZON_TAG = "pastaboutique-20";
export const AMAZON_REL = "sponsored nofollow noopener";

export const AWIN_PUBLISHER_ID = "3201822";
export const AWIN_TAGLIAPASTA_MERCHANT_ID = "93695";
export const AWIN_REL = "sponsored noopener noreferrer";

/** Verified in-stock Tagliapasta destinations used for Awin deep links. */
export const TAGLIAPASTA_DESTINATIONS = {
  board90x50:
    "https://www.tagliapasta.com/en/birch-wood-boards/390-multilayer-birch-wood-pastry-board-dimensions-90x50-cm.html",
  board90x59:
    "https://www.tagliapasta.com/en/birch-wood-boards/399-multilayer-birch-wood-pasta-cutting-board-size-90x59-cm.html",
  boardPoplar70x50:
    "https://www.tagliapasta.com/en/poplar-wood-boards/391-poplar-wood-pastry-board-dimensions-70x50x2-cm.html",
  boardPoplar80x50:
    "https://www.tagliapasta.com/en/poplar-wood-boards/392-poplar-wood-pastry-board-dimensions-80x50x2-cm.html",
  boardBirch50x30:
    "https://www.tagliapasta.com/en/birch-wood-boards/284-cheap-multilayer-birch-wood-pastry-board-dimensions-50x30cm.html",
  beechScraper:
    "https://www.tagliapasta.com/en/scrapers/335-beech-wood-spatula-for-pasta-cutting-board.html",
  rollingPin100:
    "https://www.tagliapasta.com/en/long-rolling-pins-longer-than-80cm/7-professional-rolling-pin-in-beech-tree-wood-for-fresh-homemade-pasta-100-cm.html",
  dryingRack:
    "https://www.tagliapasta.com/en/pasta-dryers/65-beech-wood-pasta-drying-rack-with-double-foldable-shelves.html",
  flutedWheel:
    "https://www.tagliapasta.com/en/steel/175-rolling-cutter-with-single-stainless-steel-serrated-blade.html",
  ravioliMold:
    "https://www.tagliapasta.com/en/ravioli-molds/189-ravioli-mold-for-making-24-square-ravioli-of-47x47-mm-with-square-filling-pocket.html",
} as const;

const TAGLIAPASTA_CTA_PLACEHOLDERS: Record<string, string> = {
  "Tagliapasta: Multilayer Birch Wood Pastry Board 90 x 50 cm": TAGLIAPASTA_DESTINATIONS.board90x50,
  "Tagliapasta: Multilayer Birch Wood Pasta Cutting Board 90 x 59 cm": TAGLIAPASTA_DESTINATIONS.board90x59,
  "Tagliapasta: Poplar Wood Pastry Board 70 x 50 cm": TAGLIAPASTA_DESTINATIONS.boardPoplar70x50,
};

/** Verified ASINs only. Leave empty until an exact ASIN is recorded in product data. */
export const VERIFIED_ASINS: Record<string, string> = {};

const BRAND_HINTS: [RegExp, string][] = [
  [/bosch/i, "Bosch"],
  [/smeg/i, "SMEG"],
  [/ooni/i, "Ooni"],
  [/gozney/i, "Gozney"],
  [/zwilling/i, "ZWILLING"],
  [/w[uü]sthof/i, "Wüsthof"],
  [/breville/i, "Breville"],
  [/\bsage\b/i, "Sage"],
  [/ninja|sharkninja/i, "Ninja"],
  [/de'?longhi/i, "De'Longhi"],
  [/kitchenaid/i, "KitchenAid"],
  [/marcato/i, "Marcato"],
  [/imperia/i, "Imperia"],
  [/philips/i, "Philips"],
  [/victorinox/i, "Victorinox"],
  [/miyabi/i, "MIYABI"],
  [/tojiro/i, "Tojiro"],
  [/global/i, "Global"],
  [/yuzu/i, "Yuzu"],
  [/opinel/i, "Opinel"],
  [/john boos/i, "John Boos"],
  [/hexclad/i, "HexClad"],
  [/sonder/i, "Sonder Los Angeles"],
  [/tagliapasta/i, "Tagliapasta"],
  [/hasegawa/i, "Hasegawa"],
  [/kiso hinoki|hocho/i, "Kiso Hinoki"],
];

export function searchQueryFromPlaceholder(raw: string): string {
  let text = raw.trim();
  text = text.replace(/^\[AFFILIATE_LINK:\s*/i, "").replace(/\]$/, "").trim();
  const colon = text.indexOf(":");
  let prefix = "";
  let rest = text;
  if (colon !== -1) {
    prefix = text.slice(0, colon).trim();
    rest = text.slice(colon + 1).trim() || text;
  }
  if (/^amazon$/i.test(prefix)) return rest;
  for (const [pattern, brand] of BRAND_HINTS) {
    if (pattern.test(prefix) && !pattern.test(rest) && !new RegExp(brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(rest)) {
      return `${brand} ${rest}`.trim();
    }
  }
  return rest;
}

export function amazonSearchUrl(query: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG}`;
}

export function amazonProductUrl(asin: string): string {
  return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
}

export function amazonAffiliateUrl(placeholderOrQuery: string): string {
  const query = searchQueryFromPlaceholder(placeholderOrQuery);
  const asin = VERIFIED_ASINS[query] ?? VERIFIED_ASINS[placeholderOrQuery];
  if (asin) return amazonProductUrl(asin);
  return amazonSearchUrl(query);
}

export function isAmazonAffiliateHref(href: string): boolean {
  return href.includes("amazon.com") && href.includes(`tag=${AMAZON_TAG}`);
}

export function awinDeepLink(destinationUrl: string): string {
  return `https://www.awin1.com/cread.php?awinmid=${AWIN_TAGLIAPASTA_MERCHANT_ID}&awinaffid=${AWIN_PUBLISHER_ID}&ued=${encodeURIComponent(destinationUrl)}`;
}

export function tagliapastaAffiliateUrl(placeholderOrProduct: string): string | null {
  const key = placeholderOrProduct
    .trim()
    .replace(/^\[AFFILIATE_LINK:\s*/i, "")
    .replace(/\]$/, "")
    .trim();
  const destination = TAGLIAPASTA_CTA_PLACEHOLDERS[key];
  return destination ? awinDeepLink(destination) : null;
}
