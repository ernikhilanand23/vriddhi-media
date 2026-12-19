import type { CareerRole } from "@/types";

/**
 * Full-time roles published on the existing Vriddhi Media careers page.
 * Active hiring status, compensation, work mode and benefits are NOT invented;
 * confirm live openings before enabling active-hiring badges.
 */
export const CAREER_ROLES: CareerRole[] = [
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    employmentType: "Full Time",
    department: "Creative & Branding",
    summary:
      "Create clear, high-impact visual assets across social media, brand identity systems, websites and paid performance ad campaigns.",
    responsibilities: [
      "Design social media posts, carousels and campaign graphics aligned to client brand guides",
      "Collaborate with paid-media managers to produce testable performance ad creative variants",
      "Maintain typography, layout hierarchy and visual consistency across digital touchpoints",
    ],
    requirements: [
      "Demonstrable portfolio showing digital marketing and social/ad creative work",
      "Proficiency with modern design tools (Figma, Illustrator, Photoshop or equivalent)",
      "Attention to spacing, readability and responsive framing across mobile placements",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "wordpress-developer",
    title: "WordPress Developer",
    employmentType: "Full Time",
    department: "Web Development",
    summary:
      "Build and maintain fast, responsive, SEO-friendly business, healthcare and education websites and landing pages.",
    responsibilities: [
      "Implement responsive layouts with strong mobile usability and layout stability",
      "Support on-page SEO readiness, clean structure and page-speed hygiene",
      "Maintain, update and troubleshoot client websites responsibly",
    ],
    requirements: [
      "Practical experience building custom responsive WordPress websites",
      "Solid understanding of HTML, CSS, accessibility basics and technical SEO hygiene",
      "Habit of testing layouts cleanly across mobile and desktop viewports",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "social-media-manager",
    title: "Social Media Manager",
    employmentType: "Full Time",
    department: "Social Media & Strategy",
    summary:
      "Plan content calendars, guide creative briefs and manage day-to-day social presence for healthcare, education and commercial brands.",
    responsibilities: [
      "Develop platform-specific content strategies and monthly calendars",
      "Coordinate with writers, designers and video editors to deliver cohesive campaigns",
      "Monitor audience engagement, comments and monthly performance takeaways",
    ],
    requirements: [
      "Experience managing brand social accounts with clear strategic intent",
      "Strong written communication and editorial judgement",
      "Comfort interpreting reach, engagement and enquiry-related metrics",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "content-writer",
    title: "Content Writer",
    employmentType: "Full Time",
    department: "Content & SEO",
    summary:
      "Write clear, credible copy for websites, landing pages, SEO articles, social posts, scripts and campaign messaging.",
    responsibilities: [
      "Research industry topics accurately across healthcare, education and business sectors",
      "Produce structured, search-friendly articles and concise conversion copy",
      "Edit drafts for clarity, factual accuracy and brand voice consistency",
    ],
    requirements: [
      "Strong portfolio of digital copy, long-form articles or campaign writing",
      "Ability to explain complex subjects clearly without fluff or jargon",
      "Familiarity with on-page SEO structure and reader-first formatting",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "video-editor",
    title: "Video Editor",
    employmentType: "Full Time",
    department: "Video & Motion",
    summary:
      "Edit short-form reels, promotional videos and paid-social ad creatives engineered for mobile attention and clarity.",
    responsibilities: [
      "Cut, pace and caption reels and campaign videos aligned with creative briefs",
      "Incorporate clean motion typography, audio balancing and brand styling",
      "Deliver optimised exports tailored for Instagram, YouTube Shorts and ad placements",
    ],
    requirements: [
      "Reel or portfolio highlighting crisp pacing and clean mobile typography",
      "Proficiency with professional video editing and motion tools",
      "Strong sense of hook timing, sound design and storytelling rhythm",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "project-manager",
    title: "Project Manager",
    employmentType: "Full Time",
    department: "Delivery & Client Success",
    summary:
      "Coordinate cross-functional teams across design, web, ads, SEO and content to keep client growth initiatives on schedule.",
    responsibilities: [
      "Translate campaign goals into structured milestones and team deliverables",
      "Facilitate clear client communication, reviews and expectation alignment",
      "Track blockers, timelines and quality checks before client handoff",
    ],
    requirements: [
      "Experience coordinating multi-disciplinary agency or digital marketing projects",
      "Clear written/verbal communication and calm prioritisation under deadlines",
      "Strong eye for quality, completeness and detail",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "ppc-executive",
    title: "PPC Executive",
    employmentType: "Full Time",
    department: "Performance Marketing",
    summary:
      "Plan, execute and optimise Google Ads and Meta Ads campaigns focused on qualified enquiries and marketing efficiency.",
    responsibilities: [
      "Set up structured search, display and paid-social campaigns with clean tracking",
      "Run iterative tests across keywords, audiences, ad copy and creative assets",
      "Analyse lead quality signals and prepare clear performance reviews",
    ],
    requirements: [
      "Hands-on experience managing Google Ads and/or Meta Ads budgets",
      "Analytical mindset grounded in conversion quality over vanity clicks",
      "Familiarity with landing page alignment and attribution basics",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "seo-specialist",
    title: "SEO",
    employmentType: "Full Time",
    department: "Search & Organic Growth",
    summary:
      "Drive technical SEO, on-page optimisation, local SEO and structured data initiatives that compound organic visibility.",
    responsibilities: [
      "Conduct technical audits, keyword intent mapping and content gap analyses",
      "Optimise site architecture, metadata, internal linking and Google Business Profiles",
      "Prepare structured data and search-intent content briefs for GEO/AEO readiness",
    ],
    requirements: [
      "Practical knowledge of technical, on-page and local SEO fundamentals",
      "Familiarity with Search Console, crawl diagnostics and semantic HTML",
      "Commitment to ethical, white-hat search optimisation",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
  {
    slug: "videographer",
    title: "Videographer",
    employmentType: "Full Time",
    department: "Video & Production",
    summary:
      "Capture crisp, well-lit video and visual assets on location for brand stories, clinics, educational campuses and campaigns.",
    responsibilities: [
      "Plan lighting, framing, audio capture and shot lists before production days",
      "Collaborate with editors and social managers to capture vertical and horizontal formats",
      "Maintain equipment readiness and organised raw asset handoff",
    ],
    requirements: [
      "Showreel demonstrating composition, lighting and clean audio recording",
      "Comfort directing non-actors such as doctors, educators and founders calmly",
      "Adaptability across indoor, clinic, campus and studio shoot environments",
    ],
    statusNote: "Published role listing — confirm current hiring status on enquiry.",
  },
];
