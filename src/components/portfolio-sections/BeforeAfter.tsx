import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowUpRight, ChevronsLeftRight } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import { useInView, useMotionAllowed } from "@/components/home/motion";
import { portfolioProjects } from "@/data/portfolio";
import { playCue } from "@/lib/sound";

const project = portfolioProjects.find((item) => item.slug === "pandgroup-website-redesign");
const after = project?.screenshots?.find((shot) => /redesign/i.test(shot.label));
const before = project?.screenshots?.find((shot) => /original/i.test(shot.label));

/**
 * Drag (or use the arrow keys) across the real PandGroup redesign: the original homepage on the
 * left of the divider, the new one on the right. The divider nudges once on first view as a hint.
 */
export function BeforeAfter() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);
  const lastTick = useRef(0);
  const motion = useMotionAllowed();
  const inView = useInView(frameRef, { once: true, rootMargin: "-20% 0px" });
  const hinted = useRef(false);

  function setFromPointer(clientX: number) {
    const frame = frameRef.current;
    if (!frame) return;
    const bounds = frame.getBoundingClientRect();
    const next = Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100));
    setPosition(next);
    const now = performance.now();
    if (now - lastTick.current > 90) {
      lastTick.current = now;
      playCue("tick");
    }
  }

  // A one-time hint: sweep the divider left and right, then settle in the middle.
  useEffect(() => {
    if (!inView || !motion || hinted.current) return;
    hinted.current = true;
    const keys = [
      [0, 50],
      [700, 28],
      [1500, 72],
      [2200, 50],
    ] as const;
    let frame = 0;
    const start = performance.now();
    const run = (now: number) => {
      const t = now - start;
      const index = keys.findIndex(([time]) => time > t);
      if (index === -1) return setPosition(50);
      const [t1, v1] = keys[index]!;
      const [t0, v0] = keys[index - 1] ?? keys[0];
      const p = (t - t0) / Math.max(1, t1 - t0);
      const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      setPosition(v0 + (v1 - v0) * eased);
      frame = window.requestAnimationFrame(run);
    };
    frame = window.requestAnimationFrame(run);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, motion]);

  if (!project || !after || !before) return null;

  return (
    <section aria-labelledby="before-after-title" className="bg-background">
      <div className="container-x section-y grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
        <div data-reveal>
          <p className="mono-label">Before and after</p>
          <h2 id="before-after-title" className="display-lg mt-4">
            <BlurWords>
              Drag across <span className="text-primary">the redesign.</span>
            </BlurWords>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.description.split(/(?<=[.!?])\s/)[0]}
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
            <div className="bg-card p-4">
              <dt className="mono-label">Left of the line</dt>
              <dd className="mt-1 font-semibold">{before.label}</dd>
            </div>
            <div className="bg-card p-4">
              <dt className="mono-label">Right of the line</dt>
              <dd className="mt-1 font-semibold">{after.label}</dd>
            </div>
          </dl>
          <a
            href={project.caseStudyHref ?? "/portfolio"}
            data-magnetic
            className="btn-base btn-primary mt-8"
          >
            Read the case study <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>

        <div data-reveal>
          <div
            ref={frameRef}
            className="ps-compare relative aspect-[4/3] cursor-ew-resize touch-pan-y overflow-hidden rounded-3xl border border-border bg-ink shadow-2xl select-none"
            onPointerDown={(event: ReactPointerEvent<HTMLDivElement>) => {
              dragging.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              setFromPointer(event.clientX);
            }}
            onPointerMove={(event) => {
              if (dragging.current) setFromPointer(event.clientX);
            }}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            <img
              src={after.src}
              alt={after.alt}
              className="absolute inset-0 h-full w-full object-cover object-top"
              draggable={false}
            />
            <img
              src={before.src}
              alt={before.alt}
              className="absolute inset-0 h-full w-full object-cover object-top"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              draggable={false}
            />
            <span className="ps-compare-tag left-4">Before</span>
            <span className="ps-compare-tag right-4">After</span>
            <span aria-hidden className="ps-compare-line" style={{ left: `${position}%` }}>
              <span className="ps-compare-knob">
                <ChevronsLeftRight className="size-5" />
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(position)}
              onChange={(event) => setPosition(Number(event.target.value))}
              aria-label="Compare the original and redesigned homepage"
              className="ps-compare-range"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
