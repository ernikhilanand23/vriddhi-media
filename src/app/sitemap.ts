import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { SOLUTIONS, GROWTH_SYSTEMS } from "@/data/solutions";
import { SERVICES } from "@/data/services";
import { CASE_STUDIES } from "@/data/case-studies";
import { INSIGHT_ARTICLES } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/solutions/",
    "/growth-systems/",
    "/services/",
    "/portfolio/",
    "/case-studies/",
    "/testimonials/",
    "/about/",
    "/team/",
    "/careers/",
    "/insights/",
    "/guides/",
    "/faq/",
    "/contact/",
    "/legal/privacy-policy/",
    "/legal/terms-and-conditions/",
    "/legal/disclaimer/",
    "/legal/cookie-policy/",
  ];

  const dynamicRoutes = [
    ...SOLUTIONS.map((s) => `/solutions/${s.slug}/`),
    ...GROWTH_SYSTEMS.map((g) => `/growth-systems/${g.slug}/`),
    ...SERVICES.map((s) => `/services/${s.slug}/`),
    ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}/`),
    ...INSIGHT_ARTICLES.map((a) => `/insights/${a.slug}/`),
  ];

  const allRoutes = [...staticRoutes, ...dynamicRoutes];
  const now = new Date("2026-12-19");

  return allRoutes.map((route) => ({
    url: `${SITE.url}${route}`,
    lastModified: now,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.split("/").filter(Boolean).length === 1 ? 0.85 : 0.75,
  }));
}
