import { useRef, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import { gsap, useGSAP } from "@/lib/gsap";
import { clientWork, labWork, studioWork } from "@/lib/portfolioView";

/** Every piece of work with a picture, client work first. */
const tiles = [...clientWork, ...studioWork, ...labWork].flatMap((item) => {
  const src = item.preview?.poster ?? item.image;
  return src ? [{ slug: item.slug, name: item.name, src }] : [];
});

const COLUMNS = 7;

/** Deals the tiles into columns, each long enough to loop without a gap. */
const columns = Array.from({ length: COLUMNS }, (_, column) => {
  const own = tiles.filter((_, index) => index % COLUMNS === column);
  const filled = own.length >= 4 ? own : [...own, ...tiles.slice(column, column + 4 - own.length)];
  return filled;
});

/**
 * A wall of every project screen, laid on a tilted plane that drifts. As the section scrolls in
 * the plane turns to face you and the title settles in the middle. The wall is decoration; the
 * buttons are the way in.
 */
export function PerspectiveWall({
  browseHref = "/portfolio#spotlight",
}: {
  /** Where "Browse the work" goes. */
  browseHref?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();

  useGSAP(
    () => {
      const plane = planeRef.current;
      if (!motion || !plane) return;
      gsap.fromTo(
        plane,
        { "--wall-rx": 58, "--wall-rz": -32, "--wall-scale": 1.35 },
        {
          "--wall-rx": 24,
          "--wall-rz": -12,
          "--wall-scale": 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "center center",
            scrub: 0.8,
          },
        },
      );
    },
    { dependencies: [motion], revertOnUpdate: true, scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="wall-title"
      className="ps-wall relative isolate overflow-hidden bg-ink text-ink-foreground"
    >
      <div aria-hidden className="ps-wall-scene absolute inset-0">
        <div ref={planeRef} className="ps-wall-plane">
          {columns.map((column, index) => (
            <div
              key={index}
              className="ps-wall-column"
              style={{ "--wall-speed": `${70 + (index % 3) * 14}s` } as CSSProperties}
              data-reverse={index % 2 === 1}
            >
              {/* Two copies, so the drift loops seamlessly. */}
              {[0, 1].map((copy) => (
                <div key={copy} className="ps-wall-track">
                  {column.map((tile) => (
                    <figure key={`${copy}-${tile.slug}`} className="ps-wall-tile">
                      <img src={tile.src} alt="" loading="lazy" decoding="async" />
                      <figcaption>{tile.name}</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="ps-wall-vignette pointer-events-none absolute inset-0" />

      <div className="container-x relative flex min-h-[92svh] flex-col items-center justify-center py-24 text-center">
        <p className="mono-label text-cyan">The wall</p>
        <h2 id="wall-title" className="display-hero mt-5 max-w-4xl">
          Every tile is <span className="text-cyan">real work.</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
          {tiles.length} screens from client sites, apps, AI tools, games and the Lab, all built by
          the studio.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={browseHref} data-magnetic className="btn-base btn-primary">
            Browse the work <ArrowRight aria-hidden className="size-4" />
          </a>
          <a
            href="/lab"
            className="btn-base border border-white/20 text-ink-foreground hover:bg-white/10"
          >
            Play the demos
          </a>
        </div>
      </div>
    </section>
  );
}
