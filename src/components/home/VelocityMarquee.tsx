import { useEffect, useRef } from "react";
import { useInView, useMotionAllowed } from "./motion";

const words = ["Build", "Fix", "Automate", "Deploy", "Scale"];

function Spark() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="home-marquee-spark">
      <path
        fill="currentColor"
        d="M12 0c.6 5.8 3.2 9.4 12 12-8.8 2.6-11.4 6.2-12 12-.6-5.8-3.2-9.4-12-12C8.8 9.4 11.4 5.8 12 0Z"
      />
    </svg>
  );
}

/** Oversized marquee that speeds up, reverses and skews with scroll velocity. */
export function VelocityMarquee() {
  const bandRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  const inView = useInView(bandRef, { rootMargin: "120px 0px" });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (!motion || !inView) {
      if (!motion) track.style.transform = "";
      return;
    }
    let frame = 0;
    let offset = Number(track.dataset["offset"] ?? 0);
    let lastScroll = window.scrollY;
    let velocity = 0;

    const tick = () => {
      const half = track.scrollWidth / 2;
      const scroll = window.scrollY;
      velocity += (scroll - lastScroll - velocity) * 0.14;
      lastScroll = scroll;
      offset -= 0.8 + velocity * 0.45;
      if (half > 0) {
        if (offset <= -half) offset += half;
        if (offset > 0) offset -= half;
      }
      const skew = Math.max(-9, Math.min(9, velocity * 0.32));
      track.dataset["offset"] = String(offset);
      track.style.transform = `translate3d(${offset.toFixed(1)}px,0,0) skewX(${(-skew).toFixed(2)}deg)`;
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [motion, inView]);

  const sequence = [...words, ...words];

  return (
    <div
      ref={bandRef}
      aria-hidden
      className="home-marquee relative overflow-hidden border-b border-border bg-background py-5 md:py-8"
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {sequence.map((word, index) => (
              <span key={`${copy}-${word}-${index}`} className="flex items-center">
                <span
                  className={
                    index % 2 === 0 ? "home-marquee-word" : "home-marquee-word home-marquee-outline"
                  }
                >
                  {word}
                </span>
                <Spark />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
