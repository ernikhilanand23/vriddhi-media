import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy practices and frontend data-handling disclosures for the Vriddhi Media website.",
  path: "/legal/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container max-w-4xl">
        <Breadcrumbs items={[{ label: "Legal" }, { label: "Privacy Policy" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Privacy Policy"
          description={`Effective date: 19 December 2026 • ${SITE.name}`}
        />
        <div className="mt-10 space-y-8 rounded-3xl border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground sm:p-8 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              1. Frontend-Only Architecture
            </h2>
            <p>
              This website is operated as a static frontend presentation. It does not operate a
              backend database, server-side form processor, authentication service or user account
              system.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              2. Browser Storage &amp; Personal Information
            </h2>
            <p>
              Only non-personal UI preferences—your Light/Dark theme selection and acknowledgement
              of the storage notice—are stored locally in your browser via{" "}
              <code className="rounded bg-muted px-1 py-0.5">localStorage</code>. Enquiry form inputs
              are validated in memory and never transmitted to a server or saved in browser storage
              on this frontend build.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">
              3. Direct External Communications
            </h2>
            <p>
              When you choose to contact {SITE.name} directly via phone, email (
              {SITE.contact.email}), WhatsApp, Maps or social platforms, your communication is
              governed by the respective provider&apos;s privacy terms.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">4. Embedded Content</h2>
            <p>
              The Creative Design page embeds portfolio videos via privacy-enhanced YouTube embeds (
              <code className="rounded bg-muted px-1 py-0.5">youtube-nocookie.com</code>), which are
              governed by YouTube/Google&apos;s privacy policies when interacted with.
            </p>
          </section>
          <section className="space-y-2.5">
            <h2 className="font-display text-lg font-bold text-foreground">5. Contact</h2>
            <p>
              For privacy questions, write to{" "}
              <a
                href={`mailto:${SITE.contact.email}`}
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                {SITE.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
