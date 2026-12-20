import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useInView, useMotionAllowed } from "@/components/home/motion";
import { pickWork, type WorkItem } from "@/lib/portfolioView";
import { cn } from "@/lib/utils";
import { WorkPoster } from "./shared";

const picks = pickWork([
  "kiss-agency",
  "summit-solar-commons",
  "fixora",
  "ai-quote-builder",
  "pandestate",
  "medieval-3d-chess",
  "lead-desk",
  "marketwise",
  "ai-video-automation",
  "inspire24",
  "rockys-hot-honey",
  "xrp-aggregator",
]).filter((work) => Boolean(work.href));

/** Tile sizes on the four-column desktop wall, repeated: big, small, tall, small, wide… */
const spans = [
  "lg:col-span-2 lg:row-span-2",
  "",
  "lg:row-span-2",
  "",
  "lg:col-span-2",
  "",
  "",
  "lg:row-span-2",
  "lg:col-span-2",
  "",
  "",
  "lg:col-span-2",
];

const AUTO_MS = 4500;

function Tile({
  item,
  index,
  lit,
  motion,
  onFocusTile,
}: {
  item: WorkItem;
  index: number;
  lit: boolean;
  motion: boolean;
  onFocusTile: (index: number) => void;
}) {
  return (
    <a
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      data-lit={lit}
      data-tile={index}
      onPointerEnter={() => onFocusTile(index)}
      onFocus={() => onFocusTile(index)}
      aria-label={`${item.title}, ${item.category}`}
      className={cn(
        "ps-night-tile group relative block overflow-hidden rounded-xl bg-black",
        index === 0 ? "col-span-2" : "",
        spans[index % spans.length],
      )}
    >
      <WorkPoster item={item} className="ps-night-media" />
      {lit && motion && item.preview ? (
        <video
          src={item.preview.src}
          poster={item.preview.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          tabIndex={-1}
          className="ps-night-media absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <span aria-hidden className="ps-night-shade absolute inset-0" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
        <span className="min-w-0">
          <span className="ps-night-name block truncate text-base font-semibold md:text-lg">
            {item.name}
          </span>
          <span className="block font-mono text-[0.6rem] tracking-[0.16em] text-ink-muted uppercase">
            {item.category} · {item.year}
          </span>
        </span>
        <span className="ps-night-num font-mono text-[0.62rem] text-ink-muted tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>
    </a>
  );
}

/**
 * A dark wall of project tiles. Only the one in focus is lit and plays its clip; the rest wait in
 * the dark. Pointing at a tile lights it, and the floating Back / Continue bar walks through them
 * (it also steps on its own while the wall is on screen and nobody is touching it).
 */
export function NightWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  const inView = useInView(sectionRef, { rootMargin: "-20% 0px" });
  // The control bar shows once the wall fills the lower part of the screen, not before.
  const wallShown = useInView(wallRef, { rootMargin: "0px 0px -45% 0px" });
  const [lit, setLit] = useState(0);
  const [hold, setHold] = useState(false);
  const item = picks[lit] ?? picks[0]!;

  // Step on its own while the wall is in view, motion is allowed and nobody is pointing at it.
  useEffect(() => {
    if (!motion || !inView || hold) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setLit((current) => (current + 1) % picks.length);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [motion, inView, hold]);

  const step = (delta: number) => {
    const next = (lit + delta + picks.length) % picks.length;
    setLit(next);
    setHold(true);
    wallRef.current
      ?.querySelector<HTMLElement>(`[data-tile="${next}"]`)
      ?.scrollIntoView({ block: "nearest", behavior: motion ? "smooth" : "auto" });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="night-title"
      className="relative bg-[#05070f] text-ink-foreground"
    >
      <div className="container-x pt-24 pb-10 md:pt-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mono-label text-cyan">Project wall</p>
            <h2 id="night-title" className="display-lg mt-4 max-w-2xl">
              Lights on <span className="text-cyan">the work.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            Point at a project to light it up, or press Continue to walk through the wall one build
            at a time.
          </p>
        </div>
      </div>

      <div
        ref={wallRef}
        onPointerEnter={() => setHold(true)}
        onPointerLeave={() => setHold(false)}
        className="ps-night-wall grid grid-cols-2 gap-2 px-2 pb-28 md:gap-3 md:px-3 lg:grid-flow-dense lg:grid-cols-4 lg:auto-rows-[13rem]"
      >
        {picks.map((work, index) => (
          <Tile
            key={work.slug}
            item={work}
            index={index}
            lit={index === lit}
            motion={motion}
            onFocusTile={(next) => {
              setLit(next);
              setHold(true);
            }}
          />
        ))}
      </div>

      <div
        data-shown={wallShown}
        className="ps-night-bar pointer-events-none sticky bottom-5 z-10 -mt-20 flex justify-center px-4 pb-5"
      >
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/15 bg-black/70 p-1.5 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous project"
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10"
          >
            <ArrowLeft aria-hidden className="size-4" />
          </button>
          <span className="min-w-0 px-2 text-center">
            <span className="block max-w-[11rem] truncate text-sm font-semibold sm:max-w-[16rem]">
              {item.name}
            </span>
            <span className="block font-mono text-[0.6rem] tracking-[0.16em] text-ink-muted tabular-nums">
              {String(lit + 1).padStart(2, "0")} / {String(picks.length).padStart(2, "0")}
            </span>
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan px-4 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
          >
            Continue <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
