import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import { GROWTH_SYSTEMS } from "@/data/solutions";
import { SERVICES } from "@/data/services";
import { CASE_STUDIES } from "@/data/case-studies";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export function generateStaticParams() {
  return GROWTH_SYSTEMS.map((sys) => ({ slug: sys.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sys = GROWTH_SYSTEMS.find((item) => item.slug === slug);
  if (!sys) return {};
  return buildMetadata({
    title: sys.name,
    description: sys.summary,
    path: `/growth-systems/${sys.slug}`,
    keywords: [sys.code, sys.name, `${sys.industryLabel} marketing system`, "Vriddhi Media"],
  });
}

export default async function GrowthSystemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sys = GROWTH_SYSTEMS.find((item) => item.slug === slug);
  if (!sys) notFound();

  const relatedServices = SERVICES.filter((s) => sys.relatedServiceSlugs.includes(s.slug));
  const relatedStudies = CASE_STUDIES.filter((cs) => sys.relatedCaseStudySlugs.includes(cs.slug));

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Growth Systems", path: "/growth-systems" },
          { name: sys.code, path: `/growth-systems/${sys.slug}` },
        ])}
      />
      <JsonLd data={faqSchema(sys.faqs)} />

      <section className="border-b border-border py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Growth Systems", href: "/growth-systems" },
              { label: sys.name },
            ]}
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap gap-2">
                <Badge variant="orange">{sys.code}</Badge>
                <Badge variant="purple">{sys.industryLabel} Framework</Badge>
              </div>
              <h1 className="fluid-h1 font-display font-extrabold text-foreground">{sys.name}</h1>
              <p className="text-lg font-medium text-primary-ink">{sys.tagline}</p>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {sys.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg" variant="primary">
                  <Link href="/contact">
                    Request a {sys.code} Discovery Call
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href={sys.solutionHref}>View {sys.industryLabel} Solution</Link>
                </Button>
              </div>
            </div>

            <aside className="rounded-3xl border border-border-strong bg-surface p-6 lg:col-span-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-accent-ink">
                Published Objectives
              </h2>
              <ul className="mt-4 space-y-3">
                {sys.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
            <span>{sys.frameworkNote}</span>
          </div>
        </div>
      </section>

      {/* 90-day phases */}
      <section className="py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="90-Day Journey"
            title={`Inside the Three Phases of ${sys.code}`}
            description="A conceptual roadmap sequencing foundation, demand generation and conversion refinement."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {sys.phases.map((p) => (
              <article
                key={p.phase}
                className="flex h-full flex-col rounded-3xl border border-border-strong bg-surface p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="orange">{p.phase}</Badge>
                  <span className="text-xs font-semibold text-muted-foreground">{p.timeframe}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-foreground">{p.title}</h2>
                <p className="mt-2 text-sm font-medium text-primary-ink">{p.focus}</p>
                <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for + Connected Services */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <h2 className="fluid-h2 font-display font-bold text-foreground">
                Who {sys.code} Is Designed For
              </h2>
              <ul className="mt-6 space-y-3">
                {sys.whoItIsFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm text-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="fluid-h2 font-display font-bold text-foreground">
                Supporting Capabilities
              </h2>
              <div className="mt-6 space-y-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-brand-purple/55"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-foreground">{srv.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{srv.summary}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedStudies.length > 0 && (
        <section className="border-t border-border py-16 sm:py-20">
          <div className="container">
            <SectionHeading
              eyebrow="Related Engagements"
              title={`Published ${sys.industryLabel} Client Contexts`}
            />
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedStudies.map((cs) => (
                <article
                  key={cs.slug}
                  className="flex flex-col rounded-2xl border border-border bg-surface p-6"
                >
                  <h3 className="font-display text-lg font-bold text-foreground">{cs.client}</h3>
                  <p className="mt-2.5 flex-1 text-sm text-muted-foreground">{cs.summary}</p>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-accent-ink"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="container max-w-4xl">
          <SectionHeading
            eyebrow="FAQs"
            title={`Questions About ${sys.code}`}
            align="center"
            className="mb-8"
          />
          <FaqSection faqs={sys.faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
