import { BlurWords } from "@/components/fx/BlurWords";
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Gamepad2,
  Globe,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { portfolioProjects, type PortfolioProject } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useMediaQuery, useMotionAllowed, useScrollProgress } from "./motion";

const reel: PortfolioProject[] = [
  ...portfolioProjects.filter((project) => project.featuredPriority === 0),
  ...portfolioProjects
    .filter((project) => project.featured && project.featuredPriority !== 0)
    .sort((a, b) => (a.featuredPriority ?? 100) - (b.featuredPriority ?? 100)),
];

/** Vertical scroll needed per pixel of horizontal travel (lower = faster reel). */
const SCROLL_RATIO = 0.6;

const fallbackImages: Record<string, string> = {
  fixora: "/media/fixora/home.jpg",
};

const categoryIcon = {
  "Web & SaaS": Globe,
  "AI & Automation": Bot,
  "Mobile Apps": Smartphone,
  "Games & 3D": Gamepad2,
  Ecommerce: ShoppingBag,
} as const;

function imageFor(project: PortfolioProject) {
  return project.image?.src ?? project.screenshots?.[0]?.src ?? fallbackImages[project.slug];
}

function altFor(project: PortfolioProject) {
  return project.image?.alt ?? project.screenshots?.[0]?.alt ?? `${project.title} preview`;
}

function Poster({ project }: { project: PortfolioProject }) {
  const Icon = categoryIcon[project.category as keyof typeof categoryIcon] ?? Globe;
  return (
    <div className="home-reel-poster absolute inset-0 grid place-items-center overflow-hidden">
      <span aria-hidden className="grid-faint absolute inset-0 text-ink-foreground opacity-20" />
      <Icon aria-hidden className="relative size-16 text-cyan" strokeWidth={1.25} />
      <span
        aria-hidden
        className="home-reel-poster-word absolute right-0 bottom-2 left-0 text-center"
      >
        {project.title.split(/[—&]/)[0]}
      </span>
    </div>
  );
}

