import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { CAREER_ROLES } from "@/data/careers";
import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = buildMetadata({
  title: "Careers at Vriddhi Media",
  description:
    "Explore full-time roles across Graphic Design, WordPress Development, Social Media, Content, Video Editing, Project Management, PPC, SEO and Videography.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Careers" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Careers"
            title="Create. Innovate. Grow With Vriddhi Media."
            description="We bring together designers, engineers, writers, editors, paid-media specialists and strategists focused on practical business outcomes."
          />

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-surface-subtle p-5 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-ink" aria-hidden="true" />
            <span>
              <strong className="text-foreground">Hiring status notice:</strong> The nine full-time
              roles below reflect listings published on the existing Vriddhi Media careers page.
              Confirm active hiring status before displaying live-opening badges; no salary ranges,
              work-location policies or benefits are invented.
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAREER_ROLES.map((role) => (
              <article
                key={role.slug}
                className="flex h-full flex-col rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="purple">{role.department}</Badge>
                  <Badge variant="neutral">{role.employmentType}</Badge>
                </div>

                <h2 className="mt-4 font-display text-2xl font-bold text-foreground">
                  {role.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {role.summary}
                </p>

                <div className="mt-5 space-y-2 border-t border-border pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Key Responsibilities
                  </p>
                  <ul className="space-y-2">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex-1 space-y-2 border-t border-border pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Requirements
                  </p>
                  <ul className="space-y-1.5 text-xs text-muted-foreground sm:text-sm">
                    {role.requirements.map((req) => (
                      <li key={req}>&bull; {req}</li>
                    ))}
                  </ul>
                </div>

                <p className="mt-4 text-xs text-muted-foreground">{role.statusNote}</p>

                <div className="mt-5 pt-2">
                  <Button asChild variant="outline" className="w-full">
                    <a
                      href={`mailto:${SITE.contact.email}?subject=${encodeURIComponent(`Role Inquiry: ${role.title}`)}`}
                    >
                      Inquire About {role.title}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-border bg-surface p-7 text-center sm:p-10">
            <h2 className="font-display text-2xl font-bold text-foreground">
              Don&apos;t See Your Exact Discipline?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              Share your portfolio or profile directly via our verified contact email and our team
              can follow up if a matching role opens.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild variant="primary">
                <a href={`mailto:${SITE.contact.email}?subject=General%20Career%20Inquiry`}>
                  Email Your Portfolio
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact Page</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
