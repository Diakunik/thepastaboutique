import DocPage from "@/components/DocPage";
import { loadPage } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("cookie-policy.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: doc.description,
  path: "/cookie-policy/",
});

export default function CookiePolicyPage() {
  return <DocPage file="cookie-policy.md" current="/cookie-policy/" />;
}
