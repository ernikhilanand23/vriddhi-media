import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CASE_STUDIES } from "@/data/case-studies";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Case Studies — Client Growth Journeys",
  description:
    "Explore structured summaries of Vriddhi Media's client engagements across healthcare, education and e-commerce.",
  path: "/case-studies",
});

export default function CaseStudiesIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Case Studies" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Case Studies"
            title="Structured Summaries of Client Growth Engagements"
            description="Transparent accounts of published client contexts, strategic focus areas and website-published outcomes pending independent verification."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/55"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="purple">{cs.industry}</Badge>
                  {cs.publishedClaim && <Badge variant="orange">{cs.publishedClaim.value}</Badge>}
                </div>

                <h2 className="font-display text-xl font-bold text-foreground">{cs.client}</h2>
                <p className="mt-1 text-sm font-medium text-primary-ink">{cs.title}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {cs.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:text-foreground"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {cs.externalUrl && (
                    <a
                      href={cs.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
                    >
                      Live Site
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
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
