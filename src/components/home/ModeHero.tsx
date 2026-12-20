import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ParticleField, type FieldMode } from "./particleField";
import { useInView, useMotionAllowed } from "./motion";
import { playCue } from "@/lib/sound";

type HeroMode = FieldMode & {
  id: "build" | "fix" | "automate";
  label: string;
  kicker: string;
  flow: string[];
  copy: string;
  cta: { label: string; href: string };
};

const modes: HeroMode[] = [
  {
    id: "build",
    word: "BUILD",
    entrance: "build",
    accent: "#2563ff",
    spark: "#f59e0b",
    label: "Build",
    kicker: "Something new",
    flow: ["Idea", "Design", "Build", "Launch"],
    copy: "Websites, SaaS platforms, mobile apps and AI products — designed and engineered from zero to launch.",
    cta: { label: "Build my idea", href: "/#contact" },
  },
  {
    id: "fix",
    word: "FIX",
    entrance: "fix",
    accent: "#f59e0b",
    spark: "#2563ff",
    label: "Fix",
    kicker: "Something broken",
    flow: ["Error", "Diagnose", "Repair", "Stable"],
    copy: "AI-generated prototypes, broken builds and unstable apps rescued into secure, production-ready products.",
    cta: { label: "Fix my project", href: "/vibe-code-rescue" },
  },
  {
    id: "automate",
    word: "AUTOMATE",
    entrance: "automate",
    accent: "#06b6d4",
    spark: "#2563ff",
    label: "Automate",
    kicker: "Something repetitive",
    flow: ["Trigger", "AI agent", "Action", "Report"],
    copy: "AI agents, voice assistants and workflows that answer, qualify, book and update your tools around the clock.",
    cta: { label: "Automate my work", href: "/#automation" },
  },
];

const rotatingWords = ["products.", "agents.", "apps.", "systems."];
const glyphs = "abcdefghijklmnopqrstuvwxyz";

/** Rotating headline word with a short letter-scramble between words. */
function ScrambleWord({ active }: { active: boolean }) {
  const [text, setText] = useState(rotatingWords[0]!);

  useEffect(() => {
    if (!active) {
      setText(rotatingWords[0]!);
      return;
    }
    let index = 0;
    let frame = 0;
    let timer = 0;
    const scrambleTo = (next: string) => {
      const start = performance.now();
      const duration = 620;
      const run = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const settled = Math.floor(progress * next.length);
        let output = "";
        for (let i = 0; i < next.length; i += 1) {
          const char = next[i]!;
          output +=
            i < settled || char === "." ? char : glyphs[Math.floor(Math.random() * glyphs.length)]!;
        }
        setText(output);
        if (progress < 1) frame = window.requestAnimationFrame(run);
      };
      frame = window.requestAnimationFrame(run);
    };
    timer = window.setInterval(() => {
      index = (index + 1) % rotatingWords.length;
      scrambleTo(rotatingWords[index]!);
    }, 2800);
    return () => {
      window.clearInterval(timer);
      window.cancelAnimationFrame(frame);
    };
  }, [active]);

  return (
    <span className="relative inline-grid align-baseline" aria-hidden>
      {rotatingWords.map((word) => (
        <span key={word} className="invisible col-start-1 row-start-1">
          {word}
        </span>
      ))}
      <span className="col-start-1 row-start-1">
        {text.slice(0, -1)}
        <span className="text-chrome">{text.slice(-1)}</span>
      </span>
    </span>
  );
}

function LiveClock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const format = new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {time}
    </span>
  );
}

