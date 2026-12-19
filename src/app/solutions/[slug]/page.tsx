import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";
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
  return SOLUTIONS.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = SOLUTIONS.find((item) => item.slug === slug);
  if (!solution) return {};
  return buildMetadata({
    title: solution.title,
    description: solution.heroSummary,
    path: `/solutions/${solution.slug}`,
    keywords: solution.keywords,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = SOLUTIONS.find((item) => item.slug === slug);
  if (!solution) notFound();

  const relatedServices = SERVICES.filter((srv) =>
    solution.relatedServiceSlugs.includes(srv.slug)
  );
  const relatedStudies = CASE_STUDIES.filter((cs) =>
    solution.relatedCaseStudySlugs.includes(cs.slug)
  );

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: solution.title, path: `/solutions/${solution.slug}` },
        ])}
      />
      <JsonLd data={faqSchema(solution.faqs)} />

      {/* Hero */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Solutions", href: "/solutions" }, { label: solution.title }]}
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-8">
              <Badge variant="orange">{solution.tagline}</Badge>
              <h1 className="fluid-h1 font-display font-extrabold text-foreground">
                {solution.heroHeadline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {solution.heroSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg" variant="primary">
                  <Link href="/contact">
                    Book a {solution.shortTitle} Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                {solution.relatedSystem && (
                  <Button asChild size="lg" variant="outline">
                    <Link href={solution.relatedSystem.href}>
                      Discover {solution.relatedSystem.code} System
                    </Link>
                  </Button>
                )}
              </div>
            </div>

            <aside className="rounded-3xl border border-border-strong bg-surface p-6 lg:col-span-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-accent-ink">
                Built For
              </h2>
              <ul className="mt-4 space-y-2.5">
                {solution.audience.map((aud) => (
                  <li key={aud} className="flex items-center gap-2.5 text-sm text-foreground">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-primary-ink"
                      aria-hidden="true"
                    />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                {solution.corePromise}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="bg-surface-subtle py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Key Challenges"
            title={`What Slows Digital Growth in ${solution.shortTitle}`}
            description="We address structural gaps across discovery, trust and follow-up—not just isolated ad metrics."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {solution.challenges.map((ch) => (
              <div key={ch.title} className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-bold text-foreground">{ch.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {ch.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Approach"
            title="Our 3-Stage Growth Architecture"
            description="A disciplined progression from foundational visibility to repeatable conversion refinement."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {solution.approach.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-border bg-surface p-6 sm:p-7"
              >
                <span className="font-mono text-sm font-bold text-accent-ink">{stage.step}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          {solution.relatedSystem && (
            <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-brand-purple/45 bg-surface-accent p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-2xl">
                <Badge variant="orange">{solution.relatedSystem.code}</Badge>
                <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                  {solution.relatedSystem.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {solution.relatedSystem.summary}
                </p>
              </div>
              <Button asChild size="lg" variant="secondary" className="shrink-0">
                <Link href={solution.relatedSystem.href}>
                  Explore {solution.relatedSystem.code}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Capabilities + Related Services */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="fluid-h2 font-display font-bold text-foreground">
                Core Capabilities Included
              </h2>
              <ul className="mt-6 space-y-3">
                {solution.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-sm text-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <h2 className="fluid-h2 font-display font-bold text-foreground">
                Connected Services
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
              eyebrow="Client Contexts"
              title={`Published ${solution.shortTitle} Work`}
              description="Selected client engagements from Vriddhi Media's published portfolio and testimonials."
            />
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedStudies.map((cs) => (
                <article
                  key={cs.slug}
                  className="flex flex-col rounded-2xl border border-border bg-surface p-6"
                >
                  <h3 className="font-display text-lg font-bold text-foreground">{cs.client}</h3>
                  {cs.publishedClaim && (
                    <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-accent-ink">
                      {cs.publishedClaim.value} — {cs.publishedClaim.label}
                    </p>
                  )}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {cs.summary}
                  </p>
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-accent-ink"
                  >
                    View Case Study
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="container max-w-4xl">
          <SectionHeading
            eyebrow="FAQs"
            title={`${solution.title} Questions`}
            align="center"
            className="mb-8"
          />
          <FaqSection faqs={solution.faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
