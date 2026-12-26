import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import { formatInsightDate, insights, readingMinutes, type Insight } from "@/data/insights";
import { serviceBySlug } from "@/data/services";
import { site } from "@/config/site";
import { InsightsCta } from "./InsightsPage";

/** An id for a section heading, so the contents list can link to it. */
function headingId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function InsightArticle({ insight }: { insight: Insight }) {
  const minutes = readingMinutes(insight);
  const services = insight.services.flatMap((slug) => serviceBySlug(slug) ?? []);
  const position = insights.findIndex((item) => item.slug === insight.slug);
  const next = insights[(position + 1) % insights.length]!;

  return (
    <>
      <header className="relative overflow-hidden border-b border-border bg-background">
        <div aria-hidden className="services-hero-grid absolute inset-0 opacity-40" />
        <div className="container-x relative z-10 pt-28 pb-14 md:pt-36 md:pb-20">
          <a
            href="/insights"
            className="mono-label inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-primary"
          >
            <ArrowLeft aria-hidden className="size-3.5" /> All insights
          </a>
          <p className="mono-label mt-6 text-primary">
            INSIGHTS / {insight.index} / {insight.category}
          </p>
          <h1 className="display-lg mt-6 max-w-5xl text-balance">
            <BlurWords>{insight.title}</BlurWords>
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            {insight.summary}
          </p>
          <p className="mono-label mt-8 flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground">
            <span>{site.name}</span>
            <time dateTime={insight.updated ?? insight.published}>
              {formatInsightDate(insight.updated ?? insight.published)}
            </time>
            <span>{minutes} min read</span>
          </p>
        </div>
      </header>

      <div className="bg-background">
        <div className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(15rem,0.36fr)_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <p className="mono-label text-primary">Key takeaways</p>
              <ul className="mt-4 grid gap-3">
                {insight.takeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-3 text-sm leading-relaxed">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                    {takeaway}
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label="In this guide" className="mt-6 hidden lg:block">
              <p className="mono-label text-muted-foreground">In this guide</p>
              <ol className="mt-4 grid gap-2.5 border-l border-border pl-4 text-sm">
                {insight.sections.map((section) => (
                  <li key={section.heading}>
                    <a
                      href={`#${headingId(section.heading)}`}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#questions" className="text-muted-foreground hover:text-primary">
                    Common questions
                  </a>
                </li>
              </ol>
            </nav>
          </aside>

          <article className="insight-body min-w-0 max-w-[68ch]">
            {insight.sections.map((section) => (
              <section key={section.heading} className="insight-body-section">
                <h2
                  id={headingId(section.heading)}
                  className="scroll-mt-28 font-display text-2xl font-semibold text-balance md:text-3xl"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.points ? (
                  <ul>
                    {section.points.map((point) => (
                      <li key={point}>
                        <span aria-hidden className="insight-body-dot" />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>
        </div>
      </div>

      <section aria-labelledby="questions" className="border-t border-border bg-surface">
        <div className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <h2 id="questions" className="display-md scroll-mt-28">
            Common questions
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {insight.faqs.map((faq) => (
              <details key={faq.question} className="service-faq group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-semibold md:text-lg">
                  {faq.question}
                  <Plus
                    aria-hidden
                    className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="see-it" className="bg-background">
        <div className="container-x py-16 md:py-24">
          <h2 id="see-it" className="display-md">
            See it in practice
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <a href={`/services/${service.slug}`} className="insight-link-card group">
                  <span className="mono-label text-primary">Service</span>
                  <strong className="mt-3 block font-display text-xl">{service.name}</strong>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {service.tagline}
                  </span>
                  <ArrowUpRight aria-hidden className="insight-link-arrow" />
                </a>
              </li>
            ))}
            {insight.related.map((item) => {
              const external = item.href.startsWith("http");
              return (
                <li key={item.href + item.label}>
                  <a
                    href={item.href}
                    className="insight-link-card group"
                    {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  >
                    <span className="mono-label text-muted-foreground">
                      {external ? "Live app" : "Related"}
                    </span>
                    <strong className="mt-3 block font-display text-xl">{item.label}</strong>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                      {item.note}
                    </span>
                    <ArrowUpRight aria-hidden className="insight-link-arrow" />
                  </a>
                </li>
              );
            })}
          </ul>

          <a href={`/insights/${next.slug}`} className="insight-next group mt-12">
            <span className="mono-label text-muted-foreground">Next guide · {next.category}</span>
            <strong className="mt-3 flex items-center gap-4 font-display text-2xl text-balance md:text-4xl">
              {next.title}
              <ArrowRight
                aria-hidden
                className="size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1"
              />
            </strong>
          </a>
        </div>
      </section>

      <InsightsCta />
    </>
  );
}
