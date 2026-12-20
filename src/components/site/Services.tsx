import { useState, type ComponentType } from "react";
import {
  ArrowUpRight,
  Bot,
  Globe,
  PhoneCall,
  ServerCog,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import { Section, SectionIndex } from "./primitives";

type Service = {
  title: string;
  description: string;
  detail: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const services: Service[] = [
  {
    title: "Vibe Coding",
    description: "Prototype → engineered product",
    detail: "We turn Lovable, Base44, Bolt and Replit builds into secure, tested products.",
    icon: Sparkles,
  },
  {
    title: "AI Agents",
    description: "Research, support and operations",
    detail: "Purpose-built assistants that understand your information and complete real work.",
    icon: Bot,
  },
  {
    title: "Voice AI",
    description: "Calls, qualification and booking",
    detail: "Always-on voice systems that answer, qualify, schedule and update your tools.",
    icon: PhoneCall,
  },
  {
    title: "Web & SaaS",
    description: "Websites, platforms and products",
    detail: "Fast, accessible websites and software built around clear business outcomes.",
    icon: Globe,
  },
  {
    title: "Mobile Apps",
    description: "iOS and Android experiences",
    detail: "Cross-platform apps with authentication, subscriptions and store-ready delivery.",
    icon: Smartphone,
  },
  {
    title: "CRM & Automation",
    description: "Connected pipelines and workflows",
    detail: "Leads, follow-ups and internal operations connected without repetitive manual work.",
    icon: Workflow,
  },
  {
    title: "Ecommerce",
    description: "Storefronts and order operations",
    detail: "Commerce experiences connected to products, inventory and fulfilment workflows.",
    icon: ShoppingCart,
  },
  {
    title: "Fix & Rescue",
    description: "Debugging and production recovery",
    detail: "Root-cause diagnosis for broken builds, deployment issues and unstable applications.",
    icon: Wrench,
  },
  {
    title: "Games & Servers",
    description: "Mods, hosting and communities",
    detail: "Game server setup, mod pipelines and reliable tooling for players and operators.",
    icon: ServerCog,
  },
];

function ServiceArtwork({ index }: { index: number }) {
  if (index === 0 || index === 3) {
    return (
      <div className="w-full max-w-xs overflow-hidden rounded-lg border border-ink-border bg-black/30">
        <div className="flex gap-1.5 border-b border-ink-border p-3">
          <span className="size-2 rounded-full bg-chrome" />
          <span className="size-2 rounded-full bg-primary" />
          <span className="size-2 rounded-full bg-ink-muted" />
        </div>
        <div className="grid grid-cols-[3.5rem_1fr] gap-3 p-4">
          <span className="h-28 rounded bg-white/[0.04]" />
          <span className="h-28 rounded bg-gradient-to-br from-primary/35 to-chrome/15" />
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="relative h-40 w-full max-w-xs">
        {[
          [50, 15],
          [18, 50],
          [82, 48],
          [48, 82],
        ].map(([left, top], item) => (
          <span
            key={item}
            className="signal-dot absolute grid size-11 place-items-center rounded-full border border-chrome/35 bg-chrome/10 font-mono text-[0.5rem] text-chrome"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              transform: "translate(-50%, -50%)",
              animationDelay: `${item * 240}ms`,
            }}
          >
            AI
          </span>
        ))}
        <span className="absolute top-1/2 left-1/2 h-px w-3/4 -translate-x-1/2 -rotate-1 bg-chrome/25" />
        <span className="absolute top-1/2 left-1/2 h-3/4 w-px -translate-y-1/2 bg-chrome/25" />
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="flex h-36 w-full max-w-xs items-center justify-center gap-1 rounded-lg border border-ink-border bg-black/30 px-6">
        {Array.from({ length: 30 }, (_, item) => (
          <span
            key={item}
            className="voice-bar w-1 rounded-full bg-chrome"
            style={{ height: `${18 + ((item * 23) % 78)}%`, animationDelay: `${item * 45}ms` }}
          />
        ))}
      </div>
    );
  }
  if (index === 4) {
    return (
      <div className="w-36 rounded-[1.7rem] border border-ink-border bg-black/40 p-3 shadow-2xl">
        <span className="mx-auto block h-1 w-9 rounded-full bg-ink-muted/50" />
        <span className="mt-4 block h-32 rounded-xl bg-gradient-to-br from-primary/35 to-chrome/15" />
        <span className="mt-3 block h-6 rounded-full bg-primary/50" />
      </div>
    );
  }
  if (index === 5) {
    return (
      <div className="grid w-full max-w-sm grid-cols-4 gap-2">
        {["Lead", "Score", "CRM", "Booked"].map((item, itemIndex) => (
          <span
            key={item}
            className={`grid min-h-20 place-items-center rounded border px-1 text-center font-mono text-[0.5rem] uppercase tracking-[0.08em] ${itemIndex === 3 ? "border-chrome/40 bg-chrome/10 text-chrome" : "border-ink-border bg-white/[0.04] text-ink-muted"}`}
          >
            {item}
          </span>
        ))}
      </div>
    );
  }
  if (index === 6) {
    return (
      <div className="grid w-full max-w-xs grid-cols-2 gap-3 rounded-lg border border-ink-border bg-black/30 p-4">
        {Array.from({ length: 4 }, (_, item) => (
          <span
            key={item}
            className="aspect-square rounded border border-ink-border bg-gradient-to-br from-primary/20 to-white/[0.03]"
          />
        ))}
      </div>
    );
  }
  if (index === 7)
    return (
      <div className="grid w-full max-w-xs grid-cols-2 gap-3 font-mono text-[0.58rem] uppercase tracking-[0.12em]">
        <span className="grid min-h-28 place-items-center border border-dashed border-destructive/40 text-ink-muted">
          Broken
        </span>
        <span className="grid min-h-28 place-items-center border border-chrome/45 bg-chrome/10 text-chrome">
          Stable
        </span>
      </div>
    );

  return (
    <div className="grid w-full max-w-xs grid-cols-3 gap-3 font-mono text-[0.58rem] uppercase tracking-[0.12em]">
      {["Mod", "Host", "Players"].map((item) => (
        <span
          key={item}
          className="grid min-h-28 place-items-center rounded border border-chrome/35 bg-chrome/10 text-chrome"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function ServicePreview({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;

  return (
    <div className="relative flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-lg border border-ink-border bg-white/[0.035] p-8">
      <span aria-hidden className="grid-faint absolute inset-0 text-ink-foreground opacity-30" />
      <div className="relative flex items-start justify-between">
        <span className="mono-label text-chrome">WL / {String(index + 1).padStart(3, "0")}</span>
        <span className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] uppercase text-ink-muted">
          <span className="pulse-soft size-1.5 rounded-full bg-chrome" /> System online
        </span>
      </div>

      <div className="relative flex min-h-52 items-center justify-center">
        <Icon aria-hidden className="absolute top-0 left-0 size-5 text-chrome" />
        <ServiceArtwork index={index} />
      </div>

      <div className="relative">
        <p className="font-display text-3xl font-semibold tracking-[-0.035em] text-ink-foreground">
          {service.title}
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">{service.detail}</p>
      </div>
    </div>
  );
}

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] ?? services[0]!;

  return (
    <Section id="services" tone="dark">
      <SectionIndex index="01" label="SERVICES" dark />

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end md:mt-14">
        <h2 className="display-lg text-balance text-ink-foreground">
          One studio.
          <br />
          <span className="text-chrome">Multiple</span> capabilities.
        </h2>
        <p className="text-base leading-relaxed text-ink-muted md:text-lg">
          Build something new, rescue something broken, or automate the work your team repeats every
          day.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.72fr)]">
        <ol className="divide-y divide-ink-border border-y border-ink-border">
          {services.map((service, index) => {
            const Icon = service.icon;
            const active = index === activeIndex;
            return (
              <li key={service.title}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className="group grid min-h-24 w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome sm:grid-cols-[3.5rem_minmax(0,1fr)_minmax(10rem,0.6fr)_auto]"
                  aria-pressed={active}
                >
                  <span className="font-mono text-xs text-chrome">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      aria-hidden
                      className={`hidden size-4 shrink-0 sm:block ${active ? "text-chrome" : "text-ink-muted"}`}
                    />
                    <span
                      className={`font-display text-xl font-semibold uppercase tracking-[-0.025em] transition-transform md:text-2xl ${active ? "translate-x-1 text-ink-foreground" : "text-ink-muted group-hover:text-ink-foreground"}`}
                    >
                      {service.title}
                    </span>
                  </span>
                  <span className="hidden text-sm text-ink-muted sm:block">
                    {service.description}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className={`size-5 transition-colors ${active ? "text-chrome" : "text-ink-muted"}`}
                  />
                </button>
                <p className="pb-5 pl-[3.25rem] text-sm leading-relaxed text-ink-muted sm:hidden">
                  {service.detail}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="sticky top-24 hidden self-start lg:block" aria-live="polite">
          <ServicePreview key={activeService.title} service={activeService} index={activeIndex} />
        </div>
      </div>
    </Section>
  );
}
