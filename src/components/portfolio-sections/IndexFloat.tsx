import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/site/BrandIcon";
import { pickWork } from "@/lib/portfolioView";
import { KindBadge, WorkPoster } from "./shared";
import { PreviewVideo } from "./VideoWork";

const picks = pickWork([
  "summit-solar-commons",
  "pandgroup-website-redesign",
  "melvane",
  "kiss-agency",
  "xrp-aggregator",
  "fixora",
  "ai-quote-builder",
  "medieval-3d-chess",
  "lead-desk",
  "marketwise",
  "rockys-hot-honey",
]).filter((work) => Boolean(work.href));

/** Where the floating details sit around the clip, as % of the stage, with a slight tilt. */
const chipSlots: CSSProperties[] = [
  { left: "2%", top: "6%", rotate: "-4deg" },
  { right: "4%", top: "14%", rotate: "3deg" },
  { left: "8%", bottom: "16%", rotate: "2deg" },
  { right: "10%", bottom: "8%", rotate: "-3deg" },
];

/**
 * A big list of project names. The one in focus turns solid with an arrow, and its clip and
 * details float in beside it. Scrolling moves the focus down the list; pointing or tabbing to a
 * name picks it directly. Each name is a link to the project.
 */
export function IndexFloat() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const item = picks[active] ?? picks[0]!;

  // The row crossing the middle of the screen takes the focus.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset["row"]));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    list.querySelectorAll("[data-row]").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  const chips = [
    <KindBadge key="kind" kind={item.kind} />,
    <span key="year" className="ps-float-chip font-mono">
      {item.category} · {item.year}
    </span>,
    ...item.tags.slice(0, 2).map((tag) => (
      <span key={tag} className="ps-float-chip">
        <BrandIcon name={tag} mono hideUnknown className="size-3.5" />
        {tag}
      </span>
    )),
  ];

  return (
    <section aria-labelledby="float-title" className="bg-background">
      <div className="container-x section-y">
        <div
          data-reveal
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <h2 id="float-title" className="ps-float-split">
            <span>Pick a name.</span>
            <span className="text-primary md:text-right">See it move.</span>
          </h2>
        </div>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
          Eleven projects across sites, apps, AI and games. Scroll the list or point at a name to
          see the real work beside it.
        </p>

        <div className="mt-12 flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          {/* The stage: sticky under the menu on phones, beside the list on desktop. */}
          <div
            aria-hidden
            className="sticky top-16 z-10 -mx-5 bg-background/95 px-5 py-3 backdrop-blur md:-mx-10 md:px-10 lg:order-2 lg:top-24 lg:mx-0 lg:h-[calc(100svh-8rem)] lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
          >
            <div className="ps-float-stage relative mx-auto aspect-[16/11] max-h-[38svh] w-full lg:max-h-none">
              <div
                key={item.slug}
                className="ps-float-frame absolute inset-x-[8%] top-[12%] overflow-hidden rounded-2xl border border-foreground/10 bg-ink shadow-2xl"
              >
                <div className="aspect-[16/10]">
                  {item.preview ? (
                    <PreviewVideo src={item.preview.src} poster={item.preview.poster} />
                  ) : (
                    <WorkPoster item={item} eager />
                  )}
                </div>
              </div>
              {chips.map((chip, index) => (
                <span
                  key={`${item.slug}-${index}`}
                  className="ps-float-pin absolute hidden sm:block"
                  style={{
                    ...chipSlots[index],
                    ["--pin-delay" as string]: `${120 + index * 90}ms`,
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
            <p
              key={`${item.slug}-summary`}
              className="ps-float-summary mx-auto mt-3 hidden max-w-lg text-sm leading-relaxed text-muted-foreground lg:block"
            >
              {item.summary}
            </p>
          </div>

          <ol ref={listRef} className="lg:order-1 lg:pb-[30svh]">
            {picks.map((work, index) => (
              <li key={work.slug} data-row={index}>
                <a
                  href={work.href}
                  target={work.external ? "_blank" : undefined}
                  rel={work.external ? "noreferrer" : undefined}
                  data-active={index === active}
                  onPointerEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="ps-float-row group"
                >
                  <span aria-hidden className="ps-float-arrow">
                    →
                  </span>
                  <span className="ps-float-name">{work.name}</span>
                  <span className="ps-float-meta">
                    {work.category}
                    <ArrowUpRight aria-hidden className="size-3.5" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
