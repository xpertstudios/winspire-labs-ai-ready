import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Shared motion helpers for the interactive homepage.
 *
 * Every animated piece on the homepage respects two switches:
 * - the visitor's `prefers-reduced-motion` setting, and
 * - the site-wide "Motion on/off" toggle (ScrollMotion sets `html[data-motion]`).
 */

function motionPausedBySite() {
  return document.documentElement.dataset["motion"] === "paused";
}

/** `true` once mounted in a browser where motion is allowed. SSR renders the still state. */
export function useMotionAllowed() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowed(!query.matches && !motionPausedBySite());
    update();
    query.addEventListener("change", update);
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    return () => {
      query.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  return allowed;
}

/** Media-query state that is `false` during SSR and the first client render. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);

  return matches;
}

export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { rootMargin = "0px", once = false }: { rootMargin?: string; once?: boolean } = {},
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin, once]);

  return inView;
}

/**
 * Calls `onProgress` with how far a tall (pinned) section has travelled through the viewport:
 * 0 when its top reaches the top of the viewport, 1 when its bottom reaches the bottom.
 * Runs at most once per animation frame and only while the section is near the viewport.
 */
export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onProgress: (progress: number) => void,
  enabled = true,
) {
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    let frame = 0;
    let near = false;

    const measure = () => {
      frame = 0;
      const bounds = element.getBoundingClientRect();
      const distance = bounds.height - window.innerHeight;
      const progress = distance > 0 ? -bounds.top / distance : bounds.top < 0 ? 1 : 0;
      callback.current(Math.min(1, Math.max(0, progress)));
    };
    const schedule = () => {
      if (near && !frame) frame = window.requestAnimationFrame(measure);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = Boolean(entry?.isIntersecting);
        if (near) schedule();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [ref, enabled]);
}

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** Maps `value` from [start, end] to [0, 1], clamped. */
export const range = (value: number, start: number, end: number) =>
  clamp((value - start) / (end - start));
