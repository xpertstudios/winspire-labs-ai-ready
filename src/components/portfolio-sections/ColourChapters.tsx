import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import { portfolioProjects } from "@/data/portfolio";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { workBySlug } from "@/lib/portfolioView";
import { cn } from "@/lib/utils";
import { PreviewVideo } from "./VideoWork";

/** Deep tones in the brand family; the section turns to each as its chapter arrives. */
const tones = ["#0d1b3e", "#083344", "#16193a", "#0b1020"];

const chapters = ["summit-solar-commons", "pandestate", "inspire24", "marketwise"].flatMap(
  (slug) => {
    const item = workBySlug(slug);
    const project = portfolioProjects.find((entry) => entry.slug === slug);
    return item && project ? [{ item, shots: (project.screenshots ?? []).slice(0, 3) }] : [];
  },
);

/** Collage spots on a six-column grid: the clip, then three screens with captions. */
const layouts = [
  ["col-span-6", "col-span-3 md:mt-14", "col-span-3", "col-span-6 md:col-span-4 md:col-start-2"],
  ["col-span-6", "col-span-3", "col-span-3 md:mt-14", "col-span-6 md:col-span-4 md:col-start-3"],
];

/**
 * Projects as chapters. Each brings its own deep tone (the whole section shifts colour as you
 * reach it), a typewriter note and boxed tags on one side, and a loose collage of its clip and
 * screens with small captions on the other.
 */
export function ColourChapters() {
  const sectionRef = useRef<HTMLElement>(null);
  const motion = useMotionAllowed();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset["chapter"]));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    section.querySelectorAll("[data-chapter]").forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!motion) return;
      // Only pieces still below the screen wait to arrive; any already in view stay put.
      const pieces = gsap.utils
        .toArray<HTMLElement>(".ps-chapter-piece")
        .filter((piece) => piece.getBoundingClientRect().top > window.innerHeight * 0.92);
      gsap.set(pieces, { autoAlpha: 0, y: 60, clipPath: "inset(10% 6% 10% 6% round 14px)" });
      const show = (batch: Element[]) =>
        gsap.set(batch, { autoAlpha: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 10px)" });
      ScrollTrigger.batch(pieces, {
        start: "top 92%",
        once: true,
        // A fast scroll can jump straight past a piece; show it rather than leave it hidden.
        onLeave: show,
        onEnterBack: show,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0% round 10px)",
            duration: 1,
            ease: "power3.out",
            stagger: 0.12,
          }),
      });
    },
    { dependencies: [motion], revertOnUpdate: true, scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="chapters-title"
      className="ps-chapters text-ink-foreground"
      style={{ backgroundColor: tones[active % tones.length] }}
    >
      <div className="container-x pt-24 md:pt-32">
        <p className="mono-label text-cyan">Chapters</p>
        <h2 id="chapters-title" className="display-lg mt-4 max-w-3xl">
          Four projects, <span className="text-cyan">four chapters.</span>
        </h2>
      </div>

      {chapters.map(({ item, shots }, index) => {
        const spots = layouts[index % layouts.length]!;
        return (
          <article
            key={item.slug}
            data-chapter={index}
            aria-labelledby={`chapter-${item.slug}`}
            className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
          >
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-[0.62rem] tracking-[0.18em] text-white/55 uppercase">
                {String(index + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
              </p>
              <h3
                id={`chapter-${item.slug}`}
                className="ps-chapter-name mt-4 inline-block text-xs font-semibold tracking-[0.16em] uppercase"
              >
                {item.name}
              </h3>
              <p className="ps-chapter-type mt-5 max-w-md text-[0.95rem] leading-[1.7] text-white/85 md:text-base">
                {item.summary}
              </p>
              <ul aria-label="Focus" className="mt-6 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag} className="ps-chapter-tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-white/40 pb-1 text-sm font-semibold transition-colors hover:border-cyan hover:text-cyan"
              >
                {item.action} <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>

            <div className="grid grid-cols-6 items-start gap-4 md:gap-5">
              <figure className={cn("ps-chapter-piece m-0", spots[0])}>
                <div className="aspect-[16/10] overflow-hidden rounded-[10px] bg-black/40 shadow-2xl">
                  {item.preview ? (
                    <PreviewVideo src={item.preview.src} poster={item.preview.poster} />
                  ) : null}
                </div>
                <figcaption className="ps-chapter-caption">Clip of the live work</figcaption>
              </figure>
              {shots.map((shot, shotIndex) => (
                <figure key={shot.src} className={cn("ps-chapter-piece m-0", spots[shotIndex + 1])}>
                  <div className="overflow-hidden rounded-[10px] bg-black/40 shadow-xl">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] h-auto w-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="ps-chapter-caption">{shot.label}</figcaption>
                </figure>
              ))}
            </div>
          </article>
        );
      })}
    </section>
  );
}
