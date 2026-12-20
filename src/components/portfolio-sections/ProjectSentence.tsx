import { useState, type ReactNode } from "react";
import { pickWork, workBySlug, workCounts, type WorkItem } from "@/lib/portfolioView";
import { CursorPreview, WorkPoster } from "./shared";

/**
 * The portfolio told as one sentence: project names are chips with a thumbnail, and pointing at
 * one floats its screenshot beside the cursor. Every claim comes from the portfolio data.
 */
export function ProjectSentence() {
  const [hovered, setHovered] = useState<WorkItem | null>(null);

  const chip = (slug: string): ReactNode => {
    const item = workBySlug(slug);
    if (!item) return null;
    return (
      <a
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noreferrer" : undefined}
        onPointerEnter={() => setHovered(item)}
        onPointerLeave={() => setHovered(null)}
        onFocus={() => setHovered(null)}
        className="ps-sentence-chip group"
      >
        <span aria-hidden className="ps-sentence-thumb">
          <WorkPoster item={item} />
        </span>
        <span className="ps-sentence-name">{item.name}</span>
      </a>
    );
  };

  // Only projects that exist in the data are named; the counts are counted, not typed.
  const named = pickWork([
    "summit-solar-commons",
    "pandgroup-website-redesign",
    "inspire24",
    "marketwise",
    "5iv-fitness",
    "rockys-hot-honey",
    "medieval-3d-chess",
    "ai-receptionist",
  ]);
  if (named.length < 8) return null;

  return (
    <section aria-labelledby="sentence-title" className="relative overflow-hidden bg-surface">
      <div className="container-x section-y">
        <p data-reveal className="mono-label">
          The portfolio in one sentence
        </p>
        <h2 id="sentence-title" className="sr-only">
          The portfolio in one sentence
        </h2>
        <p data-reveal className="ps-sentence mt-8">
          We have shipped {workCounts.shipped} projects: websites like{" "}
          {chip("summit-solar-commons")} and {chip("pandgroup-website-redesign")}, web apps like{" "}
          {chip("inspire24")} and {chip("marketwise")}, a mobile app for {chip("5iv-fitness")}, a
          storefront for {chip("rockys-hot-honey")} and a 3D game, {chip("medieval-3d-chess")}.{" "}
          <span className="text-muted-foreground">
            We also prototype AI automations like the {chip("ai-receptionist")}.
          </span>
        </p>
      </div>
      <CursorPreview item={hovered} />
    </section>
  );
}
