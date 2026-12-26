import DocPage from "@/components/DocPage";
import { loadPage } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("editorial-standards.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: doc.description,
  path: "/editorial-standards/",
});

export default function EditorialStandardsPage() {
  return <DocPage file="editorial-standards.md" current="/editorial-standards/" />;
}
