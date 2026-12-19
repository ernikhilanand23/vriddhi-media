"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  LightboxContent,
} from "@/components/ui/dialog";

const CLIENT_SHOWCASE_SRC = "/clients/we-love-our-clients.jpg";
const NATURAL_WIDTH = 2000;
const NATURAL_HEIGHT = 1125;

/**
 * Displays the exact user-supplied "WE LOVE OUR CLIENTS" original image asset.
 * Strictly preserves original colours, lettering, logos, and natural 16:9 aspect ratio—
 * zero cropping, zero CSS colour filters, zero gradient overlays, zero logo recreation.
 */
export function ClientShowcase() {
  return (
    <section
      id="clients"
      aria-label="We Love Our Clients"
      className="scroll-mt-24 border-y border-border bg-surface-subtle py-16 sm:py-20 lg:py-24"
    >
      <div className="container">
        <SectionHeading
          eyebrow="WE LOVE OUR CLIENTS"
          title="Trusted by Brands That Believe in Growth."
          description="From healthcare and education to e-commerce and growing businesses, we collaborate with ambitious brands to build meaningful digital growth."
          align="center"
          className="mb-10"
        />

        {/* Untouched original client-showcase container matching artwork canvas */}
        <div className="mx-auto w-full max-w-[1160px] rounded-3xl border border-border-strong bg-black p-2 shadow-card sm:p-4">
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label="Enlarge the original We Love Our Clients showcase image"
                className="group block w-full overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <Image
                  src={CLIENT_SHOWCASE_SRC}
                  alt="We Love Our Clients — Original Vriddhi Media client showcase featuring Avantis Super Speciality Clinic, DocsVital, Suman Hospital, Royale Dental Clinic, HealthLand, Capital Institute, Sree Cauvery School For Excellence, The Ivy Global School, Appollo National Public School, Unacademy, Dr. Rajkumar's Dental & Implant Centre, Life Care Hospital LCH, Medkart, Bihari Thekua, Fortis, RK Gurukul Pre-School, Bloomingdale, Sparsh International School, Billabong High International School, and Field Marshal KM Cariappa International Academy."
                  width={NATURAL_WIDTH}
                  height={NATURAL_HEIGHT}
                  unoptimized
                  className="mx-auto h-auto w-full max-w-[2000px] object-contain"
                  style={{ aspectRatio: "2000 / 1125" }}
                />
              </button>
            </DialogTrigger>

            <div className="mt-3 flex items-center justify-center">
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-[#160D27] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-brand-orange hover:bg-brand-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange sm:text-sm"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tap to View Full Size</span>
                </button>
              </DialogTrigger>
            </div>

            <LightboxContent>
              <div className="pr-14">
                <DialogTitle className="text-white">We Love Our Clients</DialogTitle>
                <DialogDescription>
                  Original Vriddhi Media client showcase artwork. Scroll sideways if needed on small
                  screens to inspect every logo clearly.
                </DialogDescription>
              </div>
              <div className="mt-3 flex-1 overflow-auto rounded-2xl bg-black">
                <Image
                  src={CLIENT_SHOWCASE_SRC}
                  alt="Enlarged view of original Vriddhi Media client showcase featuring healthcare, education and e-commerce client logos."
                  width={NATURAL_WIDTH}
                  height={NATURAL_HEIGHT}
                  unoptimized
                  className="mx-auto h-auto min-w-[780px] max-w-[2000px] object-contain sm:w-full sm:min-w-0"
                />
              </div>
            </LightboxContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
