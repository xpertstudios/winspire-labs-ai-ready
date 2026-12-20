import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Section, SectionIndex, Statement } from "./primitives";

const stages = [
  {
    number: "01",
    label: "Prompt",
    title: "Start with the idea.",
    copy: "A useful product begins with the problem, the people it serves and the outcome it needs to create.",
    detail: "Build me a booking app with payments and client reminders.",
  },
  {
    number: "02",
    label: "Prototype",
    title: "Make it tangible, fast.",
    copy: "Lovable, Base44, Replit and Bolt turn the direction into something users can see and test.",
    detail: "FLOW / UI / DATA / FEEDBACK",
  },
  {
    number: "03",
    label: "Engineering",
    title: "Harden what matters.",
    copy: "We add authentication, data architecture, APIs, security, payments, responsive behavior and testing.",
    detail: "AUTH / RLS / API / TEST / PERF",
  },
  {
    number: "04",
    label: "Production",
    title: "Ship with confidence.",
    copy: "The final product is responsive, monitored and deployed with a clean handover for what comes next.",
    detail: "TESTED / SECURE / RESPONSIVE / DEPLOYED",
  },
];

const productionChecks = ["Tested", "Secure", "Responsive", "Deployed"];

function StageVisual({ activeIndex }: { activeIndex: number }) {
  const stage = stages[activeIndex] ?? stages[0]!;

  return (
    <div className="stage-visual-enter relative min-h-[31rem] overflow-hidden rounded-lg border border-border bg-ink p-6 text-ink-foreground md:min-h-[34rem] md:p-8">
      <span aria-hidden className="grid-faint absolute inset-0 text-ink-foreground opacity-30" />
      <div className="relative flex items-center justify-between border-b border-ink-border pb-5">
        <span className="mono-label text-chrome">STAGE / {stage.number}</span>
        <span className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] uppercase text-ink-muted">
          <span className="pulse-soft size-1.5 rounded-full bg-chrome" /> Active
        </span>
      </div>

      <div className="relative mt-8 flex min-h-64 items-center justify-center">
        {activeIndex === 0 ? (
          <div className="w-full max-w-sm rounded-lg border border-ink-border bg-white/[0.04] p-5">
            <p className="mono-label text-ink-muted">Prompt.input</p>
            <p className="mt-5 font-mono text-sm leading-7 text-ink-foreground">“{stage.detail}”</p>
            <span className="mt-6 block h-px w-full bg-gradient-to-r from-chrome to-transparent" />
          </div>
        ) : null}

        {activeIndex === 1 ? (
          <div className="w-full max-w-sm overflow-hidden rounded-lg border border-ink-border bg-white/[0.04]">
            <div className="flex gap-1.5 border-b border-ink-border p-3">
              <span className="size-2 rounded-full bg-chrome" />
              <span className="size-2 rounded-full bg-primary" />
              <span className="size-2 rounded-full bg-ink-muted" />
            </div>
            <div className="grid grid-cols-[4rem_1fr] gap-3 p-4">
              <span className="h-40 rounded bg-white/[0.04]" />
              <span className="h-40 rounded bg-gradient-to-br from-primary/35 to-chrome/15" />
            </div>
          </div>
        ) : null}

        {activeIndex === 2 ? (
          <div className="w-full max-w-sm rounded-lg border border-ink-border bg-black/40 p-5 font-mono text-xs leading-7 text-ink-muted">
            <p>
              <span className="text-primary">const</span> session = await auth()
            </p>
            <p>
              <span className="text-primary">if</span> (!session) redirect()
            </p>
            <p className="text-chrome">// row level security applied</p>
            <p>
              <span className="text-primary">await</span> runTests()
            </p>
            <p className="text-chrome">✓ production checks passing</p>
          </div>
        ) : null}

        {activeIndex === 3 ? (
          <ul className="grid w-full max-w-sm grid-cols-2 gap-3">
            {productionChecks.map((item) => (
              <li
                key={item}
                className="flex min-h-24 flex-col justify-between rounded-lg border border-ink-border bg-white/[0.04] p-4"
              >
                <Check aria-hidden className="size-5 text-chrome" />
                <span className="font-mono text-xs tracking-[0.12em] uppercase">{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <p className="relative border-t border-ink-border pt-5 font-mono text-[0.6875rem] tracking-[0.14em] text-ink-muted">
        {stage.detail}
      </p>
    </div>
  );
}

export function VibeCoding() {
  const sequenceRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = sequenceRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const elements = Array.from(root.querySelectorAll<HTMLElement>("[data-stage]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveIndex(Number((visible.target as HTMLElement).dataset["stage"]));
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: [0.2, 0.55, 0.8] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="vibe-coding">
      <SectionIndex index="02" label="VIBE CODING" />

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end md:mt-14">
        <Statement>
          From prompt
          <br />
          to <span className="text-primary">production.</span>
        </Statement>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          AI can get you to version one fast. We take it the rest of the way—architecture, security,
          testing and deployment.
        </p>
      </div>

      <div
        ref={sequenceRef}
        className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(22rem,1fr)] lg:gap-16"
      >
        <ol className="divide-y divide-border border-y border-border">
          {stages.map((stage, index) => (
            <li
              key={stage.label}
              data-stage={index}
              className="min-h-[21rem] py-10 md:py-14 lg:flex lg:min-h-[50vh] lg:flex-col lg:justify-center"
            >
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-accent-foreground">{stage.number}</span>
                <span className="mono-label text-foreground">{stage.label}</span>
              </div>
              <h3 className="display-md mt-5">{stage.title}</h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                {stage.copy}
              </p>
              <div className="mt-7 lg:hidden">
                <StageVisual activeIndex={index} />
              </div>
            </li>
          ))}
        </ol>

        <div className="sticky top-24 hidden h-fit self-start lg:block" aria-live="polite">
          <StageVisual key={activeIndex} activeIndex={activeIndex} />
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono-label">Ready to turn your prototype into a product?</p>
        <a href="#contact" className="btn-base btn-primary self-start sm:self-auto">
          Make My App Production Ready
        </a>
      </div>
    </Section>
  );
}
