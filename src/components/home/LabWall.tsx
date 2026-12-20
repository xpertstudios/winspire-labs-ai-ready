import { BlurWords } from "@/components/fx/BlurWords";
import { useEffect, useRef } from "react";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { labSamples } from "@/data/lab";
import { portfolioProjects } from "@/data/portfolio";
import { useMotionAllowed } from "./motion";

type Tile = { href: string; image: string; label: string; kind: "Sample" | "Client work" };

const samples: Tile[] = labSamples.map((sample) => ({
  href: `/lab/${sample.slug}`,
  image: sample.image,
  label: sample.title.split(" — ")[0]!,
  kind: "Sample",
}));

const work: Tile[] = portfolioProjects
  .filter(
    (project) => !project.slug.startsWith("lab-") && (project.image || project.screenshots?.length),
  )
  .slice(0, 10)
  .map((project) => ({
    href: project.caseStudyHref ?? `/portfolio#${project.slug}`,
    image: project.image?.src ?? project.screenshots![0]!.src,
    label: project.title.split(" — ")[0]!,
    kind: "Client work",
  }));

const rows: Tile[][] = [
  [...samples.slice(0, 6), ...work.slice(0, 4)],
  [...work.slice(4), ...samples.slice(6)],
];

/** A tilted 3D plane of real screenshots — samples and client work — that settles as you scroll. */
export function LabWall() {
  const sectionRef = useRef<HTMLElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();

  useEffect(() => {
    const section = sectionRef.current;
    const plane = planeRef.current;
    if (!section || !plane) return;
    if (!motion) {
      plane.style.setProperty("--wall", "0.5");
      return;
    }
    let frame = 0;
    const render = () => {
      frame = 0;
      const bounds = section.getBoundingClientRect();
      const progress = 1 - (bounds.top + bounds.height) / (window.innerHeight + bounds.height);
      plane.style.setProperty("--wall", Math.min(1, Math.max(0, progress)).toFixed(3));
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
  }, [motion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="lab-wall-title"
      className="relative overflow-hidden bg-ink text-ink-foreground"
    >
      <span aria-hidden className="home-cta-glow pointer-events-none absolute inset-0" />
      <div className="container-x relative z-10 flex flex-col gap-6 pt-20 md:flex-row md:items-end md:justify-between md:pt-28">
        <div>
          <p className="mono-label flex items-center gap-2 text-chrome">
            <FlaskConical aria-hidden className="size-3.5" /> The Lab
          </p>
          <h2 id="lab-wall-title" className="home-rescue-heading mt-5 text-ink-foreground">
            <BlurWords>
              Don't just read it.
              <br />
              <span className="text-chrome">Play with it.</span>
            </BlurWords>
          </h2>
        </div>
        <div className="max-w-sm">
          <p className="text-base leading-relaxed text-ink-muted">
            {labSamples.length} playable samples — one for every service — next to real client
            launches. 3D commerce, games, agents, voice AI and more.
          </p>
          <a href="/lab" className="btn-base btn-ink mt-6" data-magnetic>
            Enter the Lab <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>

      <div className="home-wall relative mt-6 h-[26rem] md:h-[34rem]">
        <div ref={planeRef} className="home-wall-plane absolute inset-x-[-20%] top-6">
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="home-wall-row"
              data-reverse={rowIndex % 2 === 1 ? "true" : undefined}
            >
              <ul className="home-wall-track flex w-max gap-5">
                {[...row, ...row].map((tile, index) => {
                  const copy = index >= row.length;
                  return (
                    <li key={`${tile.href}-${index}`} aria-hidden={copy || undefined}>
                      <a
                        href={tile.href}
                        tabIndex={copy ? -1 : undefined}
                        data-cursor-label="Open"
                        className="home-wall-tile group relative block overflow-hidden rounded-2xl border border-white/10 bg-[#111a33]"
                      >
                        <img
                          src={tile.image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-10">
                          <span className="text-sm font-semibold">{tile.label}</span>
                          <span className="mono-label shrink-0 text-ink-muted">{tile.kind}</span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <span aria-hidden className="home-wall-fade pointer-events-none absolute inset-0" />
      </div>
    </section>
  );
}
