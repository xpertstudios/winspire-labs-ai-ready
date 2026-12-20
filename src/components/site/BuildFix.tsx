import { Section } from "./primitives";

const panels = [
  {
    number: "01",
    eyebrow: "Build",
    title: "Something new.",
    items: ["Website", "SaaS", "Mobile App", "AI Product", "Ecommerce"],
    cta: "Build something",
    visual: "emerge",
  },
  {
    number: "02",
    eyebrow: "Fix",
    title: "Something broken.",
    items: ["Lovable", "Base44", "Replit", "Supabase", "Deployment", "APIs"],
    cta: "Fix my project",
    visual: "repair",
  },
  {
    number: "03",
    eyebrow: "Automate",
    title: "Something repetitive.",
    items: ["CRM", "Leads", "Customer Support", "Operations", "Workflows"],
    cta: "Automate the work",
    visual: "connect",
  },
];

export function BuildFix() {
  return (
    <Section id="build-fix" tone="surface">
      <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] md:items-end">
        <h2 className="display-lg">Build. Fix. Automate.</h2>
        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
          Three clear ways to move a digital product or business system forward.
        </p>
      </div>

      <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">
        {panels.map((panel) => (
          <article key={panel.eyebrow} className="group flex flex-col bg-background p-7 md:p-9">
            <div className="flex items-center justify-between">
              <p className="mono-label text-foreground">
                {panel.number} — {panel.eyebrow}
              </p>
              <span className="font-mono text-xs text-chrome">↗</span>
            </div>

            <div className="relative my-8 h-28 overflow-hidden rounded-lg border border-border bg-surface">
              <span aria-hidden className="grid-faint absolute inset-0 opacity-50" />
              {panel.visual === "emerge" ? (
                <div aria-hidden className="absolute inset-0 flex items-end justify-center">
                  {[0, 1, 2].map((item) => (
                    <span
                      key={item}
                      className="absolute bottom-[-1.5rem] h-20 w-36 rounded-t-xl border border-primary/40 bg-primary/10 transition-transform duration-500 group-hover:-translate-y-3"
                      style={{
                        transform: `translateY(${-item * 9}px) scale(${1 - item * 0.1})`,
                        opacity: 1 - item * 0.22,
                      }}
                    />
                  ))}
                </div>
              ) : null}
              {panel.visual === "repair" ? (
                <div
                  aria-hidden
                  className="absolute inset-5 grid grid-cols-2 gap-2 font-mono text-[0.55rem] tracking-[0.12em]"
                >
                  <span className="grid place-items-center border border-dashed border-destructive/40 text-muted-foreground transition-all duration-500 group-hover:-translate-x-1 group-hover:opacity-35">
                    ERROR
                  </span>
                  <span className="grid place-items-center border border-chrome/45 bg-chrome/[0.06] text-chrome transition-all duration-500 group-hover:translate-x-1">
                    STABLE
                  </span>
                </div>
              ) : null}
              {panel.visual === "connect" ? (
                <div aria-hidden className="absolute inset-0 flex items-center justify-around px-9">
                  {[0, 1, 2, 3].map((item) => (
                    <span
                      key={item}
                      className="signal-dot relative size-3 rounded-full border border-chrome bg-background before:absolute before:top-1/2 before:left-full before:h-px before:w-12 before:bg-chrome/35 last:before:hidden"
                      style={{ animationDelay: `${item * 280}ms` }}
                    />
                  ))}
                </div>
              ) : null}
            </div>

            <h3 className="display-md text-balance">{panel.title}</h3>
            <ul className="mt-8 flex flex-1 flex-col divide-y divide-border">
              {panel.items.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3 text-sm">
                  <span aria-hidden className="font-mono text-[0.625rem] text-chrome">
                    +
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-base btn-outline mt-8 self-start">
              {panel.cta}
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}
