import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { PROCESS_STEPS, SITE, WHAT_WE_DO, WHY_VRIDDHI } from "@/data/site";
import { GROWTH_SYSTEMS, SOLUTIONS } from "@/data/solutions";
import { TEAM_MEMBERS } from "@/data/team";
import { INSIGHT_ARTICLES } from "@/data/blog";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { DynamicIcon } from "@/components/ui/icon";
import { Reveal } from "@/components/animations/reveal";
import { HeroGrowthSystem } from "@/components/sections/hero-growth-system";
import { ClientShowcase } from "@/components/sections/client-showcase";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { TestimonialCarousel } from "@/components/sections/testimonial-carousel";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Vriddhi Media — Performance Marketing & Business Growth Systems",
  description:
    "Vriddhi Media helps healthcare institutions, educational organisations and commercial brands build predictable lead generation, SEO, performance marketing and conversion systems.",
  path: "/",
});

const SOLUTION_ICONS = {
  healthcare: Stethoscope,
  education: GraduationCap,
  business: TrendingUp,
};

export default function HomePage() {
  const featuredInsights = [
    INSIGHT_ARTICLES[0],
    INSIGHT_ARTICLES[5],
    INSIGHT_ARTICLES[10],
  ];

  return (
    <>
      <JsonLd data={faqSchema(HOMEPAGE_FAQS)} />

      {/* SECTION 02 — HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border py-10 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 light-subtle-grid opacity-80 dark:bg-subtle-grid dark:opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-brand-purple/20 blur-3xl dark:bg-brand-purple/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-brand-orange/10 blur-3xl dark:bg-brand-orange/15"
        />

        <div className="container relative">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground">
                <span className="h-2 w-2 shrink-0 rounded-full bg-brand-orange" aria-hidden="true" />
                <span>Business Growth &amp; Performance Marketing Partner</span>
              </div>

              <h1 className="fluid-h1 font-display font-extrabold text-foreground">
                We Don&apos;t Just Market Businesses.{" "}
                <span className="text-accent-ink">We Build Systems</span> That Drive Growth.
              </h1>

              <div className="max-w-2xl space-y-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Vriddhi Media is a performance marketing and business growth agency helping
                  businesses attract the right audience, generate qualified leads, convert prospects
                  into customers and build sustainable revenue.
                </p>
                <p>
                  We combine strategy, technology, performance marketing, creative execution and
                  conversion optimisation to create measurable growth opportunities.
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Button asChild size="lg" variant="primary">
                  <Link href="/contact">
                    Let&apos;s Build Your Growth System
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/portfolio">Explore Our Work</Link>
                </Button>
              </div>

              <p className="border-t border-border pt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:text-sm">
                {SITE.trustLine}
              </p>
            </div>

            <div className="lg:col-span-5">
              <HeroGrowthSystem />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — CREDIBILITY AND CLIENT SHOWCASE */}
      <ClientShowcase />

      {/* SECTION 04 — RESULTS AND EXPERIENCE */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SITE.headlineMetrics.map((metric, idx) => (
              <Reveal key={metric.label} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 sm:p-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
                      {metric.unit}
                    </p>
                    <p className="mt-2 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                      {metric.value}
                    </p>
                    <h2 className="mt-2 font-display text-lg font-bold text-foreground">
                      {metric.label}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {metric.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            {SITE.metricsDisclaimer}
          </p>
        </div>
      </section>

      {/* SECTION 05 — INDUSTRY SOLUTIONS */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Industry Solutions"
            title="Growth Strategies Built Around Your Industry"
            description="Every industry has different customers, buying behaviours, challenges and conversion journeys. We build strategies according to the business and its audience rather than applying the same marketing formula everywhere."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SOLUTIONS.map((solution, idx) => {
              const Icon = SOLUTION_ICONS[solution.slug];
              const isHighlighted = solution.slug !== "business";
              return (
                <Reveal key={solution.slug} delay={idx * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/55 sm:p-8">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className={
                          isHighlighted
                            ? "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple text-white"
                            : "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange text-brand-charcoal"
                        }
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      {solution.relatedSystem && (
                        <Badge variant="orange">{solution.relatedSystem.code}</Badge>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {solution.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-primary-ink">{solution.tagline}</p>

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

                    <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {solution.corePromise}
                    </p>

                    <div className="mt-6 border-t border-border pt-5">
                      <Link
                        href={solution.ctaHref}
                        className="inline-flex items-center gap-2 text-sm font-bold text-accent-ink transition-colors hover:text-foreground"
                      >
                        <span>{solution.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06 — SIGNATURE GROWTH SYSTEMS */}
      <section className="border-t border-border py-16 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Signature Growth Systems"
            title="Not Just Marketing. A Structured Growth System."
            description="Vriddhi Media combines strategy, performance marketing, creative execution, search visibility and enquiry follow-up into defined 90-day frameworks designed around sector realities."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {GROWTH_SYSTEMS.map((sys) => {
              const isLvs = sys.code === "LVS90";
              return (
                <article
                  key={sys.slug}
                  className="flex h-full flex-col rounded-3xl border border-border-strong bg-surface p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={
                          isLvs
                            ? "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange text-brand-charcoal"
                            : "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple text-white"
                        }
                      >
                        {isLvs ? (
                          <Activity className="h-6 w-6" />
                        ) : (
                          <Compass className="h-6 w-6" />
                        )}
                      </span>
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent-ink">
                          {sys.industryLabel} System
                        </p>
                        <h3 className="font-display text-2xl font-bold text-foreground">
                          {sys.code}
                        </h3>
                      </div>
                    </div>
                    <Badge variant="neutral">90-Day Conceptual Framework</Badge>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {sys.summary}
                  </p>

                  {/* Objectives */}
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {sys.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                          aria-hidden="true"
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>

                  {/* 3 Phases */}
                  <div className="mt-6 space-y-3 border-t border-border pt-6">
                    {sys.phases.map((p) => (
                      <div
                        key={p.phase}
                        className="rounded-2xl border border-border bg-background/70 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-display text-sm font-bold text-foreground">
                            <span className="mr-2 text-accent-ink">{p.phase}:</span>
                            {p.title}
                          </p>
                          <span className="text-xs font-medium text-muted-foreground">
                            {p.timeframe}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {p.focus}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                    <Button asChild variant={isLvs ? "primary" : "secondary"}>
                      <Link href={`/growth-systems/${sys.slug}`}>
                        Discover {sys.code}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Proposed framework; no guaranteed numeric outcome claims.
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — WHAT WE DO */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Everything Your Business Needs to Grow Digitally"
            description="We integrate marketing, creative execution, technology and conversion strategy to help businesses grow through a connected digital ecosystem."
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHAT_WE_DO.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 0.04} className="h-full">
                <Link
                  href={cap.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/55"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-primary-ink transition-colors group-hover:bg-brand-purple group-hover:text-white"
                  >
                    <DynamicIcon name={cap.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-foreground">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {cap.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink">
                    <span>Learn More</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — OUR WORK / CASE STUDIES */}
      <section className="border-t border-border py-16 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Our Work"
            title="Real Businesses. Real Growth Journeys."
            description="We believe in showing how strategy, execution and consistent optimisation can create meaningful business impact."
            className="mb-10"
          />
          <PortfolioShowcase showViewAll />
        </div>
      </section>

      {/* SECTION 09 — CLIENT TESTIMONIALS */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Testimonials"
            title="Our Clients' Growth Speaks for Us"
            description="Published perspectives from hospital founders, clinicians, school directors, education leaders and e-commerce founders."
            className="mb-10"
          />
          <TestimonialCarousel />
        </div>
      </section>

      {/* SECTION 10 — OUR PROCESS */}
      <section className="border-t border-border py-16 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Our Process"
            title="A Clear Strategy. A Structured Execution. Measurable Progress."
            description="Five connected stages turn business objectives into disciplined execution and continuous refinement."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05} className="h-full">
                <div className="relative flex h-full flex-col rounded-2xl border border-border bg-surface p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-accent-ink">{item.step}</span>
                    {idx < PROCESS_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-muted-foreground/50 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — WHY VRIDDHI MEDIA */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20 lg:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Why Vriddhi Media"
            title="More Than an Agency. A Growth Partner."
            description="We bring together industry focus, creative clarity, web engineering and disciplined performance execution under one collaborative model."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_VRIDDHI.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-surface p-5"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-accent text-primary-ink"
                >
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 — TEAM SECTION */}
      <section className="border-t border-border py-16 sm:py-20 lg:py-24">
        <div className="container">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our Team"
              title="Our Team Is Our Strength"
              description="Our team brings together creative, technical and marketing expertise to plan, execute and optimise growth strategies."
            />
            <Button asChild variant="outline" className="w-fit shrink-0">
              <Link href="/team">
                Meet the Full Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-purple font-display text-sm font-bold text-white"
                >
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
          <p className="mt-4 text-xs text-muted-foreground">
            Leadership profiles and verified portrait assets will be added once confirmed and
            approved for public display.
          </p>
        </div>
      </section>

      {/* SECTION 13 — INSIGHTS / BLOG */}
      <section className="border-t border-border bg-surface-subtle py-16 sm:py-20 lg:py-24">
        <div className="container">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Insights"
              title="Ideas, Insights & Strategies for Business Growth"
              description="Original, practical guides across healthcare marketing, education admissions, performance campaigns, SEO and conversion systems."
            />
            <Button asChild variant="outline" className="w-fit shrink-0">
              <Link href="/insights">
                View All Articles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredInsights.map((article) => (
              <article
                key={article.slug}
                className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/50"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="purple">{article.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-foreground">
                  <Link href={`/insights/${article.slug}`} className="hover:text-accent-ink">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {article.excerpt}
                </p>
                <div className="mt-5 border-t border-border pt-4">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary-ink hover:text-accent-ink"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 14 — FAQ */}
      <section className="border-t border-border py-16 sm:py-20 lg:py-24">
        <div className="container max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Direct answers to common questions about our industry focus, growth systems, services and engagement process."
            align="center"
            className="mb-10"
          />
          <FaqSection faqs={HOMEPAGE_FAQS} />
        </div>
      </section>

      {/* SECTION 15 — FINAL CONVERSION SECTION */}
      <FinalCta />
    </>
  );
}
