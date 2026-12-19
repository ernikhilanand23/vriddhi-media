"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="space-y-6"
    >
      {/* Featured wide testimonial card */}
      <article className="rounded-3xl border border-border-strong bg-surface p-6 shadow-card sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple text-white"
              >
                <Quote className="h-5 w-5" />
              </span>
              <Badge variant="purple">{active.industry}</Badge>
              <Badge variant="orange">{active.publishedResult}</Badge>
            </div>

            <blockquote className="font-display text-lg font-medium leading-relaxed text-foreground sm:text-xl lg:text-2xl">
              &ldquo;{active.message}&rdquo;
            </blockquote>

            <div className="border-t border-border pt-4">
              <p className="font-display text-base font-bold text-foreground">{active.client}</p>
              <p className="text-sm text-muted-foreground">
                {active.role}, {active.organisation}
              </p>
              <p className="mt-1.5 text-xs text-muted-foreground">{active.sourceNote}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-2 lg:flex-col lg:items-end">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-brand-purple hover:bg-surface-accent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-brand-purple hover:bg-surface-accent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs font-semibold text-muted-foreground" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
          </div>
        </div>
      </article>

      {/* Direct selector grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((item, idx) => {
          const isCurrent = idx === index;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-current={isCurrent ? "true" : undefined}
              className={cn(
                "rounded-2xl border p-4 text-left transition-colors",
                isCurrent
                  ? "border-brand-orange bg-surface-accent"
                  : "border-border bg-surface hover:border-border-strong"
              )}
            >
              <p className="text-xs font-bold uppercase tracking-wide text-accent-ink">
                {item.publishedResult}
              </p>
              <p className="mt-1.5 font-display text-sm font-bold text-foreground">{item.client}</p>
              <p className="text-xs text-muted-foreground">{item.organisation}</p>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Note: Testimonials and associated result figures are reproduced from published statements on
        the existing Vriddhi Media website and are not independently audited figures. Star ratings
        are intentionally omitted where no verified third-party rating aggregate is available.
      </p>
    </div>
  );
}
