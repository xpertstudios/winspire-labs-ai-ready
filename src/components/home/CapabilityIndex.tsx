import { BlurWords } from "@/components/fx/BlurWords";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { createPortal } from "react-dom";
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
import { cn } from "@/lib/utils";
import { useMediaQuery, useMotionAllowed } from "./motion";

type ModeFilter = "all" | "build" | "fix" | "automate";

type Capability = {
  title: string;
  mode: Exclude<ModeFilter, "all">;
  summary: string;
  detail: string;
  tags: string[];
  href: string;
  images: string[];
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const capabilities: Capability[] = [
  {
    title: "Vibe Coding",
    mode: "fix",
    summary: "Prototype → engineered product",
    detail: "Lovable, Base44, Bolt and Replit builds turned into secure, tested products.",
    tags: ["Lovable", "Base44", "Bolt", "Replit"],
    href: "/services/vibe-coding",
    images: [
      "/media/lab/prototype-to-production.webp",
      "/media/pandgroup-redesign/after-pandgroup.webp",
      "/media/lab/performance-rescue.webp",
    ],
    icon: Sparkles,
  },
  {
    title: "AI Agents",
    mode: "automate",
    summary: "Research, support and operations",
    detail: "Purpose-built assistants that understand your information and complete real work.",
    tags: ["OpenAI", "Claude", "n8n"],
    href: "/services/ai-agents",
    images: [
      "/media/lab/research-agent.webp",
      "/media/ai-video-automation/n8n-workflow.png",
      "/media/lab/pipeline-autopilot.webp",
    ],
    icon: Bot,
  },
  {
    title: "Voice AI",
    mode: "automate",
    summary: "Calls, qualification and booking",
    detail: "Always-on voice systems that answer, qualify, schedule and update your tools.",
    tags: ["Vapi", "Retell", "Twilio"],
    href: "/services/voice-ai",
    images: [
      "/media/lab/voice-receptionist.webp",
      "/media/lab/research-agent.webp",
      "/media/instagram-comment-dm-automation/n8n-workflow.png",
    ],
    icon: PhoneCall,
  },
  {
    title: "Web & SaaS",
    mode: "build",
    summary: "Websites, platforms and products",
    detail: "Fast, accessible websites and software built around clear business outcomes.",
    tags: ["React", "Next.js", "Supabase"],
    href: "/services/web-saas",
    images: [
      "/media/lab/saas-dashboard.webp",
      "/media/summit-solar-commons/home.jpg",
      "/media/pandestate/home.jpg",
    ],
    icon: Globe,
  },
  {
    title: "Mobile Apps",
    mode: "build",
    summary: "iOS and Android experiences",
    detail: "Cross-platform apps with authentication, subscriptions and store-ready delivery.",
    tags: ["React Native", "Flutter", "Expo"],
    href: "/services/mobile-apps",
    images: ["/media/lab/habit-app.webp", "/media/fixora/home.jpg", "/media/inspire24/home.jpg"],
    icon: Smartphone,
  },
  {
    title: "CRM & Automation",
    mode: "automate",
    summary: "Connected pipelines and workflows",
    detail: "Leads, follow-ups and internal operations connected without repetitive manual work.",
    tags: ["HubSpot", "GoHighLevel", "Make"],
    href: "/services/crm-automation",
    images: [
      "/media/lab/pipeline-autopilot.webp",
      "/media/instagram-comment-dm-automation/n8n-workflow.png",
      "/media/ai-video-automation/n8n-workflow.png",
    ],
    icon: Workflow,
  },
  {
    title: "Ecommerce",
    mode: "build",
    summary: "Storefronts and order operations",
    detail: "Commerce experiences connected to products, inventory and fulfilment workflows.",
    tags: ["Shopify", "Stripe"],
    href: "/services/ecommerce",
    images: [
      "/media/lab/product-configurator.webp",
      "/media/client-portfolio/rockys-hot-honey.jpg",
      "/media/client-portfolio/2dot4-diamonds.jpg",
    ],
    icon: ShoppingCart,
  },
  {
    title: "Fix & Rescue",
    mode: "fix",
    summary: "Debugging and production recovery",
    detail: "Root-cause diagnosis for broken builds, deployment issues and unstable applications.",
    tags: ["Debugging", "Auth", "Deploys"],
    href: "/services/fix-rescue",
    images: [
      "/media/lab/performance-rescue.webp",
      "/media/pandgroup-redesign/before-pandgroup.webp",
      "/media/lab/prototype-to-production.webp",
    ],
    icon: Wrench,
  },
  {
    title: "Games & Servers",
    mode: "build",
    summary: "Mods, hosting and communities",
    detail: "Game server setup, mod pipelines and reliable tooling for players and operators.",
    tags: ["Three.js", "Docker", "Node.js"],
    href: "/services/games-servers",
    images: [
      "/media/lab/voxel-builder.webp",
      "/media/medieval-3d-chess/gameplay-board.jpg",
      "/media/lab/orbit-patch.webp",
    ],
    icon: ServerCog,
  },
];

const filters: { id: ModeFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "build", label: "Build" },
  { id: "fix", label: "Fix" },
  { id: "automate", label: "Automate" },
];

