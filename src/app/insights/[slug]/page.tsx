import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { INSIGHT_ARTICLES } from "@/data/blog";
import { buildMetadata } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { FinalCta } from "@/components/sections/final-cta";

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((item) => item.slug === slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedDate,
    modifiedTime: article.updatedDate,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((item) => item.slug === slug);
  if (!article) notFound();

  const relatedArticles = INSIGHT_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  ).slice(0, 2);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path: `/insights/${article.slug}` },
        ])}
      />
      <JsonLd data={articleSchema(article)} />

      <article className="py-14 sm:py-20">
        <div className="container max-w-4xl">
          <Breadcrumbs
            items={[{ label: "Insights", href: "/insights" }, { label: article.category }]}
          />

          <header className="space-y-4 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="purple">{article.category}</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
              <span className="text-xs text-muted-foreground">
                By {article.author} &bull; Updated{" "}
                <time dateTime={article.updatedDate}>{article.updatedDate}</time>
              </span>
            </div>

            <h1 className="fluid-h1 font-display font-extrabold text-foreground">
              {article.title}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {article.excerpt}
            </p>
          </header>

          {/* AEO Direct Answer Box */}
          <div className="mt-8 rounded-2xl border border-brand-orange/35 bg-surface p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
              Quick Answer
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
              {article.directAnswer}
            </p>
          </div>

          {/* Body Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="fluid-h3 font-display font-bold text-foreground">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-muted-foreground sm:text-[17px]"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-accent-ink"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="mt-12 rounded-3xl border border-border bg-surface-subtle p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-foreground">Key Takeaways</h2>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-foreground sm:text-base">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-primary-ink"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Internal Links */}
          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border pt-8">
            {article.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-brand-purple hover:bg-surface-accent"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-4 w-4 text-accent-ink" aria-hidden="true" />
              </Link>
            ))}
          </div>

          {relatedArticles.length > 0 && (
            <div className="mt-12 border-t border-border pt-10">
              <h2 className="font-display text-xl font-bold text-foreground">More in {article.category}</h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/insights/${rel.slug}`}
                    className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-brand-purple/55"
                  >
                    <p className="font-display text-base font-bold text-foreground">{rel.title}</p>
                    <p className="mt-1.5 text-xs text-muted-foreground">{rel.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-accent-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to All Insights
            </Link>
          </div>
        </div>
      </article>

      <FinalCta />
    </>
  );
}
