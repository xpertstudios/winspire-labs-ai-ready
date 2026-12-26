import { ArrowUpRight } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import { GuideCard } from "@/components/site/GuideCard";
import { insightBySlug, insights } from "@/data/insights";

/** The guides picked for the homepage: the questions most clients arrive with. */
const featured = ["ai-prototype-to-production", "where-ai-agents-help", "choosing-a-crm"].flatMap(
  (slug) => insightBySlug(slug) ?? [],
);

export function FieldNotes() {
  return (
    <section
      id="guides"
      aria-labelledby="guides-title"
      className="relative scroll-mt-16 bg-background"
    >
      <div className="container-x py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="mono-label flex items-center gap-3">
              <span className="text-chrome">06</span> Field notes
              <span aria-hidden className="rule-line flex-1" />
            </p>
            <h2 id="guides-title" className="display-lg home-section-title mt-8 text-balance">
              <BlurWords>
                Answers before
                <br />
                <span className="text-primary">the first call.</span>
              </BlurWords>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Practical guides on the questions clients ask us most, from AI-built apps to CRMs and
              Roblox games.
            </p>
          </div>
          <a href="/insights#guides" className="btn-base btn-outline shrink-0">
            All {insights.length} guides <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {featured.map((insight) => (
            <li key={insight.slug}>
              <GuideCard insight={insight} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
