import { useEffect, useRef, type KeyboardEvent, type RefObject } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import { BrandIcon } from "@/components/site/BrandIcon";
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { gsap, useGSAP } from "@/lib/gsap";
import { type WorkItem } from "@/lib/portfolioView";
import { playCue } from "@/lib/sound";
import { cn } from "@/lib/utils";
import { KindBadge, WorkPoster } from "./shared";

type Connection = { saveData?: boolean };

/**
 * A silent looping clip that plays only while most of it is on screen. It stays on its still for
 * reduced motion, Data Saver and the site's "Motion off", and loads nothing until it first plays.
 */
export function PreviewVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    let visible = false;
    const allowed = () =>
      !reduced.matches &&
      connection?.saveData !== true &&
      !document.hidden &&
      document.documentElement.dataset["motion"] !== "paused";
    const sync = () => {
      if (visible && allowed()) void video.play().catch(() => {});
      else if (!video.paused) video.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = (entry?.intersectionRatio ?? 0) >= 0.4;
        sync();
      },
      { threshold: [0, 0.4, 0.8] },
    );
    observer.observe(video);
    const motion = new MutationObserver(sync);
    motion.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={960}
      height={600}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden
      tabIndex={-1}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

/** Tool chips: a logo when one is on file, always the name. */
function ToolChips({ tags, dark = false }: { tags: string[]; dark?: boolean }) {
  return (
    <ul aria-label="Tools and focus" className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs",
            dark
              ? "border-white/15 bg-white/5 text-ink-muted"
              : "border-border bg-background text-muted-foreground",
          )}
        >
          <BrandIcon name={tag} mono hideUnknown className="size-3.5" />
          {tag}
        </li>
      ))}
    </ul>
  );
}

/**
 * A project card led by a looping clip of the real work. The title is the card's link (it covers
 * the whole card); "Watch full screen" sits above it and opens the player.
 */
