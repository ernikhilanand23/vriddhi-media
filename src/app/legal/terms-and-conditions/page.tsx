import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Terms governing use of the Vriddhi Media website and published informational content.",
  path: "/legal/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container max-w-4xl">
        <Breadcrumbs items={[{ label: "Legal" }, { label: "Terms & Conditions" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Terms & Conditions"
          description={`Effective date: 19 December 2026 • ${SITE.name}`}
        />
        <div className="mt-10 space-y-8 rounded-3xl border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground sm:p-8 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              1. Informational Purpose
            </h2>
            <p>
              All service outlines, growth frameworks (including LVS90 and AGN90), guides and
              articles published on this website are provided for general informational purposes and
              do not constitute binding commercial proposals or outcome guarantees.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              2. Intellectual Property
            </h2>
            <p>
              The {SITE.name} brand name, supplied logo artwork and original website copy are the
              property of {SITE.name}. Third-party client names and referenced organisations remain
              the trademarks of their respective owners.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              3. External Links
            </h2>
            <p>
              This site links to selected external websites (such as verified social profiles,
              Google Maps and live client sites). {SITE.name} does not control external site uptime,
              content or terms.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              4. Formal Engagement Terms
            </h2>
            <p>
              Any marketing, development, advertising or consulting engagement is governed solely by
              a written agreement signed by both parties specifying deliverables, timelines and fees.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
