import { describe, expect, it } from "vitest";
import { SITE } from "@/data/site";
import { GROWTH_SYSTEMS, SOLUTIONS } from "@/data/solutions";
import { SERVICES } from "@/data/services";
import { CASE_STUDIES } from "@/data/case-studies";
import { TESTIMONIALS } from "@/data/testimonials";
import { TEAM_MEMBERS } from "@/data/team";
import { CAREER_ROLES } from "@/data/careers";
import { INSIGHT_ARTICLES } from "@/data/blog";
import { contactFormSchema } from "@/lib/validation";

describe("Brand and content data integrity", () => {
  it("uses Vriddhi Media consistently and defines verified social links", () => {
    expect(SITE.name).toBe("Vriddhi Media");
    expect(SITE.socials.map((s) => s.name)).toEqual(["Instagram", "YouTube", "Facebook"]);
    expect(SITE.headlineMetrics.map((m) => m.value)).toEqual(["5+", "100+", "₹40 Crore+"]);
  });

  it("uses AGN90 consistently and never EGA90", () => {
    const serialized = JSON.stringify({ SOLUTIONS, GROWTH_SYSTEMS, SERVICES, INSIGHT_ARTICLES });
    expect(serialized).not.toMatch(/EGA90|EGA 90/i);
    expect(GROWTH_SYSTEMS.map((g) => g.code)).toEqual(["LVS90", "AGN90"]);
  });

  it("keeps Bihari Thekua accurately framed as e-commerce/food rather than education admissions", () => {
    const thekua = CASE_STUDIES.find((c) => c.slug === "bihari-thekua");
    expect(thekua).toBeDefined();
    expect(thekua?.industry).toBe("E-commerce & Business");
    expect(thekua?.outcomeSummary).not.toMatch(/admission growth|new admissions/i);
  });

  it("keeps all 6 published testimonials, 12 team members and 9 career roles", () => {
    expect(TESTIMONIALS).toHaveLength(6);
    expect(TEAM_MEMBERS).toHaveLength(12);
    expect(CAREER_ROLES).toHaveLength(9);
  });

  it("deduplicates YouTube portfolio video IDs on Creative Design", () => {
    const creative = SERVICES.find((s) => s.slug === "creative-design");
    const ids = creative?.videoShowcase?.map((v) => v.id) ?? [];
    expect(ids).toHaveLength(4);
    expect(new Set(ids).size).toBe(4);
  });

  it("validates contact form schema properly", () => {
    const invalid = contactFormSchema.safeParse({
      fullName: "A",
      workEmail: "not-an-email",
      phoneNumber: "123",
      organisation: "",
      industry: "Healthcare",
      city: "",
      serviceRequired: "LVS90 Healthcare Growth System",
      currentChallenge: "short",
      desiredOutcome: "more",
    });
    expect(invalid.success).toBe(false);

    const valid = contactFormSchema.safeParse({
      fullName: "Dr. Ananya Rao",
      workEmail: "ananya@example.com",
      phoneNumber: "+91 98765 43210",
      organisation: "Example Clinic",
      industry: "Healthcare",
      city: "Bengaluru",
      serviceRequired: "LVS90 Healthcare Growth System",
      currentChallenge: "We need consistent local enquiries for our clinic.",
      desiredOutcome: "Structured monthly patient appointments.",
      additionalMessage: "Looking to start next quarter.",
    });
    expect(valid.success).toBe(true);
  });
});
