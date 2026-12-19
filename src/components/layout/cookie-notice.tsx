"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const ACK_KEY = "vriddhi-cookie-notice-ack";

/**
 * Non-intrusive, slim privacy/storage notice rendered in document flow above
 * the footer so it never overlaps hero CTAs, body copy, or the 320px mobile viewport.
 */
export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(ACK_KEY)) {
        setVisible(true);
      }
    } catch {
      // Skip if storage unavailable
    }
  }, []);

  const acknowledge = () => {
    try {
      window.localStorage.setItem(ACK_KEY, "accepted");
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Privacy and storage notice"
      className="border-t border-border bg-surface-subtle"
    >
      <div className="container flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
          We store only your theme preference and notice acknowledgement in your browser—no tracking
          cookies or personal form data.{" "}
          <Link
            href="/legal/cookie-policy"
            className="font-semibold text-primary-ink underline underline-offset-2"
          >
            Cookie Policy
          </Link>{" "}
          &middot;{" "}
          <Link
            href="/legal/privacy-policy"
            className="font-semibold text-primary-ink underline underline-offset-2"
          >
            Privacy Policy
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={acknowledge}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-brand-purple px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-purple-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Understood</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
