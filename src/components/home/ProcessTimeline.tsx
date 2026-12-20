import { BlurWords } from "@/components/fx/BlurWords";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { Code2, Compass, PenTool, RefreshCw, Rocket, ScanSearch, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView, useMotionAllowed } from "./motion";

type Stage = {
  title: string;
  summary: string;
  outputs: string[];
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean; strokeWidth?: number }>;
};

const stages: Stage[] = [
  {
    title: "Discover",
    summary: "Understand the goal, the users and what success looks like.",
    outputs: ["Discovery call", "Goals & constraints", "Risks to solve first"],
    icon: ScanSearch,
  },
  {
    title: "Plan",
    summary: "Define the right system, scope and delivery path.",
    outputs: ["Scope & milestones", "Architecture", "Clear estimate"],
    icon: Compass,
  },
  {
    title: "Design",
    summary: "Shape the experience, interface and technical direction.",
    outputs: ["User flows", "Interface design", "Data model"],
    icon: PenTool,
  },
  {
    title: "Build",
    summary: "Turn the plan into a working product in focused cycles.",
    outputs: ["Weekly progress", "Live previews", "Clean codebase"],
    icon: Code2,
  },
  {
    title: "Test",
    summary: "Verify behaviour, edge cases, accessibility and performance.",
    outputs: ["Critical-flow tests", "Security checks", "Device testing"],
    icon: ShieldCheck,
  },
  {
    title: "Deploy",
    summary: "Move the tested product into production with confidence.",
    outputs: ["Production release", "Monitoring", "Handover guide"],
    icon: Rocket,
  },
  {
    title: "Improve",
    summary: "Keep refining the system around real usage and feedback.",
    outputs: ["Usage insights", "Iterations", "Ongoing support"],
    icon: RefreshCw,
  },
];

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const motion = useMotionAllowed();
  const inView = useInView(sectionRef, { rootMargin: "-30% 0px" });
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const stage = stages[active]!;
  const Icon = stage.icon;

  useEffect(() => {
    if (!autoplay || !motion || !inView) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % stages.length), 3200);
    return () => window.clearTimeout(timer);
  }, [autoplay, motion, inView, active]);

  function choose(index: number) {
    setAutoplay(false);
    setActive(index);
  }

  const progress = active / (stages.length - 1);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-title"
      className="relative scroll-mt-16 border-b border-border bg-background"
    >
      <div className="container-x py-20 md:py-32">
        <p className="mono-label flex items-center gap-3">
          <span className="text-chrome">05</span> Process
          <span aria-hidden className="rule-line flex-1" />
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end md:mt-14">
          <h2 id="process-title" className="display-lg text-balance">
            <BlurWords>
              A clear path from
              <br />
              start to <span className="text-primary">shipped.</span>
            </BlurWords>
          </h2>
          <button
            type="button"
            onClick={() => setAutoplay((value) => !value)}
            className="mono-label inline-flex min-h-11 items-center gap-2 self-start text-muted-foreground hover:text-foreground lg:self-auto"
            aria-pressed={autoplay}
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 rounded-full",
                autoplay && motion ? "home-live-dot bg-primary" : "bg-muted-foreground",
              )}
            />
            {autoplay ? "Auto-play on" : "Auto-play off"}
          </button>
        </div>

        <div
          className="home-timeline relative mt-14 md:mt-20"
          style={{ "--progress": progress } as CSSProperties}
        >
          <div className="home-timeline-track relative rounded-full" data-cursor-label="Drag">
            <span
              aria-hidden
              className="home-timeline-line absolute top-1/2 h-px -translate-y-1/2 bg-border"
            />
            <span
              aria-hidden
              className="home-timeline-fill absolute top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-primary via-cyan to-chrome"
            />
            <ol className="pointer-events-none relative flex justify-between" aria-hidden>
              {stages.map((item, index) => (
                <li
                  key={item.title}
                  className={cn(
                    "grid size-11 place-items-center rounded-full border bg-background font-mono text-xs transition-all duration-300",
                    index < active && "border-primary bg-primary text-primary-foreground",
                    index === active && "scale-110 border-ink bg-ink text-ink-foreground",
                    index > active && "border-border text-muted-foreground",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </li>
              ))}
            </ol>
            <label htmlFor="process-scrubber" className="sr-only">
              Process step
            </label>
            <input
              id="process-scrubber"
              type="range"
              min={0}
              max={stages.length - 1}
              step={1}
              value={active}
              aria-valuetext={`Step ${active + 1} of ${stages.length}: ${stage.title}`}
              onChange={(event) => choose(Number(event.target.value))}
              className="home-timeline-input absolute inset-0 h-full w-full cursor-pointer"
            />
          </div>
          <ol className="mt-3 hidden justify-between md:flex" aria-hidden>
            {stages.map((item, index) => (
              <li
                key={item.title}
                className={cn(
                  "mono-label w-11 text-center transition-colors",
                  index === active && "text-foreground",
                )}
              >
                {item.title}
              </li>
            ))}
          </ol>
        </div>

        <div
          key={active}
          className="home-stage-panel mt-12 grid gap-8 rounded-3xl border border-border bg-card p-6 md:mt-16 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.9fr)] md:items-center md:gap-12 md:p-10"
          aria-live={autoplay && motion ? "off" : "polite"}
        >
          <span className="home-stage-number font-brand text-[5.5rem] leading-none text-primary md:text-[8.5rem]">
            {String(active + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
              </span>
              <span className="display-md">{stage.title}</span>
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              {stage.summary}
            </p>
          </div>
          <ul className="grid gap-2">
            {stage.outputs.map((output) => (
              <li
                key={output}
                className="flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3 text-sm"
              >
                {output}
                <span aria-hidden className="text-chrome">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
