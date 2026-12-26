import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useInView, useMotionAllowed } from "@/components/home/motion";
import { pickWork, workCategories } from "@/lib/portfolioView";
import { KindBadge } from "./shared";
import { PreviewVideo } from "./VideoWork";

const picks = pickWork([
  "summit-solar-commons",
  "pandgroup-website-redesign",
  "kiss-agency",
  "melvane",
  "ai-quote-builder",
  "ai-video-automation",
  "lead-desk",
  "fixora",
  "inspire24",
  "medieval-3d-chess",
  "rockys-hot-honey",
]).filter((work) => Boolean(work.href) && Boolean(work.image));

/** The list, grouped by line of work in the portfolio's usual order. */
const groups = workCategories
  .map((category) => ({ category, items: picks.filter((work) => work.category === category) }))
  .filter((group) => group.items.length > 0);
const ordered = groups.flatMap((group) => group.items);

const AUTO_MS = 4800;

/**
 * A blue-sky section with dot-matrix clouds. A compact index of projects sits in the corner;
 * pointing at one fills the whole sky with a soft, blurred view of it, puts its clip in the
 * middle and its details in the opposite corner. Left alone, it moves through the list by itself.
 */
export function BackdropIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const motion = useMotionAllowed();
  const inView = useInView(sectionRef, { rootMargin: "-25% 0px" });
  const [shown, setShown] = useState(0);
  const [holding, setHolding] = useState(false);
  const item = ordered[shown] ?? ordered[0]!;

  useEffect(() => {
    if (!motion || !inView || holding) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setShown((current) => (current + 1) % ordered.length);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [motion, inView, holding]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="sky-title"
      className="ps-sky relative isolate overflow-hidden text-white"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="ps-sky-base absolute inset-0" />
        {ordered.map((work, index) => (
          <img
            key={work.slug}
            src={work.image}
            alt=""
            loading="lazy"
            decoding="async"
            data-on={index === shown}
            className="ps-sky-backdrop absolute inset-0 h-full w-full object-cover"
          />
        ))}
        <div className="ps-sky-tint absolute inset-0" />
        <div className="ps-sky-dots ps-sky-dots-a absolute" />
        <div className="ps-sky-dots ps-sky-dots-b absolute" />
      </div>

      <div className="container-x grid min-h-[100svh] gap-10 py-24 lg:grid-cols-[19rem_minmax(0,1fr)_19rem] lg:gap-8 lg:py-28">
        <div className="flex flex-col justify-between gap-10 lg:row-span-2">
          <div>
            <p className="mono-label text-white/70">Studio index</p>
            <h2 id="sky-title" className="display-md mt-3 max-w-xs">
              Software people use, not just admire.
            </h2>
          </div>

          <nav
            aria-label="Projects"
            onPointerEnter={() => setHolding(true)}
            onPointerLeave={() => setHolding(false)}
            onFocusCapture={() => setHolding(true)}
            onBlurCapture={() => setHolding(false)}
            className="order-last lg:order-none"
          >
            {groups.map((group) => (
              <div key={group.category} className="mt-4 first:mt-0">
                <p className="font-mono text-[0.6rem] tracking-[0.16em] text-white/55 uppercase">
                  {group.category}
                </p>
                <ul className="mt-1.5">
                  {group.items.map((work) => {
                    const index = ordered.indexOf(work);
                    return (
                      <li key={work.slug}>
                        <a
                          href={work.href}
                          target={work.external ? "_blank" : undefined}
                          rel={work.external ? "noreferrer" : undefined}
                          data-on={index === shown}
                          onPointerEnter={() => setShown(index)}
                          onFocus={() => setShown(index)}
                          className="ps-sky-row flex items-center gap-2.5 rounded-lg px-2 py-1.5"
                        >
                          <img
                            src={work.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="size-6 shrink-0 rounded-md object-cover object-top"
                          />
                          <span className="min-w-0 flex-1 truncate text-sm font-medium">
                            {work.name}
                          </span>
                          <span className="hidden shrink-0 text-xs text-white/60 sm:inline">
                            {work.kind}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div aria-hidden className="flex items-center justify-center lg:row-span-2">
          <div
            key={item.slug}
            className="ps-sky-frame w-full max-w-2xl overflow-hidden rounded-[1.6rem] border border-white/25 bg-black/30 shadow-2xl"
          >
            <div className="aspect-[16/10]">
              {item.preview ? (
                <PreviewVideo src={item.preview.src} poster={item.preview.poster} />
              ) : (
                <img src={item.image} alt="" className="h-full w-full object-cover object-top" />
              )}
            </div>
          </div>
        </div>

        <div className="flex items-end lg:row-span-2">
          <div
            key={`${item.slug}-card`}
            className="ps-sky-card w-full rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-md"
          >
            <KindBadge kind={item.kind} />
            <p className="mt-3 text-lg leading-snug font-semibold">{item.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{item.summary}</p>
            <p className="mt-3 font-mono text-[0.62rem] tracking-[0.14em] text-white/55 uppercase">
              {item.category} · {item.year}
            </p>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
            >
              {item.action} <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
