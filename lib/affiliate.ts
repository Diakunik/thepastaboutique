export const AMAZON_TAG = "pastaboutique-20";
export const AMAZON_REL = "sponsored nofollow noopener";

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
