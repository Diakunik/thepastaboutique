import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import Prose from "@/components/Prose";
import JsonLd from "@/components/JsonLd";
import { loadArticle } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";
import {
  AUTHOR_NAME,
  DATE_MODIFIED,
  DATE_PUBLISHED,
  LOGO_URL,
  articleBreadcrumb,
  itemListJsonLd,
} from "@/lib/schema";
import { ARTICLES, CATEGORIES, SITE_NAME, SITE_URL, articlePath, categoryPath } from "@/lib/site";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loaded = loadArticle(slug);
  if (!loaded) return {};
  return pageMetadata({
    title: loaded.doc.titleTag,
    description: loaded.doc.description,
    path: articlePath(slug),
    image: loaded.meta.image,
    type: "article",
    absoluteTitle: true,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loaded = loadArticle(slug);
  if (!loaded) notFound();
  const { meta, doc } = loaded;
  const category = CATEGORIES[meta.category];
  const url = `${SITE_URL}${articlePath(slug)}`;
  const itemList = itemListJsonLd(slug, doc.title);
  const datePublished = doc.datePublished ?? DATE_PUBLISHED;
  const dateModified = doc.dateModified ?? DATE_MODIFIED;

  return (
    <PageShell current={categoryPath(meta.category)}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: doc.title,
          description: doc.description,
          image: `${SITE_URL}${meta.image}`,
          mainEntityOfPage: url,
          datePublished,
          dateModified,
          author: { "@type": "Person", name: AUTHOR_NAME, url: `${SITE_URL}/about/` },
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            logo: { "@type": "ImageObject", url: LOGO_URL },
          },
        }}
      />
      <JsonLd data={articleBreadcrumb(meta, doc.title)} />
      {itemList ? <JsonLd data={itemList} /> : null}
      {doc.faqs.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: doc.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
      ) : null}
      <article>
        <header className="article-hero">
          <div className="wrap article-hero-grid">
            <div className="article-copy">
              <span className="eyebrow">{category.name}</span>
              <h1>{doc.title}</h1>
              <p className="page-lead">{doc.description}</p>
              <p className="article-byline">
                By <Link href="/about/">{AUTHOR_NAME}</Link>
                {" · "}
                Updated <time dateTime={dateModified}>27 December 2026</time>
                {" · "}
                <Link href="/editorial-standards/">Editorial Standards</Link>
              </p>
              <p className="article-kicker">Official manufacturer specifications · Editorial guide</p>
            </div>
            <div>
              <div className="article-media">
                <img src={meta.image} alt={meta.imageAlt} width={1600} height={1067} />
              </div>
              <div className="wrap" style={{ paddingLeft: 0, paddingRight: 0 }}>
                <p className="caption">{meta.caption}</p>
              </div>
            </div>
          </div>
        </header>
        <div className="wrap article-layout">
          <details className="toc" open>
            <summary>On This Page</summary>
            <ol>
              {doc.toc.map((item) => (
                <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>
              ))}
            </ol>
          </details>
          <div>
            <Prose html={doc.html.replace(/<h1[\s\S]*?<\/h1>/, "")} />
            <div className="related">
              <Link className="btn btn-primary" href="/finder/">Open the Equipment Finder</Link>
              <Link className="btn btn-secondary" href="/comparisons/">Browse Comparisons</Link>
              <Link className="btn btn-secondary" href={categoryPath(meta.category)}>More in {category.name}</Link>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
