import Link from "next/link";
import { Activity, ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { GROWTH_SYSTEMS } from "@/data/solutions";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Signature Growth Systems — LVS90 & AGN90",
  description:
    "Explore LVS90 (Healthcare Growth System) and AGN90 (Education Growth System)—Vriddhi Media's structured 90-day conceptual marketing frameworks.",
  path: "/growth-systems",
});

export default function GrowthSystemsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Growth Systems", path: "/growth-systems" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Growth Systems" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Proprietary Frameworks"
            title="LVS90 & AGN90: Structured 90-Day Growth Systems"
            description="Instead of running disconnected monthly activities, we organise visibility, acquisition and conversion follow-up into clear, sector-specific 90-day frameworks."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {GROWTH_SYSTEMS.map((sys) => {
              const isLvs = sys.code === "LVS90";
              return (
                <article
                  key={sys.slug}
                  className="flex h-full flex-col rounded-3xl border border-border-strong bg-surface p-7 sm:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={
                        isLvs
                          ? "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange text-brand-charcoal"
                          : "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple text-white"
                      }
                    >
                      {isLvs ? (
                        <Activity className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <Compass className="h-6 w-6" aria-hidden="true" />
                      )}
                    </span>
                    <Badge variant="orange">{sys.industryLabel}</Badge>
                  </div>

                  <h2 className="mt-5 font-display text-3xl font-bold text-foreground">
                    {sys.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {sys.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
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

                  <div className="mt-7 flex-1 space-y-2.5 border-t border-border pt-6">
                    {sys.phases.map((p) => (
                      <div key={p.phase} className="rounded-xl border border-border bg-background/70 p-3.5">
                        <p className="text-sm font-bold text-foreground">
                          <span className="text-accent-ink">{p.phase}:</span> {p.title}{" "}
                          <span className="font-normal text-muted-foreground">({p.timeframe})</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 pt-2">
                    <Button asChild size="lg" variant={isLvs ? "primary" : "secondary"}>
                      <Link href={`/growth-systems/${sys.slug}`}>
                        Discover {sys.code}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Note: LVS90 and AGN90 are conceptual agency frameworks. Scope, deliverables and timelines
            are tailored per engagement without guaranteed numeric outcome claims.
          </p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
