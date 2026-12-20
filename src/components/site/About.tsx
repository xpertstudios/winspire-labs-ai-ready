import { Section, SectionIndex } from "./primitives";
import { brand } from "./brand";

const meta = [
  { label: "Disciplines", value: "AI / SOFTWARE / AUTOMATION" },
  { label: "Clients", value: "STARTUPS / BUSINESSES / FOUNDERS" },
  { label: "Based", value: "REMOTE / GLOBAL" },
];

const disciplines = ["Strategy", "Design", "Engineering", "Automation"];

export function About() {
  return (
    <Section id="about" tone="surface">
      <SectionIndex index="08" label="STUDIO" />

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(24rem,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 md:mt-14">
        <figure data-parallax="-24" className="relative">
          <div data-tilt className="reveal-image relative overflow-hidden rounded-lg bg-ink">
            <img
              src={brand.portrait}
              alt="Winspire Labs studio portrait"
              width={1200}
              height={1200}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <span
              aria-hidden
              className="absolute inset-0 mix-blend-soft-light"
              style={{
                background:
                  "linear-gradient(160deg, color-mix(in oklab, var(--blue) 55%, transparent), transparent 60%, color-mix(in oklab, var(--lilac) 45%, transparent))",
              }}
            />
          </div>
          <figcaption className="mono-label mt-3">WINSPIRE LABS — FOUNDED ON CRAFT</figcaption>
        </figure>

        <div>
          <p className="eyebrow">Studio philosophy</p>
          <h2 className="display-lg mt-3 text-balance">
            Technology should solve problems,
            <br />
            <span className="text-primary">not create more.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            Winspire Labs combines strategy, design, engineering and automation in one focused
            technology studio. We develop software for clients and build our own digital products,
            with fewer handoffs, clearer decisions and systems that remain useful after launch.
          </p>
          <ul className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
            {disciplines.map((discipline, index) => (
              <li
                key={discipline}
                className="flex min-h-20 items-end justify-between bg-background p-4"
              >
                <span className="font-display text-lg font-semibold tracking-tight md:text-xl">
                  {discipline}
                </span>
                <span className="font-mono text-[0.55rem] text-primary">0{index + 1}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-10 divide-y divide-border border-t border-border">
            {meta.map((m) => (
              <div key={m.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="mono-label">{m.label}</dt>
                <dd className="font-mono text-xs tracking-[0.14em] uppercase">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
