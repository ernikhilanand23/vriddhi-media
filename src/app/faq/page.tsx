import { HOMEPAGE_FAQS } from "@/data/faqs";
import { SOLUTIONS, GROWTH_SYSTEMS } from "@/data/solutions";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Direct answers about Vriddhi Media's services, healthcare and education focus, LVS90 and AGN90 growth systems, lead generation and engagement process.",
  path: "/faq",
});

export default function FaqPage() {
  const combined = [
    ...HOMEPAGE_FAQS,
    ...GROWTH_SYSTEMS.flatMap((g) =>
      g.faqs.map((faq) => ({ ...faq, id: `${g.slug}-${faq.id}`, category: g.code }))
    ),
    ...SOLUTIONS.flatMap((s) =>
      s.faqs.map((faq) => ({ ...faq, id: `${s.slug}-${faq.id}`, category: s.shortTitle }))
    ),
  ];

  // Deduplicate by exact question text for clean Schema & UX
  const seen = new Set<string>();
  const uniqueFaqs = combined.filter((faq) => {
    if (seen.has(faq.question)) return false;
    seen.add(faq.question);
    return true;
  });

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faq" },
        ])}
      />
      <JsonLd data={faqSchema(uniqueFaqs)} />

      <section className="py-14 sm:py-20">
        <div className="container max-w-4xl">
          <Breadcrumbs items={[{ label: "FAQs" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Help & Clarity"
            title="Frequently Asked Questions"
            description="Clear, honest answers covering our growth systems, industry focus, services, measurement philosophy and how to start."
            className="mb-10"
          />
          <FaqSection faqs={uniqueFaqs} showCategories />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
