import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");

const REQUIRED_ROUTES = [
  "index.html",
  "solutions/index.html",
  "solutions/healthcare/index.html",
  "solutions/education/index.html",
  "solutions/business/index.html",
  "growth-systems/index.html",
  "growth-systems/lvs90/index.html",
  "growth-systems/agn90/index.html",
  "services/index.html",
  "services/performance-marketing/index.html",
  "services/social-media-management/index.html",
  "services/seo/index.html",
  "services/local-seo/index.html",
  "services/creative-design/index.html",
  "services/web-design-development/index.html",
  "services/public-relations/index.html",
  "services/lead-generation/index.html",
  "services/lead-nurturing-automation/index.html",
  "portfolio/index.html",
  "case-studies/index.html",
  "case-studies/suman-hospital/index.html",
  "case-studies/avantis-super-speciality-clinic/index.html",
  "case-studies/docsvital/index.html",
  "case-studies/dr-rajkumar-dental/index.html",
  "case-studies/dr-naveen-spine-ortho/index.html",
  "case-studies/capital-institute/index.html",
  "case-studies/sree-cuvery-school/index.html",
  "case-studies/bihari-thekua/index.html",
  "case-studies/englishyaari/index.html",
  "testimonials/index.html",
  "about/index.html",
  "team/index.html",
  "careers/index.html",
  "insights/index.html",
  "insights/how-clinics-can-generate-more-patient-enquiries/index.html",
  "guides/index.html",
  "faq/index.html",
  "contact/index.html",
  "legal/privacy-policy/index.html",
  "legal/terms-and-conditions/index.html",
  "legal/disclaimer/index.html",
  "legal/cookie-policy/index.html",
  "brand/vriddhi-media-logo.png",
  "brand/vriddhi-media-logo-960.png",
  "clients/we-love-our-clients.jpg",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
];

let failures = 0;
function fail(msg) {
  console.error("FAIL:", msg);
  failures++;
}

console.log("=== VRIDDHI MEDIA STATIC EXPORT AUDIT ===");

for (const rel of REQUIRED_ROUTES) {
  const full = path.join(OUT_DIR, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing exported file: ${rel}`);
  }
}

const htmlFiles = REQUIRED_ROUTES.filter((r) => r.endsWith(".html"));
for (const rel of htmlFiles) {
  const full = path.join(OUT_DIR, rel);
  if (!fs.existsSync(full)) continue;
  const html = fs.readFileSync(full, "utf8");

  if (!/<title>[^<]+<\/title>/i.test(html)) fail(`${rel}: missing <title>`);
  if (!/name="description"\s+content="[^"]+"/i.test(html))
    fail(`${rel}: missing meta description`);
  if (!/rel="canonical"\s+href="https:\/\/vriddhimedia\.com\//i.test(html))
    fail(`${rel}: missing canonical URL`);
  if (!/<h1[\s>]/i.test(html)) fail(`${rel}: missing <h1>`);
  if (/lorem ipsum/i.test(html)) fail(`${rel}: contains Lorem Ipsum`);
  if (/EGA90|EGA 90/i.test(html)) fail(`${rel}: contains legacy EGA90 abbreviation`);
  if (/Aiomate@mail\.com|402\) 782-2221/i.test(html))
    fail(`${rel}: contains dummy quotation overlay contact info`);
  if (/application\/ld\+json/i.test(html) === false)
    fail(`${rel}: missing Schema.org JSON-LD`);
  if (!html.includes("/brand/vriddhi-media-logo-960.png"))
    fail(`${rel}: does not reference exact original logo asset`);

  // Check Vriddhi Developers never leaks into public <title> or visible headings
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (titleMatch && /Vriddhi Developers/i.test(titleMatch[1])) {
    fail(`${rel}: title contains legacy "Vriddhi Developers"`);
  }
}

const homePath = path.join(OUT_DIR, "index.html");
if (fs.existsSync(homePath)) {
  const homeHtml = fs.readFileSync(homePath, "utf8");
  if (!homeHtml.includes("/clients/we-love-our-clients.jpg")) {
    fail("index.html does not reference original /clients/we-love-our-clients.jpg asset");
  }
}

const smmPath = path.join(OUT_DIR, "services/social-media-management/index.html");
if (fs.existsSync(smmPath)) {
  const smm = fs.readFileSync(smmPath, "utf8");
  if (/ROI-Focused SEO Campaigns|Comprehensive SEO Solutions/i.test(smm)) {
    fail("social-media-management contains erroneous SEO badges");
  }
}

const creativePath = path.join(OUT_DIR, "services/creative-design/index.html");
if (fs.existsSync(creativePath)) {
  const creative = fs.readFileSync(creativePath, "utf8");
  const ids = ["Z5uPJ-s_wVw", "257ryy3IgyY", "HtxqcfIQZvk", "IoqY-2tN0k4"];
  for (const id of ids) {
    const matches =
      creative.match(new RegExp(`<iframe[^>]+src="https://www\\.youtube-nocookie\\.com/embed/${id}"`, "g")) ??
      [];
    if (matches.length !== 1) {
      fail(`creative-design expected 1 <iframe> embed for ${id}, found ${matches.length}`);
    }
  }
}

const robots = fs.readFileSync(path.join(OUT_DIR, "robots.txt"), "utf8");
if (!robots.includes("sitemap.xml")) fail("robots.txt missing sitemap.xml pointer");

const sitemap = fs.readFileSync(path.join(OUT_DIR, "sitemap.xml"), "utf8");
if (!sitemap.includes("/growth-systems/agn90/") || !sitemap.includes("/growth-systems/lvs90/")) {
  fail("sitemap.xml missing LVS90 or AGN90 routes");
}

if (failures > 0) {
  console.error(`\nStatic audit failed with ${failures} issue(s).`);
  process.exit(1);
}

console.log(`PASS: All ${REQUIRED_ROUTES.length} required files verified with zero issues.`);
