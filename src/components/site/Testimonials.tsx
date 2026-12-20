import { Check, ChevronDown, Quote, Star } from "lucide-react";
import { testimonials, type Testimonial } from "@/data/testimonials";
import { Section } from "./primitives";

const REVIEW_PREVIEW_LENGTH = 175;

function getInitials(author: string) {
  return author
    .split("_")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

function getReviewPreview(quote: string) {
  if (quote.length <= REVIEW_PREVIEW_LENGTH) return quote;
  const shortened = quote.slice(0, REVIEW_PREVIEW_LENGTH);
  return `${shortened.slice(0, shortened.lastIndexOf(" "))}…`;
}

function Stars({ rating, compact = false }: { rating: number; compact?: boolean }) {
  return (
    <div
      role="img"
      className="flex items-center gap-1 text-chrome"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          className={compact ? "size-3 fill-current" : "size-4 fill-current"}
        />
      ))}
    </div>
  );
}

function ReviewCard({ testimonial, quiet = false }: { testimonial: Testimonial; quiet?: boolean }) {
  return (
    <article
      className={`flex h-full flex-col border border-ink-border bg-white/[0.035] p-5 transition-colors hover:bg-white/[0.055] md:p-6 ${quiet ? "rounded-md" : "rounded-lg"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden
            className="grid size-9 shrink-0 place-items-center rounded-full border border-chrome/35 bg-chrome/10 font-display text-xs font-semibold text-chrome"
          >
            {getInitials(testimonial.author)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink-foreground">
              {testimonial.author}
            </p>
            <p className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-ink-muted">
              Verified client
            </p>
          </div>
        </div>
        <Stars rating={testimonial.rating} compact />
      </div>
      <p className="mt-5 text-sm leading-6 whitespace-pre-line text-ink-muted">
        “{getReviewPreview(testimonial.quote)}”
      </p>
      <div className="mt-auto border-t border-ink-border pt-4">
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-chrome">
          Ordered service
        </p>
        <p className="mt-2 text-xs leading-5 text-ink-foreground">{testimonial.project}</p>
      </div>
    </article>
  );
}

export function Testimonials() {
  const featured = testimonials[0];
  const otherReviews = testimonials.slice(1);
  if (!featured) return null;
  const visibleReviews = otherReviews.slice(0, 3);
  const hiddenReviews = otherReviews.slice(3);
  const averageRating = (
    testimonials.reduce((total, testimonial) => total + testimonial.rating, 0) / testimonials.length
  ).toFixed(1);

  return (
    <Section id="reviews" tone="dark" className="overflow-hidden">
      <span
        aria-hidden
        className="grid-faint pointer-events-none absolute inset-0 text-ink-foreground opacity-[0.08]"
      />
      <div className="relative">
        <div className="grid gap-7 border-b border-ink-border pb-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:pb-10">
          <div>
            <p className="eyebrow text-chrome">Client feedback</p>
            <h2 className="display-lg mt-3 text-balance text-ink-foreground">
              Five stars. Clear outcomes.
            </h2>
          </div>
          <div className="flex gap-8">
            <div>
              <p className="font-display text-3xl font-semibold text-ink-foreground">
                {testimonials.length}
              </p>
              <p className="mono-label mt-1 text-ink-muted">Verified reviews</p>
            </div>
            <div>
              <p className="font-display text-3xl font-semibold text-ink-foreground">
                {averageRating}
              </p>
              <p className="mono-label mt-1 text-ink-muted">Average rating</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)]">
          <article className="rounded-lg border border-ink-border bg-white/[0.035] p-7 md:p-9">
            <Quote aria-hidden className="size-7 text-chrome" strokeWidth={1.25} />
            <p className="mt-6 max-w-4xl font-display text-lg leading-relaxed tracking-[-0.02em] whitespace-pre-line text-ink-foreground md:text-xl">
              “{featured.quote}”
            </p>
            <footer className="mt-7 flex flex-wrap items-center gap-3 border-t border-ink-border pt-5">
              <cite className="font-sans text-sm font-semibold not-italic text-ink-foreground">
                {featured.author}
              </cite>
              <Stars rating={featured.rating} compact />
              <span className="mono-label text-ink-muted">{featured.project}</span>
            </footer>
          </article>
          <aside className="rounded-lg border border-ink-border bg-black/20 p-7">
            <p className="mono-label text-chrome">What clients value</p>
            <ul className="mt-6 space-y-4">
              {featured.highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-3 text-sm text-ink-muted">
                  <Check aria-hidden className="size-4 text-chrome" />
                  {highlight}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {visibleReviews.map((testimonial, index) => (
            <ReviewCard key={`${testimonial.author}-${index}`} testimonial={testimonial} />
          ))}
        </div>

        {hiddenReviews.length > 0 ? (
          <details className="group mt-6 border-t border-ink-border pt-6">
            <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-ink-border px-5 text-sm font-medium text-ink-foreground transition-colors hover:border-chrome hover:text-chrome focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome">
              <span className="group-open:hidden">View more client feedback</span>
              <span className="hidden group-open:inline">Hide additional feedback</span>
              <ChevronDown
                aria-hidden
                className="size-4 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {hiddenReviews.map((testimonial, index) => (
                <ReviewCard
                  key={`${testimonial.author}-${testimonial.project}-${index}`}
                  testimonial={testimonial}
                  quiet
                />
              ))}
            </div>
          </details>
        ) : null}
      </div>
    </Section>
  );
}
