import DocPage from "@/components/DocPage";
import JsonLd from "@/components/JsonLd";
import { loadPage } from "@/lib/markdown";
import { breadcrumbJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("comparisons-hub.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: "Head-to-head comparisons of pasta machines, chef's knives, pizza ovens and boards, with a clear verdict on which to buy.",
  path: "/comparisons/",
  image: "/sketches/09-pasta-pot-steam.webp",
});

export default function ComparisonsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Comparisons", path: "/comparisons/" },
        ])}
      />
    <DocPage
      file="comparisons-hub.md"
      current="/comparisons/"
      extra={
        <p className="caption" style={{ marginTop: 24 }}>
          <img className="sketch-tile" src="/sketches/09-pasta-pot-steam.webp" alt="Ink sketch of a steaming pasta pot" width={400} height={400} />
        </p>
      }
    />
    </>
  );
}
