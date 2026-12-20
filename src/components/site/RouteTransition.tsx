import { useEffect, useRef } from "react";
import { decodeText, gsap } from "@/lib/gsap";
import { pageDestination, ROUTE_KEY, routeFor, type RouteStamp } from "@/lib/routeTransition";
import { playCue } from "@/lib/sound";
import { brand } from "./brand";

/** Seconds until the doors meet; navigation starts then while the label finishes decoding. */
const CLOSE = 0.55;

function motionStill() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset["motion"] === "paused"
  );
}

/**
 * Page transitions. Clicking a link to another page closes the site loader's two navy doors
 * over the current page (GSAP), draws a cyan seam where they meet, shows the mark and decodes
 * the destination's name, then loads that page. The next page's quick loader starts closed with
 * the same name and opens, so leaving and arriving read as one motion. Links that open new tabs,
 * files, other sites or a spot on the same page are left alone, and reduced motion or
 * "Motion off" navigates straight away.
 */
export function RouteTransition() {
  const coverRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const pathRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cover = coverRef.current;
    const label = labelRef.current;
    const path = pathRef.current;
    if (!cover || !label || !path) return;
    const top = cover.querySelector<HTMLElement>(".site-loader-panel-top");
    const bottom = cover.querySelector<HTMLElement>(".site-loader-panel-bottom");
    const seam = cover.querySelector<HTMLElement>(".route-seam");
    const stage = cover.querySelector<HTMLElement>(".site-loader-stage");
    const words = cover.querySelector<HTMLElement>(".site-loader-route");
    if (!top || !bottom || !seam || !stage || !words) return;

    let timeline: gsap.core.Timeline | null = null;
    let safety = 0;
    // The stamp that brought us here has done its job once this page is up (a reload in the
    // first moments still finds it, so the arrival looks the same).
    const clearStamp = window.setTimeout(() => {
      try {
        window.sessionStorage.removeItem(ROUTE_KEY);
      } catch {
        // Storage unavailable: nothing to clear.
      }
    }, 4000);
    let busy = false;
    const prefetched = new Set<string>();

    /** Opens the doors again: used when the browser restores this page from its back/forward cache. */
    const reset = () => {
      window.clearTimeout(safety);
      timeline?.kill();
      timeline = null;
      busy = false;
      gsap.set([top, bottom, seam, stage, words], { clearProps: "all" });
      cover.dataset["active"] = "false";
    };

    const anchorOf = (event: Event) =>
      event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = anchorOf(event);
      const url = anchor ? pageDestination(anchor) : null;
      if (!url) return;
      // Runs in the capture phase, before the router's own link handling, so every page link
      // (plain or router) takes the same path: a full page load behind the doors.
      if (busy) {
        event.preventDefault();
        return;
      }
      if (motionStill()) return;
      event.preventDefault();
      busy = true;

      const route = routeFor(url);
      label.textContent = route.label;
      path.textContent = route.path;
      const text = label.firstChild as Text;
      cover.dataset["active"] = "true";
      playCue("whoosh");

      const go = () => {
        try {
          const stamp: RouteStamp = { ...route, t: Date.now() };
          window.sessionStorage.setItem(ROUTE_KEY, JSON.stringify(stamp));
        } catch {
          // Private mode without storage: the next page simply opens with its normal loader.
        }
        window.location.assign(url.href);
      };

      timeline = gsap
        .timeline()
        .fromTo(top, { yPercent: -101 }, { yPercent: 0, duration: CLOSE, ease: "power4.inOut" }, 0)
        .fromTo(
          bottom,
          { yPercent: 101 },
          { yPercent: 0, duration: CLOSE, ease: "power4.inOut" },
          0,
        )
        .fromTo(
          seam,
          { scaleX: 0, autoAlpha: 1 },
          { scaleX: 1, duration: 0.5, ease: "power3.out" },
          CLOSE * 0.85,
        )
        .fromTo(
          stage,
          { autoAlpha: 0, scale: 0.72 },
          { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" },
          CLOSE * 0.8,
        )
        .fromTo(
          words,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" },
          CLOSE * 0.9,
        )
        .call(() => void decodeText(text, route.label, 0.45), [], CLOSE * 0.9)
        .call(go, [], CLOSE + 0.05);

      // If the next page never arrives (offline, stopped load), give this one back.
      safety = window.setTimeout(reset, 12000);
    };

    /** Warms the next page while the pointer or focus rests on its link. */
    const onIntent = (event: Event) => {
      const anchor = anchorOf(event);
      const url = anchor ? pageDestination(anchor) : null;
      if (!url) return;
      const key = url.pathname + url.search;
      if (prefetched.has(key)) return;
      prefetched.add(key);
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = key;
      document.head.appendChild(link);
    };

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) reset();
    };

    window.addEventListener("click", onClick, { capture: true });
    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent);
    document.addEventListener("touchstart", onIntent, { passive: true });
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("focusin", onIntent);
      document.removeEventListener("touchstart", onIntent);
      window.removeEventListener("pageshow", onPageShow);
      window.clearTimeout(clearStamp);
      reset();
    };
  }, []);

  return (
    <div ref={coverRef} className="route-cover" data-active="false" aria-hidden>
      <span className="site-loader-panel site-loader-panel-top" />
      <span className="site-loader-panel site-loader-panel-bottom" />
      <span className="route-seam" />
      <div className="site-loader-center">
        <div className="site-loader-stage">
          <img src={brand.mark} alt="" className="site-loader-mark" width={160} height={120} />
        </div>
      </div>
      <p className="site-loader-route">
        <span ref={labelRef} className="site-loader-route-label" />
        <span ref={pathRef} className="site-loader-route-path" />
      </p>
    </div>
  );
}
