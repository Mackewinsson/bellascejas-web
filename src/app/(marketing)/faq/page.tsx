import { PageHero } from "@/components/site/PageHero";
import { MarkdownBody } from "@/components/site/MarkdownBody";
import { JsonLd } from "@/components/site/JsonLd";
import { readContent } from "@/lib/content";
import {
  buildFaqPageJsonLd,
  defaultOpenGraph,
  parseFaqFromMarkdown,
} from "@/lib/seo";
import type { Metadata } from "next";

const faqDoc = readContent("preguntas-frecuentes.md");
const faqItems = parseFaqFromMarkdown(faqDoc.body);

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Respuestas sobre microblading, micropigmentación, cuidados, retoques y política de cancelación en Bellas Cejas.",
  alternates: { canonical: "/faq" },
  openGraph: {
    ...defaultOpenGraph,
    url: "/faq",
    title: "Preguntas frecuentes",
    description:
      "Microblading, cuidados post-tratamiento, retoques y políticas de reserva.",
  },
};

export default function FaqPage() {
  const doc = faqDoc;
  const faqLd = buildFaqPageJsonLd(faqItems);
  return (
    <>
      {faqLd ? <JsonLd data={faqLd} /> : null}
      <PageHero
        title="Preguntas frecuentes"
        lead="Microblading, cuidados, retoques y política de cancelación."
      />
      <section className="section">
        <div className="container">
          <MarkdownBody markdown={doc.body} />
        </div>
      </section>
    </>
  );
}
