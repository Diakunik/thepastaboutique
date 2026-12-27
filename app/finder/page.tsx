import PageShell from "@/components/PageShell";
import FinderMount from "@/components/FinderMount";
import JsonLd from "@/components/JsonLd";
import { loadFinderParts } from "@/lib/finder";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kitchen Equipment Finder & Comparator",
  description:
    "Find and compare pasta machines, knives, pizza ovens and boards side by side, using official manufacturer specifications and US or EU units.",
  path: "/finder/",
});

export default function FinderPage() {
  const { styles, scripts, html } = loadFinderParts();
  return (
    <PageShell current="/finder/">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "The Pasta Boutique Equipment Finder and Comparator",
          applicationCategory: "ShoppingApplication",
          operatingSystem: "Any",
          url: "https://thepastaboutique.com/finder/",
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Equipment Finder", path: "/finder/" },
        ])}
      />
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="wrap" style={{ paddingTop: 28, paddingBottom: 64 }}>
        <FinderMount html={html} script={scripts} />
      </div>
    </PageShell>
  );
}
