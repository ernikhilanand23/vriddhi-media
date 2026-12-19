"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from "@/data/portfolio";
import type { PortfolioCategory } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type PortfolioShowcaseProps = {
  limit?: number;
  showViewAll?: boolean;
};

export function PortfolioShowcase({ limit, showViewAll = false }: PortfolioShowcaseProps) {
  const [category, setCategory] = useState<PortfolioCategory>("All");

  const filtered =
    category === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.categories.includes(category));

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Accessible filter buttons */}
      <div
        role="group"
        aria-label="Filter portfolio by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {PORTFOLIO_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(cat)}
              className={cn(
                "min-h-[42px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                active
                  ? "border-brand-orange bg-brand-orange text-brand-charcoal"
                  : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {displayed.map((item) => (
          <article
            key={item.id}
            className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/50"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <Badge variant="purple">{item.industry}</Badge>
              <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Client Project
              </span>
            </div>

            <h3 className="font-display text-xl font-bold leading-snug text-foreground">
              {item.client}
            </h3>
            <p className="mt-1 text-sm font-medium text-accent-ink">{item.serviceCategory}</p>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>

            {item.highlightNote && (
              <p className="mt-4 rounded-xl border border-border bg-surface-subtle px-3 py-2 text-xs text-muted-foreground">
                {item.highlightNote}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4">
              {item.caseStudySlug && (
                <Link
                  href={`/case-studies/${item.caseStudySlug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink transition-colors hover:text-accent-ink"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>{item.externalLabel ?? "Visit Website"}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {displayed.length === 0 && (
        <p className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted-foreground">
          No projects match this filter yet.
        </p>
      )}

      {showViewAll && (
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/portfolio"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border-strong bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-accent"
          >
            View Full Portfolio
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/case-studies"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand-purple px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-purple-deep"
          >
            Explore All Case Studies
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
