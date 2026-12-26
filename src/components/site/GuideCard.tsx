import { ArrowUpRight } from "lucide-react";
import { readingMinutes, type Insight } from "@/data/insights";

/** A link card to one Insights guide, used on /insights, the homepage and the service pages. */
export function GuideCard({ insight }: { insight: Insight }) {
  return (
    <a href={`/insights/${insight.slug}`} className="insight-guide-card group">
      <span className="flex items-center justify-between gap-3">
        <span className="mono-label text-primary">
          {insight.index} · {insight.category}
        </span>
        <span className="mono-label text-muted-foreground">{readingMinutes(insight)} min</span>
      </span>
      <strong className="mt-6 block font-display text-2xl leading-tight text-balance">
        {insight.title}
      </strong>
      <span className="mt-4 block text-sm leading-relaxed text-muted-foreground">
        {insight.summary}
      </span>
      <span className="mono-label mt-auto inline-flex items-center gap-2 pt-8 text-foreground group-hover:text-primary">
        Read the guide <ArrowUpRight aria-hidden className="size-3.5" />
      </span>
    </a>
  );
}
