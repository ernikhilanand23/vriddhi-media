import type { PortfolioCategory, PortfolioItem } from "@/types";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Healthcare",
  "Education",
  "E-commerce",
  "Website Development",
  "Creative & Branding",
];

/**
 * Verified client project records from Vriddhi Media.
 * No fabricated screenshots, ad spend figures, or invented outcomes are included.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "avantis-clinic",
    client: "Avantis Super Speciality Clinic",
    title: "Healthcare Social & Patient Acquisition Presence",
    industry: "Healthcare",
    categories: ["Healthcare", "Creative & Branding"],
    serviceCategory: "Social Media Management & Performance Outreach",
    description:
      "Structured social media communication and targeted healthcare outreach designed to improve visibility and patient engagement for a super speciality clinic.",
    caseStudySlug: "avantis-super-speciality-clinic",
  },
  {
    id: "suman-hospital",
    client: "Suman Hospital",
    title: "Hospital Digital Growth & Patient Outreach",
    industry: "Healthcare",
    categories: ["Healthcare", "Creative & Branding"],
    serviceCategory: "Healthcare Growth, Social Media & Positioning",
    description:
      "Integrated hospital visibility and patient acquisition support combining digital strategy, creative communication and local outreach.",
    caseStudySlug: "suman-hospital",
    highlightNote: "Website-published testimonial cites 3X patient growth",
  },
  {
    id: "docsvital",
    client: "DocsVital",
    title: "Healthcare Brand Content & Social Visibility",
    industry: "Healthcare",
    categories: ["Healthcare", "Creative & Branding"],
    serviceCategory: "Social Media Management & Creative Strategy",
    description:
      "Social media content planning and brand-building visual communication aligned to healthcare audiences and digital outreach.",
    caseStudySlug: "docsvital",
  },
  {
    id: "dr-rajkumar-dental",
    client: "Dr. Rajkumar's Dental & Implant Centre",
    title: "Clinic Website & Local Search Visibility",
    industry: "Healthcare",
    categories: ["Healthcare", "Website Development"],
    serviceCategory: "Web Design & Development, SEO & Local SEO",
    description:
      "Patient-focused clinic web presence and search visibility structured around dental treatments, local discovery and appointment enquiries.",
    caseStudySlug: "dr-rajkumar-dental",
    externalUrl: "https://rajkumardental.com/",
    externalLabel: "Visit Live Website",
  },
  {
    id: "dr-naveen-spine-ortho",
    client: "Dr. Naveen Spine & Ortho Clinic",
    title: "Orthopaedic Clinic Digital Visibility & Enquiries",
    industry: "Healthcare",
    categories: ["Healthcare"],
    serviceCategory: "Healthcare Marketing & Patient Acquisition",
    description:
      "Focused digital visibility and patient outreach designed to strengthen enquiry activity for a specialist spine and orthopaedic clinic.",
    caseStudySlug: "dr-naveen-spine-ortho",
    highlightNote: "Website-published testimonial cites 120+ new patients in 30 days",
  },
  {
    id: "capital-institute",
    client: "Capital Institute",
    title: "Institutional Visibility & Admission Marketing",
    industry: "Education",
    categories: ["Education", "Creative & Branding"],
    serviceCategory: "Education Growth & Admission Outreach",
    description:
      "Digital visibility and student outreach initiatives supporting admission marketing performance for the 2026–27 academic cycle.",
    caseStudySlug: "capital-institute",
    highlightNote: "Website-published testimonial cites 5X admission growth (2026–27)",
  },
  {
    id: "sree-cuvery-school",
    client: "Sree Cuvery School",
    title: "School Admission Outreach & Parent Engagement",
    industry: "Education",
    categories: ["Education"],
    serviceCategory: "Education Marketing & Student Acquisition",
    description:
      "Focused admission marketing designed to strengthen school visibility and connect with prospective families during the 2026–27 season.",
    caseStudySlug: "sree-cuvery-school",
    highlightNote: "Website-published testimonial cites 180+ new admissions (2026–27)",
  },
  {
    id: "bihari-thekua",
    client: "Bihari Thekua",
    title: "E-commerce Brand Website & Search Discovery",
    industry: "E-commerce & Food",
    categories: ["E-commerce", "Website Development", "Creative & Branding"],
    serviceCategory: "E-commerce Web Design, SEO & Digital Growth",
    description:
      "Digital storefront and organic visibility work supporting a traditional food e-commerce brand expanding beyond its existing market.",
    caseStudySlug: "bihari-thekua",
    highlightNote: "Website-published testimonial cites 5X revenue growth over nine months",
  },
  {
    id: "englishyaari",
    client: "Englishyaari",
    title: "Organic Search & Digital Discovery Support",
    industry: "Online Learning / Business",
    categories: ["Education", "E-commerce"],
    serviceCategory: "SEO & Content Visibility",
    description:
      "Search visibility context supporting organic discovery for an online English-learning service reaching digital-first learners.",
    caseStudySlug: "englishyaari",
  },
];
