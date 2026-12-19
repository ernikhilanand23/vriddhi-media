import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container max-w-2xl text-center">
        <div className="mx-auto mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-purple/40 bg-surface-accent text-primary-ink">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">Error 404</p>
        <h1 className="fluid-h1 mt-3 font-display font-bold text-foreground">
          This Page Could Not Be Found
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          The page you are looking for may have moved or been renamed. Explore our growth systems,
          services or head back to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
