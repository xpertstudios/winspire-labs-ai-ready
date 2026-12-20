import { Fragment, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { clientWork, pickWork, type WorkItem } from "@/lib/portfolioView";
import { WorkPoster } from "./shared";

const picks = pickWork([
  "summit-solar-commons",
  "kiss-agency",
  "fixora",
  "medieval-3d-chess",
  "ai-receptionist",
  "rockys-hot-honey",
]).filter((work) => Boolean(work.href));

/** The statement, word by word. A word with a sticker gets a small tilted label on top of it. */
const statement: Array<{ word: string; sticker?: string; tone?: "blue" | "ink" | "cyan" }> = [
  { word: "We" },
  { word: "design" },
  { word: "and" },
  { word: "build", sticker: "Ship-obsessed", tone: "blue" },
  { word: "websites," },
  { word: "apps," },
  { word: "AI" },
  { word: "agents" },
  { word: "and" },
  { word: "games,", sticker: "Roblox too", tone: "ink" },
  { word: "then" },
  { word: "stay" },
  { word: "until" },
  { word: "they" },
  { word: "work" },
  { word: "for" },
  { word: "real", sticker: "Not just demos", tone: "cyan" },
  { word: "people." },
];

/** A card's picture; its clip plays only while the card is pointed at or focused. */
function CardMedia({ item, playing }: { item: WorkItem; playing: boolean }) {
  return (
    <>
      <WorkPoster item={item} className="ps-sticker-img transition-transform duration-700" />
      {playing && item.preview ? (
        <video
          src={item.preview.src}
          poster={item.preview.poster}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
    </>
  );
}

/**
 * A statement that fills in word by word as you scroll, with sticker labels that pop on, then a
 * grid of selected work: tall rounded cards that rise in, play their clip when pointed at, and
 * finish with a round arrow.
 */
export function StickerGrid({
  allHref = "/portfolio#spotlight",
}: {
  /** Where "See all the work" goes: the full list on the page it sits on. */
  allHref?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const motion = useMotionAllowed();
  const [playing, setPlaying] = useState<string | null>(null);

  useGSAP(
    () => {
      if (!motion) return;
      const words = gsap.utils.toArray<HTMLElement>(".ps-sticker-word");
      const stickers = gsap.utils.toArray<HTMLElement>(".ps-sticker-tag");
      const fill = gsap.timeline({
        scrollTrigger: {
          trigger: ".ps-sticker-statement",
          start: "top 78%",
          end: "bottom 40%",
          scrub: 0.5,
        },
      });
      fill.fromTo(words, { opacity: 0.16 }, { opacity: 1, stagger: 0.12, ease: "none" }, 0);
      stickers.forEach((sticker) => {
        const at = Number(sticker.dataset["at"]) * 0.12;
        fill.fromTo(
          sticker,
          { scale: 0, rotation: -14 },
          { scale: 1, rotation: 0, ease: "back.out(2.2)", duration: 0.5 },
          at,
        );
      });

      // Only cards still below the screen wait to rise in; any already in view stay put.
      const cards = gsap.utils
        .toArray<HTMLElement>(".ps-sticker-card")
        .filter((card) => card.getBoundingClientRect().top > window.innerHeight * 0.9);
      gsap.set(cards, { autoAlpha: 0, y: 70 });
      ScrollTrigger.batch(cards, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { autoAlpha: 0, y: 70, rotation: (index: number) => (index % 2 ? 3 : -3) },
            {
              autoAlpha: 1,
              y: 0,
              rotation: 0,
              duration: 0.9,
              ease: "back.out(1.4)",
              stagger: 0.09,
            },
          ),
      });
      gsap.fromTo(
        ".ps-sticker-head-tag",
        { scale: 0 },
        {
          scale: 1,
          ease: "back.out(2.4)",
          stagger: 0.12,
          scrollTrigger: { trigger: ".ps-sticker-head", start: "top 80%", once: true },
        },
      );
    },
    { dependencies: [motion], revertOnUpdate: true, scope: sectionRef },
  );

  return (
    <section ref={sectionRef} aria-labelledby="sticker-title" className="bg-background">
      <div className="container-x section-y">
        <p className="mono-label text-center">A bit about the work</p>
        <p className="ps-sticker-statement mx-auto mt-6 max-w-4xl text-center">
          {statement.map(({ word, sticker, tone }, index) => (
            <Fragment key={index}>
              <span className="ps-sticker-word relative inline-block">
                {word}
                {sticker ? (
                  <span
                    aria-hidden
                    className="ps-sticker-tag"
                    data-at={index}
                    data-tone={tone}
                    style={{ "--tilt": `${index % 2 ? 6 : -6}deg` } as CSSProperties}
                  >
                    {sticker}
                  </span>
                ) : null}
              </span>{" "}
            </Fragment>
          ))}
        </p>

        <div className="ps-sticker-head relative mt-24 text-center md:mt-32">
          <p className="mono-label">Featured projects</p>
          <h2 id="sticker-title" className="display-lg relative mt-4 inline-block">
            Selected work
            <span
              aria-hidden
              className="ps-sticker-head-tag -top-4 -left-6 -rotate-6"
              data-tone="cyan"
            >
              Hand-picked
            </span>
            <span
              aria-hidden
              className="ps-sticker-head-tag -right-8 -bottom-3 rotate-6"
              data-tone="ink"
            >
              Real projects
            </span>
          </h2>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((item) => (
            <li key={item.slug} className="ps-sticker-card">
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                onPointerEnter={() => motion && setPlaying(item.slug)}
                onPointerLeave={() => setPlaying(null)}
                onFocus={() => motion && setPlaying(item.slug)}
                onBlur={() => setPlaying(null)}
                className="group block"
              >
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-ink">
                  <CardMedia item={item} playing={playing === item.slug} />
                </span>
                <span className="mt-4 flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-ink font-brand text-sm text-ink-foreground"
                  >
                    {item.name.charAt(0)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold tracking-wide uppercase">
                      {item.name}
                    </span>
                    <span className="block font-mono text-[0.62rem] tracking-[0.14em] text-primary uppercase">
                      {item.category}
                    </span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight aria-hidden className="size-4" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 text-center">
          <p className="display-md">
            That&apos;s six.{" "}
            <span className="text-primary">There are {clientWork.length - 6} more.</span>
          </p>
          <a href={allHref} data-magnetic className="btn-base btn-primary mt-7">
            See all the work <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
