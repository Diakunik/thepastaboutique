import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { AMAZON_REL, AWIN_REL, amazonAffiliateUrl, tagliapastaAffiliateUrl } from "./affiliate";
import { rewriteMarkdownLinks } from "./links";
import { ARTICLES, type ArticleMeta } from "./site";

export type FaqItem = { question: string; answer: string };

export type RenderedDoc = {
  title: string;
  titleTag: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  html: string;
  toc: { id: string; text: string }[];
  faqs: FaqItem[];
};

const CONTENT = path.join(process.cwd(), "content");

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function stripUnpublished(markdown: string) {
  return markdown
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^## Sources \(for editorial check, not for publication\)[\s\S]*$/m, "")
    .replace(/^## Editorial notes \(not for publication\)[\s\S]*$/m, "")
    .trim();
}

function fillPlaceholders(markdown: string) {
  return markdown
    .replaceAll("[EDITOR_NAME]", "The Pasta Boutique editorial team")
    .replaceAll("[CONTACT_EMAIL]", "hello@thepastaboutique.com")
    .replaceAll("[SITE_OWNER_NAME]", "The Pasta Boutique")
    .replaceAll("[PRIVACY_EFFECTIVE_DATE]", "26 December 2026")
    .replaceAll("[HOSTING_PROVIDER]", "GitHub Pages")
    .replaceAll("[ANALYTICS_PROVIDER]", "none currently enabled")
    .replaceAll("[CONTACT FORM]", "")
    .replace(/^> \*\*Note before publishing:\*\*.*$/gm, "");
}

function convertAffiliateButtons(markdown: string) {
  return markdown.replace(
    /\[([^\]]+)\]\(#\)\s*\[AFFILIATE_LINK:\s*([^\]]+)\]/g,
    (_m, label: string, product: string) => {
      const tagliapastaHref = tagliapastaAffiliateUrl(product);
      if (tagliapastaHref) {
        const href = tagliapastaHref.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
        return `<p class="cta-row"><a class="btn btn-primary affiliate-btn" href="${href}" target="_blank" rel="${AWIN_REL}">Check Price on Tagliapasta<span class="affiliate-btn-arrow" aria-hidden="true">↗</span></a></p>`;
      }
      const href = amazonAffiliateUrl(product).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
      const isAmazon = href.includes("amazon.com");
      const safeLabel = (isAmazon ? "Check Price on Amazon" : label).replace(/</g, "&lt;");
      return `<p class="cta-row"><a class="btn btn-primary affiliate-btn" href="${href}" target="_blank" rel="${AMAZON_REL}">${safeLabel}<span class="affiliate-btn-arrow" aria-hidden="true">↗</span></a></p>`;
    },
  );
}

function convertDirectAffiliateLinks(markdown: string) {
  return markdown.replace(
    /^[ \t]*- \[([^\]]+)\]\((https:\/\/www\.(?:amazon\.com|awin1\.com)[^)\s]+)\)[ \t]*$/gm,
    (_m, _label: string, href: string) => {
      const isAwin = href.includes("awin1.com");
      const rel = isAwin ? AWIN_REL : "sponsored noopener noreferrer";
      const text = isAwin ? "Check Price on Tagliapasta" : "Check Price on Amazon";
      const safeHref = href.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
      return `<p class="cta-row"><a class="btn btn-primary affiliate-btn" href="${safeHref}" target="_blank" rel="${rel}">${text}<span class="affiliate-btn-arrow" aria-hidden="true">↗</span></a></p>`;
    },
  );
}

function extractFaqs(markdown: string): FaqItem[] {
  const faqMatch = markdown.split(/^## FAQ\s*$/m)[1];
  if (!faqMatch) return [];
  const body = faqMatch.split(/^## /m)[0];
  const items: FaqItem[] = [];
  const parts = body.split(/^### /m).slice(1);
  for (const part of parts) {
    const [questionLine, ...rest] = part.split("\n");
    const answer = rest.join(" ").replace(/\s+/g, " ").trim();
    if (questionLine && answer) {
      items.push({
        question: questionLine.trim(),
        answer: answer.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
      });
    }
  }
  return items;
}

function enhanceHtml(html: string) {
  let out = html;
  out = out.replace(/<table>/g, '<div class="table-wrap"><table>');
  out = out.replace(/<\/table>/g, "</table></div>");
  out = out.replace(
    /<p><strong>([\s\S]+?\?)<\/strong><\/p>\s*<blockquote>([\s\S]*?)<\/blockquote>/g,
    '<aside class="aeo-box"><p class="aeo-q">$1</p>$2</aside>',
  );
  out = out.replace(
    /<h2[^>]*>What Never to Do<\/h2>\s*<blockquote>([\s\S]*?)<\/blockquote>/g,
    '<section class="never-box"><h2 id="what-never-to-do">What Never to Do</h2><blockquote>$1</blockquote></section>',
  );
  out = out.replace(
    /<h2([^>]*)>([^<]*Missed the Cut[^<]*)<\/h2>/g,
    '<h2$1 class="missed-cut">$2</h2>',
  );
  out = out.replace(/<a href="(\/[^"]*)"/g, '<a href="$1"');
  out = out.replace(
    /<a href="(https:\/\/www\.awin1\.com\/cread\.php\?[^"]*)">/g,
    `<a href="$1" target="_blank" rel="${AWIN_REL}">`,
  );
  out = out.replace(/<a href="(https?:[^"]*)"(?![^>]*\srel=)/g, '<a href="$1" rel="noopener noreferrer"');
  return out;
}

function renderMarkdown(markdown: string): { html: string; toc: { id: string; text: string }[] } {
  const toc: { id: string; text: string }[] = [];
  const renderer = new marked.Renderer();
  renderer.heading = ({ text, depth }) => {
    const plain = text.replace(/<[^>]+>/g, "");
    const id = slugify(plain);
    if (depth === 2) toc.push({ id, text: plain });
    return `<h${depth} id="${id}">${text}</h${depth}>`;
  };
  const html = marked.parse(markdown, { renderer, async: false }) as string;
  return { html: enhanceHtml(html), toc };
}

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };
  const data: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1 || line.startsWith(" ") || line.startsWith("-")) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return { data, content: match[2] };
}

export function loadMarkdownFile(filePath: string): RenderedDoc {
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = parseFrontmatter(raw);
  const data = parsed.data;
  let body = stripUnpublished(parsed.content);
  body = fillPlaceholders(body);
  body = rewriteMarkdownLinks(body);
  const faqs = extractFaqs(body);
  body = convertAffiliateButtons(body);
  body = convertDirectAffiliateLinks(body);
  const { html, toc } = renderMarkdown(body);
  return {
    title: data.title ?? "The Pasta Boutique",
    titleTag: data.title_tag ?? data.title ?? "The Pasta Boutique",
    description: data.meta_description ?? "",
    datePublished: data.datePublished,
    dateModified: data.dateModified,
    html,
    toc,
    faqs,
  };
}

export function loadArticle(slug: string) {
  const meta = ARTICLES.find((article) => article.slug === slug);
  if (!meta) return null;
  const doc = loadMarkdownFile(path.join(CONTENT, "articles", meta.file));
  return { meta, doc };
}

export function loadPage(name: string) {
  return loadMarkdownFile(path.join(CONTENT, "pages", name));
}

export function getArticle(slug: string): ArticleMeta | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}
