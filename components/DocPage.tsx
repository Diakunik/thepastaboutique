import PageShell from "./PageShell";
import Prose from "./Prose";
import JsonLd from "./JsonLd";
import { loadPage } from "@/lib/markdown";

export default function DocPage({
  file,
  current,
  extra,
}: {
  file: string;
  current: string;
  extra?: React.ReactNode;
}) {
  const doc = loadPage(file);
  return (
    <PageShell current={current} newsletter>
      {doc.faqs.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: doc.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }}
        />
      ) : null}
      <div className="wrap doc-page">
        <Prose html={doc.html} />
        {extra}
      </div>
    </PageShell>
  );
}
