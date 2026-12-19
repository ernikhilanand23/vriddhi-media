# Vriddhi Media — Business Growth & Performance Marketing Website

Complete, multi-page, frontend-only Next.js (App Router) website for **Vriddhi Media** (`https://vriddhimedia.com/`), built around the positioning:

> **"We Don't Just Market Businesses. We Build Systems That Drive Growth."**

## Stack

- **Framework:** Next.js 15 (App Router, static export `output: "export"`)
- **UI:** React 19, TypeScript (strict mode), Tailwind CSS 3, Radix UI primitives (`Accordion`, `Dialog`, `Tabs`, `Slot`), `class-variance-authority`, Lucide React
- **Motion:** Motion for React (restrained reveals, scroll progress, reduced-motion aware)
- **Forms:** React Hook Form + Zod (client-side validation only; zero backend endpoints or localStorage PII)
- **Testing & Quality:** Vitest, React Testing Library, Playwright (responsive sweep across 320px–1920px), ESLint, Prettier, static export QA script

## Official Brand Identity

- **Logo Asset:** Exact original transparent PNG supplied by the user, cropped losslessly to `public/brand/vriddhi-media-logo.png` and web-sized copy `public/brand/vriddhi-media-logo-960.png`. Never redrawn in SVG, never recoloured, never distorted. On dark surfaces, placed cleanly inside a crisp white surface badge so the original purple lettering remains legible and WCAG-compliant.
- **Colour Tokens:**
  - Primary Purple: `#5B20A8`
  - Action Orange: `#FF512A` (paired with `#160D27` text on solid orange buttons for ~5.77:1 WCAG AA contrast)
  - Deep Charcoal: `#160D27` (primary dark-mode canvas)
  - White: `#FFFFFF`
  - Soft Off-White: `#F7F5FA`
  - Light Lavender: `#E9DDF8`

## Routes Exported

- `/` (15-section homepage)
- `/solutions`, `/solutions/healthcare`, `/solutions/education`, `/solutions/business`
- `/growth-systems`, `/growth-systems/lvs90`, `/growth-systems/agn90`
- `/services`, `/services/performance-marketing`, `/services/social-media-management`, `/services/seo`, `/services/local-seo`, `/services/creative-design`, `/services/web-design-development`, `/services/public-relations`, `/services/lead-generation`, `/services/lead-nurturing-automation`
- `/portfolio`, `/case-studies`, `/case-studies/[slug]` (9 client contexts), `/testimonials`
- `/about`, `/team`, `/careers`
- `/insights`, `/insights/[slug]` (14 original articles), `/guides`, `/faq`
- `/contact` (10-field Zod-validated demo enquiry form + verified direct channels)
- `/legal/privacy-policy`, `/legal/terms-and-conditions`, `/legal/disclaimer`, `/legal/cookie-policy`
- `/sitemap.xml`, `/robots.txt`, `/llms.txt`

## Central Editable Source Data

All business claims, contact information, published testimonials, client directories, team roles and career listings live in `src/data/`:

- `src/data/site.ts` — Contact details (including `support@developervriddhi.com` pending domain email confirmation), verified socials (Instagram, YouTube, Facebook), headline metrics (`5+ Years`, `100+ Projects`, `₹40 Crore+`), navigation, client directory and footer columns.
- `src/data/solutions.ts` — Industry solutions + LVS90 & AGN90 conceptual 90-day frameworks (consistently using `AGN90`).
- `src/data/services.ts` — All 9 service definitions, including the 4 unique verified YouTube embeds on Creative Design.
- `src/data/portfolio.ts` & `src/data/case-studies.ts` — Client engagements without fabricated screenshots, ad spend or invented statistics.
- `src/data/testimonials.ts` — 6 published client testimonials (no synthetic star ratings).
- `src/data/team.ts` — 12 published team members & roles (no invented bios or synthetic portraits).
- `src/data/careers.ts` — 9 published full-time roles (pending active hiring confirmation).
- `src/data/blog.ts` — 14 original articles and 4 planning guides.

## Frontend-Only Boundary & Security Notes

- No backend server, database, API routes, route handlers, Server Actions or credentialed SDKs exist in this repository.
- The `/contact` form executes client-side Zod validation only and displays an explicit demo confirmation state without storing personal details in `localStorage`.
- Connect form submissions, live CRM workflows or WhatsApp Business API integrations on a trusted server when ready for production operations.
- Only `vriddhi-media-theme` and `vriddhi-cookie-notice-ack` are written to `localStorage`.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
npm test
npm run test:verify
npm run test:e2e
```

Static production build outputs to `./out`.
