import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Portfolio — Healthcare, Education & E-commerce Work",
  description:
    "Browse Vriddhi Media's published client work across healthcare clinics, hospitals, educational institutions, e-commerce brands and web development.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Portfolio" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Portfolio"
            title="Real Businesses. Real Growth Journeys."
            description="Filter client engagements by sector or capability. No fabricated screenshots, synthetic ad spend or invented metrics are displayed."
            className="mb-10"
          />
          <PortfolioShowcase />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
