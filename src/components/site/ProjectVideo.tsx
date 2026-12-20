import { useEffect, useRef } from "react";
import type { PortfolioProject } from "@/data/portfolio";

/** Real website footage. Native controls remain available for touch and keyboard. */
export function ProjectVideo({ video }: { video: NonNullable<PortfolioProject["video"]> }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let userPaused = false;
    let automaticPause = false;
    const pause = () => {
      if (!element.paused) {
        automaticPause = true;
        element.pause();
      }
    };
    const sync = () => {
      if (!visible || document.hidden || reducedMotion.matches) pause();
      else if (!userPaused) void element.play().catch(() => {});
    };
    const onPause = () => {
      if (!automaticPause) userPaused = true;
      automaticPause = false;
    };
    const onPlay = () => {
      userPaused = false;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
        sync();
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    element.addEventListener("pause", onPause);
    element.addEventListener("play", onPlay);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      element.removeEventListener("pause", onPause);
      element.removeEventListener("play", onPlay);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      element.pause();
    };
  }, []);

  return (
    <div className="relative flex h-full min-h-56 items-center bg-black">
      <video
        ref={ref}
        src={video.src}
        poster={video.poster}
        aria-label={video.label}
        width={1280}
        height={800}
        muted
        loop
        playsInline
        controls
        preload="none"
        className="block h-full max-h-[80svh] w-full object-contain"
      >
        <a href={video.src}>{video.label}</a>
      </video>
    </div>
  );
}
