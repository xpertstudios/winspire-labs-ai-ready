import { Section, SectionIndex } from "./primitives";

const steps = [
  { n: "01", title: "Discover", copy: "Understand the problem, the people and the constraints." },
  { n: "02", title: "Plan", copy: "Define the right system, scope and delivery path." },
  { n: "03", title: "Design", copy: "Shape the experience, interface and technical direction." },
  { n: "04", title: "Build", copy: "Turn the plan into a working product in focused cycles." },
  { n: "05", title: "Test", copy: "Verify behavior, edge cases, accessibility and performance." },
  { n: "06", title: "Deploy", copy: "Move the tested product into production with confidence." },
  { n: "07", title: "Improve", copy: "Keep refining the system around real usage and feedback." },
];

export function Process() {
  return (
    <Section id="process" tone="dark">
      <SectionIndex index="05" label="PROCESS" dark />

      <h2 className="display-lg mt-10 max-w-2xl text-balance text-ink-foreground md:mt-14">
        A clear path from start to shipped.
      </h2>

      <ol className="relative mt-12 divide-y divide-ink-border border-t border-ink-border pl-5 md:mt-16 md:pl-0">
        <span
          aria-hidden
          className="process-progress absolute top-0 bottom-0 left-0 w-px bg-chrome md:-left-4"
        />
        {steps.map((s) => (
          <li
            key={s.n}
            className="grid gap-2 py-6 transition-colors hover:bg-background/5 md:grid-cols-[6rem_minmax(0,14rem)_minmax(0,1fr)] md:items-baseline md:gap-8 md:px-2"
          >
            <span className="font-mono text-sm text-chrome">{s.n}</span>
            <h3 className="text-xl font-semibold tracking-tight text-ink-foreground md:text-2xl">
              {s.title}
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted md:text-base">{s.copy}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
