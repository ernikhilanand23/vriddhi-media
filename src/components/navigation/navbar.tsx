"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import { NAV_GROUPS } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/logo";
import { DynamicIcon } from "@/components/ui/icon";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  FloatingPanelContent,
} from "@/components/ui/dialog";

// Desktop capsule shows 6 concise destinations: Home, Solutions, Growth Systems, Services, Our Work, About.
// Resources (Insights, FAQs, Guides) remain inside the mobile floating drawer and footer.
const DESKTOP_GROUPS = NAV_GROUPS.filter((g) => g.label !== "Resources");

export function Navbar() {
  const pathname = usePathname() || "/";
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>("Solutions");
  const navShellRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (navShellRef.current && !navShellRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const handleEnter = (label: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenMenu(label);
  };

  const handleLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setOpenMenu(null), 160);
  };

  const isHomeActive = pathname === "/";

  const isGroupActive = (groupHref?: string, items?: { href: string }[]) => {
    if (groupHref && pathname.startsWith(groupHref)) return true;
    return items?.some((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  };

  return (
    <header className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 sm:pt-4">
      <a
        href="#main-content"
        className="pointer-events-auto sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-brand-orange focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-brand-charcoal"
      >
        Skip to main content
      </a>

      <motion.div
        ref={navShellRef}
        initial={prefersReduced ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "pointer-events-auto mx-auto flex h-[58px] w-full max-w-[1220px] items-center justify-between gap-2 rounded-full border px-2.5 transition-all duration-200 sm:h-[66px] sm:gap-3 sm:px-3.5",
          scrolled
            ? "border-[#E9DDF8]/25 bg-[#160D27]/[0.96] shadow-[0_14px_40px_-14px_rgba(10,4,20,0.82)] backdrop-blur-md"
            : "border-white/20 bg-[#160D27]/[0.90] shadow-[0_10px_30px_-14px_rgba(10,4,20,0.68)] backdrop-blur-md"
        )}
      >
        {/* Left — Official Vriddhi Media Logo */}
        <BrandLogo size="xs" priority forceLightPlate pillPlate className="py-1 sm:px-3" />

        {/* Centre — Desktop Floating Capsule Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          <Link
            href="/"
            className={cn(
              "inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
              isHomeActive
                ? "bg-brand-purple text-white"
                : "text-[#D9CEE9] hover:bg-white/10 hover:text-white"
            )}
          >
            Home
          </Link>

          {DESKTOP_GROUPS.map((group) => {
            const active = isGroupActive(group.href, group.items);
            const isOpen = openMenu === group.label;
            const isMega = group.label === "Services";

            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => handleEnter(group.label)}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenu(isOpen ? null : group.label)}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-3.5",
                    active
                      ? "bg-brand-purple text-white"
                      : isOpen
                        ? "bg-white/15 text-white"
                        : "text-[#D9CEE9] hover:bg-white/10 hover:text-white"
                  )}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 opacity-80 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    aria-label={`${group.label} menu`}
                    className={cn(
                      "absolute top-full z-50 mt-3 rounded-3xl border border-white/20 bg-[#160D27]/[0.98] p-3 text-white shadow-[0_24px_60px_-18px_rgba(8,3,18,0.92)] backdrop-blur-md",
                      isMega
                        ? "left-1/2 w-[min(680px,84vw)] -translate-x-1/2"
                        : "left-0 w-[305px]"
                    )}
                  >
                    <div className={cn("grid gap-1", isMega ? "grid-cols-2" : "grid-cols-1")}>
                      {group.items.map((item) => {
                        const itemActive =
                          pathname === item.href || pathname === `${item.href}/`;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setOpenMenu(null)}
                            className={cn(
                              "group flex items-start gap-3 rounded-2xl p-3 transition-colors",
                              itemActive ? "bg-brand-purple/45" : "hover:bg-white/10"
                            )}
                          >
                            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#E9DDF8] group-hover:border-brand-orange/50 group-hover:text-white">
                              <DynamicIcon name={item.icon} className="h-4 w-4" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
                                {item.label}
                                {item.badge && (
                                  <span className="rounded-full bg-brand-orange/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF8A6E]">
                                    {item.badge}
                                  </span>
                                )}
                              </span>
                              {item.description && (
                                <span className="mt-0.5 block text-xs leading-relaxed text-[#C6B9D8]">
                                  {item.description}
                                </span>
                              )}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right — Theme Toggle, Primary CTA, Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden min-h-[42px] items-center justify-center whitespace-nowrap rounded-full bg-brand-orange px-5 py-2 text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:inline-flex"
          >
            Let&apos;s Grow
          </Link>

          {/* Mobile Floating Drawer Trigger */}
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange sm:h-11 sm:w-11 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </DialogTrigger>
            <FloatingPanelContent>
              <div className="shrink-0 pr-12">
                <DialogTitle className="sr-only">Vriddhi Media Navigation</DialogTitle>
                <DialogDescription className="sr-only">
                  Browse solutions, growth systems, services, work, about, resources and contact.
                </DialogDescription>
                <BrandLogo size="sm" linked={false} forceLightPlate pillPlate />
              </div>

              <div className="mt-5 flex-1 space-y-2 overflow-y-auto pr-1">
                <DialogClose asChild>
                  <Link
                    href="/"
                    className={cn(
                      "flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-semibold transition-colors",
                      isHomeActive
                        ? "bg-brand-purple text-white"
                        : "text-[#E9DDF8] hover:bg-white/10 hover:text-white"
                    )}
                  >
                    Home
                  </Link>
                </DialogClose>

                {NAV_GROUPS.map((group) => {
                  const expanded = expandedMobile === group.label;
                  return (
                    <div
                      key={group.label}
                      className="rounded-2xl border border-white/15 bg-white/[0.04]"
                    >
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setExpandedMobile(expanded ? null : group.label)}
                        className="flex min-h-[46px] w-full items-center justify-between px-4 text-left text-sm font-semibold text-white"
                      >
                        <span>{group.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-[#C6B9D8] transition-transform",
                            expanded && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      {expanded && (
                        <div className="space-y-1 border-t border-white/10 px-2 py-2">
                          {group.items.map((item) => (
                            <DialogClose asChild key={item.href}>
                              <Link
                                href={item.href}
                                className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-[#D9CEE9] transition-colors hover:bg-white/10 hover:text-white"
                              >
                                <DynamicIcon
                                  name={item.icon}
                                  className="h-4 w-4 shrink-0 text-[#FF8A6E]"
                                />
                                <span>{item.label}</span>
                              </Link>
                            </DialogClose>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <DialogClose asChild>
                  <Link
                    href="/contact"
                    className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-semibold text-[#E9DDF8] hover:bg-white/10 hover:text-white"
                  >
                    Contact
                  </Link>
                </DialogClose>
              </div>

              <div className="mt-4 shrink-0 border-t border-white/15 pt-4">
                <DialogClose asChild>
                  <Link
                    href="/contact"
                    className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-brand-orange px-6 text-sm font-bold text-brand-charcoal transition-colors hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Let&apos;s Grow
                  </Link>
                </DialogClose>
              </div>
            </FloatingPanelContent>
          </Dialog>
        </div>
      </motion.div>
    </header>
  );
}
