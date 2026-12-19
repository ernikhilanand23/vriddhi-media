import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { DynamicIcon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Digital Growth & Performance Marketing Services",
  description:
    "Explore Vriddhi Media's 9 integrated capabilities across Performance Marketing, SEO, Local SEO, Social Media, Creative Design, Web Development, PR, Lead Generation and Automation.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Services"
            title="Integrated Capabilities That Power Growth Systems"
            description="Every capability works best when connected—linking search visibility, creative strategy, paid acquisition, conversion-focused websites and structured follow-ups."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/55"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-primary-ink transition-colors group-hover:bg-brand-purple group-hover:text-white">
                    <DynamicIcon name={srv.icon} className="h-5 w-5" />
                  </span>
                  <Badge variant="neutral">{srv.category}</Badge>
                </div>
                <h2 className="mt-5 font-display text-xl font-bold text-foreground">{srv.title}</h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {srv.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink">
                  Explore Service
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
