import { useEffect, useRef, type PointerEvent } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { brand } from "@/components/site/brand";
import { useMotionAllowed } from "./motion";

const lines = [
  ["Have", "an", "idea?"],
  ["Let's", "make", "it", "*work."],
];

/** Closing statement whose letters lift towards the cursor, with a magnetic round CTA. */
export function KineticCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const letters = useRef<HTMLSpanElement[]>([]);
  const centers = useRef<{ x: number; y: number }[]>([]);
  const pointer = useRef({ x: -9999, y: -9999 });
  const frame = useRef(0);
  const motion = useMotionAllowed();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !motion) {
      letters.current.forEach((letter) => letter.style.removeProperty("--lift"));
      return;
    }
    const measure = () => {
      const origin = section.getBoundingClientRect();
      centers.current = letters.current.map((letter) => {
        const bounds = letter.getBoundingClientRect();
        return {
          x: bounds.left - origin.left + bounds.width / 2,
          y: bounds.top - origin.top + bounds.height / 2,
        };
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame.current);
    };
  }, [motion]);

  function render() {
    frame.current = 0;
    const { x, y } = pointer.current;
    letters.current.forEach((letter, index) => {
      const center = centers.current[index];
      if (!center) return;
      const distance = Math.hypot(center.x - x, center.y - y);
      const lift = Math.max(0, 1 - distance / 260);
      letter.style.setProperty("--lift", (lift * lift).toFixed(3));
    });
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (!motion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (!frame.current) frame.current = window.requestAnimationFrame(render);
  }

  function onPointerLeave() {
    pointer.current = { x: -9999, y: -9999 };
    if (!frame.current) frame.current = window.requestAnimationFrame(render);
  }

  let letterIndex = 0;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="cta-title"
      className="home-cta relative overflow-hidden bg-ink text-ink-foreground"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <span aria-hidden className="home-cta-glow pointer-events-none absolute inset-0" />
      <div className="container-x relative grid gap-12 py-24 md:py-36 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div>
          <p className="mono-label text-chrome">Let's talk</p>
          <h2 id="cta-title" className="home-cta-title mt-6">
            <span className="sr-only">Have an idea? Let's make it work.</span>
            {lines.map((line, lineIndex) => (
              <span key={lineIndex} aria-hidden className="block">
                {line.map((raw, wordIndex) => {
                  const accent = raw.startsWith("*");
                  const word = accent ? raw.slice(1) : raw;
                  return (
                    <span key={raw}>
                      {wordIndex > 0 ? " " : null}
                      <span className="inline-block whitespace-nowrap">
                        {[...word].map((char) => {
                          const index = letterIndex++;
                          return (
                            <span
                              key={index}
                              ref={(node) => {
                                if (node) letters.current[index] = node;
                              }}
                              className={
                                accent ? "home-cta-letter home-cta-accent" : "home-cta-letter"
                              }
                            >
                              {char}
                            </span>
                          );
                        })}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            Tell us what you're building, what isn't working, or what you want to automate. You'll
            get a clear next step — not a sales script.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={brand.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-base border border-ink-border text-ink-foreground hover:border-chrome/60"
            >
              <MessageCircle aria-hidden className="size-4" /> WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="btn-base border border-ink-border text-ink-foreground hover:border-chrome/60"
            >
              <Mail aria-hidden className="size-4" /> {brand.email}
            </a>
          </div>
        </div>

        <a
          href="/#contact"
          data-magnetic="0.35"
          data-cursor-label="Go"
          className="home-cta-orb group relative grid size-44 place-items-center justify-self-start rounded-full bg-primary text-center text-primary-foreground md:size-56 lg:justify-self-end"
        >
          <span className="home-cta-orb-ring" aria-hidden />
          <span className="relative">
            <ArrowUpRight
              aria-hidden
              className="mx-auto mb-2 size-7 transition-transform duration-300 group-hover:rotate-45"
            />
            <span className="block text-base font-semibold md:text-lg">Start a project</span>
          </span>
        </a>
      </div>
    </section>
  );
}
