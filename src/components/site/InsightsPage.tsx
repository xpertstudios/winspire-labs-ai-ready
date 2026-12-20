import { BlurWords } from "@/components/fx/BlurWords";
import { ImageShowcase } from "@/components/fx/ImageShowcase";
import { labShots } from "@/lib/serviceShots";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Cpu, Layers3, Radar, Workflow } from "lucide-react";
import { Section, SectionIndex } from "./primitives";

type Insight = {
  index: string;
  category: "Product" | "AI" | "Automation" | "Delivery";
  title: string;
  summary: string;
  takeaways: string[];
};

const insights: Insight[] = [
  {
    index: "01",
    category: "Delivery",
    title: "From AI-assisted prototype to dependable product",
    summary:
      "A prototype proves an idea. Production work proves that the idea can survive real users, permissions, failures and change.",
    takeaways: [
      "Audit the current architecture before adding features",
      "Treat authentication and data access as product design",
      "Make deployment, logging and recovery part of the build",
    ],
  },
  {
    index: "02",
    category: "Automation",
    title: "Good automation makes failure visible",
    summary:
      "The best workflow is not the one with the most nodes. It is the one the team can observe, understand and recover when an outside service changes.",
    takeaways: [
      "Define owners and handoff points",
      "Design retries and human review before launch",
      "Record useful context when a step fails",
    ],
  },
  {
    index: "03",
    category: "AI",
    title: "Designing a useful AI receptionist handoff",
    summary:
      "Voice and messaging systems become credible when they know what they can resolve, what they should collect and when a person needs to step in.",
    takeaways: [
      "Start with a narrow set of customer intentions",
      "Keep escalation paths explicit",
      "Test the uncomfortable edge cases, not only the demo path",
    ],
  },
  {
    index: "04",
    category: "Product",
    title: "Choose a web app or mobile app from the journey",
    summary:
      "Platform decisions should follow usage, distribution and device needs—not the format that happens to feel more impressive.",
    takeaways: [
      "Map where and how the product is used",
      "Separate device requirements from visual preference",
      "Plan the release and maintenance path early",
    ],
  },
  {
    index: "05",
    category: "Product",
    title: "A clearer brief reduces expensive rework",
    summary:
      "A focused brief aligns the team around the user, the business outcome and the riskiest assumption before screens and code multiply.",
    takeaways: [
      "Name the primary user and decision",
      "Define what the first release must prove",
      "Separate required flows from attractive extras",
    ],
  },
  {
    index: "06",
    category: "Delivery",
    title: "Production readiness is a system, not a checklist",
    summary:
      "Testing, monitoring, security and handover work best when they are designed into delivery rather than added during the final afternoon.",
    takeaways: [
      "Verify the full user path, not only the interface",
      "Document ownership and operational decisions",
      "Launch with a clear rollback and support path",
    ],
  },
];

const categories = ["All", "Product", "AI", "Automation", "Delivery"] as const;

