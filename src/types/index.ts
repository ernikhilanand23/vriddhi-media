export type ThemeMode = "dark" | "light";

export type NavLinkItem = {
  label: string;
  href: string;
  description?: string;
  badge?: string;
  icon?: string;
};

export type NavGroup = {
  label: string;
  href?: string;
  items: NavLinkItem[];
};

export type ClientGroup = {
  id: "medical" | "education" | "ecommerce";
  label: string;
  subtitle: string;
  clients: {
    name: string;
    note?: string;
    logoSrc?: string; // Drop approved logo asset under /public/clients/ to auto-display
  }[];
};

export type SolutionItem = {
  slug: "healthcare" | "education" | "business";
  title: string;
  shortTitle: string;
  tagline: string;
  audience: string[];
  corePromise: string;
  ctaLabel: string;
  ctaHref: string;
  heroHeadline: string;
  heroSummary: string;
  challenges: { title: string; description: string }[];
  approach: { step: string; title: string; description: string }[];
  relatedSystem?: {
    code: "LVS90" | "AGN90";
    name: string;
    href: string;
    summary: string;
  };
  capabilities: string[];
  relatedServiceSlugs: string[];
  relatedCaseStudySlugs: string[];
  keywords: string[];
  faqs: FaqItem[];
};

export type GrowthSystem = {
  slug: "lvs90" | "agn90";
  code: "LVS90" | "AGN90";
  name: string;
  industryLabel: string;
  solutionHref: string;
  tagline: string;
  summary: string;
  objectives: string[];
  whoItIsFor: string[];
  phases: {
    phase: string;
    title: string;
    timeframe: string;
    focus: string;
    items: string[];
  }[];
  frameworkNote: string;
  relatedServiceSlugs: string[];
  relatedCaseStudySlugs: string[];
  faqs: FaqItem[];
};

export type ServiceItem = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Growth" | "Visibility" | "Creative & Web" | "Systems";
  icon: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string;
  capabilities: {
    title: string;
    description: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  outcomesFocus: string[];
  clientContexts?: {
    name: string;
    industry: string;
    summary: string;
    caseStudySlug?: string;
    externalUrl?: string;
  }[];
  videoShowcase?: {
    id: string;
    title: string;
    description: string;
  }[];
  ctaLabel: string;
  disclaimerNote?: string;
  keywords: string[];
  faqs: FaqItem[];
};

export type PortfolioCategory =
  | "All"
  | "Healthcare"
  | "Education"
  | "E-commerce"
  | "Website Development"
  | "Creative & Branding";

export type PortfolioItem = {
  id: string;
  client: string;
  title: string;
  industry: string;
  categories: Exclude<PortfolioCategory, "All">[];
  serviceCategory: string;
  description: string;
  caseStudySlug?: string;
  externalUrl?: string;
  externalLabel?: string;
  highlightNote?: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  industry: "Healthcare" | "Education" | "E-commerce & Business";
  serviceCategories: string[];
  publishedClaim?: {
    value: string;
    label: string;
    sourceNote: string;
  };
  summary: string;
  context: string;
  strategicFocus: string[];
  servicesApplied: string[];
  outcomeSummary: string;
  externalUrl?: string;
  verificationNote: string;
  relatedServiceSlugs: string[];
};

export type TestimonialItem = {
  id: string;
  client: string;
  role: string;
  organisation: string;
  industry: "Healthcare" | "Education" | "E-commerce";
  publishedResult: string;
  message: string;
  sourceNote: string;
};

export type TeamMember = {
  name: string;
  role: string;
  discipline:
    | "Web Development"
    | "Performance Marketing"
    | "Social Media"
    | "Content"
    | "Creative Design"
    | "Video Editing";
  initials: string;
};

export type CareerRole = {
  slug: string;
  title: string;
  employmentType: "Full Time";
  department: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  statusNote: string;
};

export type InsightCategory =
  | "All"
  | "Healthcare Marketing"
  | "Education Marketing"
  | "Performance Marketing"
  | "SEO & GEO"
  | "Branding & Creative"
  | "Website & Conversion"
  | "Business Growth";

export type InsightArticle = {
  slug: string;
  title: string;
  category: Exclude<InsightCategory, "All">;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  author: string;
  directAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  keyTakeaways: string[];
  relatedLinks: { label: string; href: string }[];
  keywords: string[];
};

export type GuideItem = {
  slug: string;
  title: string;
  audience: string;
  category: string;
  summary: string;
  steps: string[];
  articleHref: string;
  ctaLabel: string;
  ctaHref: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category?: string;
};
