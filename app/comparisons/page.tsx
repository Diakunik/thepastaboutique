import DocPage from "@/components/DocPage";
import { loadPage } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("comparisons-hub.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: doc.description,
  path: "/comparisons/",
  image: "/sketches/09-pasta-pot-steam.webp",
});

export default function ComparisonsPage() {
  return (
    <DocPage
      file="comparisons-hub.md"
      current="/comparisons/"
      extra={
        <p className="caption" style={{ marginTop: 24 }}>
          <img className="sketch-tile" src="/sketches/09-pasta-pot-steam.webp" alt="Ink sketch of a steaming pasta pot" width={400} height={400} />
        </p>
      }
    />
  );
}
