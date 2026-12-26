import DocPage from "@/components/DocPage";
import { loadPage } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("affiliate-disclosure.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: doc.description,
  path: "/affiliate-disclosure/",
});

export default function AffiliateDisclosurePage() {
  return <DocPage file="affiliate-disclosure.md" current="/affiliate-disclosure/" />;
}
