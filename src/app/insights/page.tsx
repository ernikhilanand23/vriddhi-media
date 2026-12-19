import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { InsightsGrid } from "@/components/sections/insights-grid";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Insights & Blog — Healthcare, Education & Growth Strategy",
  description:
    "Original, practical articles covering healthcare marketing, education admission funnels, performance advertising, SEO, GEO, AEO and conversion optimisation.",
  path: "/insights",
});

export default function InsightsIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Blog / Insights" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Insights & Blog"
            title="Ideas, Insights & Strategies for Business Growth"
            description="Practical, original frameworks built around how healthcare providers, educational institutions and commercial brands actually acquire customers."
            className="mb-10"
          />
          <InsightsGrid />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
