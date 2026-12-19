import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = buildMetadata({
  title: "Disclaimer",
  description: "Disclosures regarding published client claims, marketing frameworks and frontend demo forms.",
  path: "/legal/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container max-w-4xl">
        <Breadcrumbs items={[{ label: "Legal" }, { label: "Disclaimer" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Disclaimer"
          description={`Important disclosures regarding ${SITE.name} website content.`}
        />
        <div className="mt-10 space-y-8 rounded-3xl border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground sm:p-8 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              1. Published Business &amp; Client Claims
            </h2>
            <p>
              Aggregate figures (such as experience years, project count and collective client
              revenue) and testimonial outcome statements reflect claims published on the existing{" "}
              {SITE.name} website. They are presented as editable figures subject to client
              verification and are not independently audited financial statements or guarantees of
              future performance.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              2. No Guaranteed Outcomes
            </h2>
            <p>
              Digital advertising, SEO, social media and lead nurturing outcomes vary by market
              demand, budget, geography, clinical or institutional reputation, pricing and internal
              follow-up speed. LVS90 and AGN90 are conceptual agency frameworks—not guaranteed
              result contracts.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              3. Frontend Demonstration Boundary
            </h2>
            <p>
              This website is a frontend-only implementation. Form submissions execute client-side
              validation only and display a preview confirmation state. Security-critical operations,
              CRM integrations and live enquiry processing must be connected to a trusted server.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
