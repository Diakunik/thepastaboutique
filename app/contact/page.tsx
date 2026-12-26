import DocPage from "@/components/DocPage";
import ContactForm from "@/components/ContactForm";
import { loadPage } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

const doc = loadPage("contact.md");

export const metadata = pageMetadata({
  title: doc.titleTag,
  description: doc.description,
  path: "/contact/",
});

export default function ContactPage() {
  return <DocPage file="contact.md" current="/contact/" extra={<ContactForm />} />;
}
