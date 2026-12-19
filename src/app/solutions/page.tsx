import Link from "next/link";
import { ArrowRight, GraduationCap, Stethoscope, TrendingUp } from "lucide-react";
import { SOLUTIONS } from "@/data/solutions";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Industry Growth Solutions",
  description:
    "Explore Vriddhi Media's tailored digital growth solutions for Healthcare, Education and E-commerce & Business brands.",
  path: "/solutions",
});

const ICONS = {
  healthcare: Stethoscope,
  education: GraduationCap,
  business: TrendingUp,
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }])} />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Solutions" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Industry Solutions"
            title="Growth Strategies Built Around Your Audience & Sector"
            description="Hospitals, schools and e-commerce brands do not win with identical templates. We align positioning, traffic channels, landing pages and follow-up systems to each sector's real buying behaviour."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SOLUTIONS.map((solution) => {
              const Icon = ICONS[solution.slug];
              return (
                <article
                  key={solution.slug}
                  className="flex h-full flex-col rounded-3xl border border-border bg-surface p-7 transition-colors hover:border-brand-purple/55"
                >
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    {solution.relatedSystem && (
                      <Badge variant="orange">{solution.relatedSystem.code}</Badge>
                    )}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {solution.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-primary-ink">{solution.tagline}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {solution.heroSummary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {solution.audience.map((aud) => (
                      <span
                        key={aud}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {aud}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-border pt-5">
                    <Link
                      href={solution.ctaHref}
                      className="inline-flex items-center gap-2 text-sm font-bold text-accent-ink hover:text-foreground"
                    >
                      <span>{solution.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