export function VideoWorkCard({
  item,
  onWatch,
}: {
  item: WorkItem;
  onWatch: (item: WorkItem, trigger: HTMLElement) => void;
}) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  // A studio build without a published app has no page of its own: its title opens the footage.
  const opensPlayer = !item.href && Boolean(item.fullVideo);

  // Screen rise: as the card scrolls in, the clip opens from an inset, rounded window to full
  // bleed while the footage settles from a slight zoom. Scrubbed, so it follows the scroll.
  useGSAP(
    () => {
      const media = mediaRef.current;
      const zoom = zoomRef.current;
      if (!motion || !media || !zoom) return;
      gsap
        .timeline({
          scrollTrigger: { trigger: media, start: "top 98%", end: "top 52%", scrub: 0.6 },
        })
        .fromTo(
          media,
          { clipPath: "inset(9% 7% 9% 7% round 20px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" },
          0,
        )
        .fromTo(zoom, { scale: 1.14 }, { scale: 1, ease: "none" }, 0);
    },
    { dependencies: [motion], revertOnUpdate: true },
  );

  return (
    <article
      data-tilt
      data-cursor-label={item.href || opensPlayer ? item.cursor : undefined}
      className="lab-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div ref={mediaRef} className="relative aspect-[16/10] overflow-hidden bg-ink">
        <div ref={zoomRef} className="ps-media-zoom h-full w-full">
          {item.preview ? (
            <PreviewVideo
              src={item.preview.src}
              poster={item.preview.poster}
              className="transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <WorkPoster
              item={item}
              className="transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </div>
        <span
          aria-hidden
          className="ps-media-fade pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
        />
        <KindBadge kind={item.kind} className="ps-kind-media absolute top-4 left-4" />
        {item.draft ? (
          <span className="ps-kind ps-kind-media absolute bottom-4 left-4">
            Draft · gameplay capture pending
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="mono-label">{item.category}</span>
          <span className="font-mono text-[0.68rem] text-muted-foreground">{item.year}</span>
        </div>
        <h3 className="mt-3 text-lg leading-snug font-semibold md:text-xl">
          {item.href ? (
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="ps-card-link"
            >
              {item.title}
            </a>
          ) : opensPlayer ? (
            <button
              type="button"
              onClick={(event) => onWatch(item, event.currentTarget)}
              className="ps-card-link text-left"
            >
              {item.title}
            </button>
          ) : (
            item.title
          )}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {item.summary}
        </p>
        {item.tags.length ? (
          <div className="mt-4">
            <ToolChips tags={item.tags} />
          </div>
        ) : null}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          {item.href || opensPlayer ? (
            <span
              aria-hidden
              className="flex items-center gap-2 text-sm font-semibold text-primary"
            >
              {item.action}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          ) : null}
          {item.fullVideo && !opensPlayer ? (
            <button
              type="button"
              data-cursor-label="Watch"
              onClick={(event) => onWatch(item, event.currentTarget)}
              className="relative z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              <Maximize2 aria-hidden className="size-3.5" />
              Watch full screen
              <span className="sr-only">: {item.name}</span>
            </button>
          ) : null}
        </div>
      </div>
      <span aria-hidden className="lab-card-glare pointer-events-none absolute inset-0" />
    </article>
  );
}

/**
 * The full-screen player: the clip (or the longer walkthrough) with controls, what the project is,
 * where it goes next, and previous/next through the cards in view (arrow keys too).
 */
export function WorkPlayer({
  items,
  index,
  onIndex,
  returnFocus,
}: {
  items: WorkItem[];
  index: number | null;
  onIndex: (index: number | null) => void;
  /** The control to focus again when the player closes (the button that opened it). */
  returnFocus: RefObject<HTMLElement | null>;
}) {
  const item = index === null ? undefined : items[index];
  const playable = items.filter((entry) => entry.fullVideo);
  const step = (delta: number) => {
    if (!item || playable.length < 2) return;
    const at = playable.indexOf(item);
    const next = playable[(at + delta + playable.length) % playable.length]!;
    onIndex(items.indexOf(next));
    playCue("tick");
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => (open ? null : onIndex(null))}>
      <DialogPortal>
        <DialogOverlay className="bg-ink/90 backdrop-blur-sm" />
        {item ? (
          <DialogPrimitive.Content
            onKeyDown={onKeyDown}
            onCloseAutoFocus={(event) => {
              const target = returnFocus.current;
              if (!target?.isConnected) return;
              event.preventDefault();
              target.focus({ preventScroll: true });
            }}
            className="ps-player fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100svh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink text-ink-foreground shadow-2xl"
          >
            <div className="relative min-h-0 shrink bg-black">
              <video
                key={item.fullVideo}
                src={item.fullVideo}
                poster={item.preview?.poster ?? item.image}
                aria-label={`${item.title}: silent preview`}
                autoPlay
                muted
                loop
                playsInline
                controls
                className="block aspect-[16/10] max-h-[68svh] w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-5 overflow-y-auto p-5 md:flex-row md:items-end md:justify-between md:gap-8 md:p-7">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-3">
                  <KindBadge kind={item.kind} />
                  <span className="font-mono text-[0.68rem] tracking-[0.12em] text-ink-muted uppercase">
                    {item.category} · {item.year}
                  </span>
                </p>
                <DialogTitle className="mt-3 text-xl leading-snug font-semibold md:text-2xl">
                  {item.title}
                </DialogTitle>
                <DialogDescription className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  {item.summary}
                </DialogDescription>
                {item.tags.length ? (
                  <div className="mt-4">
                    <ToolChips tags={item.tags} dark />
                  </div>
                ) : null}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {playable.length > 1 ? (
                  <>
                    <button
                      type="button"
                      aria-label="Previous project"
                      onClick={() => step(-1)}
                      className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
                    >
                      <ArrowLeft aria-hidden className="size-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next project"
                      onClick={() => step(1)}
                      className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
                    >
                      <ArrowRight aria-hidden className="size-4" />
                    </button>
                  </>
                ) : null}
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    {item.action}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                ) : null}
              </div>
            </div>
            <DialogPrimitive.Close
              aria-label="Close player"
              className="absolute top-3 right-3 grid size-11 place-items-center rounded-full border border-white/15 bg-ink/80 text-ink-foreground backdrop-blur transition-colors hover:bg-ink"
            >
              <X aria-hidden className="size-4" />
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        ) : null}
      </DialogPortal>
    </Dialog>
  );
}
