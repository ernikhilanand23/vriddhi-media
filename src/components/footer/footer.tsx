import Link from "next/link";
import { Mail, MapPin, Phone, Instagram, Youtube, Facebook } from "lucide-react";
import { FOOTER_COLUMNS, SITE } from "@/data/site";
import { BrandLogo } from "@/components/ui/logo";

function SocialIcon({ name }: { name: string }) {
  if (name === "Instagram") return <Instagram className="h-4 w-4" aria-hidden="true" />;
  if (name === "YouTube") return <Youtube className="h-4 w-4" aria-hidden="true" />;
  return <Facebook className="h-4 w-4" aria-hidden="true" />;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="container py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1 — Brand */}
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo size="md" />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE.shortDescription}
            </p>
            <div className="space-y-2.5 text-sm text-muted-foreground">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                <span>{SITE.contact.displayAddress}</span>
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Phone className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                <a
                  href={SITE.contact.phoneLinks[0]}
                  className="transition-colors hover:text-foreground"
                >
                  {SITE.contact.phones[0]}
                </a>
                <span aria-hidden="true" className="opacity-40">
                  /
                </span>
                <a
                  href={SITE.contact.phoneLinks[1]}
                  className="transition-colors hover:text-foreground"
                >
                  {SITE.contact.phones[1]}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="break-all transition-colors hover:text-foreground"
                >
                  {SITE.contact.email}
                </a>
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              {SITE.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vriddhi Media on ${social.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:border-brand-purple/50 hover:text-foreground"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Solutions */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {FOOTER_COLUMNS.solutions.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {FOOTER_COLUMNS.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Company */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {FOOTER_COLUMNS.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5 — Resources */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {FOOTER_COLUMNS.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            {FOOTER_COLUMNS.legal.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
