import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { GUIDES } from "@/data/blog";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Growth Guides & Checklists",
  description:
    "Step-by-step planning checklists for healthcare clinic growth, education admission funnels, local SEO visibility and conversion-focused landing pages.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Guides" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Strategic Guides"
            title="Step-by-Step Frameworks for Stronger Enquiries"
            description="Practical checklists designed for hospital owners, doctors, school directors, founders and marketing leads planning their next growth cycle."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {GUIDES.map((guide) => (
              <article
                key={guide.slug}
                className="flex h-full flex-col rounded-3xl border border-border bg-surface p-7"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="purple">{guide.category}</Badge>
                  <Badge variant="neutral">{guide.audience}</Badge>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
                  {guide.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {guide.summary}
                </p>

                <ol className="mt-6 flex-1 space-y-3 border-t border-border pt-5">
                  {guide.steps.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-surface-accent font-mono text-xs font-bold text-primary-ink">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-5">
                  <Button asChild size="md" variant="primary">
                    <Link href={guide.ctaHref}>
                      {guide.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild size="md" variant="outline">
                    <Link href={guide.articleHref}>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Read Full Guide
                    </Link>
                  </Button>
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
