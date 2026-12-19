import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { SITE, WHY_VRIDDHI } from "@/data/site";
import { SOLUTIONS } from "@/data/solutions";
import { TEAM_MEMBERS } from "@/data/team";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "About Us — Business Growth & Performance Partner",
  description:
    "Learn about Vriddhi Media's vision, mission, core values, industry focus and multi-disciplinary team helping businesses achieve their ambitions through strategic digital growth.",
  path: "/about",
});

const VALUES = [
  {
    title: "Strategy Before Spend",
    description:
      "We clarify positioning, audience intent and conversion paths before recommending media budgets or creative volume.",
  },
  {
    title: "Honesty Over Hype",
    description:
      "We avoid unsupported guarantees, vanity metrics and inflated claims—focusing on transparent reporting and real business relevance.",
  },
  {
    title: "Integrated Execution",
    description:
      "Design, engineering, SEO, social media and paid acquisition reinforce one cohesive growth system.",
  },
  {
    title: "Long-Term Orientation",
    description:
      "We build compounding brand trust and organic discovery alongside immediate customer acquisition.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <section className="border-b border-border py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <SectionHeading
            as="h1"
            eyebrow="About Vriddhi Media"
            title="Helping Businesses Achieve Their Ambitions Through Strategic Digital Growth."
            description="Vriddhi Media is a specialised business growth and performance marketing partner. We combine creative strategy, technology, lead generation, automation planning and conversion optimisation into structured systems built around measurable commercial progress."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-border bg-surface p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">Our Vision</p>
              <h2 className="mt-3 font-display text-2xl font-bold text-foreground">
                Helping Businesses Achieve Their Ambitions
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Our published vision centres on helping ambitious organisations translate digital
                visibility, smart technology and disciplined marketing into sustainable growth and
                stronger customer trust.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-surface p-7">
              <p className="text-xs font-bold uppercase tracking-widest text-primary-ink">
                Our Mission
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-foreground">
                Build Systems That Drive Real Business Outcomes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                We move businesses away from disconnected social posts and short-term ad guesses by
                connecting audience research, creative clarity, performance campaigns, search
                visibility and conversion-focused web experiences.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SITE.headlineMetrics.map((m) => (
              <div key={m.label} className="rounded-2xl border border-border bg-surface p-6">
                <p className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                  {m.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">{m.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{m.unit}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{SITE.metricsDisclaimer}</p>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-surface-subtle py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Core Values"
            title="Principles That Guide How We Work"
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => (
              <div key={val.title} className="rounded-2xl border border-border bg-surface p-6">
                <CheckCircle2 className="h-5 w-5 text-accent-ink" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Differentiators */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Deep Focus Where Trust & Enrolment Matter Most"
          />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SOLUTIONS.map((sol) => (
              <Link
                key={sol.slug}
                href={sol.ctaHref}
                className="flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/55"
              >
                <h3 className="font-display text-xl font-bold text-foreground">{sol.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{sol.corePromise}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink">
                  Explore
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="fluid-h2 font-display font-bold text-foreground">Why Vriddhi Media</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_VRIDDHI.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-5"
                >
                  <DynamicIcon
                    name={item.icon}
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink"
                  />
                  <div>
                    <h3 className="font-display text-sm font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Team Preview */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
        <div className="container">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="People"
              title="Leadership & Specialists"
              description="Our team brings together web engineering, design, paid media, content, social and video editing capabilities."
            />
            <Button asChild variant="outline" className="w-fit">
              <Link href="/team">
                View Full Team Page
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink" aria-hidden="true" />
            <span>
              <strong className="text-foreground">Leadership verification note:</strong> Verified
              founder and leadership names, biographies and portrait assets will be published here
              once approved by Vriddhi Media. No fictional leadership history is included.
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {TEAM_MEMBERS.slice(0, 8).map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-purple font-display text-sm font-bold text-white">
                  {member.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-foreground">
                    {member.name}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