const modeLabel = { build: "Build", fix: "Fix", automate: "Automate" } as const;

export function CapabilityIndex() {
  const [filter, setFilter] = useState<ModeFilter>("all");
  const [hovered, setHovered] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, cx: 0, cy: 0 });
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
  const motion = useMotionAllowed();
  const showPreview = finePointer && hovered !== null;
  const active = hovered !== null ? capabilities[hovered] : undefined;

  useEffect(() => {
    if (!showPreview) return;
    const preview = previewRef.current;
    if (!preview) return;
    let frame = 0;
    const state = pointer.current;
    const tick = () => {
      const ease = motion ? 0.16 : 1;
      state.cx += (state.x - state.cx) * ease;
      state.cy += (state.y - state.cy) * ease;
      preview.style.transform = `translate3d(${state.cx + 28}px, ${state.cy - 90}px, 0)`;
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [showPreview, motion]);

  return (
    <section
      id="services"
      aria-labelledby="capabilities-title"
      className="relative scroll-mt-20 border-y border-border bg-surface"
    >
      <div className="container-x py-20 md:py-32">
        <p className="mono-label flex items-center gap-3">
          <span className="text-chrome">01</span> Capabilities
          <span aria-hidden className="rule-line flex-1" />
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end md:mt-14">
          <h2 id="capabilities-title" className="display-lg text-balance">
            <BlurWords>
              One studio.
              <br />
              <span className="text-primary">Every layer</span> of the product.
            </BlurWords>
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter capabilities">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                  filter === item.id
                    ? "border-ink bg-ink text-ink-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <ul
          className="mt-12 border-t border-foreground/15 md:mt-16"
          onPointerMove={(event) => {
            pointer.current.x = event.clientX;
            pointer.current.y = event.clientY;
          }}
          onPointerLeave={() => setHovered(null)}
        >
          {capabilities.map((capability, index) => {
            const dimmed = filter !== "all" && filter !== capability.mode;
            const Icon = capability.icon;
            return (
              <li key={capability.title} className="border-b border-foreground/15">
                <a
                  href={capability.href}
                  data-dimmed={dimmed ? "true" : "false"}
                  onPointerEnter={(event) => {
                    if (!pointer.current.cx) {
                      pointer.current.cx = event.clientX;
                      pointer.current.cy = event.clientY;
                    }
                    setHovered(index);
                  }}
                  onFocus={() => setHovered(null)}
                  className="home-capability group relative grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 py-5 md:grid-cols-[3rem_minmax(0,1.6fr)_minmax(0,1fr)_auto] md:gap-x-6 md:py-7 xl:grid-cols-[3rem_minmax(0,1.45fr)_11rem_minmax(0,1fr)_auto]"
                >
                  <span className="relative font-mono text-xs text-chrome">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="relative flex min-w-0 items-center gap-3">
                    <Icon
                      aria-hidden
                      className="hidden size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:rotate-12 sm:block"
                    />
                    <span className="home-capability-title min-w-0 text-balance">
                      {capability.title}
                    </span>
                  </span>
                  <span aria-hidden className="home-capability-stack relative hidden xl:block">
                    {capability.images.map((image, imageIndex) => (
                      <img
                        key={image}
                        src={image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="home-capability-shot"
                        style={{ "--k": imageIndex } as CSSProperties}
                      />
                    ))}
                  </span>
                  <span className="relative col-start-2 text-sm text-muted-foreground md:col-start-3 md:text-base xl:col-start-4">
                    {capability.summary}
                  </span>
                  <span className="relative col-start-3 row-span-2 row-start-1 flex items-center gap-4 md:col-start-4 md:row-span-1 xl:col-start-5">
                    <span className="mono-label hidden xl:inline">
                      {modeLabel[capability.mode]}
                    </span>
                    <span className="grid size-11 place-items-center rounded-full border border-foreground/15 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm text-muted-foreground md:text-base">
            Build something new, rescue something broken, or automate the work your team repeats
            every day.
          </p>
          <a href="/services" className="btn-base btn-outline" data-magnetic>
            All services <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>

      {finePointer
        ? createPortal(
            <div
              ref={previewRef}
              aria-hidden
              data-visible={showPreview ? "true" : "false"}
              data-mode={active?.mode ?? "build"}
              className="home-capability-preview pointer-events-none fixed top-0 left-0 z-40 w-72"
            >
              {active ? (
                <div className="overflow-hidden rounded-2xl border border-ink-border bg-ink text-ink-foreground shadow-2xl">
                  <div className="home-capability-preview-art relative h-40 overflow-hidden">
                    <img
                      src={active.images[0]}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                    <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-xl bg-ink/80 backdrop-blur">
                      <active.icon aria-hidden className="size-5" />
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="mono-label text-ink-muted">
                      {modeLabel[active.mode]} mode · playable sample
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-foreground">
                      {active.detail}
                    </p>
                    <p className="mt-4 flex flex-wrap gap-1.5">
                      {active.tags.map((tag) => (
                        <span key={tag} className="chip border-ink-border text-ink-muted">
                          {tag}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
