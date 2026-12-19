import { ExternalLink, Facebook, Info, Instagram, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/forms/contact-form";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Contact Us — Start Your Growth Conversation",
  description:
    "Reach Vriddhi Media in Bengaluru for healthcare growth, education admissions, performance marketing, SEO and website development consultations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <section className="py-14 sm:py-20">
        <div className="container">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <SectionHeading
            as="h1"
            eyebrow="Contact Vriddhi Media"
            title="Let's Talk About Your Next Growth Opportunity."
            description="Share your goals, sector and current bottlenecks. We'll map practical next steps across visibility, acquisition, web conversion and enquiry follow-up."
          />

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct Contact Column */}
            <aside id="contact-direct" className="space-y-5 lg:col-span-5">
              <div className="rounded-3xl border border-border bg-surface p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Direct Contact Details
                </h2>
                <div className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-accent text-primary-ink">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">Office Address</p>
                      <p className="mt-0.5 leading-relaxed text-muted-foreground">
                        {SITE.contact.displayAddress}
                      </p>
                      <a
                        href={SITE.contact.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent-ink hover:underline"
                      >
                        Open in Google Maps
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-accent text-primary-ink">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">Phone</p>
                      <div className="mt-0.5 flex flex-col gap-1">
                        {SITE.contact.phones.map((phone, i) => (
                          <a
                            key={phone}
                            href={SITE.contact.phoneLinks[i]}
                            className="text-muted-foreground transition-colors hover:text-foreground"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-accent text-primary-ink">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground">Email</p>
                      <a
                        href={`mailto:${SITE.contact.email}`}
                        className="mt-0.5 block break-all text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {SITE.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border pt-5">
                  <Button asChild size="sm" variant="primary">
                    <a href={SITE.contact.whatsAppHref} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp Chat
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <a href={SITE.contact.phoneLinks[0]}>
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Now
                    </a>
                  </Button>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="rounded-3xl border border-border bg-surface p-6">
                <h2 className="font-display text-base font-bold text-foreground">
                  Verified Social Channels
                </h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {SITE.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-border bg-background px-3.5 text-sm font-medium text-foreground transition-colors hover:border-brand-purple/55"
                    >
                      {social.name === "Instagram" && (
                        <Instagram className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                      )}
                      {social.name === "YouTube" && (
                        <Youtube className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                      )}
                      {social.name === "Facebook" && (
                        <Facebook className="h-4 w-4 text-accent-ink" aria-hidden="true" />
                      )}
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Editable source note */}
              <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface-subtle p-4 text-xs leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
                <span>
                  Contact details are sourced directly from the existing Vriddhi Media website and
                  centralised in <code className="rounded bg-muted px-1 py-0.5">src/data/site.ts</code>{" "}
                  for easy updates once the official domain email is confirmed.
                </span>
              </div>
            </aside>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
