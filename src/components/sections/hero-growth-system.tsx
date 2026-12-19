"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowDown,
  Compass,
  Filter,
  Search,
  Target,
  Workflow,
} from "lucide-react";

const STAGES = [
  {
    code: "01",
    title: "Discovery & Intent",
    detail: "SEO, Local Maps, Brand Positioning & Search Demand",
    icon: Search,
    tag: "Visibility Layer",
    accent: "purple",
  },
  {
    code: "02",
    title: "Targeted Acquisition",
    detail: "Google Ads, Meta Ads & Performance Creatives",
    icon: Target,
    tag: "Demand Layer",
    accent: "orange",
  },
  {
    code: "03",
    title: "Conversion Architecture",
    detail: "Focused Landing Pages, Mobile UX & Lead Qualification",
    icon: Filter,
    tag: "Funnel Layer",
    accent: "purple",
  },
  {
    code: "04",
    title: "Nurturing & Optimisation",
    detail: "Follow-Up Journeys, Quality Feedback & Scale Planning",
    icon: Workflow,
    tag: "Retention Layer",
    accent: "orange",
  },
] as const;

/**
 * Proprietary conceptual growth-system diagram for the hero section.
 * Intentionally avoids fabricated numbers, fake dashboard metrics, or fake charts.
 */
export function HeroGrowthSystem() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-label="Vriddhi Media connected business growth system diagram"
      className="relative rounded-3xl border border-border-strong bg-surface p-5 shadow-card sm:p-6"
    >
      {/* Header strip */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-purple text-white"
          >
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-foreground">
              Vriddhi Growth Architecture
            </p>
            <p className="text-xs text-muted-foreground">Conceptual Acquisition-to-Conversion Flow</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand-orange/35 bg-brand-orange/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-ink">
          <span
            aria-hidden="true"
            className={prefersReduced ? "h-1.5 w-1.5 rounded-full bg-brand-orange" : "h-1.5 w-1.5 animate-pulse rounded-full bg-brand-orange"}
          />
          System Model
        </span>
      </div>

      {/* Connected 4-stage pipeline */}
      <div className="space-y-2.5">
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isOrange = stage.accent === "orange";
          return (
            <div key={stage.code}>
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex items-start gap-3.5 rounded-2xl border border-border bg-background/80 p-3.5 transition-colors hover:border-brand-purple/50 sm:p-4"
              >
                <span
                  aria-hidden="true"
                  className={
                    isOrange
                      ? "mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-orange text-brand-charcoal"
                      : "mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple text-white"
                  }
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-foreground sm:text-[15px]">
                      <span className="mr-1.5 font-mono text-xs text-accent-ink">{stage.code}</span>
                      {stage.title}
                    </p>
                    <span className="rounded-md border border-border bg-surface px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      {stage.tag}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                    {stage.detail}
                  </p>
                </div>
              </motion.div>

              {idx < STAGES.length - 1 && (
                <div className="flex justify-center py-0.5" aria-hidden="true">
                  <ArrowDown className="h-3.5 w-3.5 text-brand-purple/70 dark:text-brand-lavender/50" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom vertical framework alignment bar */}
      <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border pt-4 sm:grid-cols-2">
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-subtle p-3">
          <Activity className="h-4 w-4 shrink-0 text-accent-ink" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs font-bold text-foreground">LVS90 System</p>
            <p className="truncate text-[11px] text-muted-foreground">Healthcare Growth Framework</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 rounded-xl border border-border bg-surface-subtle p-3">
          <Compass className="h-4 w-4 shrink-0 text-primary-ink" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs font-bold text-foreground">AGN90 System</p>
            <p className="truncate text-[11px] text-muted-foreground">Education Growth Framework</p>
          </div>
        </div>
      </div>
    </div>
  );
}
