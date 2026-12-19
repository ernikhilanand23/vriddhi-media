import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ExternalLink, Info } from "lucide-react";
import { CASE_STUDIES } from "@/data/case-studies";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FinalCta } from "@/components/sections/final-cta";

export function generateStaticParams() {
  return CASE_STUDIES.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((item) => item.slug === slug);
  if (!cs) return {};
  return buildMetadata({
    title: `${cs.client} — Case Study`,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = CASE_STUDIES.find((item) => item.slug === slug);
  if (!cs) notFound();

  const relatedServices = SERVICES.filter((s) => cs.relatedServiceSlugs.includes(s.slug));

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: cs.client, path: `/case-studies/${cs.slug}` },
        ])}
      />
      <section className="border-b border-border py-14 sm:py-20">
        <div className="container max-w-5xl">
          <Breadcrumbs
            items={[{ label: "Case Studies", href: "/case-studies" }, { label: cs.client }]}
          />

          <div className="flex flex-wrap gap-2">
            <Badge variant="purple">{cs.industry}</Badge>
            {cs.serviceCategories.map((cat) => (
              <Badge key={cat} variant="neutral">
                {cat}
              </Badge>
            ))}
          </div>

          <h1 className="fluid-h1 mt-4 font-display font-extrabold text-foreground">
            {cs.client}: {cs.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {cs.summary}
          </p>

          {cs.publishedClaim && (
            <div className="mt-8 rounded-3xl border border-brand-orange/40 bg-surface p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
                Published Website Claim
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold text-foreground sm:text-5xl">
                {cs.publishedClaim.value}
              </p>
              <p className="mt-1 text-base font-semibold text-foreground">
                {cs.publishedClaim.label}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">{cs.publishedClaim.sourceNote}</p>
            </div>
          )}

          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
            <span>{cs.verificationNote}</span>
          </div>

          {cs.externalUrl && (
            <div className="mt-6">
              <Button asChild variant="outline">
                <a href={cs.externalUrl} target="_blank" rel="noopener noreferrer">
                  Visit Verified Live Website
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container max-w-5xl space-y-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-foreground">Engagement Context</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {cs.context}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-foreground">Outcome Summary</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {cs.outcomeSummary}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">Strategic Focus</h2>
              <ul className="mt-4 space-y-3">
                {cs.strategicFocus.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-4 text-sm text-foreground"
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
              <h2 className="font-display text-xl font-bold text-foreground">Services Applied</h2>
              <ul className="mt-4 space-y-3">
                {cs.servicesApplied.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-border bg-surface p-4 text-sm text-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {relatedServices.length > 0 && (
            <div className="border-t border-border pt-10">
              <h2 className="font-display text-xl font-bold text-foreground">Related Services</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-brand-purple/55"
                  >
                    <span className="text-sm font-bold text-foreground">{srv.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