function ReelCard({
  project,
  index,
  onFocus,
}: {
  project: PortfolioProject;
  index: number;
  onFocus: (event: FocusEvent<HTMLElement>) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const image = imageFor(project);
  const href = project.caseStudyHref ?? project.liveUrl ?? `/portfolio#${project.slug}`;
  const external = !project.caseStudyHref && Boolean(project.liveUrl);

  return (
    <li className="home-reel-card shrink-0 snap-start" onFocus={onFocus}>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chrome"
        data-cursor-label="View"
        onPointerEnter={() => void videoRef.current?.play().catch(() => undefined)}
        onPointerLeave={() => videoRef.current?.pause()}
      >
        <div
          data-tilt
          className="home-reel-media relative overflow-hidden rounded-2xl border border-ink-border bg-[#111a33]"
        >
          {project.video ? (
            <video
              ref={videoRef}
              src={project.video.src}
              poster={project.video.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={project.video.label}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : image ? (
            <img
              src={image}
              alt={altFor(project)}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
          ) : (
            <Poster project={project} />
          )}
          <span className="absolute top-4 left-4 rounded-full bg-ink/75 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-ink-foreground uppercase backdrop-blur">
            {project.category}
          </span>
          <span className="absolute right-4 bottom-4 grid size-12 translate-y-2 place-items-center rounded-full bg-ink-foreground text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <ArrowUpRight aria-hidden className="size-5" />
          </span>
        </div>
        <div className="mt-5 flex items-start gap-4">
          <span className="font-mono text-xs text-chrome tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="text-lg leading-snug font-semibold text-ink-foreground md:text-2xl">
              {project.title}
              {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </h3>
            <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              {project.description}
            </p>
          </div>
        </div>
      </a>
    </li>
  );
}

export function WorkReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const motion = useMotionAllowed();
  const desktop = useMediaQuery("(min-width: 1024px) and (min-height: 640px)");
  const pinned = motion && desktop;
  const [distance, setDistance] = useState(0);
  const total = portfolioProjects.filter((project) => !project.slug.startsWith("lab-")).length;

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    if (!pinned) {
      track.style.transform = "";
      for (const card of track.children) (card as HTMLElement).style.transform = "";
      setDistance(0);
      return;
    }
    const measure = () => setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [pinned]);

  useScrollProgress(
    sectionRef,
    (progress) => {
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${(-progress * distance).toFixed(1)}px,0,0)`;
      }
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      // Cover-flow: cards turn towards the viewer as they reach the centre.
      const cards = trackRef.current?.children;
      if (cards) {
        const middle = window.innerWidth / 2;
        for (const card of cards) {
          const bounds = card.getBoundingClientRect();
          const offset = (bounds.left + bounds.width / 2 - middle) / window.innerWidth;
          const turn = Math.max(-1, Math.min(1, offset * 1.6));
          (card as HTMLElement).style.transform =
            `perspective(1600px) rotateY(${(-turn * 18).toFixed(2)}deg) translateZ(${(-Math.abs(turn) * 90).toFixed(1)}px)`;
        }
      }
    },
    pinned && distance > 0,
  );

  /** Keep keyboard focus visible: scroll the page so the focused card slides into view. */
  function revealCard(event: FocusEvent<HTMLElement>) {
    const section = sectionRef.current;
    if (!pinned || !section || distance <= 0) return;
    const card = event.currentTarget;
    const progress = Math.min(1, Math.max(0, (card.offsetLeft - 40) / distance));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + progress * (section.offsetHeight - window.innerHeight),
      behavior: "auto",
    });
  }

  return (
    <section
      ref={sectionRef}
      id="work"
      data-pin={pinned ? "true" : undefined}
      aria-labelledby="work-title"
      className="relative scroll-mt-16 bg-ink text-ink-foreground"
      style={
        pinned
          ? ({ height: `calc(100svh + ${Math.round(distance * SCROLL_RATIO)}px)` } as CSSProperties)
          : undefined
      }
    >
      <div
        className={cn(
          pinned
            ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16"
            : "py-20 md:py-28",
        )}
      >
        <div className="container-x">
          <p className="mono-label flex items-center gap-3 text-ink-muted">
            <span className="text-chrome">04</span> Selected work
            <span aria-hidden className="rule-line flex-1 text-ink-muted" />
          </p>
          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 id="work-title" className="display-lg text-ink-foreground">
              <BlurWords>
                Work in <span className="text-chrome">the wild.</span>
              </BlurWords>
            </h2>
            <div className="flex items-center gap-6">
              <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
                Launches, rescues and automations — {reel.length} highlights from {total} projects.
              </p>
              <a href="/portfolio" className="btn-base btn-ink shrink-0" data-magnetic>
                Full portfolio <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div
          ref={viewportRef}
          className={cn(
            "home-reel-viewport mt-8 md:mt-10",
            pinned ? "overflow-visible" : "snap-x snap-mandatory overflow-x-auto pb-6",
          )}
        >
          <ul ref={trackRef} className="home-reel-track flex w-max gap-5 md:gap-8">
            {reel.map((project, index) => (
              <ReelCard key={project.slug} project={project} index={index} onFocus={revealCard} />
            ))}
            <li className="home-reel-card shrink-0 snap-start" onFocus={revealCard}>
              <a
                href="/portfolio"
                className="home-reel-media group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-ink-border p-7 transition-colors hover:border-chrome md:p-10"
                data-cursor-label="All"
              >
                <span className="mono-label text-ink-muted">The full archive</span>
                <span className="statement text-ink-foreground">
                  See all
                  <br />
                  {total} projects
                </span>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-chrome">
                  Open portfolio
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className="container-x mt-6 flex items-center gap-4">
          {pinned ? (
            <>
              <span className="mono-label text-ink-muted">Scroll</span>
              <span className="relative h-px flex-1 overflow-hidden bg-ink-border">
                <span
                  ref={barRef}
                  className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-primary via-cyan to-chrome"
                />
              </span>
              <span className="mono-label text-ink-muted">{reel.length + 1} cards</span>
            </>
          ) : (
            <span className="mono-label text-ink-muted">Swipe to explore →</span>
          )}
        </div>
      </div>
    </section>
  );
}
