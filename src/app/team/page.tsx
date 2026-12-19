import { Info } from "lucide-react";
import { TEAM_DISCIPLINES, TEAM_MEMBERS } from "@/data/team";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata = buildMetadata({
  title: "Leadership & Team",
  description:
    "Meet Vriddhi Media's multi-disciplinary team across web development, performance marketing, social media, creative design, content and video editing.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Leadership & Team" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Our People"
            title="Our Team Is Our Strength"
            description="Multi-disciplinary specialists collaborating across strategy, web engineering, creative design, video editing, content, social media and performance advertising."
          />

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-surface-subtle p-5 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink" aria-hidden="true" />
            <span>
              <strong className="text-foreground">Accuracy notice:</strong> Only published team names
              and roles are displayed below—no academic credentials, years of experience or
              synthetic portraits are invented. Leadership names and approved portraits may be added
              once verified in <code className="rounded bg-muted px-1 py-0.5">src/data/team.ts</code>.
            </span>
          </div>

          <div className="mt-12 space-y-10">
            {TEAM_DISCIPLINES.map((discipline) => {
              const members = TEAM_MEMBERS.filter((m) => m.discipline === discipline);
              if (members.length === 0) return null;
              return (
                <section key={discipline} aria-labelledby={`heading-${discipline}`}>
                  <div className="mb-4 flex items-center gap-3">
                    <h2
                      id={`heading-${discipline}`}
                      className="font-display text-xl font-bold text-foreground"
                    >
                      {discipline}
                    </h2>
                    <Badge variant="neutral">{members.length}</Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {members.map((member) => (
                      <article
                        key={member.name}
                        className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-purple font-display text-sm font-bold text-white"
                        >
                          {member.initials}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-bold text-foreground">
                            {member.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
      <FinalCta
        title="Want to Build With Our Team?"
        description="Explore published full-time roles or reach out if you bring strong craft across performance marketing, design, engineering or content."
        primaryLabel="View Careers"
        primaryHref="/careers"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
