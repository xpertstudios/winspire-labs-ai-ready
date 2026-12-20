import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import { useInView, useMotionAllowed } from "@/components/home/motion";
import { clientWork, workCounts, type WorkItem } from "@/lib/portfolioView";
import { CursorPreview, KindBadge, WorkPoster } from "./shared";

const stats = [
  { label: "Projects shipped", value: workCounts.shipped },
  { label: "Service areas", value: workCounts.categories },
  { label: "Prototypes", value: workCounts.prototypes },
  { label: "Playable demos", value: workCounts.demos },
];

/** A number that counts up once when it scrolls into view. */
function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, rootMargin: "-10% 0px" });
  const motion = useMotionAllowed();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || !motion) return setShown(value);
    let frame = 0;
    const start = performance.now();
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      setShown(Math.round(value * (1 - (1 - t) ** 3)));
      if (t < 1) frame = window.requestAnimationFrame(run);
    };
    setShown(0);
    frame = window.requestAnimationFrame(run);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, motion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}

/**
 * A numbered index of every client project, with counted stats on top. Pointing at a row floats
 * its screenshot beside the cursor (desktop); phones see a small thumbnail in the row instead.
 */
export function ProjectIndex() {
  const [hovered, setHovered] = useState<WorkItem | null>(null);

  return (
    <section aria-labelledby="index-title" className="bg-background">
      <div className="container-x section-y">
        <div data-reveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="mono-label">Project index</p>
            <h2 id="index-title" className="display-lg mt-4 max-w-2xl">
              <BlurWords>
                Counted, <span className="text-primary">not guessed.</span>
              </BlurWords>
            </h2>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Every number here is counted from the projects listed below.
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="mono-label">{stat.label}</dt>
                <dd className="mt-1 font-brand text-5xl leading-none text-foreground">
                  <Count value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="mt-14 border-t border-foreground/15"
          onPointerLeave={() => setHovered(null)}
        >
          <div
            aria-hidden
            className="hidden grid-cols-[3rem_minmax(0,1.6fr)_minmax(0,1fr)_5rem_9rem_2.75rem] gap-4 py-3 font-mono text-[0.62rem] tracking-[0.18em] text-muted-foreground uppercase md:grid"
          >
            <span>No.</span>
            <span>Project</span>
            <span>Service</span>
            <span>Year</span>
            <span>Type</span>
            <span />
          </div>
          <ol>
            {clientWork.map((item, index) => (
              <li key={item.slug} className="border-t border-foreground/10">
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  onPointerEnter={() => setHovered(item)}
                  onFocus={() => setHovered(null)}
                  className="ps-index-row group relative grid grid-cols-[3.5rem_minmax(0,1fr)_2.75rem] items-center gap-4 py-4 md:grid-cols-[3rem_minmax(0,1.6fr)_minmax(0,1fr)_5rem_9rem_2.75rem] md:py-5"
                >
                  <span className="font-mono text-xs text-chrome tabular-nums">
                    <span className="hidden md:inline">{String(index + 1).padStart(2, "0")}</span>
                    <span className="block aspect-square w-12 overflow-hidden rounded-lg md:hidden">
                      <WorkPoster item={item} />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="ps-index-name block truncate text-lg font-semibold md:text-xl">
                      {item.name}
                    </span>
                    <span className="block truncate text-sm text-muted-foreground md:hidden">
                      {item.category} · {item.kind}
                    </span>
                  </span>
                  <span className="hidden text-sm text-muted-foreground md:block">
                    {item.category}
                  </span>
                  <span className="hidden font-mono text-xs text-muted-foreground md:block">
                    {item.year}
                  </span>
                  <span className="hidden md:block">
                    <KindBadge kind={item.kind} />
                  </span>
                  <span className="grid size-11 place-items-center rounded-full border border-foreground/15 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <CursorPreview item={hovered} />
    </section>
  );
}
