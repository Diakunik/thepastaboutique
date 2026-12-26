import DocPage from "@/components/DocPage";
import { loadPage } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("about.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: doc.description,
  path: "/about/",
  image: "/sketches/02-fresh-tagliatelle.webp",
});

export default function AboutPage() {
  return <DocPage file="about.md" current="/about/" />;
}
