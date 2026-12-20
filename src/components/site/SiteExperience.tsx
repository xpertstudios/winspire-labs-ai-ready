import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { brand } from "./brand";
import { initSound, isSoundOn, playCue } from "@/lib/sound";

const LOADER_FACES = ["Build", "Fix", "Automate", "AI", "Apps", "Games"];
const LOADER_STATUS = ["Compiling ideas", "Wiring agents", "Rendering worlds", "Shipping products"];
const LOADER_SEEN_KEY = "winspire-intro-seen";

/**
 * Studio preloader: a CSS 3D cube of disciplines, a rolling counter and a split exit.
 * The full intro plays once per browser session; later page loads get a quick wipe.
 */
function SiteLoader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");
  const [quick, setQuick] = useState(false);
  const finishRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(LOADER_SEEN_KEY) === "1";
      window.sessionStorage.setItem(LOADER_SEEN_KEY, "1");
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fast = seen || reduced;
    setQuick(fast);

    const started = performance.now();
    const minimum = fast ? 260 : 1700;
    let frame = 0;
    let exitTimer = 0;
    let safetyTimer = 0;
    let loaded = document.readyState === "complete";
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(frame);
      window.clearTimeout(safetyTimer);
      setProgress(100);
      setPhase("leaving");
      exitTimer = window.setTimeout(() => setPhase("done"), fast ? 420 : 950);
    };
    finishRef.current = finish;

    const tick = (now: number) => {
      const elapsed = now - started;
      const timeShare = Math.min(1, elapsed / minimum);
      const target = loaded ? 100 * timeShare : Math.min(92, 100 * timeShare);
      setProgress((value) => Math.max(value, Math.round(target)));
      if (loaded && elapsed >= minimum) {
        finish();
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    const onLoad = () => {
      loaded = true;
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });
    safetyTimer = window.setTimeout(finish, fast ? 1200 : 3400);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (phase === "done") return null;
  const status = LOADER_STATUS[Math.min(LOADER_STATUS.length - 1, Math.floor(progress / 26))];

  return (
    <div
      className="site-loader"
      data-phase={phase}
      data-quick={quick ? "true" : "false"}
      role="status"
      aria-label="Loading Winspire Labs"
      onClick={() => finishRef.current()}
    >
      <span aria-hidden className="site-loader-panel site-loader-panel-top" />
      <span aria-hidden className="site-loader-panel site-loader-panel-bottom" />
      {/* Arriving from a page transition: the head script fills these in from sessionStorage. */}
      <span aria-hidden className="route-seam" />
      <div className="site-loader-center" aria-hidden>
        <div className="site-loader-stage">
          <div className="site-loader-cube">
            {LOADER_FACES.map((face, index) => (
              <span
                key={face}
                className="site-loader-face"
                style={{ "--face": index } as CSSProperties}
              >
                {face}
              </span>
            ))}
          </div>
          <img src={brand.mark} alt="" className="site-loader-mark" width={160} height={120} />
        </div>
        <p className="site-loader-wordmark">
          Winspire <span>Labs</span>
        </p>
      </div>
      <p aria-hidden className="site-loader-route site-loader-route-arrival" />
      <div className="site-loader-hud">
        <div className="site-loader-row">
          <span className="site-loader-status">{status}…</span>
          <span className="site-loader-count tabular-nums">
            {progress.toString().padStart(3, "0")}
          </span>
        </div>
        <span className="site-loader-track" aria-hidden>
          <i style={{ transform: `scaleX(${progress / 100})` }} />
        </span>
        <button type="button" className="site-loader-skip" onClick={() => finishRef.current()}>
          Skip intro
        </button>
      </div>
    </div>
  );
}

function StudioCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;
    const root = document.documentElement;
    const cursor = cursorRef.current;
    if (!cursor) return;
    root.dataset["customCursor"] = "active";
    let frame = 0;
    let targetX = -100;
    let targetY = -100;
    let x = targetX;
    let y = targetY;
    const render = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };
    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (x < -50) {
        x = targetX;
        y = targetY;
      }
      if (!frame) frame = window.requestAnimationFrame(render);
      cursor.dataset["visible"] = "true";
    };
    const label = cursor.querySelector<HTMLElement>(".studio-cursor-label");
    const hover = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
      const text = labelled?.dataset["cursorLabel"] ?? "";
      cursor.dataset["label"] = text ? "true" : "false";
      if (label && text) label.textContent = text;
      cursor.dataset["active"] = target?.closest("a, button, summary, [data-cursor]")
        ? "true"
        : "false";
    };
    const leave = () => {
      cursor.dataset["visible"] = "false";
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", hover, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", hover);
      document.removeEventListener("mouseleave", leave);
      delete root.dataset["customCursor"];
    };
  }, []);

  return (
    <div ref={cursorRef} className="studio-cursor" aria-hidden>
      <span />
      <strong className="studio-cursor-label" />
    </div>
  );
}

