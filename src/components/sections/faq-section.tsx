"use client";

import { useState } from "react";
import type { FaqItem } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type FaqSectionProps = {
  faqs: FaqItem[];
  showCategories?: boolean;
};

export function FaqSection({ faqs, showCategories = false }: FaqSectionProps) {
  const categories = showCategories
    ? ["All", ...Array.from(new Set(faqs.map((f) => f.category).filter(Boolean) as string[]))]
    : [];
  const [selected, setSelected] = useState("All");

  const visible =
    !showCategories || selected === "All"
      ? faqs
      : faqs.filter((faq) => faq.category === selected);

  return (
    <div className="space-y-6">
      {showCategories && categories.length > 2 && (
        <div role="group" aria-label="Filter FAQs by topic" className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selected === cat}
              onClick={() => setSelected(cat)}
              className={cn(
                "min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                selected === cat
                  ? "border-brand-purple bg-brand-purple text-white"
                  : "border-border bg-surface text-muted-foreground hover:text-foreground"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <Accordion type="single" collapsible className="space-y-3">
        {visible.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
