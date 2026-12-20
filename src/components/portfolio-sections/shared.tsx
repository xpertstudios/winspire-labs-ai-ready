import { useEffect, useRef } from "react";
import type { WorkItem, WorkKind } from "@/lib/portfolioView";
import { cn } from "@/lib/utils";

const kindTone: Record<WorkKind, string> = {
  "Case study": "ps-kind-case",
  "Live site": "ps-kind-live",
  Prototype: "ps-kind-proto",
  "Playable demo": "ps-kind-demo",
  Gameplay: "ps-kind-demo",
  "Studio build": "ps-kind-demo",
};

/** Small badge that says what an item is. */
export function KindBadge({ kind, className }: { kind: WorkKind; className?: string }) {
  return <span className={cn("ps-kind", kindTone[kind], className)}>{kind}</span>;
}

/** The item's screenshot, or a typographic poster when there is no picture yet. */
export function WorkPoster({
  item,
  className,
  eager = false,
}: {
  item: WorkItem;
  className?: string;
  eager?: boolean;
}) {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt={item.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("h-full w-full object-cover object-top", className)}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={item.alt}
      className={cn("ps-poster grid h-full w-full place-items-center", className)}
    >
      <span className="ps-poster-word">{item.name}</span>
    </span>
  );
}

/**
 * A preview card that follows a fine pointer while `item` is set, easing behind the cursor and
 * leaning with its speed. Hidden for touch, reduced motion and the site's "Motion off".
 */
export function CursorPreview({ item }: { item: WorkItem | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef({ x: -400, y: -400, cx: -400, cy: -400, lean: 0, ready: false });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const node = ref.current;
    if (!fine || !node) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      const s = state.current;
      s.x = event.clientX;
      s.y = event.clientY;
      if (!s.ready) {
        s.cx = s.x;
        s.cy = s.y;
        s.ready = true;
      }
    };
    const tick = () => {
      const s = state.current;
      const paused = reduced || document.documentElement.dataset["motion"] === "paused";
      const ease = paused ? 1 : 0.16;
      const dx = s.x - s.cx;
      s.cx += dx * ease;
      s.cy += (s.y - s.cy) * ease;
      s.lean += ((paused ? 0 : Math.max(-10, Math.min(10, dx * 0.08))) - s.lean) * 0.12;
      node.style.transform = `translate3d(${s.cx + 24}px, ${s.cy - 110}px, 0) rotate(${s.lean.toFixed(2)}deg)`;
      frame = window.requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-visible={item ? "true" : "false"}
      className="ps-cursor-preview pointer-events-none fixed top-0 left-0 z-50 hidden w-72 [@media(pointer:fine)]:block"
    >
      {item ? (
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-ink shadow-2xl">
          <div className="aspect-[16/10] overflow-hidden">
            <WorkPoster item={item} eager />
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="truncate text-sm font-semibold text-ink-foreground">{item.name}</span>
            <KindBadge kind={item.kind} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