function ScrollProgress() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const progress = progressRef.current;
    if (!progress) return;
    let frame = 0;
    const render = () => {
      frame = 0;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      const value = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0;
      progress.style.transform = `scaleX(${value})`;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="site-scroll-progress" aria-hidden>
      <span ref={progressRef} />
    </div>
  );
}

function ViewportEntrances() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = [...document.querySelectorAll<HTMLElement>("main [data-reveal]")];
    root.dataset["entrances"] = "active";
    if (reducedMotion) {
      elements.forEach((element) => (element.dataset["visible"] = "true"));
      return () => delete root.dataset["entrances"];
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset["visible"] = "true";
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8%" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      delete root.dataset["entrances"];
    };
  }, []);

  return null;
}

/** Elements marked `data-magnetic` drift slightly towards a fine pointer while hovered. */
function MagneticElements() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;
    let current: HTMLElement | null = null;
    const release = () => {
      if (current) current.style.translate = "";
      current = null;
    };
    const move = (event: PointerEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-magnetic]")
          : null;
      if (current && current !== target) release();
      if (!target || document.documentElement.dataset["motion"] === "paused") return;
      current = target;
      const strength = Number(target.dataset["magnetic"]) || 0.22;
      const bounds = target.getBoundingClientRect();
      const x = (event.clientX - (bounds.left + bounds.width / 2)) * strength;
      const y = (event.clientY - (bounds.top + bounds.height / 2)) * strength;
      target.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", release);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", release);
      release();
    };
  }, []);

  return null;
}

/** Elements marked `data-tilt` lean towards a fine pointer in 3D, with a moving glare. */
function TiltElements() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;
    let current: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;
    const reset = () => {
      if (!current) return;
      current.style.removeProperty("--tilt-x");
      current.style.removeProperty("--tilt-y");
      delete current.dataset["tilting"];
      current = null;
    };
    const render = () => {
      frame = 0;
      const event = last;
      if (!event) return;
      const target =
        event.target instanceof Element ? event.target.closest<HTMLElement>("[data-tilt]") : null;
      if (current && current !== target) reset();
      if (!target || document.documentElement.dataset["motion"] === "paused") return;
      current = target;
      const bounds = target.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      target.dataset["tilting"] = "true";
      target.style.setProperty("--tilt-x", `${((0.5 - y) * 9).toFixed(2)}deg`);
      target.style.setProperty("--tilt-y", `${((x - 0.5) * 11).toFixed(2)}deg`);
      target.style.setProperty("--glare-x", `${(x * 100).toFixed(1)}%`);
      target.style.setProperty("--glare-y", `${(y * 100).toFixed(1)}%`);
    };
    const move = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", reset);
      window.cancelAnimationFrame(frame);
      reset();
    };
  }, []);

  return null;
}

/** Global UI sounds: hover ticks, press clicks and slider ticks — only when the visitor turns sound on. */
function SoundEffects() {
  useEffect(() => {
    initSound();
    const interactive = "a, button, summary, [role='tab'], [data-sound]";
    let lastHover: Element | null = null;
    let lastHoverAt = 0;
    let lastTick = 0;
    const over = (event: PointerEvent) => {
      if (!isSoundOn() || event.pointerType === "touch") return;
      const target = event.target instanceof Element ? event.target.closest(interactive) : null;
      if (!target || target === lastHover) {
        if (!target) lastHover = null;
        return;
      }
      lastHover = target;
      const now = performance.now();
      if (now - lastHoverAt < 60) return;
      lastHoverAt = now;
      playCue("hover");
    };
    const click = (event: MouseEvent) => {
      if (!isSoundOn()) return;
      const target = event.target instanceof Element ? event.target.closest(interactive) : null;
      if (!target) return;
      playCue(
        target.getAttribute("aria-pressed") !== null || target.getAttribute("role") === "tab"
          ? "pop"
          : "click",
      );
    };
    const input = (event: Event) => {
      if (
        !isSoundOn() ||
        !(event.target instanceof HTMLInputElement) ||
        event.target.type !== "range"
      )
        return;
      const now = performance.now();
      if (now - lastTick < 55) return;
      lastTick = now;
      playCue("tick");
    };
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("click", click, { capture: true });
    document.addEventListener("input", input, { passive: true });
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("click", click, { capture: true });
      document.removeEventListener("input", input);
    };
  }, []);

  return null;
}

function ProjectDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a
      href="/#contact"
      className="project-dock"
      data-visible={visible ? "true" : "false"}
      aria-label="Start a project with Winspire Labs"
    >
      <span>Start a project</span>
      <ArrowUpRight aria-hidden className="size-4" />
    </a>
  );
}

export function SiteExperience() {
  return (
    <>
      <SiteLoader />
      <ScrollProgress />
      <StudioCursor />
      <ViewportEntrances />
      <MagneticElements />
      <TiltElements />
      <SoundEffects />
      <ProjectDock />
    </>
  );
}
