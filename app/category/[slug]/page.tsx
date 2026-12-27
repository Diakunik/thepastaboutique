import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import { loadArticle } from "@/lib/markdown";
import { categoryBreadcrumb, categoryCollectionJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { CATEGORIES, type CategorySlug, articlePath, articlesInCategory, categoryPath } from "@/lib/site";

const SLUGS = Object.keys(CATEGORIES) as CategorySlug[];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = CATEGORIES[slug as CategorySlug];
  if (!category) return {};
  return pageMetadata({
    title: category.slug === "care" ? "Care Guides" : `${category.name} Buying Guides`,
    description: category.description,
    path: categoryPath(category.slug),
    image: category.sketch,
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = CATEGORIES[slug as CategorySlug];
  if (!category) notFound();
  const articles = articlesInCategory(category.slug).map((meta) => {
    const loaded = loadArticle(meta.slug);
    return {
      meta,
      title: loaded?.doc.title ?? meta.slug,
      description: loaded?.doc.description ?? "",
    };
  });

  return (
    <PageShell current={categoryPath(category.slug)} newsletter>
      <JsonLd data={categoryBreadcrumb(category.slug)} />
      <JsonLd
        data={categoryCollectionJsonLd(
          category.slug,
          articles.map(({ meta, title }) => ({ slug: meta.slug, title })),
        )}
      />
      <div className="wrap">
        <div className="cat-banner">
          <img src={category.sketch} alt={category.sketchAlt} width={400} height={400} />
          <div>
            <span className="eyebrow">Category</span>
            <h1>{category.name}</h1>
            <p className="page-lead">{category.description}</p>
          </div>
        </div>
        <p
          className="cat-intro"
          dangerouslySetInnerHTML={{ __html: categoryIntroHtml(category.intro) }}
        />
        <div className="archive-grid">
          {articles.map(({ meta, title, description }) => (
            <Link key={meta.slug} className="archive-card" href={articlePath(meta.slug)}>
              <img src={meta.image} alt={meta.imageAlt} width={1600} height={1067} />
              <div>
                <span className="eyebrow">{meta.number}</span>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function categoryIntroHtml(intro: string) {
  return intro.replace(
    /\[([^\]]+)\]\((\/[^)]+)\)/g,
    '<a href="$2">$1</a>',
  );
}
