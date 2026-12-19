import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

type FinalCtaProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function FinalCta({
  title = "Your Next Stage of Growth Starts With the Right Strategy.",
  description = "Whether you want more patients, more admissions, stronger digital visibility or better customer acquisition, let's build a marketing system around your business goals.",
  primaryLabel = "Book a Growth Consultation",
  primaryHref = "/contact",
  secondaryLabel = "Talk to Our Team",
  secondaryHref = "/contact#contact-direct",
}: FinalCtaProps) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-brand-purple/40 bg-brand-charcoal px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-purple/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="fluid-h2 font-display font-bold text-white">{title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#D8CDE8] sm:text-lg">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" variant="primary">
                <Link href={primaryHref}>
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/5 text-white hover:bg-white/15 hover:text-white"
              >
                <Link href={secondaryHref}>
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  {secondaryLabel}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
