"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { INSIGHT_ARTICLES, INSIGHT_CATEGORIES } from "@/data/blog";
import type { InsightCategory } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function InsightsGrid({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<InsightCategory>("All");

  const filtered =
    category === "All"
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((article) => article.category === category);
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter articles by category"
        className="flex flex-wrap gap-2"
      >
        {INSIGHT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
              category === cat
                ? "border-brand-purple bg-brand-purple text-white"
                : "border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {displayed.map((article) => (
          <article
            key={article.slug}
            className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-brand-purple/50"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <Badge variant="purple">{article.category}</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <h3 className="font-display text-lg font-bold leading-snug text-foreground">
              <Link
                href={`/insights/${article.slug}`}
                className="transition-colors hover:text-accent-ink"
              >
                {article.title}
              </Link>
            </h3>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
              {article.excerpt}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <time dateTime={article.updatedDate} className="text-xs text-muted-foreground">
                Updated {article.updatedDate}
              </time>
              <Link
                href={`/insights/${article.slug}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary-ink hover:text-accent-ink"
              >
                Read
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {displayed.length === 0 && (
        <p className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted-foreground">
          No articles available in this category yet.
        </p>
      )}
    </div>
  );
}
