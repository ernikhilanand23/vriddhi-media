import type { CaseStudy } from "@/types";

/**
 * Case study records built strictly from verified client names and published
 * website context/testimonials. No fabricated ad spend, screenshots, or
 * unverified operational metrics are introduced.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "suman-hospital",
    client: "Suman Hospital",
    title: "Strengthening Hospital Digital Presence & Patient Acquisition",
    industry: "Healthcare",
    serviceCategories: ["Healthcare Growth", "Social Media Management", "Digital Strategy"],
    publishedClaim: {
      value: "3X",
      label: "Published patient growth claim",
      sourceNote: "Attributed to Dr. Gulshan Jangir's testimonial published on vriddhimedia.com.",
    },
    summary:
      "A focused digital growth engagement centred on improving hospital visibility, strengthening patient trust and streamlining digital outreach.",
    context:
      "Hospitals competing locally need clear communication, consistent digital touchpoints and patient-friendly outreach across search and social platforms. Suman Hospital collaborated with Vriddhi Media to strengthen its patient acquisition efforts.",
    strategicFocus: [
      "Clarifying the hospital's digital brand identity for local families and patients",
      "Maintaining consistent educational and trust-building social media content",
      "Supporting focused outreach aimed at relevant patient enquiries",
    ],
    servicesApplied: [
      "Healthcare digital growth strategy",
      "Social media content and visual communication",
      "Audience outreach and campaign positioning",
    ],
    outcomeSummary:
      "In the testimonial published on the existing Vriddhi Media website, Founder & Owner Dr. Gulshan Jangir states that the focused digital growth strategy improved reach and contributed to 3X patient growth.",
    verificationNote:
      "Based on Vriddhi Media's published website claim. Additional campaign metrics, timeframe details and approved creative assets can be added once verified by the client.",
    relatedServiceSlugs: ["social-media-management", "performance-marketing", "local-seo"],
  },
  {
    slug: "avantis-super-speciality-clinic",
    client: "Avantis Super Speciality Clinic",
    title: "Building Digital Reach & Social Engagement for a Super Speciality Clinic",
    industry: "Healthcare",
    serviceCategories: ["Social Media Management", "Healthcare Marketing", "Creative Design"],
    summary:
      "A structured social media and healthcare outreach engagement designed to strengthen clinic visibility and support quality patient enquiries.",
    context:
      "Super speciality clinics rely on establishing clinical authority and staying memorable before a patient decides to schedule a consultation. Vriddhi Media supported Avantis Super Speciality Clinic with consistent social content and targeted healthcare messaging.",
    strategicFocus: [
      "Aligning visual design and messaging with specialist healthcare standards",
      "Developing educational content tailored for prospective patients",
      "Supporting targeted outreach to connect with relevant local audiences",
    ],
    servicesApplied: [
      "Social media management and creative production",
      "Healthcare positioning and outreach messaging",
      "Audience targeting strategy",
    ],
    outcomeSummary:
      "This engagement is highlighted in Vriddhi Media's published Social Media Management portfolio for healthcare clinics seeking stronger digital presence and enquiry readiness.",
    verificationNote:
      "No numerical performance figure is added here because none is independently confirmed in the supplied source records. Approved creatives and metrics may be added once verified.",
    relatedServiceSlugs: ["social-media-management", "creative-design", "performance-marketing"],
  },
  {
    slug: "docsvital",
    client: "DocsVital",
    title: "Consistent Brand Storytelling & Social Media Presence for Healthcare",
    industry: "Healthcare",
    serviceCategories: ["Social Media Management", "Creative Design", "Healthcare Branding"],
    summary:
      "Developing structured digital content and visual storytelling to strengthen healthcare brand visibility and audience trust.",
    context:
      "Modern healthcare audiences evaluate credibility online long before reaching out. DocsVital partnered with Vriddhi Media to reinforce its digital presence through consistent, visually cohesive social communication.",
    strategicFocus: [
      "Maintaining cohesive creative templates and accessible healthcare messaging",
      "Structuring content calendars to educate and engage target audiences",
      "Reinforcing brand familiarity alongside outreach initiatives",
    ],
    servicesApplied: [
      "Social media content planning",
      "Creative design and visual storytelling",
      "Digital brand presence management",
    ],
    outcomeSummary:
      "DocsVital appears in Vriddhi Media's published Social Media Management showcase illustrating consistent healthcare content execution.",
    verificationNote:
      "Campaign statistics and creative screenshots are intentionally omitted pending verified, approved client data.",
    relatedServiceSlugs: ["social-media-management", "creative-design", "performance-marketing"],
  },
  {
    slug: "dr-rajkumar-dental",
    client: "Dr. Rajkumar's Dental & Implant Centre",
    title: "Patient-Centric Website & Local Search Visibility for Dental Care",
    industry: "Healthcare",
    serviceCategories: ["Website Design & Development", "SEO", "Local SEO"],
    summary:
      "Combining a clear, mobile-ready clinic website with search visibility fundamentals to help local patients discover treatments and connect easily.",
    context:
      "Dental and implant patients typically search nearby options, compare clarity of information and look for trustworthy clinical presentation before booking. Vriddhi Media supported Dr. Rajkumar's Dental & Implant Centre across web development and SEO visibility.",
    strategicFocus: [
      "Structuring clinic and treatment pages around patient questions",
      "Ensuring responsive, mobile-friendly browsing for local searchers",
      "Supporting organic and local search visibility fundamentals",
    ],
    servicesApplied: [
      "Website design and development",
      "Search engine optimisation (SEO)",
      "Local SEO alignment",
    ],
    outcomeSummary:
      "The clinic's live website is featured as an active web development and SEO reference on Vriddhi Media's official service pages.",
    externalUrl: "https://rajkumardental.com/",
    verificationNote:
      "Live website link verified from vriddhimedia.com. Traffic, ranking positions and review figures are intentionally omitted until verified analytics are supplied.",
    relatedServiceSlugs: ["web-design-development", "seo", "local-seo"],
  },
  {
    slug: "dr-naveen-spine-ortho",
    client: "Dr. Naveen Spine & Ortho Clinic",
    title: "Accelerating Local Digital Outreach for Spine & Orthopaedic Care",
    industry: "Healthcare",
    serviceCategories: ["Healthcare Growth", "Patient Acquisition"],
    publishedClaim: {
      value: "120+",
      label: "Published new patients claim (30 days)",
      sourceNote: "Attributed to Dr. Naveen's testimonial published on vriddhimedia.com.",
    },
    summary:
      "Improving specialist clinic visibility and outreach to generate stronger new-patient enquiry activity.",
    context:
      "Specialist orthopaedic and spine practices depend on reaching nearby patients who are actively seeking diagnostic clarity and trusted consultations.",
    strategicFocus: [
      "Strengthening digital visibility for spine and orthopaedic care",
      "Clarifying patient outreach messaging to encourage direct enquiries",
      "Organising focused local acquisition activity",
    ],
    servicesApplied: [
      "Healthcare digital visibility strategy",
      "Patient outreach campaigns",
      "Enquiry generation alignment",
    ],
    outcomeSummary:
      "In the testimonial published on vriddhimedia.com, Dr. Naveen reports that the collaboration improved visibility and patient outreach, generating 120+ new patients in 30 days.",
    verificationNote:
      "Published client claim from the existing Vriddhi Media website, not independently audited. Confirm date window and channel breakdown prior to publishing detailed metrics.",
    relatedServiceSlugs: ["performance-marketing", "local-seo", "lead-generation"],
  },
  {
    slug: "capital-institute",
    client: "Capital Institute",
    title: "Strengthening Student Outreach & Admission Visibility",
    industry: "Education",
    serviceCategories: ["Education Growth", "Admission Marketing"],
    publishedClaim: {
      value: "5X",
      label: "Published admission growth claim (2026–27)",
      sourceNote: "Attributed to Bhuvneshwar Garg's testimonial published on vriddhimedia.com.",
    },
    summary:
      "Supporting stronger digital institutional visibility and student outreach across the 2026–27 academic admission cycle.",
    context:
      "Competitive educational markets require clear institutional positioning and disciplined admission outreach well before final enrolment deadlines.",
    strategicFocus: [
      "Improving digital visibility for prospective students and families",
      "Strengthening outreach communication during peak admission windows",
      "Aligning enquiry messaging with institutional programmes",
    ],
    servicesApplied: [
      "Education digital marketing strategy",
      "Student outreach campaigns",
      "Admission visibility positioning",
    ],
    outcomeSummary:
      "In the testimonial published on vriddhimedia.com, Founder & Director Bhuvneshwar Garg credits improved digital visibility and student outreach with contributing to 5X admission growth during the 2026–27 academic year.",
    verificationNote:
      "Website-published client testimonial claim, pending independent verification. No ad spend or enrolment counts are fabricated here.",
    relatedServiceSlugs: ["performance-marketing", "lead-generation", "social-media-management"],
  },
  {
    slug: "sree-cuvery-school",
    client: "Sree Cuvery School",
    title: "Expanding Parent Outreach for School Admissions",
    industry: "Education",
    serviceCategories: ["Education Growth", "Student Acquisition"],
    publishedClaim: {
      value: "180+",
      label: "Published new admissions claim (2026–27)",
      sourceNote: "Attributed to Sunil Ganapati's testimonial published on vriddhimedia.com.",
    },
    summary:
      "Focused admission marketing helping connect a school with prospective families during the 2026–27 admission season.",
    context:
      "Parents evaluating K–12 schools seek trust, academic clarity and responsive communication when shortlisting institutions for their children.",
    strategicFocus: [
      "Connecting school messaging with parent priorities and trust cues",
      "Reaching prospective families across the local catchment area",
      "Supporting a structured admission outreach window",
    ],
    servicesApplied: [
      "Education admission outreach strategy",
      "Local parent-focused digital visibility",
      "Campaign communication support",
    ],
    outcomeSummary:
      "In the testimonial published on vriddhimedia.com, Managing Director Sunil Ganapati notes that focused digital marketing strengthened admission outreach and contributed to 180+ new admissions during the 2026–27 admission season.",
    verificationNote:
      "Published website claim requiring verification before final launch (including confirming official school name spelling).",
    relatedServiceSlugs: ["performance-marketing", "social-media-management", "local-seo"],
  },
  {
    slug: "bihari-thekua",
    client: "Bihari Thekua",
    title: "E-commerce Web Experience & Organic Visibility for a Food Brand",
    industry: "E-commerce & Business",
    serviceCategories: ["E-commerce", "Website Design & Development", "SEO"],
    publishedClaim: {
      value: "5X",
      label: "Published revenue growth claim (9 months)",
      sourceNote: "Attributed to Saurabh Kashyap's testimonial published on vriddhimedia.com.",
    },
    summary:
      "Supporting an artisanal food e-commerce brand with web experience design, organic search visibility and digital expansion beyond its initial market.",
    context:
      "Bihari Thekua is an e-commerce and food brand focused on expanding customer discovery online. Unlike educational institutions, its commercial objectives centre strictly on online storefront clarity, organic search visibility and customer orders.",
    strategicFocus: [
      "Presenting an authentic food brand clearly in a modern e-commerce experience",
      "Supporting organic search discovery for relevant food and gifting queries",
      "Expanding digital reach beyond existing regional customers",
    ],
    servicesApplied: [
      "E-commerce web design and development",
      "Search engine optimisation (SEO)",
      "Digital brand growth strategy",
    ],
    outcomeSummary:
      "In the testimonial published on vriddhimedia.com, Founder Saurabh Kashyap reports 5X revenue growth over nine months as focused digital marketing helped expand the brand online.",
    verificationNote:
      "Published client claim from vriddhimedia.com (e-commerce/food sector only—not education/admissions). Confirm live storefront URL and verified analytics before adding external link.",
    relatedServiceSlugs: ["web-design-development", "seo", "performance-marketing"],
  },
  {
    slug: "englishyaari",
    client: "Englishyaari",
    title: "Organic Search Visibility Context for Online Learning",
    industry: "E-commerce & Business",
    serviceCategories: ["SEO", "Content Optimisation"],
    summary:
      "Search engine optimisation context supporting organic discovery for an online English-learning brand.",
    context:
      "Digital-first learning platforms compete heavily for search intent across learners looking to strengthen spoken communication skills. Englishyaari is referenced on Vriddhi Media's published SEO page.",
    strategicFocus: [
      "Structuring organic search visibility around learner search intent",
      "Strengthening technical and on-page clarity for discovery",
      "Supporting sustainable non-paid acquisition foundations",
    ],
    servicesApplied: ["Search engine optimisation (SEO)", "On-page and content structure guidance"],
    outcomeSummary:
      "Referenced as a published SEO client context on vriddhimedia.com.",
    verificationNote:
      "No numerical traffic or conversion claims are displayed here because none were verified in the supplied records.",
    relatedServiceSlugs: ["seo", "web-design-development"],
  },
];
