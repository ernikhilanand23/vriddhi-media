import type { GuideItem, InsightArticle, InsightCategory } from "@/types";

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  "All",
  "Healthcare Marketing",
  "Education Marketing",
  "Performance Marketing",
  "SEO & GEO",
  "Branding & Creative",
  "Website & Conversion",
  "Business Growth",
];

/**
 * Original, genuinely useful editorial articles aligned to Vriddhi Media's sectors.
 * Zero Lorem Ipsum and zero unrelated filler content.
 */
export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "how-clinics-can-generate-more-patient-enquiries",
    title: "How Clinics Can Generate More Patient Enquiries",
    category: "Healthcare Marketing",
    excerpt:
      "A practical framework connecting local search discovery, clear speciality pages, trust cues and timely appointment follow-up.",
    readTime: "6 min read",
    publishedDate: "2026-10-12",
    updatedDate: "2026-11-04",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Clinics generate more relevant patient enquiries by pairing an accurate Google Business Profile and speciality-specific landing pages with geo-targeted search/social campaigns and responsive appointment follow-up—rather than relying on sporadic boosting alone.",
    sections: [
      {
        heading: "Start With Local Discovery and Trust",
        paragraphs: [
          "Most patients do not begin by browsing social media for a doctor—they search by symptom, speciality or neighbourhood when a need becomes immediate. Ensuring your Google Business Profile displays accurate hours, categories, phone numbers and clear clinic descriptions lays the foundation for high-intent calls.",
          "Once a patient clicks through to your website, clarity matters more than flashy graphics. Outline treated conditions, practitioner roles, consultation steps and simple mobile contact options above the fold.",
        ],
      },
      {
        heading: "Align Paid Campaigns to Patient Intent",
        paragraphs: [
          "Google Search captures patients actively looking for a clinic right now, while Meta Ads help educate local communities around preventive screenings, specialist availability and clinic awareness. Send each campaign directly to a matching speciality page rather than a crowded homepage.",
        ],
        bullets: [
          "Keep location targeting disciplined around realistic travel radius.",
          "Explain what happens during the first consultation to reduce hesitation.",
          "Track calls and qualified form submissions rather than clicks alone.",
        ],
      },
      {
        heading: "Close the Follow-Up Gap",
        paragraphs: [
          "Even strong campaigns underperform when enquiries sit unanswered. Establish clear reception scripts, same-day call-back standards and polite reminder messages so interested patients confirm appointments smoothly.",
        ],
      },
    ],
    keyTakeaways: [
      "Audit Google Business Profile completeness before scaling paid budgets.",
      "Match every ad group to a focused, mobile-friendly speciality page.",
      "Treat reception response speed as a core part of patient acquisition.",
    ],
    relatedLinks: [
      { label: "Explore Healthcare Growth", href: "/solutions/healthcare" },
      { label: "Discover LVS90 System", href: "/growth-systems/lvs90" },
      { label: "Local SEO Services", href: "/services/local-seo" },
    ],
    keywords: [
      "clinic marketing",
      "patient lead generation",
      "local SEO for clinics",
      "healthcare marketing agency",
    ],
  },
  {
    slug: "local-seo-strategies-for-hospitals-and-clinics",
    title: "Local SEO Strategies for Hospitals and Clinics",
    category: "SEO & GEO",
    excerpt:
      "How hospitals and specialist practices strengthen Google Maps visibility, location relevance and structured entity clarity.",
    readTime: "7 min read",
    publishedDate: "2026-10-18",
    updatedDate: "2026-11-08",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Effective healthcare Local SEO combines consistent Name, Address and Phone (NAP) details across the web, fully optimised Google Business Profiles, department-specific website pages, clean structured data and ethical patient review communication.",
    sections: [
      {
        heading: "Maintain Strict NAP Consistency",
        paragraphs: [
          "Search engines validate physical locations by cross-checking clinic names, addresses and phone numbers across your website, Google Business Profile and reputable directories. Even minor discrepancies across older listings can dilute local confidence.",
        ],
      },
      {
        heading: "Build Helpful Department and Treatment Pages",
        paragraphs: [
          "Avoid cramming every service onto one general page. Create dedicated, plain-language pages for genuine specialities you offer—answering common patient questions about diagnostics, recovery and when to seek a consultation.",
        ],
        bullets: [
          "Use clear heading hierarchy (H1–H3) reflecting real patient terminology.",
          "Include structured data accurately representing your clinic and location.",
          "Avoid creating empty city doorway pages for locations where you do not operate.",
        ],
      },
      {
        heading: "Encourage Authentic Feedback Responsibly",
        paragraphs: [
          "Prospective patients read recent reviews to gauge responsiveness, cleanliness and bedside clarity. Invite genuine patient feedback politely after visits and respond professionally without disclosing personal medical information.",
        ],
      },
    ],
    keyTakeaways: [
      "Accurate listings and clean department pages outlast shortcut tactics.",
      "Protect patient privacy in every public review response.",
      "Pair Local SEO with fast mobile click-to-call usability.",
    ],
    relatedLinks: [
      { label: "Local SEO Services", href: "/services/local-seo" },
      { label: "SEO Services", href: "/services/seo" },
    ],
    keywords: [
      "local SEO for clinics",
      "healthcare SEO",
      "Google Business Profile optimisation",
      "hospital digital marketing",
    ],
  },
  {
    slug: "google-ads-vs-meta-ads-for-healthcare-businesses",
    title: "Google Ads vs Meta Ads for Healthcare Businesses",
    category: "Performance Marketing",
    excerpt:
      "Understanding when to capture urgent search intent on Google versus building awareness and specialist demand on Meta.",
    readTime: "6 min read",
    publishedDate: "2026-10-24",
    updatedDate: "2026-11-10",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Use Google Ads when patients are actively searching for a nearby specialist or treatment right now; use Meta Ads to build local familiarity, communicate doctor expertise, promote awareness camps and retarget website visitors responsibly.",
    sections: [
      {
        heading: "Where Google Search Excels",
        paragraphs: [
          "Google Search aligns with explicit intent. Queries such as 'orthopaedic clinic near me' or 'dental implant consultation' signal immediate relevance, making focused search campaigns effective when paired with clear landing pages and call accessibility.",
        ],
      },
      {
        heading: "Where Meta Ads Add Leverage",
        paragraphs: [
          "Meta platforms (Instagram and Facebook) excel at visual education. Short doctor-led explainers, clinic walkthroughs and preventive care campaigns help neighbouring families recognise your practice well before an urgent need arises.",
        ],
        bullets: [
          "Always respect advertising platform policies regarding personal health claims.",
          "Avoid sensationalised before/after promises or unrealistic outcome guarantees.",
          "Pair paid social with active, trustworthy organic profiles.",
        ],
      },
    ],
    keyTakeaways: [
      "Google captures existing intent; Meta creates familiarity and retargets interest.",
      "Budget allocation should reflect speciality urgency and local search volume.",
      "Review enquiry quality jointly with your front-desk team every week.",
    ],
    relatedLinks: [
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "Healthcare Growth", href: "/solutions/healthcare" },
    ],
    keywords: [
      "Google Ads management",
      "Meta Ads management",
      "hospital advertising",
      "healthcare marketing agency",
    ],
  },
  {
    slug: "building-a-trusted-digital-presence-for-doctors",
    title: "Building a Trusted Digital Presence for Doctors",
    category: "Branding & Creative",
    excerpt:
      "Why clarity, calm design, educational storytelling and consistent brand details matter more than viral trends in medicine.",
    readTime: "5 min read",
    publishedDate: "2026-10-29",
    updatedDate: "2026-11-11",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Doctors build trustworthy digital brands through accurate profile details, calm and legible visual design, plain-language educational content, clear clinic information and disciplined reputation hygiene across search and social channels.",
    sections: [
      {
        heading: "Credibility Precedes Conversion",
        paragraphs: [
          "When families evaluate a physician online, they check consistency first: Do the website, Maps listing and social profiles present the same credentials, clinic hours and speciality focus? Clean, restrained presentation communicates professionalism far better than noisy promotions.",
        ],
      },
      {
        heading: "Educate Without Overpromising",
        paragraphs: [
          "Short explainer videos, carousel guides and FAQ posts answering everyday patient questions position practitioners as approachable experts while helping audiences arrive at consultations better informed.",
        ],
      },
    ],
    keyTakeaways: [
      "Consistent information across every profile builds instant reassurance.",
      "Plain-language patient education outperforms promotional hype.",
      "Calm typography and fast mobile pages reflect clinical professionalism.",
    ],
    relatedLinks: [
      { label: "Creative Design & Branding", href: "/services/creative-design" },
      { label: "Public Relations", href: "/services/public-relations" },
    ],
    keywords: [
      "doctor marketing",
      "healthcare branding",
      "digital presence for doctors",
    ],
  },
  {
    slug: "how-to-improve-patient-enquiry-conversion",
    title: "How to Improve Patient Enquiry Conversion",
    category: "Website & Conversion",
    excerpt:
      "Practical UX and follow-up refinements that help turn more healthcare calls and form fills into confirmed visits.",
    readTime: "5 min read",
    publishedDate: "2026-11-01",
    updatedDate: "2026-11-12",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Improve patient enquiry conversion by shortening mobile enquiry forms, displaying clinic location and consultation timings clearly, confirming enquiries promptly and sending helpful pre-visit reminders.",
    sections: [
      {
        heading: "Reduce Mobile Friction",
        paragraphs: [
          "Most local healthcare searches happen on smartphones. Large tap targets for calling, concise forms asking only essential fields and instant confirmation feedback prevent motivated patients from abandoning the page.",
        ],
      },
      {
        heading: "Structure Prompt, Empathetic Follow-Up",
        paragraphs: [
          "An enquiry loses momentum rapidly when left waiting. Map clear ownership between digital leads, reception callbacks and optional opt-in reminders so every caller receives consistent guidance.",
        ],
      },
    ],
    keyTakeaways: [
      "Ask only essential details on first-touch enquiry forms.",
      "Show directions, timings and contact numbers prominently on mobile.",
      "Align marketing reporting with actual confirmed appointments.",
    ],
    relatedLinks: [
      { label: "Web Design & Development", href: "/services/web-design-development" },
      { label: "Lead Nurturing & Automation", href: "/services/lead-nurturing-automation" },
    ],
    keywords: [
      "patient acquisition",
      "conversion-focused website design",
      "healthcare conversion optimisation",
    ],
  },
  {
    slug: "how-schools-can-improve-admission-enquiries",
    title: "How Schools Can Improve Admission Enquiries",
    category: "Education Marketing",
    excerpt:
      "Aligning campus positioning, parent-focused storytelling and timed admission campaigns ahead of enrolment peaks.",
    readTime: "6 min read",
    publishedDate: "2026-11-03",
    updatedDate: "2026-11-14",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Schools increase qualified admission enquiries by starting visibility efforts 90–120 days ahead of deadlines, communicating academic environment and safety clearly to parents, running geo-targeted Meta/Google campaigns and guiding families smoothly toward campus tours.",
    sections: [
      {
        heading: "Speak Directly to Parent Decision Criteria",
        paragraphs: [
          "Parents shortlisting K–12 schools look beyond generic slogans. They care about teaching culture, student wellbeing, campus infrastructure, commute convenience and transparent admission timelines.",
        ],
      },
      {
        heading: "Start Earlier Than Peak Admission Rush",
        paragraphs: [
          "Launching campaigns only when seats must close raises competition and cost. Early positioning builds familiarity with local families before they formally shortlist campuses.",
        ],
        bullets: [
          "Highlight authentic classroom, lab, sports and community moments.",
          "Offer low-friction campus tour scheduling on mobile landing pages.",
          "Organise clear counsellor follow-ups after every enquiry and open house.",
        ],
      },
    ],
    keyTakeaways: [
      "Begin brand awareness ahead of the formal admission window.",
      "Focus creative on real school culture and practical parent questions.",
      "Measure tour attendance alongside raw enquiry numbers.",
    ],
    relatedLinks: [
      { label: "Explore Education Growth", href: "/solutions/education" },
      { label: "Discover AGN90 System", href: "/growth-systems/agn90" },
    ],
    keywords: [
      "school digital marketing",
      "education marketing agency",
      "student admission leads",
    ],
  },
  {
    slug: "digital-marketing-strategy-for-colleges",
    title: "Digital Marketing Strategy for Colleges",
    category: "Education Marketing",
    excerpt:
      "Structuring programme-level search visibility, targeted acquisition and counselling workflows across admission cycles.",
    readTime: "7 min read",
    publishedDate: "2026-11-06",
    updatedDate: "2026-11-15",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Colleges build predictable admission pipelines by separating campaigns and landing pages by programme, combining search intent capture with social proof storytelling and supporting counsellors with timely lead-stage follow-up.",
    sections: [
      {
        heading: "Avoid One-Size-Fits-All Admission Pages",
        paragraphs: [
          "Prospective engineering, commerce and design students ask completely different questions. Dedicated programme pages detailing eligibility, curriculum structure, campus facilities and admission timelines convert far better than a single generic prospectus PDF.",
        ],
      },
      {
        heading: "Pair Search Demand With Multi-Touch Education",
        paragraphs: [
          "Degree choices involve weeks of family discussion. Combine high-intent Google Search campaigns with retargeting content answering fee structure, scholarship, hostel and career-readiness questions clearly.",
        ],
      },
    ],
    keyTakeaways: [
      "Segment campaigns and landing pages by programme family.",
      "Answer parent and student FAQs directly on the enquiry page.",
      "Review lead quality weekly with admissions counsellors.",
    ],
    relatedLinks: [
      { label: "Education Growth Solutions", href: "/solutions/education" },
      { label: "Lead Generation & Funnels", href: "/services/lead-generation" },
    ],
    keywords: [
      "college admission marketing",
      "university lead generation",
      "education SEO",
    ],
  },
  {
    slug: "how-coaching-institutes-generate-qualified-leads",
    title: "How Coaching Institutes Can Generate Qualified Leads",
    category: "Education Marketing",
    excerpt:
      "Moving past cheap, unresponsive form fills toward intent-driven enquiries from serious students and parents.",
    readTime: "5 min read",
    publishedDate: "2026-11-09",
    updatedDate: "2026-11-16",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Coaching institutes attract higher-intent enquiries by specifying target exams, batch schedules and locations right inside ads, adding lightweight qualification fields on landing pages and following up quickly with structured demo or counselling options.",
    sections: [
      {
        heading: "Use Messaging That Self-Selects Serious Learners",
        paragraphs: [
          "Vague 'free registration' ads inflate volume while draining counsellor hours. Naming the exact exam track, grade level, batch mode and city inside the creative naturally filters out mismatched clicks.",
        ],
      },
      {
        heading: "Connect Ads to Counselling Without Delay",
        paragraphs: [
          "Share clear next steps immediately after form submission—such as batch timings, syllabus overview or how to book a diagnostic session—so momentum stays high.",
        ],
      },
    ],
    keyTakeaways: [
      "Explicit batch and exam details inside ads lift enquiry relevance.",
      "Pair lightweight qualification questions with fast counsellor outreach.",
      "Track demo attendance and enrolled students rather than CPL alone.",
    ],
    relatedLinks: [
      { label: "AGN90 Education System", href: "/growth-systems/agn90" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
    ],
    keywords: [
      "coaching institute marketing",
      "student admission leads",
      "admission funnel optimisation",
    ],
  },
  {
    slug: "why-education-leads-fail-to-convert",
    title: "Why Education Leads Fail to Convert",
    category: "Education Marketing",
    excerpt:
      "Diagnosing the most common gaps between ad clicks, counsellor calls, campus visits and completed admissions.",
    readTime: "6 min read",
    publishedDate: "2026-11-12",
    updatedDate: "2026-11-17",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Education leads typically stall because of mismatched ad expectations, slow initial callbacks, generic follow-up scripts that ignore parent concerns, or missing reminders before counselling sessions and campus visits.",
    sections: [
      {
        heading: "Message Mismatch at the Top of the Funnel",
        paragraphs: [
          "When ads overemphasise giveaways or leave out essential location and fee context, counsellors spend hours disqualifying enquiries that never fit the institution.",
        ],
      },
      {
        heading: "Inconsistent Follow-Up Cadence",
        paragraphs: [
          "Families frequently enquire at multiple schools or institutes on the same day. Polite, structured follow-ups combining timely calls and clear informational messages help keep your institution top of mind.",
        ],
      },
    ],
    keyTakeaways: [
      "Audit ad-to-landing-page clarity before blaming lead quality.",
      "Document response-time targets and follow-up stages clearly.",
      "Feed real counsellor objections back into ad creative and FAQs.",
    ],
    relatedLinks: [
      { label: "Lead Nurturing & Automation", href: "/services/lead-nurturing-automation" },
      { label: "Lead Generation & Funnels", href: "/services/lead-generation" },
    ],
    keywords: [
      "admission funnel optimisation",
      "education marketing agency",
      "lead nurturing",
    ],
  },
  {
    slug: "building-an-effective-student-admission-funnel",
    title: "Building an Effective Student Admission Funnel",
    category: "Education Marketing",
    excerpt:
      "Mapping awareness, programme clarity, enquiry capture, nurturing and enrolment into one connected system.",
    readTime: "6 min read",
    publishedDate: "2026-11-15",
    updatedDate: "2026-11-18",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "An effective student admission funnel connects four stages: local awareness and search visibility, programme-specific landing pages with clear qualification, timely multi-channel nurturing and continuous review of enrolled-seat outcomes.",
    sections: [
      {
        heading: "Map Every Touchpoint Parents Experience",
        paragraphs: [
          "From noticing an Instagram reel or Google search listing to attending a campus tour, each step should answer the next logical question cleanly without forcing visitors to hunt for details.",
        ],
      },
      {
        heading: "Align Marketing and Admissions Around One View",
        paragraphs: [
          "Shared definitions—enquiry, contacted, counselled, visited and enrolled—turn marketing from isolated ad reporting into a dependable institutional growth system.",
        ],
      },
    ],
    keyTakeaways: [
      "Design funnels backwards from enrolled students, not clicks.",
      "Eliminate confusing redirects between ads and enquiry forms.",
      "Review stage-by-stage drop-offs weekly during admission season.",
    ],
    relatedLinks: [
      { label: "AGN90 Education System", href: "/growth-systems/agn90" },
      { label: "Education Growth Solutions", href: "/solutions/education" },
    ],
    keywords: [
      "admission funnel optimisation",
      "student admission leads",
      "education growth system",
    ],
  },
  {
    slug: "why-digital-marketing-needs-a-conversion-system",
    title: "Why Digital Marketing Needs a Conversion System",
    category: "Business Growth",
    excerpt:
      "Why running isolated ads, social posts and SEO tasks underperforms compared with an integrated acquisition-to-conversion system.",
    readTime: "6 min read",
    publishedDate: "2026-11-18",
    updatedDate: "2026-11-22",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Digital marketing generates sustainable revenue only when traffic channels, messaging, landing pages, qualification and follow-up work together as one conversion system rather than disconnected monthly tasks.",
    sections: [
      {
        heading: "Traffic Without Conversion Leaks Budget",
        paragraphs: [
          "Businesses frequently increase ad spend or post volume while ignoring slow mobile pages, unclear positioning or dropped follow-ups. Fixing friction downstream often outperforms chasing more clicks upstream.",
        ],
      },
      {
        heading: "Connect Strategy, Creative and Technology",
        paragraphs: [
          "When positioning informs creatives, creatives match landing pages, and landing pages feed disciplined follow-up, every rupee invested compounds learning across the business.",
        ],
      },
    ],
    keyTakeaways: [
      "Audit the full buyer journey before increasing media budgets.",
      "Unify brand trust, direct-response ads and fast mobile UX.",
      "Measure progression toward real business outcomes, not isolated channel metrics.",
    ],
    relatedLinks: [
      { label: "Business & E-commerce Growth", href: "/solutions/business" },
      { label: "Lead Generation & Funnels", href: "/services/lead-generation" },
    ],
    keywords: [
      "performance marketing agency",
      "business lead generation",
      "conversion system",
    ],
  },
  {
    slug: "how-to-turn-website-visitors-into-qualified-customers",
    title: "How to Turn Website Visitors into Qualified Customers",
    category: "Website & Conversion",
    excerpt:
      "Structural clarity, honest proof, mobile ergonomics and accessible enquiry flows that lift website conversion readiness.",
    readTime: "5 min read",
    publishedDate: "2026-11-21",
    updatedDate: "2026-11-24",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Convert more website visitors by stating clearly who you serve and what outcome you deliver above the fold, structuring scannable proof and FAQs, optimising mobile speed and offering low-friction, validated enquiry pathways.",
    sections: [
      {
        heading: "Pass the Five-Second Clarity Test",
        paragraphs: [
          "New visitors should instantly understand what you offer, who it is designed for and what action to take next—without parsing buzzwords or wading through cluttered pop-ups.",
        ],
      },
      {
        heading: "Pair Proof With Practical Next Steps",
        paragraphs: [
          "Published client perspectives, transparent frameworks and clear process explanations lower perceived risk and encourage qualified prospects to initiate a conversation.",
        ],
      },
    ],
    keyTakeaways: [
      "Lead with clear positioning and one obvious primary CTA.",
      "Ensure fast load stability and clean mobile typography.",
      "Answer top objections near enquiry forms and pricing/scope discussions.",
    ],
    relatedLinks: [
      { label: "Web Design & Development", href: "/services/web-design-development" },
      { label: "Contact Vriddhi Media", href: "/contact" },
    ],
    keywords: [
      "conversion-focused website design",
      "website development agency",
      "CRO fundamentals",
    ],
  },
  {
    slug: "role-of-landing-pages-in-performance-marketing",
    title: "The Role of Landing Pages in Performance Marketing",
    category: "Website & Conversion",
    excerpt:
      "Why message-matched, focused landing pages outperform sending paid search and social clicks to generic homepages.",
    readTime: "5 min read",
    publishedDate: "2026-11-24",
    updatedDate: "2026-11-26",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Dedicated landing pages improve performance marketing efficiency by matching the exact promise of the ad, stripping away distracting navigation links, answering specific buyer questions and focusing attention on one measurable conversion action.",
    sections: [
      {
        heading: "Keep the Promise Continuous",
        paragraphs: [
          "If a visitor clicks an ad for 'Dental Implant Consultation' or 'MBA Admissions 2027', landing on a broad homepage forces them to search again—increasing bounce rates and wasted spend.",
        ],
      },
      {
        heading: "Prioritise Speed and Readability on Mobile",
        paragraphs: [
          "Trim unnecessary scripts, oversized media and sprawling paragraphs. Clean structure, concise bullet points and visible enquiry controls respect mobile visitors' time.",
        ],
      },
    ],
    keyTakeaways: [
      "Build focused landing pages for distinct services, programmes or locations.",
      "Echo the ad headline immediately at the top of the page.",
      "Keep forms concise, accessible and clearly validated.",
    ],
    relatedLinks: [
      { label: "Web Design & Development", href: "/services/web-design-development" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
    ],
    keywords: [
      "landing page design",
      "performance marketing agency",
      "conversion-focused website design",
    ],
  },
  {
    slug: "understanding-lead-quality-vs-lead-quantity",
    title: "Understanding Lead Quality vs Lead Quantity",
    category: "Performance Marketing",
    excerpt:
      "How to evaluate digital campaigns beyond raw cost-per-lead so marketing drives genuine appointments, admissions and sales.",
    readTime: "5 min read",
    publishedDate: "2026-11-28",
    updatedDate: "2026-12-01",
    author: "Vriddhi Media Editorial",
    directAnswer:
      "Lead quantity measures how many contacts entered a funnel, while lead quality measures how many genuinely match your target audience, geography, intent and budget. Sustainable growth prioritises qualified opportunities over lowest-cost volume.",
    sections: [
      {
        heading: "The Hidden Cost of Cheap Unqualified Leads",
        paragraphs: [
          "Optimising solely for lowest cost-per-lead frequently pushes ad algorithms toward accidental clicks and low-intent audiences—burning counsellor and reception time while lowering overall conversion efficiency.",
        ],
      },
      {
        heading: "Build Simple Feedback Loops",
        paragraphs: [
          "Track whether enquiries are reachable, located in your service area and genuinely interested in the service offered. Feed those signals back into keyword exclusions, creative messaging and audience rules.",
        ],
      },
    ],
    keyTakeaways: [
      "Evaluate cost-per-qualified-enquiry, not raw form submissions alone.",
      "Clear expectations inside creatives save sales and counselling hours.",
      "Align marketing and operations around shared qualification criteria.",
    ],
    relatedLinks: [
      { label: "Lead Generation & Funnels", href: "/services/lead-generation" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
    ],
    keywords: [
      "lead quality vs lead quantity",
      "business lead generation",
      "performance marketing agency",
    ],
  },
];

export const GUIDES: GuideItem[] = [
  {
    slug: "clinic-digital-growth-checklist",
    title: "Healthcare Clinic Digital Growth Readiness Guide",
    audience: "Hospitals, Clinics & Doctors",
    category: "Healthcare",
    summary:
      "A step-by-step pre-launch checklist covering local search visibility, speciality pages, trust cues and enquiry follow-up.",
    steps: [
      "Verify Google Business Profile accuracy, categories, hours and contact details.",
      "Ensure dedicated, clear treatment pages for primary specialities.",
      "Review mobile click-to-call, map directions and enquiry form speed.",
      "Prepare ethical patient review and reception callback standards.",
      "Align Google Search and Meta Ads around realistic local catchments.",
    ],
    articleHref: "/insights/how-clinics-can-generate-more-patient-enquiries",
    ctaLabel: "Explore LVS90 Framework",
    ctaHref: "/growth-systems/lvs90",
  },
  {
    slug: "admission-season-funnel-blueprint",
    title: "Education Admission Funnel Planning Guide",
    audience: "Schools, Colleges & Coaching Institutes",
    category: "Education",
    summary:
      "Organise positioning, landing pages, campaigns and counsellor nurturing 90 days before peak enrolment windows.",
    steps: [
      "Document target programmes, locations, eligibility and key admission dates.",
      "Create programme-specific mobile landing pages answering parent FAQs.",
      "Plan awareness and high-intent search campaigns across staggered milestones.",
      "Standardise counsellor response windows and campus-visit reminders.",
      "Track enquiry-to-visit and visit-to-admission progression weekly.",
    ],
    articleHref: "/insights/building-an-effective-student-admission-funnel",
    ctaLabel: "Explore AGN90 Framework",
    ctaHref: "/growth-systems/agn90",
  },
  {
    slug: "local-seo-visibility-guide",
    title: "Local SEO & Google Maps Foundations Guide",
    audience: "Local Healthcare, Education & Service Brands",
    category: "SEO & Local SEO",
    summary:
      "Essential technical and content signals that strengthen authentic local search presence without doorway pages.",
    steps: [
      "Audit Name, Address and Phone consistency across website and listings.",
      "Connect accurate LocalBusiness / ProfessionalService structured data.",
      "Write helpful location-relevant service pages for real physical branches.",
      "Maintain fresh profile updates, genuine Q&A and timely owner responses.",
      "Review search discovery queries and call/direction actions monthly.",
    ],
    articleHref: "/insights/local-seo-strategies-for-hospitals-and-clinics",
    ctaLabel: "View Local SEO Service",
    ctaHref: "/services/local-seo",
  },
  {
    slug: "performance-landing-page-guide",
    title: "Conversion-Focused Landing Page Guide",
    audience: "Founders, Marketers & Commercial Brands",
    category: "Website & Conversion",
    summary:
      "How to structure paid-traffic landing pages so clicks translate cleanly into qualified business enquiries.",
    steps: [
      "Echo the core ad promise directly inside the opening headline.",
      "State who the offer serves and what the next step looks like clearly.",
      "Keep forms concise with accessible labels and client-side validation.",
      "Surface verifiable context, FAQs and clear contact alternatives.",
      "Test layout, contrast and responsiveness down to 320px width.",
    ],
    articleHref: "/insights/role-of-landing-pages-in-performance-marketing",
    ctaLabel: "Explore Web Development",
    ctaHref: "/services/web-design-development",
  },
];
