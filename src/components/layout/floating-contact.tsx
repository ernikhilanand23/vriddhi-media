import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

export function FloatingContact() {
  return (
    <a
      href={SITE.contact.whatsAppHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Vriddhi Media on WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-2xl border border-brand-orange/40 bg-brand-purple px-4 text-sm font-semibold text-white shadow-card transition-colors hover:bg-brand-purple-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Chat With Us</span>
    </a>
  );
}
