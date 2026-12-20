import { ShaderField } from "@/components/fx/ShaderField";
import { ImageShowcase } from "@/components/fx/ImageShowcase";
import { labShots } from "@/lib/serviceShots";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  Braces,
  Check,
  ChevronDown,
  Database,
  Gamepad2,
  Globe2,
  Layers3,
  PhoneCall,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
  UsersRound,
} from "lucide-react";
import { portfolioProjects } from "@/data/portfolio";
import { BrandIcon } from "./BrandIcon";
import { PortfolioFrame } from "./PortfolioFrame";
import { FlowSteps, Section, SectionIndex } from "./primitives";

type ServiceSystem = {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  outcome: string;
  description: string;
  includes: string[];
  tools: string[];
  proofSlugs: string[];
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const serviceSystems: ServiceSystem[] = [
  {
    id: "product-design",
    index: "01",
    title: "Product strategy & experience design",
    shortTitle: "Strategy & design",
    outcome:
      "Turn a broad idea into a clear product direction before expensive build decisions are made.",
    description:
      "Collaborative discovery, journey mapping and interface design led by the studio specialists the project actually needs.",
    includes: [
      "Product discovery and requirements",
      "User journeys and information architecture",
      "Interface systems and prototypes",
      "Design-to-build documentation",
    ],
    tools: ["Figma", "Framer", "Rive", "Canva"],
    proofSlugs: ["kiss-agency", "pandestate"],
    icon: Palette,
  },
  {
    id: "web-products",
    index: "02",
    title: "Websites & digital products",
    shortTitle: "Web & products",
    outcome: "Turn an idea, brief or rough prototype into a product people can actually use.",
    description:
      "Premium marketing sites, platforms and internal tools designed around clear journeys, fast performance and maintainable delivery.",
    includes: [
      "Product and interface direction",
      "Responsive frontend development",
      "Authentication, dashboards and forms",
      "Deployment, analytics and handover",
    ],
    tools: ["React", "Next.js", "TypeScript", "Supabase", "Vercel"],
    proofSlugs: ["pandestate", "summit-solar-commons"],
    icon: Globe2,
  },
  {
    id: "mobile-apps",
    index: "03",
    title: "Mobile app development",
    shortTitle: "Mobile apps",
    outcome: "Build a focused mobile experience without maintaining two disconnected products.",
    description:
      "Cross-platform iOS and Android experiences with the product flows, data layer and release path needed for a credible launch.",
    includes: [
      "Mobile-first product design",
      "Cross-platform app development",
      "Auth, data and notification flows",
      "Store-readiness and release support",
    ],
    tools: ["React Native", "Flutter", "Expo", "Firebase", "Supabase"],
    proofSlugs: ["fixora", "marketwise"],
    icon: Smartphone,
  },
  {
    id: "ai-systems",
    index: "04",
    title: "AI agents & voice systems",
    shortTitle: "AI & voice",
    outcome: "Give customers and teams a useful interface to knowledge, actions and conversations.",
    description:
      "Purpose-built assistants and voice workflows designed for defined business tasks, with clear boundaries and human handoff points.",
    includes: [
      "Agent and conversation design",
      "Business knowledge connections",
      "Voice, chat and booking workflows",
      "Guardrails, testing and handoff",
    ],
    tools: ["OpenAI", "Claude", "Vapi", "Retell", "Twilio"],
    proofSlugs: ["ai-receptionist", "ai-video-automation"],
    icon: Bot,
  },
  {
    id: "automation",
    index: "05",
    title: "Automation & connected operations",
    shortTitle: "Automation",
    outcome: "Replace repetitive handoffs with one connected, observable workflow.",
    description:
      "Automation systems that move information between your forms, CRM, inbox, spreadsheets and operational tools without fragile copy-paste work.",
    includes: [
      "Workflow mapping and system design",
      "API and webhook integrations",
      "AI-assisted processing steps",
      "Monitoring and failure handling",
    ],
    tools: ["n8n", "Make", "Zapier", "HubSpot", "Google Sheets"],
    proofSlugs: ["instagram-comment-dm-automation", "ai-video-automation"],
    icon: Workflow,
  },
  {
    id: "data-backends",
    index: "06",
    title: "Backend, data & API systems",
    shortTitle: "Data & backends",
    outcome:
      "Give the product a dependable foundation for users, data, permissions and integrations.",
    description:
      "Structured backend systems for authentication, business data and secure connections between the services a product relies on.",
    includes: [
      "Data modelling and access rules",
      "Authentication and account flows",
      "APIs, webhooks and background tasks",
      "Migration, monitoring and documentation",
    ],
    tools: ["Supabase", "PostgreSQL", "Firebase", "Node.js", "Prisma"],
    proofSlugs: ["funded-base", "xrp-aggregator"],
    icon: Database,
  },
  {
    id: "commerce",
    index: "07",
    title: "Commerce & business integrations",
    shortTitle: "Commerce",
    outcome: "Connect the buying experience to the systems that fulfil, follow up and report.",
    description:
      "Commerce experiences and integrations that connect products, payments, customers and order operations into a coherent system.",
    includes: [
      "Storefront and conversion journeys",
      "Payments and subscription flows",
      "Inventory and order connections",
      "Customer follow-up automation",
    ],
    tools: ["Shopify", "Stripe", "PayPal", "Klaviyo", "Mailchimp"],
    proofSlugs: ["rockys-hot-honey", "marketwise"],
    icon: ShoppingBag,
  },
  {
    id: "interactive",
    index: "08",
    title: "Interactive experiences & 3D",
    shortTitle: "Interactive & 3D",
    outcome:
      "Make a digital experience feel memorable without sacrificing usability or performance.",
    description:
      "Interactive product moments, motion systems and browser-based 3D experiences designed around the story the interface needs to tell.",
    includes: [
      "Creative interaction direction",
      "Motion and prototype systems",
      "Browser-based 3D experiences",
      "Performance and accessibility tuning",
    ],
    tools: ["React", "Rive", "Spline", "Figma", "Vercel"],
    proofSlugs: ["kiss-agency", "medieval-3d-chess"],
    icon: Gamepad2,
  },
  {
    id: "rescue",
    index: "09",
    title: "App rescue & production hardening",
    shortTitle: "Fix & rescue",
    outcome: "Move a promising prototype from ‘almost working’ to stable, testable delivery.",
    description:
      "Root-cause debugging, deployment repair and production hardening for Lovable, Base44, Replit, Bolt and custom application builds.",
    includes: [
      "Code, architecture and security review",
      "Bug and deployment diagnosis",
      "Auth and data-access corrections",
      "Testing, documentation and handover",
    ],
    tools: ["Lovable", "Base44", "Replit", "Bolt", "Supabase"],
    proofSlugs: ["qc-advanced", "fixora"],
    icon: Wrench,
  },
];

const stackGroups = [
  {
    label: "Design",
    icon: Layers3,
    items: ["Figma", "Framer", "Rive", "Spline", "Canva", "Webflow"],
  },
  {
    label: "Build",
    icon: Braces,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native", "Flutter"],
  },
  {
    label: "AI",
    icon: Sparkles,
    items: ["OpenAI", "Claude", "Anthropic", "Vapi", "Retell", "Twilio"],
  },
  {
    label: "Data",
    icon: Boxes,
    items: ["Supabase", "PostgreSQL", "Firebase", "MongoDB", "MySQL", "Redis"],
  },
  {
    label: "Backend",
    icon: Database,
    items: ["Node.js", "Prisma", "GraphQL", "Supabase", "Firebase", "PostgreSQL"],
  },
  {
    label: "Automate",
    icon: Workflow,
    items: ["n8n", "Make", "Zapier", "HubSpot", "Google Sheets", "Zoho"],
  },
  {
    label: "Business",
    icon: PhoneCall,
    items: ["HubSpot", "Zoho", "Shopify", "Stripe", "Mailchimp", "WordPress"],
  },
  {
    label: "Ship",
    icon: ArrowUpRight,
    items: ["Vercel", "Cloudflare", "Docker", "AWS", "GitHub", "Replit"],
  },
];

const projectSlugs = ["kiss-agency", "ai-receptionist", "instagram-comment-dm-automation"];
const selectedProjects = projectSlugs.flatMap((slug) => {
  const project = portfolioProjects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

function ServiceSignal({ active }: { active: number }) {
  return (
    <div className="services-signal" aria-hidden>
      <div className="services-signal-orbit services-signal-orbit-a" />
      <div className="services-signal-orbit services-signal-orbit-b" />
      <span className="services-signal-core">WL</span>
      {serviceSystems.map((service, index) => {
        const Icon = service.icon;
        const angle = (index / serviceSystems.length) * Math.PI * 2 - Math.PI / 2;
        const left = 50 + Math.cos(angle) * 41;
        const top = 50 + Math.sin(angle) * 41;
        return (
          <span
            key={service.id}
            className="services-signal-node"
            data-active={active === index}
            style={
              {
                left: `${left}%`,
                top: `${top}%`,
                animationDelay: `${index * 120}ms`,
              } as CSSProperties
            }
          >
            <Icon className="size-4" />
          </span>
        );
      })}
    </div>
  );
}

const heroDecks = {
  Build: ["saas-dashboard", "habit-app", "product-configurator"],
  Fix: ["performance-rescue", "prototype-to-production", "orbit-patch"],
  Automate: ["pipeline-autopilot", "research-agent", "voice-receptionist"],
} as const;

type HeroDeck = keyof typeof heroDecks;

export function ServicesHero() {
  const [deck, setDeck] = useState<HeroDeck>("Build");
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden
        data-parallax="-6"
        className="services-hero-grid absolute -inset-12 opacity-60"
      />
      <div className="container-x relative grid min-h-[calc(100svh-4rem)] gap-12 pt-24 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,0.72fr)] lg:items-center lg:py-24">
        <div>
          <p className="mono-label">SERVICES / SYSTEMS / DELIVERY</p>
          <h1 className="display-hero services-line-reveal mt-7 max-w-4xl text-balance">
            <span style={{ "--line-index": 0 } as CSSProperties}>
              Pick the <em className="text-primary not-italic">outcome.</em>
            </span>
            <span style={{ "--line-index": 1 } as CSSProperties}>We build the system.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-xl">
            One studio for websites, apps, AI and automation—designed as connected products, not a
            pile of disconnected tools.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#capabilities" className="btn-base btn-primary">
              Explore capabilities <ArrowDownRight aria-hidden className="size-4" />
            </a>
            <a href="/#contact" className="btn-base btn-outline">
              Start a project <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>

        <div data-parallax="-18" className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-ink shadow-2xl">
            <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.45} />
            <ImageShowcase
              key={deck}
              shots={labShots([...heroDecks[deck]])}
              caption={`winspirelabs / services / ${deck.toLowerCase()}`}
              className="absolute inset-x-5 top-5 bottom-24"
            />
            <div
              role="group"
              aria-label="Show work by service type"
              className="absolute inset-x-0 bottom-0 grid grid-cols-3 border-t border-white/10 bg-ink/60 text-center backdrop-blur-md"
            >
              {(Object.keys(heroDecks) as HeroDeck[]).map((item, index) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={deck === item}
                  onClick={() => setDeck(item)}
                  className="min-h-11 border-r border-white/10 px-2 py-4 transition-colors last:border-r-0 hover:bg-white/5 aria-pressed:bg-white/10"
                >
                  <b className="block font-mono text-[0.58rem] text-chrome">0{index + 1}</b>
                  <span
                    className={`mono-label mt-1 block ${deck === item ? "text-ink-foreground" : "text-ink-muted"}`}
                  >
                    {item}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <span className="services-floating-chip services-floating-chip-a">BUILD / FIX</span>
          <span className="services-floating-chip services-floating-chip-b">AUTOMATE / SCALE</span>
        </div>
      </div>
    </section>
  );
}

export function CapabilityNavigator() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = serviceSystems[activeIndex] ?? serviceSystems[0]!;
  const ActiveIcon = activeService.icon;
  const proofProjects = activeService.proofSlugs.flatMap((slug) => {
    const project = portfolioProjects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace("#service-", "");
      const index = serviceSystems.findIndex((service) => service.id === id);
      if (index >= 0) setActiveIndex(index);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <Section id="capabilities" tone="dark">
      <SectionIndex index="01" label="CAPABILITY SYSTEMS" dark />
      <div
        data-reveal
        className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.58fr)] lg:items-end md:mt-14"
      >
        <h2 className="display-lg services-line-reveal text-balance text-ink-foreground">
          <span style={{ "--line-index": 0 } as CSSProperties}>Nine systems.</span>
          <span style={{ "--line-index": 1 } as CSSProperties}>
            One studio delivery <em className="text-chrome not-italic">standard.</em>
          </span>
        </h2>
        <p className="text-base leading-relaxed text-ink-muted md:text-lg">
          Start with the business problem. The technology follows from what the system needs to do.
        </p>
      </div>

      <nav aria-label="Service navigation" className="services-jump-nav mt-10 md:mt-12">
        {serviceSystems.map((service, index) => (
          <a
            key={service.id}
            href={`#service-${service.id}`}
            aria-current={activeIndex === index ? "true" : undefined}
            onClick={() => setActiveIndex(index)}
            className="services-jump-link"
          >
            <span>{service.index}</span> {service.shortTitle}
          </a>
        ))}
      </nav>

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(19rem,0.62fr)_minmax(0,1fr)] md:mt-16">
        <div
          role="tablist"
          aria-label="Service capabilities"
          className="divide-y divide-ink-border border-y border-ink-border"
        >
          {serviceSystems.map((service, index) => {
            const Icon = service.icon;
            const active = activeIndex === index;
            return (
              <a
                key={service.id}
                id={`service-tab-${service.id}`}
                href={`#service-${service.id}`}
                role="tab"
                aria-selected={active}
                aria-controls={`service-${service.id}`}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className="group grid min-h-20 w-full grid-cols-[2rem_1fr_auto] items-center gap-3 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome"
              >
                <span className="font-mono text-xs text-chrome">{service.index}</span>
                <span
                  className={`font-display text-xl font-semibold tracking-tight transition-transform ${active ? "translate-x-1 text-ink-foreground" : "text-ink-muted group-hover:text-ink-foreground"}`}
                >
                  {service.shortTitle}
                </span>
                <Icon
                  aria-hidden
                  className={`size-4 ${active ? "text-chrome" : "text-ink-muted"}`}
                />
              </a>
            );
          })}
        </div>

        <article
          id={`service-${activeService.id}`}
          role="tabpanel"
          aria-labelledby={`service-tab-${activeService.id}`}
          className="services-capability-panel"
        >
          <div className="relative z-10">
            <div className="flex items-start justify-between gap-6">
              <span className="grid size-12 place-items-center rounded-full border border-chrome/30 bg-chrome/10 text-chrome">
                <ActiveIcon aria-hidden className="size-5" />
              </span>
              <span className="mono-label text-ink-muted">SYSTEM / {activeService.index}</span>
            </div>
            <h3 className="display-md mt-10 max-w-2xl text-ink-foreground">
              {activeService.title}
            </h3>
            <p className="mt-5 max-w-2xl text-xl leading-snug text-chrome">
              {activeService.outcome}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">
              {activeService.description}
            </p>

            <div className="mt-10 grid gap-8 border-t border-ink-border pt-8 md:grid-cols-2">
              <div>
                <p className="mono-label text-ink-muted">What’s included</p>
                <ul className="mt-5 space-y-3">
                  {activeService.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink-foreground">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-chrome" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mono-label text-ink-muted">Selected tools</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeService.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-2 rounded-full border border-ink-border bg-white/[0.04] px-3 py-2 font-mono text-[0.62rem] tracking-[0.1em] text-ink-muted uppercase"
                    >
                      <BrandIcon name={tool} className="size-3.5" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-9 border-t border-ink-border pt-7">
              <p className="mono-label text-ink-muted">Relevant studio work</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {proofProjects.map((project) => (
                  <a
                    key={project.slug}
                    href={project.caseStudyHref ?? `/portfolio#${project.slug}`}
                    className="group flex min-h-14 items-center justify-between gap-4 rounded-lg border border-ink-border bg-white/[0.03] px-4 text-sm text-ink-foreground transition-colors hover:border-chrome/50 hover:bg-white/[0.06]"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 text-ink-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-chrome"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}

function CountUpValue({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        const started = performance.now();
        const duration = 900;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - started) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{String(display).padStart(2, "0")}</span>;
}

export function ServicesStats() {
  const stats = [
    { value: serviceSystems.length, label: "Capability systems" },
    { value: stackGroups.length, label: "Technology groups" },
    { value: selectedProjects.length, label: "Featured proof points" },
  ];

  return (
    <section className="border-y border-border bg-background">
      <div className="container-x grid sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            data-reveal
            className="flex min-h-32 items-end justify-between gap-4 border-b border-border py-6 sm:border-r sm:border-b-0 sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
          >
            <strong className="font-display text-6xl font-semibold tracking-[-0.07em] text-primary md:text-7xl">
              <CountUpValue value={stat.value} />
            </strong>
            <span className="mono-label max-w-24 pb-2 text-right text-muted-foreground">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesStack() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const activeGroup = stackGroups[activeIndex] ?? stackGroups[0]!;

  return (
    <Section id="stack" tone="surface">
      <SectionIndex index="02" label="TECHNOLOGY, IN CONTEXT" />
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] lg:items-end md:mt-14">
        <h2 className="display-lg text-balance">
          The stack is a <span className="text-primary">decision,</span> not the pitch.
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          We select tools around speed, maintainability, ownership and the realities of your
          team—not whatever happens to be trending.
        </p>
      </div>

      <div className="mt-12 overflow-hidden rounded-xl border border-border bg-background md:mt-16 lg:grid lg:grid-cols-[18rem_1fr]">
        <div
          role="tablist"
          aria-label="Technology groups"
          className="grid grid-cols-2 border-b border-border lg:block lg:border-r lg:border-b-0"
        >
          {stackGroups.map((group, index) => {
            const Icon = group.icon;
            const active = activeIndex === index;
            return (
              <button
                key={group.label}
                id={`stack-tab-${group.label.toLowerCase()}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="stack-panel"
                onClick={() => setActiveIndex(index)}
                className={`group flex min-h-20 items-center gap-3 border-r border-b border-border px-5 text-left transition-colors last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:border-r-0 ${active ? "bg-ink text-ink-foreground" : "hover:bg-surface"}`}
              >
                <Icon
                  aria-hidden
                  className={`size-4 shrink-0 ${active ? "text-chrome" : "text-primary"}`}
                />
                <span className="font-display text-lg font-semibold">{group.label}</span>
                <ArrowRight
                  aria-hidden
                  className={`ml-auto hidden size-4 lg:block ${active ? "text-chrome" : "text-muted-foreground"}`}
                />
              </button>
            );
          })}
        </div>

        <div
          id="stack-panel"
          role="tabpanel"
          aria-live="polite"
          className="relative min-h-[28rem] overflow-hidden p-7 md:p-12"
        >
          <div
            aria-hidden
            className="services-stack-radar absolute -right-20 -bottom-32 size-[34rem] rounded-full border border-primary/15"
          />
          <div className="relative z-10 flex h-full flex-col justify-between gap-14">
            <div>
              <p className="mono-label text-primary">
                ACTIVE GROUP / {String(activeIndex + 1).padStart(2, "0")}
              </p>
              <h3 className="display-md mt-4">{activeGroup.label} systems</h3>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
                A focused set of tools we can combine with the wider delivery system when they are
                the right fit for the project.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {activeGroup.items.map((item, index) => (
                <div
                  key={item}
                  className="group flex min-h-20 items-center justify-between rounded-lg border border-border bg-card px-5 transition-[transform,border-color] hover:-translate-y-1 hover:border-primary motion-reduce:transform-none"
                >
                  <span className="flex items-center gap-4 font-display text-xl font-semibold">
                    <span className="grid size-10 place-items-center rounded-lg border border-border bg-surface text-foreground transition-colors group-hover:border-primary/40">
                      <BrandIcon name={item} className="size-5" />
                    </span>
                    {item}
                  </span>
                  <span className="font-mono text-[0.62rem] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="full-stack-drawer"
          onClick={() => setExpanded((value) => !value)}
          className="btn-base btn-outline"
        >
          {expanded ? "Close full stack" : "Explore full stack"}
          <ArrowDownRight
            aria-hidden
            className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div
        id="full-stack-drawer"
        hidden={!expanded}
        className="services-stack-drawer mt-6 overflow-hidden rounded-xl border border-border bg-ink text-ink-foreground"
      >
        <div className="flex items-center justify-between border-b border-ink-border px-6 py-5">
          <p className="mono-label text-chrome">WL / FULL TECHNOLOGY INDEX</p>
          <span className="font-mono text-xs text-ink-muted">{stackGroups.length} GROUPS</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group) => (
            <article key={group.label} className="border-b border-r border-ink-border p-6">
              <h3 className="font-display text-2xl font-semibold">{group.label}</h3>
              <ul className="mt-6 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ink-muted">
                    <BrandIcon name={item} className="size-4" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function ServicesProof() {
  return (
    <Section>
      <SectionIndex index="03" label="SERVICES IN THE WILD" />
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.7fr)] lg:items-end md:mt-14">
        <h2 className="display-lg text-balance">Different systems. One delivery standard.</h2>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          See how product design, automation and interactive development show up in real project
          work.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-3">
        {selectedProjects.map((project) => (
          <article
            key={project.slug}
            className="group overflow-hidden rounded-xl border border-border bg-card shadow-soft"
          >
            <div className="aspect-[4/3] overflow-hidden bg-black">
              <PortfolioFrame project={project} />
            </div>
            <div className="p-6">
              <p className="mono-label text-primary">{project.category}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <a
                href={project.caseStudyHref ?? `/portfolio#${project.slug}`}
                className="mono-label mt-6 inline-flex min-h-11 items-center gap-2 underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                View project <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

const studioRoles = [
  {
    index: "01",
    title: "Product & experience",
    copy: "Discovery, journeys, interface direction and the decisions that keep the build focused.",
  },
  {
    index: "02",
    title: "Engineering & systems",
    copy: "Frontend, backend, integrations and deployment shaped around the needs of the product.",
  },
  {
    index: "03",
    title: "AI & automation",
    copy: "Specialist workflow and agent thinking for reliable operations, handoffs and human oversight.",
  },
  {
    index: "04",
    title: "Quality & launch",
    copy: "Testing, production hardening, release support and clear documentation before handover.",
  },
];

export function StudioDeliveryModel() {
  return (
    <Section tone="dark">
      <SectionIndex index="04" label="A STUDIO, NOT A SOLO PIPELINE" dark />
      <div
        data-reveal
        className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-end md:mt-14"
      >
        <div>
          <span className="grid size-12 place-items-center rounded-full border border-chrome/30 bg-chrome/10 text-chrome">
            <UsersRound aria-hidden className="size-5" />
          </span>
          <h2 className="display-lg mt-7 text-balance text-ink-foreground">
            The right specialists around the <span className="text-chrome">same outcome.</span>
          </h2>
        </div>
        <p className="text-base leading-relaxed text-ink-muted md:text-lg">
          Winspire Labs works as a collaborative delivery team. Each engagement brings together the
          product, design, engineering, automation and launch skills the work requires—without
          making clients coordinate separate freelancers.
        </p>
      </div>

      <div className="mt-12 grid border-y border-ink-border sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
        {studioRoles.map((role) => (
          <article
            key={role.index}
            data-reveal
            className="border-b border-ink-border p-6 last:border-b-0 sm:border-r lg:border-b-0 lg:last:border-r-0"
          >
            <span className="font-mono text-xs text-chrome">{role.index}</span>
            <h3 className="mt-8 font-display text-2xl font-semibold text-ink-foreground">
              {role.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">{role.copy}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

const serviceFaqs = [
  {
    question: "Can the studio improve an existing product?",
    answer:
      "Yes. We can audit, stabilize and extend an existing website, application or automation without forcing a complete rebuild when the current foundation is worth keeping.",
  },
  {
    question: "Do you work with Lovable, Base44, Replit and other AI builders?",
    answer:
      "Yes. We can continue promising AI-assisted builds, correct architecture and security issues, connect production services and prepare the product for a more dependable release.",
  },
  {
    question: "Can one engagement include design, engineering and automation?",
    answer:
      "Yes. The studio model is designed for connected delivery. We shape the team around the system, so interface work, software development and operational automation can move together.",
  },
  {
    question: "How does a project begin?",
    answer:
      "We start with the outcome, current materials, constraints and the most important risk. From there we define a focused first phase, the people required and a visible path to delivery.",
  },
];

export function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section tone="surface">
      <SectionIndex index="06" label="COMMON QUESTIONS" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(16rem,0.55fr)_minmax(0,1fr)] md:mt-14">
        <div data-reveal>
          <h2 className="display-md text-balance">A clearer start creates a better build.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Useful answers before the first project conversation.
          </p>
        </div>
        <div className="border-t border-border">
          {serviceFaqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <article key={item.question} className="border-b border-border">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`service-faq-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex min-h-20 w-full items-center gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="font-mono text-xs text-primary">0{index + 1}</span>
                    <span className="font-display text-xl font-semibold md:text-2xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden
                      className={`ml-auto size-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`service-faq-${index}`}
                  hidden={!open}
                  className="pb-7 pl-10 text-sm leading-relaxed text-muted-foreground md:pl-12 md:text-base"
                >
                  {item.answer}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

export function ServicesProcess() {
  return (
    <Section tone="dark">
      <SectionIndex index="05" label="FROM BRIEF TO WORKING SYSTEM" dark />
      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-end md:mt-14">
        <h2 className="display-lg text-balance text-ink-foreground">
          Clear stages. Visible progress. No mystery.
        </h2>
        <p className="text-base leading-relaxed text-ink-muted md:text-lg">
          Every engagement is shaped around the actual risk: understanding the problem, proving the
          core flow and shipping with confidence.
        </p>
      </div>
      <div className="mt-12 md:mt-16">
        <FlowSteps steps={["Discover", "Define", "Design", "Build", "Verify", "Deploy"]} dark />
      </div>
      <a href="/#contact" className="btn-base btn-ink mt-10">
        Tell us what you need <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </Section>
  );
}
