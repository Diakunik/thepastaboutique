import DocPage from "@/components/DocPage";
import { loadPage } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("privacy-policy.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: doc.description,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return <DocPage file="privacy-policy.md" current="/privacy-policy/" />;
}
