import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import { useMotionAllowed } from "@/components/home/motion";
import { pickWork } from "@/lib/portfolioView";
import { KindBadge, WorkPoster } from "./shared";

const files = pickWork([
  "pandgroup-website-redesign",
  "summit-solar-commons",
  "medieval-3d-chess",
  "rockys-hot-honey",
  "inspire24",
]);

/**
 * Case files that pin and stack as you scroll: each card holds while the next one slides over
 * it, and the one underneath shrinks and dims, like a folder of case notes being dealt.
 */
export function CaseStack() {
  const listRef = useRef<HTMLOListElement>(null);
  const motion = useMotionAllowed();

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = [...list.querySelectorAll<HTMLElement>("[data-case-card]")];
    if (!motion) {
      cards.forEach((card) => card.style.removeProperty("--cover"));
      return;
    }
    let frame = 0;
    const render = () => {
      frame = 0;
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return card.style.setProperty("--cover", "0");
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        // 0 while the next card is a full card-height away, 1 once it has slid on top.
        const cover = Math.min(1, Math.max(0, 1 - (b.top - a.top) / Math.max(1, a.height)));
        card.style.setProperty("--cover", cover.toFixed(3));
      });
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
    <section aria-labelledby="case-stack-title" className="relative bg-surface">
      <div className="container-x section-y">
        <div
          data-reveal
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mono-label">Case files</p>
            <h2 id="case-stack-title" className="display-lg mt-4 max-w-2xl">
              <BlurWords>
                Five projects, <span className="text-primary">opened up.</span>
              </BlurWords>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Scroll through the files. Each one shows the real screens and opens the full case study.
          </p>
        </div>

        <ol ref={listRef} className="mt-14 grid gap-8">
          {files.map((item, index) => (
            <li
              key={item.slug}
              data-case-card
              className="ps-case sticky"
              style={{ top: `calc(5.5rem + ${index * 1.1}rem)` } as CSSProperties}
            >
              <article
                className={`ps-case-card relative grid gap-8 overflow-hidden rounded-[1.75rem] border p-6 md:p-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center ${index % 2 === 1 ? "bg-ink text-ink-foreground border-white/10" : "bg-card border-border"}`}
              >
                <span aria-hidden className="ps-case-tab">
                  File {String(index + 1).padStart(2, "0")} · {item.category}
                </span>
                <div>
                  <KindBadge kind={item.kind} />
                  <h3 className="mt-5 font-brand text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[0.95] tracking-[-0.03em]">
                    {item.name}
                  </h3>
                  <p
                    className={`mt-4 max-w-md text-base leading-relaxed ${index % 2 === 1 ? "text-ink-muted" : "text-muted-foreground"}`}
                  >
                    {item.summary}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className={`rounded-full border px-3 py-1 font-mono text-[0.62rem] tracking-[0.1em] uppercase ${index % 2 === 1 ? "border-white/15 text-ink-muted" : "border-border text-muted-foreground"}`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    data-magnetic
                    className="btn-base btn-primary mt-8"
                  >
                    {item.action} <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </div>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  data-tilt
                  data-cursor-label="Open"
                  aria-label={`${item.action}: ${item.title}`}
                  className="ps-case-frame group relative block overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-2xl"
                >
                  <span aria-hidden className="showcase-bar">
                    <span className="showcase-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="showcase-url">winspirelabs / work / {item.slug}</span>
                  </span>
                  <span className="block aspect-[16/10] overflow-hidden">
                    <WorkPoster
                      item={item}
                      className="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </span>
                  <span
                    aria-hidden
                    className="lab-card-glare pointer-events-none absolute inset-0"
                  />
                </a>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
