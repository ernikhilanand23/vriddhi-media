import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Client Testimonials",
  description:
    "Read published testimonials from hospitals, clinics, doctors, schools, institutes and e-commerce founders collaborating with Vriddhi Media.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Testimonials", path: "/testimonials" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Testimonials" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Testimonials"
            title="Our Clients' Growth Speaks for Us"
            description="All six client perspectives reproduced faithfully from Vriddhi Media's existing website. Figures reflect published client claims rather than independently audited results."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col rounded-3xl border border-border bg-surface p-7"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-purple text-white">
                    <Quote className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <Badge variant="purple">{item.industry}</Badge>
                  <Badge variant="orange">{item.publishedResult}</Badge>
                </div>

                <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-foreground">
                  &ldquo;{item.message}&rdquo;
                </blockquote>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-display text-base font-bold text-foreground">{item.client}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.role}, {item.organisation}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.sourceNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
