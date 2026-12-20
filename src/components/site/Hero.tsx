import { useRef, type PointerEvent } from "react";
import { brand } from "./brand";
import { LivingStudio } from "./LivingStudio";

const ticker = ["Build", "Fix", "Automate", "Deploy", "Scale"];
export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset["motion"] === "paused"
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    visualRef.current?.style.setProperty("--pointer-x", `${x * 7}px`);
    visualRef.current?.style.setProperty("--pointer-y", `${y * 7}px`);
    visualRef.current?.style.setProperty("--pointer-rx", `${y * -1.2}deg`);
    visualRef.current?.style.setProperty("--pointer-ry", `${x * 1.2}deg`);
  }

  function resetPointer() {
    visualRef.current?.style.setProperty("--pointer-x", "0px");
    visualRef.current?.style.setProperty("--pointer-y", "0px");
    visualRef.current?.style.setProperty("--pointer-rx", "0deg");
    visualRef.current?.style.setProperty("--pointer-ry", "0deg");
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border lg:flex lg:min-h-svh lg:flex-col"
    >
      {/* oversized cropped wordmark, very subtle */}
      <img
        data-parallax="32"
        src={brand.markGhost}
        alt=""
        aria-hidden
        width={1150}
        height={770}
        className="pointer-events-none absolute -top-44 -right-24 hidden w-[34rem] opacity-[0.055] select-none md:block"
      />
      <div className="container-x relative flex flex-1 items-center pt-28 pb-12 md:pt-32 md:pb-16 lg:pt-28 lg:pb-8">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(25rem,0.95fr)] lg:gap-10 xl:gap-16">
          <div>
            <p className="mono-label reveal-up flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-chrome">Ideas × Build × Impact</span>
              <span aria-hidden className="text-border">
                /
              </span>
              <span>AI / Software / Automation</span>
            </p>
            <h1 data-parallax="8" className="display-hero reveal-up mt-6">
              <span className="block">Ideas into</span>
              <span className="block text-primary">intelligent</span>
              <span className="block">
                products<span className="text-chrome">.</span>
              </span>
            </h1>
            <div className="mt-7 flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Winspire Labs designs, builds, fixes and automates websites, apps, AI agents and
                digital systems — from rapid MVPs to production-ready products.
              </p>
              <div className="flex flex-wrap gap-3 xl:justify-end">
                <a href="#contact" className="btn-base btn-primary">
                  Start a Project
                </a>
                <a href="#work" className="btn-base btn-outline">
                  Explore Our Work
                </a>
              </div>
            </div>
          </div>

          <figure
            data-parallax="-18"
            className="relative mx-auto w-full max-w-[34rem] lg:max-w-none"
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
          >
            <div
              ref={visualRef}
              className="hero-visual-stage reveal-image relative overflow-hidden rounded-lg bg-ink"
            >
              <div className="hero-pointer-response">
                <LivingStudio />
              </div>
            </div>
            <figcaption className="mono-label mt-3 flex items-center justify-between gap-4">
              <span>WINSPIRE LABS 2026 — BUILD. FIX. AUTOMATE.</span>
              <span aria-hidden>∞</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="mt-auto overflow-hidden border-t border-border py-4">
        <div className="ticker-track flex w-max items-center gap-7 pr-7">
          {[...ticker, ...ticker].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-7">
              <span className="font-mono text-[0.6875rem] tracking-[0.22em] uppercase text-muted-foreground">
                {item}
              </span>
              <span aria-hidden className="text-chrome">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