export function ModeHero() {
  const [modeIndex, setModeIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [focusWithin, setFocusWithin] = useState(false);
  const motion = useMotionAllowed();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<ParticleField | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(sectionRef);
  const [canvasReady, setCanvasReady] = useState(false);
  const mode = modes[modeIndex]!;

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    let field: ParticleField;
    try {
      field = new ParticleField(canvas, modes);
    } catch {
      return;
    }
    fieldRef.current = field;
    let cancelled = false;
    let observer: ResizeObserver | undefined;

    const fontsReady = Promise.race([
      document.fonts?.load('800 100px "Inter"').catch(() => undefined) ?? Promise.resolve(),
      new Promise((resolve) => window.setTimeout(resolve, 1600)),
    ]);
    void fontsReady.then(() => {
      if (cancelled) return;
      field.resize();
      setCanvasReady(true);
      let width = stage.clientWidth;
      let height = stage.clientHeight;
      observer = new ResizeObserver(() => {
        if (Math.abs(stage.clientWidth - width) < 2 && Math.abs(stage.clientHeight - height) < 24)
          return;
        width = stage.clientWidth;
        height = stage.clientHeight;
        field.resize();
      });
      observer.observe(stage);
    });

    const onVisibility = () => field.setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelled = true;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      field.destroy();
      fieldRef.current = null;
    };
  }, []);

  useEffect(() => fieldRef.current?.setAnimated(motion), [motion, canvasReady]);
  useEffect(() => fieldRef.current?.setVisible(inView), [inView, canvasReady]);
  useEffect(() => fieldRef.current?.setMode(modeIndex), [modeIndex, canvasReady]);
  const firstMode = useRef(true);
  useEffect(() => {
    if (firstMode.current) {
      firstMode.current = false;
      return;
    }
    playCue("whoosh");
  }, [modeIndex]);

  useEffect(() => {
    if (!autoplay || !motion || !inView || focusWithin) return;
    const timer = window.setTimeout(
      () => setModeIndex((index) => (index + 1) % modes.length),
      5600,
    );
    return () => window.clearTimeout(timer);
  }, [autoplay, motion, inView, focusWithin, modeIndex]);

  function choose(index: number) {
    setAutoplay(false);
    setModeIndex(index);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % modes.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + modes.length) % modes.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = modes.length - 1;
    else return;
    event.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus();
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    fieldRef.current?.pointerMove(event.clientX, event.clientY);
  }

  function handleStageClick(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    fieldRef.current?.burst(event.clientX, event.clientY);
    choose((modeIndex + 1) % modes.length);
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      data-mode={mode.id}
      aria-labelledby="hero-title"
      className="home-hero relative flex flex-col overflow-hidden border-b border-border bg-background pt-16 lg:min-h-svh"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => fieldRef.current?.pointerLeave()}
      onFocus={() => setFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setFocusWithin(false);
      }}
    >
      <span aria-hidden className="home-hero-grid pointer-events-none absolute inset-0" />

      <div className="container-x relative z-10 flex flex-1 flex-col pt-7 md:pt-9">
        <div className="mono-label flex items-center justify-between gap-4 border-b border-border pb-4">
          <span className="flex items-center gap-2">
            <span aria-hidden className="home-live-dot" />
            <span className="hidden sm:inline">Winspire Labs —</span> AI · Software · Automation
          </span>
          <span className="hidden items-center gap-2 md:flex">
            Your time <LiveClock />
          </span>
          <span className="hidden lg:inline">Remote / Worldwide</span>
        </div>

        <div className="mt-8 grid gap-7 md:mt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:items-end lg:gap-14">
          <h1 id="hero-title" className="home-hero-title">
            <span className="sr-only">Ideas into intelligent products.</span>
            <span aria-hidden className="home-hero-line" style={{ "--line": 0 } as CSSProperties}>
              Ideas into
            </span>
            <span aria-hidden className="home-hero-line" style={{ "--line": 1 } as CSSProperties}>
              <span className="text-primary">intelligent</span>{" "}
              <ScrambleWord active={motion && inView} />
            </span>
          </h1>
          <div className="home-hero-line" style={{ "--line": 2 } as CSSProperties}>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              Winspire Labs designs, builds, fixes and automates websites, apps, AI agents and
              digital systems — from rapid MVPs to production-ready products.
            </p>
            <div className="home-hero-ctas mt-6 flex flex-wrap gap-3">
              <a href="/#contact" data-magnetic className="btn-base btn-primary">
                Start a Project <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <a href="/#work" data-magnetic className="btn-base btn-outline">
                Explore Our Work
              </a>
            </div>
          </div>
        </div>

        <div
          ref={stageRef}
          className="home-hero-stage relative mt-8 min-h-[9.5rem] flex-1 sm:min-h-[13rem] lg:mt-6 lg:min-h-[15rem]"
          data-ready={canvasReady ? "true" : "false"}
          data-cursor-label={motion ? "Click" : undefined}
          onPointerUp={handleStageClick}
        >
          <span aria-hidden className="home-hero-fallback">
            {mode.word}
          </span>
          <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        </div>
      </div>

      <div className="relative z-10 border-t border-border bg-background/80 backdrop-blur-sm">
        <div className="container-x grid gap-4 py-4 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-8">
          <div
            role="tablist"
            aria-label="Studio modes"
            className="flex gap-1 rounded-full border border-border bg-card p-1"
          >
            {modes.map((item, index) => (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`hero-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={index === modeIndex}
                aria-controls="hero-mode-panel"
                tabIndex={index === modeIndex ? 0 : -1}
                onClick={() => choose(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
                className={cn(
                  "home-mode-tab relative min-h-10 flex-1 rounded-full px-4 text-sm font-medium transition-colors md:flex-none",
                  index === modeIndex
                    ? "text-ink-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {index === modeIndex ? (
                  <span aria-hidden className="home-mode-tab-fill absolute inset-0 rounded-full" />
                ) : null}
                <span className="relative">
                  <span className="mr-1.5 font-mono text-[0.65rem] opacity-70">0{index + 1}</span>
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <div
            id="hero-mode-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${mode.id}`}
            aria-live={autoplay && motion ? "off" : "polite"}
            className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8"
          >
            <p
              key={mode.id}
              className="home-mode-copy text-sm leading-relaxed text-muted-foreground"
            >
              <strong className="font-semibold text-foreground">{mode.kicker}.</strong> {mode.copy}
            </p>
            <div className="flex shrink-0 items-center justify-between gap-5">
              <ol className="mono-label hidden items-center gap-2 xl:flex" aria-label="Flow">
                {mode.flow.map((step, index) => (
                  <li key={step} className="flex items-center gap-2">
                    {index > 0 ? (
                      <span aria-hidden className="text-chrome">
                        →
                      </span>
                    ) : null}
                    {step}
                  </li>
                ))}
              </ol>
              <a
                href={mode.cta.href}
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary"
              >
                {mode.cta.label}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#intro"
        className="mono-label absolute right-5 bottom-28 z-10 hidden items-center gap-2 text-muted-foreground transition-colors hover:text-foreground md:right-10 lg:flex"
      >
        Scroll <ArrowDown aria-hidden className="home-scroll-cue size-3.5" />
      </a>
    </section>
  );
}
