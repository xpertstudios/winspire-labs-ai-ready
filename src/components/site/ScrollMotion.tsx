import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

/** One passive listener and one frame for all homepage parallax layers. */
export function ScrollMotion() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const layers = [...document.querySelectorAll<HTMLElement>("main [data-parallax]")];
    const still = paused || reduced;
    root.dataset["motion"] = still ? "paused" : "active";
    if (still) {
      layers.forEach((layer) => layer.style.removeProperty("--scroll-y"));
      return () => {
        delete root.dataset["motion"];
      };
    }

    let frame = 0;
    const visible = new Set<HTMLElement>();
    const render = () => {
      frame = 0;
      const height = window.innerHeight;
      const mobileFactor = window.innerWidth < 768 ? 0.25 : 1;
      // Read all positions before writing styles. Subtract our own previous translation.
      const values = [...visible].map((layer) => {
        const bounds = layer.getBoundingClientRect();
        const offset = parseFloat(layer.style.getPropertyValue("--scroll-y")) || 0;
        const progress = Math.max(
          -1,
          Math.min(
            1,
            (height / 2 - (bounds.top - offset + bounds.height / 2)) /
              (height / 2 + bounds.height / 2),
          ),
        );
        return { layer, y: progress * Number(layer.dataset["parallax"]) * mobileFactor };
      });
      values.forEach(({ layer, y }) => layer.style.setProperty("--scroll-y", `${y.toFixed(2)}px`));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target as HTMLElement);
          else visible.delete(entry.target as HTMLElement);
        });
        schedule();
      },
      { rootMargin: "100px" },
    );
    layers.forEach((layer) => observer.observe(layer));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      layers.forEach((layer) => layer.style.removeProperty("--scroll-y"));
      delete root.dataset["motion"];
    };
  }, [paused, reduced]);

  return (
    <button
      type="button"
      className="site-motion-control"
      aria-pressed={paused || reduced}
      aria-label={
        reduced
          ? "Motion disabled by your device preference"
          : paused
            ? "Enable page motion"
            : "Pause page motion"
      }
      disabled={reduced}
      onClick={() => setPaused(!paused)}
    >
      {paused || reduced ? <Play size={12} aria-hidden /> : <Pause size={12} aria-hidden />}
      <span>Motion {paused || reduced ? "off" : "on"}</span>
    </button>
  );
}
