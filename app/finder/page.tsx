import PageShell from "@/components/PageShell";
import FinderMount from "@/components/FinderMount";
import JsonLd from "@/components/JsonLd";
import { loadFinderParts } from "@/lib/finder";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Kitchen Equipment Finder & Comparator",
  description:
    "Find and compare pasta machines, chef's knives, pizza ovens, kitchen ovens and boards side by side, using official manufacturer specifications, with US and European units.",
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
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="wrap" style={{ paddingTop: 28, paddingBottom: 64 }}>
        <FinderMount html={html} script={scripts} />
      </div>
    </PageShell>
  );
}
