import { useRef, useState } from "react";
import { BlurWords } from "@/components/fx/BlurWords";
import { useMotionAllowed } from "@/components/home/motion";
import { Flip, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import {
  clientWork,
  labWork,
  studioWork,
  workCategories,
  type WorkItem,
} from "@/lib/portfolioView";
import { playCue } from "@/lib/sound";
import { cn } from "@/lib/utils";
import { VideoWorkCard, WorkPlayer } from "./VideoWork";

type Filter = { id: string; label: string; items: WorkItem[] };

const filters: Filter[] = [
  { id: "all", label: "All client work", items: clientWork },
  ...workCategories.map((category) => ({
    id: category,
    label: category,
    // Client work first, then the studio's own builds in that line (badged "Studio build").
    items: [...clientWork, ...studioWork].filter((item) => item.category === category),
  })),
  { id: "demos", label: "Playable demos", items: labWork },
].filter((filter) => filter.items.length > 0);

/** Cards shown before "Show all": three rows of two. */
const initialCount = 6;

/**
 * Filterable project grid: chips carry live counts, the cards re-deal with a short stagger when
 * the filter changes, each card loops a clip of the real work and can open it full screen, and
 * every card's action says what opens (case study, live site, demo).
 */
export function Spotlight({ id }: { id?: string } = {}) {
  const [filterId, setFilterId] = useState(filters[0]!.id);
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const filter = filters.find((item) => item.id === filterId) ?? filters[0]!;
  const shown = expanded ? filter.items : filter.items.slice(0, initialCount);
  const hidden = filter.items.length - shown.length;
  const opener = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const motion = useMotionAllowed();
  /** Records where every card is, just before a filter or "Show all" changes the grid. */
  const capture = () => {
    const list = listRef.current;
    flipState.current = motion && list ? Flip.getState(Array.from(list.children)) : null;
  };

  // Flip: cards that stay glide to their new places, new ones rise in with a short stagger.
  useGSAP(
    () => {
      const state = flipState.current;
      const list = listRef.current;
      flipState.current = null;
      if (!state || !list) return;
      Flip.from(state, {
        targets: Array.from(list.children),
        duration: 0.65,
        ease: "power3.inOut",
        stagger: 0.02,
        onEnter: (entering) =>
          gsap.fromTo(
            entering,
            { autoAlpha: 0, y: 56, rotation: -1.5 },
            {
              autoAlpha: 1,
              y: 0,
              rotation: 0,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.07,
              delay: 0.12,
            },
          ),
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { dependencies: [filterId, expanded], scope: listRef },
  );
  const watch = (index: number, trigger: HTMLElement) => {
    opener.current = trigger;
    setPlaying(index);
    playCue("whoosh");
  };

  return (
    <section id={id} aria-labelledby="spotlight-title" className="scroll-mt-20 bg-background">
      <div className="container-x section-y">
        <div
          data-reveal
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="mono-label">Spotlight</p>
            <h2 id="spotlight-title" className="display-lg mt-4 max-w-2xl">
              <BlurWords>
                Pick a line of work. <span className="text-primary">See what shipped.</span>
              </BlurWords>
            </h2>
          </div>
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end"
          >
            {filters.map((item) => {
              const on = item.id === filter.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    if (on) return;
                    capture();
                    setFilterId(item.id);
                    setExpanded(false);
                    playCue("pop");
                  }}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                    on
                      ? "border-ink bg-ink text-ink-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 font-mono text-[0.62rem]",
                      on ? "bg-white/15" : "bg-muted",
                    )}
                  >
                    {item.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <ul ref={listRef} className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {shown.map((item) => (
            <li key={item.slug} data-flip-id={item.slug}>
              <VideoWorkCard
                item={item}
                onWatch={(entry, trigger) => watch(shown.indexOf(entry), trigger)}
              />
            </li>
          ))}
        </ul>

        {hidden > 0 ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => {
                capture();
                setExpanded(true);
                playCue("whoosh");
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold transition-colors hover:border-foreground/40"
            >
              Show all {filter.items.length}
              <span className="font-normal text-muted-foreground">({hidden} more)</span>
            </button>
          </div>
        ) : null}

        <WorkPlayer items={shown} index={playing} onIndex={setPlaying} returnFocus={opener} />
      </div>
    </section>
  );
}