export function InsightsHero() {
  return (
    <section className="insights-hero relative overflow-hidden border-b border-border bg-background">
      <div aria-hidden className="services-hero-grid absolute inset-0 opacity-50" />
      <div className="container-x relative z-10 min-h-[80svh] pt-28 pb-16 md:pt-36 md:pb-24">
        <p className="mono-label text-primary">INSIGHTS / FIELD NOTES / SYSTEMS</p>
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.55fr)] lg:items-end">
          <div data-reveal>
            <h1 className="display-hero max-w-5xl text-balance">
              <BlurWords>
                Better questions build <span className="text-primary">better systems.</span>
              </BlurWords>
            </h1>
          </div>
          <div data-reveal className="border-l border-border pl-6 md:pl-8">
            <div className="relative mb-8 hidden h-64 lg:block">
              <ImageShowcase
                shots={labShots(["research-agent", "pipeline-autopilot", "saas-dashboard"])}
                caption="winspirelabs / insights / field-notes"
                className="insights-deck absolute inset-0"
              />
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Practical studio thinking on product decisions, AI, automation and the work between a
              promising prototype and dependable delivery.
            </p>
            <a href="#notes" className="btn-base btn-outline mt-7">
              Explore the notes <ArrowDownRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>

        <div className="insights-signal mt-16 md:mt-24" aria-hidden>
          {["QUESTION", "MODEL", "PROVE", "SHIP"].map((label, index) => (
            <span key={label}>
              <i>{String(index + 1).padStart(2, "0")}</i> {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InsightsLibrary() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const filtered =
    category === "All" ? insights : insights.filter((item) => item.category === category);
  const [selected, setSelected] = useState(insights[0]!);

  return (
    <Section id="notes">
      <SectionIndex index="01" label="STUDIO NOTES" />
      <div
        data-reveal
        className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.55fr)] lg:items-end md:mt-14"
      >
        <h2 className="display-lg text-balance">
          What we learn while making complex work clearer.
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          Concise observations from the decisions behind products, integrations and production
          systems—not generic trend commentary.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter insights">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => {
              setCategory(item);
              const next =
                item === "All" ? insights[0] : insights.find((note) => note.category === item);
              if (next) setSelected(next);
            }}
            className={`rounded-full border px-4 py-2 font-mono text-[0.65rem] tracking-[0.13em] uppercase transition-colors ${
              category === item
                ? "border-ink bg-ink text-ink-foreground"
                : "border-border hover:border-primary hover:text-primary"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(19rem,0.68fr)_minmax(0,1fr)]">
        <div className="divide-y divide-border border-y border-border">
          {filtered.map((item) => (
            <button
              key={item.index}
              type="button"
              aria-pressed={selected.index === item.index}
              onClick={() => setSelected(item)}
              className="insight-note-link group grid min-h-24 w-full grid-cols-[2rem_1fr_auto] items-center gap-3 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="font-mono text-xs text-primary">{item.index}</span>
              <span>
                <span className="mono-label block text-muted-foreground">{item.category}</span>
                <strong className="mt-2 block font-display text-xl leading-tight transition-transform group-hover:translate-x-1">
                  {item.title}
                </strong>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 text-muted-foreground group-hover:text-primary"
              />
            </button>
          ))}
        </div>

        <article key={selected.index} className="insight-active-panel" aria-live="polite">
          <div>
            <p className="mono-label text-chrome">
              NOTE / {selected.index} / {selected.category}
            </p>
            <h3 className="display-md mt-6 max-w-3xl text-ink-foreground">{selected.title}</h3>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              {selected.summary}
            </p>
          </div>
          <div className="mt-12 border-t border-ink-border pt-7">
            <p className="mono-label text-ink-muted">Working principles</p>
            <ul className="mt-5 grid gap-3">
              {selected.takeaways.map((takeaway) => (
                <li key={takeaway} className="flex gap-3 text-sm text-ink-foreground md:text-base">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-chrome" />
                  {takeaway}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </Section>
  );
}

const lenses = [
  {
    icon: Layers3,
    label: "Product",
    copy: "What should the experience help someone decide or complete?",
  },
  {
    icon: Cpu,
    label: "Intelligence",
    copy: "Where can AI add useful judgment without hiding uncertainty?",
  },
  {
    icon: Workflow,
    label: "Operations",
    copy: "How does information move, fail, recover and reach a person?",
  },
  {
    icon: Radar,
    label: "Delivery",
    copy: "What evidence tells the team the product is ready to ship?",
  },
];

export function InsightsLenses() {
  return (
    <Section tone="surface">
      <SectionIndex index="02" label="HOW THE STUDIO LOOKS AT A SYSTEM" />
      <div data-reveal className="mt-10 max-w-4xl md:mt-14">
        <h2 className="display-lg text-balance">Four lenses. One connected view.</h2>
      </div>
      <div className="mt-12 grid border border-border sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
        {lenses.map(({ icon: Icon, label, copy }, index) => (
          <article
            key={label}
            data-reveal
            className="min-h-72 border-b border-border p-6 sm:border-r lg:border-b-0 lg:last:border-r-0"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-full border border-primary/30 text-primary">
                <Icon aria-hidden className="size-4" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
            </div>
            <h3 className="mt-16 font-display text-3xl font-semibold">{label}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{copy}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function InsightsCta() {
  return (
    <Section tone="dark">
      <div data-reveal className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="mono-label text-chrome">BRING THE REAL SYSTEM</p>
          <h2 className="display-lg mt-7 max-w-5xl text-balance text-ink-foreground">
            Let’s turn the difficult part into a clear next move.
          </h2>
        </div>
        <a href="/#contact" className="btn-base btn-ink shrink-0">
          Start a project <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </Section>
  );
}
