import type { ClientGroup, NavGroup } from "@/types";

/**
 * Central editable site configuration for Vriddhi Media.
 * Contact details and published metrics reflect source data from vriddhimedia.com
 * and should be verified by the client prior to final production launch.
 * Note: Legacy site used "Vriddhi Developers" and support@developervriddhi.com;
 * update email/address here once confirmed without touching page components.
 */
export const SITE = {
  name: "Vriddhi Media",
  legalDisplayName: "Vriddhi Media",
  url: "https://vriddhimedia.com",
  positioning: "We Don't Just Market Businesses. We Build Systems That Drive Growth.",
  shortDescription:
    "Vriddhi Media is a performance marketing and business growth agency combining strategy, creative execution, technology and conversion-focused marketing to help businesses achieve measurable growth.",
  description:
    "Vriddhi Media is a specialised business growth and performance marketing agency helping healthcare institutions, educational organisations and commercial brands build predictable lead generation and conversion systems.",
  trustLine: "Healthcare  |  Education  |  E-commerce  |  Business Growth",
  contact: {
    // Editable source data pending final client verification
    streetAddress: "9th Cross, H.No.-26, 1st Main Rd, Gangamma Layout, Ashok Nagar, NR Colony, Basavanagudi",
    displayAddress: "Ashok Nagar, NR Colony, Basavanagudi, Bengaluru, Karnataka 560050, India",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560050",
    country: "India",
    phones: ["+91-94708-10971", "+91-78279-06881"],
    phoneLinks: ["tel:+919470810971", "tel:+917827906881"],
    email: "support@developervriddhi.com",
    emailNote:
      "Public email from existing site record (editable in src/data/site.ts once confirmed).",
    whatsAppDigits: "919470810971",
    whatsAppHref:
      "https://wa.me/919470810971?text=Hello%20Vriddhi%20Media%2C%20I%20would%20like%20to%20discuss%20a%20growth%20strategy%20for%20my%20business.",
    mapUrl: "https://maps.app.goo.gl/c4NpWddYaETeapST7",
  },
  // Verified social profiles present on vriddhimedia.com
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/grow_with_vriddhi/",
      handle: "@grow_with_vriddhi",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@GrowWithVriddhi/shorts",
      handle: "@GrowWithVriddhi",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61576772583902",
      handle: "Vriddhi Media",
    },
  ],
  // Website-published claims requiring client verification before final publication
  headlineMetrics: [
    {
      value: "5+",
      unit: "Years",
      label: "Industry Experience",
      detail: "Strategy, creative execution and performance marketing across growth-stage sectors.",
    },
    {
      value: "100+",
      unit: "Projects",
      label: "Successful Projects",
      detail: "Digital growth engagements delivered across healthcare, education and business brands.",
    },
    {
      value: "₹40 Crore+",
      unit: "Revenue",
      label: "Collective Client Revenue Generated",
      detail: "Website-published figure reflecting collective client business impact.",
    },
  ],
  metricsDisclaimer:
    "Figures reflect claims published on the existing Vriddhi Media website and are maintained centrally for client verification prior to final publication.",
  defaultKeywords: [
    "Vriddhi Media",
    "performance marketing agency",
    "healthcare marketing agency",
    "education marketing agency",
    "digital growth systems",
    "LVS90",
    "AGN90",
    "lead generation agency India",
    "SEO agency Bengaluru",
  ],
};

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Solutions",
    href: "/solutions",
    items: [
      {
        label: "Healthcare Growth",
        href: "/solutions/healthcare",
        description: "Patient acquisition systems for hospitals, clinics and doctors.",
        icon: "Stethoscope",
      },
      {
        label: "Education Growth",
        href: "/solutions/education",
        description: "Admission funnels for schools, colleges, universities and coaching.",
        icon: "GraduationCap",
      },
      {
        label: "Business & E-commerce Growth",
        href: "/solutions/business",
        description: "Customer acquisition for D2C brands, startups and service businesses.",
        icon: "TrendingUp",
      },
    ],
  },
  {
    label: "Growth Systems",
    href: "/growth-systems",
    items: [
      {
        label: "LVS90 Healthcare System",
        href: "/growth-systems/lvs90",
        description: "Structured 90-day visibility, acquisition and patient conversion framework.",
        badge: "Healthcare",
        icon: "Activity",
      },
      {
        label: "AGN90 Education System",
        href: "/growth-systems/agn90",
        description: "Structured 90-day positioning, enquiry and admission growth framework.",
        badge: "Education",
        icon: "Compass",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    items: [
      {
        label: "Performance Marketing",
        href: "/services/performance-marketing",
        description: "Outcome-focused Google Ads and Meta Ads management.",
        icon: "Target",
      },
      {
        label: "Social Media Management",
        href: "/services/social-media-management",
        description: "Strategic content, reels, community and paid social execution.",
        icon: "Share2",
      },
      {
        label: "SEO & Organic Growth",
        href: "/services/seo",
        description: "Technical, on-page and off-page search visibility.",
        icon: "Search",
      },
      {
        label: "Local SEO",
        href: "/services/local-seo",
        description: "Google Business Profile, Maps visibility and local enquiries.",
        icon: "MapPin",
      },
      {
        label: "Creative Design & Branding",
        href: "/services/creative-design",
        description: "Brand identity, ad creatives, UI/UX and video production.",
        icon: "Palette",
      },
      {
        label: "Website Design & Development",
        href: "/services/web-design-development",
        description: "Conversion-focused business, healthcare and education websites.",
        icon: "Code2",
      },
      {
        label: "Public Relations",
        href: "/services/public-relations",
        description: "Brand credibility, media relations and reputation building.",
        icon: "Megaphone",
      },
      {
        label: "Lead Generation & Funnels",
        href: "/services/lead-generation",
        description: "High-intent funnels, landing pages and lead qualification.",
        icon: "Filter",
      },
      {
        label: "Lead Nurturing & Automation",
        href: "/services/lead-nurturing-automation",
        description: "Structured WhatsApp, email and follow-up workflows.",
        icon: "Workflow",
      },
    ],
  },
  {
    label: "Our Work",
    href: "/portfolio",
    items: [
      {
        label: "Portfolio",
        href: "/portfolio",
        description: "Explore client engagements across sectors and capabilities.",
        icon: "LayoutGrid",
      },
      {
        label: "Case Studies",
        href: "/case-studies",
        description: "Structured summaries of client growth journeys.",
        icon: "FileBarChart2",
      },
      {
        label: "Testimonials",
        href: "/testimonials",
        description: "Published perspectives from healthcare, education and brand leaders.",
        icon: "Quote",
      },
    ],
  },
  {
    label: "About",
    href: "/about",
    items: [
      {
        label: "About Us",
        href: "/about",
        description: "Our story, vision, mission and growth philosophy.",
        icon: "Building2",
      },
      {
        label: "Leadership & Team",
        href: "/team",
        description: "The specialists across design, ads, content and engineering.",
        icon: "Users",
      },
      {
        label: "Careers",
        href: "/careers",
        description: "Explore full-time roles and opportunities with our team.",
        icon: "Briefcase",
      },
    ],
  },
  {
    label: "Resources",
    href: "/insights",
    items: [
      {
        label: "Blog / Insights",
        href: "/insights",
        description: "Practical articles on healthcare, education and business growth.",
        icon: "BookOpen",
      },
      {
        label: "FAQs",
        href: "/faq",
        description: "Direct answers about our systems, process and services.",
        icon: "HelpCircle",
      },
      {
        label: "Guides",
        href: "/guides",
        description: "Step-by-step frameworks for enquiries, funnels and local SEO.",
        icon: "Map",
      },
    ],
  },
];

/**
 * Verified client organisations displayed on vriddhimedia.com.
 * Rendered as clean typographic roster cards (never recreated SVG logos).
 * When approved client logo images are provided, drop them into /public/clients/
 * and set `logoSrc` to display the original artwork automatically.
 */
export const CLIENT_GROUPS: ClientGroup[] = [
  {
    id: "medical",
    label: "Medical & Healthcare",
    subtitle: "Hospitals, speciality clinics, dental centres and healthcare brands",
    clients: [
      { name: "Dr. Rajkumar's Dental & Implant Centre", note: "Dental & Implants" },
      { name: "Suman Hospital", note: "Multi-Speciality Hospital" },
      { name: "DocsVital", note: "Healthcare Brand" },
      { name: "Avantis Super Speciality Clinic", note: "Super Speciality Clinic" },
      { name: "Dr. Naveen Spine & Ortho Clinic", note: "Spine & Orthopaedics" },
      { name: "Fortis", note: "Healthcare Network" },
      { name: "Royale Dental Clinic", note: "Dental Care" },
      { name: "Life Care Hospital", note: "Hospital" },
      { name: "Shiv Medicity", note: "Medical Centre" },
      { name: "Sahaj Hospital", note: "Hospital" },
    ],
  },
  {
    id: "education",
    label: "Education",
    subtitle: "Schools, coaching institutes and learning organisations",
    clients: [
      { name: "Capital Institute", note: "Education Institute" },
      { name: "Sree Cuvery School", note: "K–12 School" },
      { name: "Appollo National Public School", note: "Public School" },
      { name: "Unacademy", note: "Education Platform" },
      { name: "Math Park", note: "Coaching & Learning" },
      { name: "The Ivy Global School", note: "Global School" },
      { name: "Sparsh International School", note: "International School" },
      { name: "Bloomingdale", note: "School" },
      { name: "RK Gurukul Pre-School", note: "Pre-School" },
      { name: "Billabong High International School", note: "International School" },
    ],
  },
  {
    id: "ecommerce",
    label: "E-commerce & Business",
    subtitle: "Consumer brands, D2C businesses and digital services",
    clients: [
      { name: "Bihari Thekua", note: "E-commerce & Food" },
      { name: "Englishyaari", note: "Online Learning Brand" },
      { name: "Desert Bucket", note: "Consumer Brand" },
      { name: "Seat Adda", note: "Digital Platform" },
      { name: "Medkart", note: "Pharmacy Retail" },
    ],
  },
];

export const WHAT_WE_DO = [
  {
    title: "Strategic Growth Funnel Development",
    description:
      "Design conversion-focused journeys that guide prospective customers from their first interaction to an appointment, admission or purchase.",
    href: "/services/lead-generation",
    icon: "Filter",
  },
  {
    title: "Qualified Lead & Customer Generation",
    description:
      "Use targeted Google Ads, Meta Ads, audience research and campaign strategy to generate relevant business opportunities.",
    href: "/services/performance-marketing",
    icon: "Target",
  },
  {
    title: "Lead Nurturing & Marketing Automation",
    description:
      "Use structured WhatsApp, email and follow-up journeys to maintain communication and reduce missed opportunities.",
    href: "/services/lead-nurturing-automation",
    icon: "Workflow",
  },
  {
    title: "Local SEO & Search Visibility",
    description:
      "Strengthen Google Search and Maps visibility through keyword optimisation, local SEO and Google Business Profile management.",
    href: "/services/local-seo",
    icon: "MapPin",
  },
  {
    title: "Performance Marketing & Paid Advertising",
    description:
      "Manage performance-oriented Google and Meta campaigns, focusing on meaningful business outcomes and marketing efficiency.",
    href: "/services/performance-marketing",
    icon: "TrendingUp",
  },
  {
    title: "Branding, Creative Strategy & Reputation",
    description:
      "Develop strategic content, premium creatives, brand consistency and reputation-building communication.",
    href: "/services/creative-design",
    icon: "Palette",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand the business, industry, market, audience, competition and objectives before proposing any channel.",
  },
  {
    step: "02",
    title: "Strategise",
    description:
      "Build a customised marketing and growth roadmap connecting positioning, traffic channels and conversion journeys.",
  },
  {
    step: "03",
    title: "Create",
    description:
      "Develop campaign creatives, content, landing pages and digital assets engineered to earn trust and prompt action.",
  },
  {
    step: "04",
    title: "Execute",
    description:
      "Launch marketing campaigns, strengthen search visibility and generate relevant enquiry and customer opportunities.",
  },
  {
    step: "05",
    title: "Optimise & Scale",
    description:
      "Measure performance, identify conversion bottlenecks and refine the growth strategy for sustainable progress.",
  },
];

export const WHY_VRIDDHI = [
  {
    title: "Industry-focused growth strategies",
    description: "Dedicated playbooks built for healthcare, education and commercial buyer journeys.",
    icon: "Compass",
  },
  {
    title: "Integrated marketing and technology",
    description: "Campaigns, landing pages, SEO and follow-up systems aligned under one architecture.",
    icon: "Layers",
  },
  {
    title: "Creative and performance combined",
    description: "Brand-building visual craft paired directly with direct-response ad execution.",
    icon: "Sparkles",
  },
  {
    title: "Qualified lead generation",
    description: "Audience targeting and messaging structured around relevant intent, not empty volume.",
    icon: "UserCheck",
  },
  {
    title: "Conversion-focused website experiences",
    description: "Fast, accessible, mobile-first interfaces designed to convert visits into enquiries.",
    icon: "MonitorCheck",
  },
  {
    title: "Strategic campaign execution",
    description: "Disciplined testing across creatives, placements, search terms and landing experiences.",
    icon: "Rocket",
  },
  {
    title: "Data-driven decision-making",
    description: "Clear tracking and performance reviews focused on meaningful commercial signals.",
    icon: "BarChart3",
  },
  {
    title: "Dedicated multi-disciplinary capabilities",
    description: "Web developers, designers, video editors, writers, social and paid-media specialists.",
    icon: "Users",
  },
  {
    title: "Long-term growth orientation",
    description: "Building compounding digital assets and trust alongside immediate acquisition campaigns.",
    icon: "ShieldCheck",
  },
];

export const FOOTER_COLUMNS = {
  solutions: [
    { label: "Healthcare Growth", href: "/solutions/healthcare" },
    { label: "Education Growth", href: "/solutions/education" },
    { label: "Business Growth", href: "/solutions/business" },
    { label: "LVS90 System", href: "/growth-systems/lvs90" },
    { label: "AGN90 System", href: "/growth-systems/agn90" },
  ],
  services: [
    { label: "Performance Marketing", href: "/services/performance-marketing" },
    { label: "SEO", href: "/services/seo" },
    { label: "Social Media Management", href: "/services/social-media-management" },
    { label: "Creative Design", href: "/services/creative-design" },
    { label: "Web Development", href: "/services/web-design-development" },
    { label: "Public Relations", href: "/services/public-relations" },
    { label: "Lead Generation", href: "/services/lead-generation" },
    { label: "Automation", href: "/services/lead-nurturing-automation" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Our Work", href: "/portfolio" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Team", href: "/team" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Blog & Insights", href: "/insights" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "FAQs", href: "/faq" },
    { label: "Guides", href: "/guides" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/legal/privacy-policy" },
    { label: "Terms & Conditions", href: "/legal/terms-and-conditions" },
    { label: "Disclaimer", href: "/legal/disclaimer" },
    { label: "Cookie Policy", href: "/legal/cookie-policy" },
  ],
};
