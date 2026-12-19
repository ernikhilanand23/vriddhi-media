import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, Info, PlayCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DynamicIcon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd data={serviceSchema(service)} />
      {service.faqs.length > 0 && <JsonLd data={faqSchema(service.faqs)} />}

      {/* Hero */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Services", href: "/services" }, { label: service.title }]}
          />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple text-white">
                  <DynamicIcon name={service.icon} className="h-5 w-5" />
                </span>
                <Badge variant="orange">{service.category}</Badge>
              </div>
              <h1 className="fluid-h1 font-display font-extrabold text-foreground">
                {service.headline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.intro}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild size="lg" variant="primary">
                  <Link href="/contact">
                    {service.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/portfolio">View Related Work</Link>
                </Button>
              </div>
            </div>

            <aside className="rounded-3xl border border-border-strong bg-surface p-6 lg:col-span-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-accent-ink">
                Strategic Focus
              </h2>
              <ul className="mt-4 space-y-3">
                {service.outcomesFocus.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {service.disclaimerNote && (
            <div className="mt-8 flex items-start gap-2.5 rounded-2xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
              <span>{service.disclaimerNote}</span>
            </div>
          )}
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-surface-subtle py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Scope & Capabilities"
            title={`What ${service.shortTitle} Includes`}
            description="Tailored execution aligned with your business sector, target audience and conversion goals."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, idx) => (
              <div key={cap.title} className="rounded-2xl border border-border bg-surface p-6">
                <span className="font-mono text-xs font-bold text-accent-ink">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-foreground">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-border py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Execution Flow"
            title={`Our ${service.shortTitle} Process`}
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div key={step.step} className="rounded-2xl border border-border bg-surface p-6">
                <span className="font-mono text-sm font-bold text-accent-ink">{step.step}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Video Showcase (Creative Design page) */}
      {service.videoShowcase && service.videoShowcase.length > 0 && (
        <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
          <div className="container">
            <SectionHeading
              eyebrow="Video Showcase"
              title="Verified Creative & Video Portfolio"
              description="Four unique portfolio videos embedded directly from Vriddhi Media's published YouTube showcase (duplicates removed)."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {service.videoShowcase.map((video) => (
                <article
                  key={video.id}
                  className="overflow-hidden rounded-2xl border border-border bg-surface"
                >
                  <div className="aspect-video w-full bg-brand-charcoal">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                  <div className="flex items-start gap-3 p-5">
                    <PlayCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent-ink"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-bold text-foreground">
                        {video.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {video.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Client Contexts (SEO / Local SEO / Social Media / Web Design) */}
      {service.clientContexts && service.clientContexts.length > 0 && (
        <section className="border-t border-border bg-surface-subtle py-16 sm:py-20">
          <div className="container">
            <SectionHeading
              eyebrow="Client Contexts"
              title={`Published ${service.shortTitle} Examples`}
              description="Accurate client contexts matching each organisation's true industry sector."
            />
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {service.clientContexts.map((ctx) => (
                <article
                  key={ctx.name}
                  className="flex flex-col rounded-2xl border border-border bg-surface p-6"
                >
                  <Badge variant="purple" className="w-fit">
                    {ctx.industry}
                  </Badge>
                  <h3 className="mt-3 font-display text-lg font-bold text-foreground">
                    {ctx.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {ctx.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
                    {ctx.caseStudySlug && (
                      <Link
                        href={`/case-studies/${ctx.caseStudySlug}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary-ink hover:text-accent-ink"
                      >
                        Read Context
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                    {ctx.externalUrl && (
                      <a
                        href={ctx.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                      >
                        Visit Website
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Service FAQs */}
      {service.faqs.length > 0 && (
        <section className="border-t border-border py-16 sm:py-20">
          <div className="container max-w-4xl">
            <SectionHeading
              eyebrow="FAQs"
              title={`Questions About ${service.shortTitle}`}
              align="center"
              className="mb-8"
            />
            <FaqSection faqs={service.faqs} />
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="border-t border-border bg-surface-subtle py-14 sm:py-16">
        <div className="container">
          <h2 className="font-display text-xl font-bold text-foreground">Explore Other Services</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {otherServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-brand-purple/55"
              >
                <span className="font-display text-sm font-bold text-foreground">{srv.title}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta primaryLabel={service.ctaLabel} />
    </>
  );
}
