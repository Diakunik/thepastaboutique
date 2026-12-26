import { LEGACY_REDIRECTS } from "./site";

const ORDERED = Object.entries(LEGACY_REDIRECTS).sort((a, b) => b[0].length - a[0].length);

export function rewriteInternalHref(href: string): string {
  if (!href.startsWith("/")) return href;
  const [path, hash] = href.split("#");
  const normalized = path.endsWith("/") || path === "" ? path || "/" : `${path}/`;
  const mapped = LEGACY_REDIRECTS[normalized] ?? normalized;
  return hash ? `${mapped}#${hash}` : mapped;
}

export function rewriteMarkdownLinks(markdown: string): string {
  let out = markdown.replace(/\]\((\/[^)]+)\)/g, (_m, href: string) => `](${rewriteInternalHref(href)})`);
  out = out.replace(/\s*\(planned\)/g, "");
  for (const [from, to] of ORDERED) {
    out = out.split(from).join(to);
  }
  return out;
}
