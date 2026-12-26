import type { ComponentType } from "react";
import {
  Bot,
  BrainCircuit,
  CalendarCheck,
  Code2,
  CreditCard,
  Database,
  Gamepad2,
  Gauge,
  Globe,
  Layers,
  LayoutTemplate,
  LineChart,
  Lock,
  MessagesSquare,
  PhoneCall,
  Rocket,
  ScanSearch,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Swords,
  Workflow,
  Wrench,
} from "lucide-react";
import type { ModelKind } from "@/components/fx/Model3D";

type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean; strokeWidth?: number }>;

export type Service = {
  slug: string;
  index: string;
  name: string;
  /** Line colour (Halo-style colour coding) and a partner colour for gradients. */
  color: string;
  partner: string;
  tagline: string;
  intro: string;
  /** The search-result title, under 60 characters. Defaults to name, tagline and studio. */
  seoTitle?: string;
  /** The search-result description, under 155 characters. Defaults to the intro. */
  metaDescription?: string;
  outcomes: string[];
  deliverables: { title: string; text: string; icon: Icon }[];
  stack: string[];
  faqs: { q: string; a: string }[];
  sample: string;
  /** Real portfolio projects to show as related work. */
  related: string[];
  /**
   * Hero visual: a 3D device showing `image`, or (when omitted) a deck of real screenshots
   * (the playable sample plus related client work).
   */
  device?: ModelKind;
  image?: string;
  mode: "Build" | "Fix" | "Automate";
};

export const services: Service[] = [
  {
    slug: "vibe-coding",
    index: "01",
    name: "Vibe Coding",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "Your AI-built prototype, engineered for real users.",
    seoTitle: "Vibe Coding: AI Prototype to Production | Winspire Labs",
    metaDescription:
      "Built a demo in Lovable, Base44, Bolt, Replit or v0? We take it to production: security, data, payments, testing and deployment, keeping your work.",
    intro:
      "Lovable, Base44, Bolt, Replit and v0 get you to a demo fast. We take that build the rest of the way — security, data, payments, testing and deployment — without throwing your work away.",
    outcomes: [
      "Keep what works, fix what doesn't",
      "Secure data and authentication",
      "Launch-ready in weeks, not months",
    ],
    deliverables: [
      {
        title: "Codebase audit",
        text: "A clear map of what is solid, risky or missing.",
        icon: ScanSearch,
      },
      {
        title: "Database & security",
        text: "Row-level security, roles and safe queries.",
        icon: Lock,
      },
      {
        title: "Auth that holds",
        text: "Sessions, protected routes and account flows.",
        icon: ShieldCheck,
      },
      { title: "Payments", text: "Stripe checkout, subscriptions and webhooks.", icon: CreditCard },
      { title: "Testing", text: "Critical flows covered before every release.", icon: Gauge },
      { title: "Deployment", text: "CI/CD, monitoring and a clean handover.", icon: Rocket },
    ],
    stack: ["Lovable", "Supabase", "React", "Stripe", "Vercel"],
    faqs: [
      {
        q: "Do you rebuild my app from scratch?",
        a: "Rarely. We keep everything that works and engineer the parts that decide whether real users can trust it.",
      },
      {
        q: "Which builders do you work with?",
        a: "Lovable, Base44, Bolt, Replit, v0 and Cursor-built projects, plus hand-written React and Next.js.",
      },
      {
        q: "How long does a rescue take?",
        a: "Most production rescues take one to four weeks depending on what the audit finds.",
      },
    ],
    sample: "prototype-to-production",
    related: ["inspire24", "marketwise", "fixora"],
    mode: "Fix",
  },
  {
    slug: "ai-agents",
    index: "02",
    name: "AI Agents",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "Assistants that complete real work, not just chat.",
    seoTitle: "AI Agent Development for Business | Winspire Labs",
    metaDescription:
      "AI agents that research, triage, draft and update your systems, connected to your inbox, CRM and documents, with approval steps where a person decides.",
    intro:
      "Agents that research, triage, draft and update your systems — connected to your inbox, CRM, documents and the web, with approval steps wherever a human should decide.",
    outcomes: [
      "Hours of repetitive work removed",
      "Answers grounded in your data",
      "Humans approve what matters",
    ],
    deliverables: [
      {
        title: "Agent design",
        text: "Jobs, tools, guardrails and escalation rules.",
        icon: BrainCircuit,
      },
      { title: "Knowledge & RAG", text: "Answers that cite your own documents.", icon: Database },
      { title: "Tool connections", text: "CRM, inbox, calendar, sheets and APIs.", icon: Workflow },
      {
        title: "Chat & support bots",
        text: "Website, WhatsApp and Slack assistants.",
        icon: MessagesSquare,
      },
      { title: "Evaluation", text: "Test sets that catch bad answers early.", icon: ScanSearch },
      { title: "Monitoring", text: "Costs, quality and usage in one view.", icon: LineChart },
    ],
    stack: ["Claude", "OpenAI", "n8n", "Supabase", "Make"],
    faqs: [
      {
        q: "Which models do you use?",
        a: "We choose per job — Claude, OpenAI and open models — and can switch later without a rebuild.",
      },
      {
        q: "Is my data safe?",
        a: "Agents only reach the systems you approve, with logging and approval steps for sensitive actions.",
      },
      {
        q: "Can it work inside our existing tools?",
        a: "Yes. Most agents live inside the CRM, inbox, Slack or WhatsApp your team already uses.",
      },
    ],
    sample: "research-agent",
    related: ["ai-video-automation", "instagram-comment-dm-automation", "ai-receptionist"],
    mode: "Automate",
  },
  {
    slug: "voice-ai",
    index: "03",
    name: "Voice AI",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "A phone line that answers, qualifies and books — every time.",
    seoTitle: "AI Voice Agents & Receptionists | Winspire Labs",
    metaDescription:
      "Voice agents that answer every call, book the appointment and update your calendar and CRM, then hand over to a person when it matters.",
    intro:
      "Voice agents that pick up every call, understand the request, book the appointment and update your calendar and CRM — then hand over to a person when it matters.",
    outcomes: [
      "No more missed calls",
      "Bookings straight into your calendar",
      "Every call summarised in the CRM",
    ],
    deliverables: [
      {
        title: "Call flows",
        text: "Greeting, questions, objections and handover.",
        icon: PhoneCall,
      },
      {
        title: "Booking",
        text: "Live availability and confirmations by SMS.",
        icon: CalendarCheck,
      },
      {
        title: "CRM updates",
        text: "Contacts, notes and outcomes logged automatically.",
        icon: Database,
      },
      {
        title: "Missed-call recovery",
        text: "Instant call-backs and text follow-ups.",
        icon: MessagesSquare,
      },
      { title: "Voice & tone", text: "Natural voices tuned to your brand.", icon: Sparkles },
      { title: "Analytics", text: "Call outcomes, durations and conversion.", icon: LineChart },
    ],
    stack: ["Vapi", "Retell", "Twilio", "n8n", "HubSpot"],
    faqs: [
      {
        q: "Will callers know it's AI?",
        a: "We recommend saying so up front; modern voices still feel natural and calls stay short and helpful.",
      },
      {
        q: "Can it transfer to a person?",
        a: "Yes — by rule, by request or when the agent isn't confident.",
      },
      {
        q: "Which phone numbers work?",
        a: "Your existing number via forwarding, or a new local number.",
      },
    ],
    sample: "voice-receptionist",
    related: ["ai-receptionist", "instagram-comment-dm-automation", "ai-video-automation"],
    mode: "Automate",
  },
  {
    slug: "web-saas",
    index: "04",
    name: "Web & SaaS",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "Websites and platforms built around the outcome.",
    seoTitle: "Website & SaaS Development | Winspire Labs",
    metaDescription:
      "Marketing websites, dashboards and full SaaS products: fast, accessible and built to convert, with the backend, auth and billing to run a real business.",
    intro:
      "Marketing websites, dashboards and full SaaS products — fast, accessible and designed to convert, with the backend, auth and billing to run a real business.",
    outcomes: [
      "Fast, accessible, SEO-ready",
      "Product design that converts",
      "Backend, auth and billing included",
    ],
    deliverables: [
      { title: "Websites", text: "Editorial, conversion-focused marketing sites.", icon: Globe },
      { title: "Product design", text: "Flows, UI systems and prototypes.", icon: LayoutTemplate },
      { title: "SaaS platforms", text: "Dashboards, roles, billing and admin.", icon: Layers },
      { title: "APIs & backends", text: "Postgres, Supabase and integrations.", icon: Code2 },
      { title: "Performance & SEO", text: "Core Web Vitals and structured data.", icon: Gauge },
      { title: "Launch", text: "Hosting, analytics and monitoring.", icon: Rocket },
    ],
    stack: ["React", "Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    faqs: [
      {
        q: "Do you design as well as build?",
        a: "Yes — strategy, UX, UI and engineering in one team, so nothing gets lost in handover.",
      },
      {
        q: "Can you work with our existing site?",
        a: "We redesign, migrate or extend existing sites and apps.",
      },
      { q: "Who owns the code?", a: "You do. Everything lives in your repositories and accounts." },
    ],
    sample: "saas-dashboard",
    related: ["pandgroup-website-redesign", "summit-solar-commons", "pandestate"],
    device: "laptop",
    image: "/media/summit-solar-commons/home.jpg",
    mode: "Build",
  },
  {
    slug: "mobile-apps",
    index: "05",
    name: "Mobile Apps",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "One codebase. iPhone, Android and the web.",
    seoTitle: "Mobile App Development for iOS & Android | Winspire Labs",
    metaDescription:
      "Cross-platform apps with accounts, subscriptions, notifications and offline support, designed for thumbs and shipped to the App Store and Google Play.",
    intro:
      "Cross-platform apps with real accounts, subscriptions, notifications and offline support — designed for thumbs and shipped to the App Store and Google Play.",
    outcomes: [
      "iOS, Android and web from one codebase",
      "Store-ready builds and submissions",
      "Subscriptions and notifications built in",
    ],
    deliverables: [
      { title: "App design", text: "Native-feeling flows and design systems.", icon: Smartphone },
      { title: "Accounts & data", text: "Auth, profiles and offline sync.", icon: Database },
      { title: "Subscriptions", text: "In-app purchases and paywalls.", icon: CreditCard },
      {
        title: "Notifications",
        text: "Push reminders that bring people back.",
        icon: MessagesSquare,
      },
      { title: "Store submission", text: "TestFlight, App Store and Google Play.", icon: Rocket },
      {
        title: "Lovable to native",
        text: "Turn a web app into iOS and Android apps.",
        icon: Sparkles,
      },
    ],
    stack: ["React Native", "Expo", "Flutter", "Supabase", "Firebase"],
    faqs: [
      {
        q: "React Native or Flutter?",
        a: "We default to React Native with Expo and use Flutter when a project calls for it.",
      },
      {
        q: "Can you convert my web app?",
        a: "Yes — we've converted Lovable and React apps into store-ready iOS and Android apps.",
      },
      {
        q: "Do you handle store approval?",
        a: "We prepare listings, screenshots and builds, and guide the review process.",
      },
    ],
    sample: "habit-app",
    related: ["fixora", "inspire24", "5iv-fitness"],
    device: "phone",
    image: "/media/inspire24/home.jpg",
    mode: "Build",
  },
  {
    slug: "crm-automation",
    index: "06",
    name: "CRM & Automation",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "Move a deal. Everything else happens.",
    seoTitle: "CRM Setup & Business Automation | Winspire Labs",
    intro:
      "Pipelines, follow-ups and internal operations connected end to end — HubSpot, GoHighLevel, Zoho or a custom CRM, wired together with n8n, Make or Zapier.",
    outcomes: [
      "Leads routed and followed up automatically",
      "One source of truth for every customer",
      "Reports that build themselves",
    ],
    deliverables: [
      { title: "CRM setup", text: "Pipelines, fields, roles and clean data.", icon: Database },
      { title: "Workflows", text: "Triggers, tasks, emails and reminders.", icon: Workflow },
      {
        title: "Lead routing",
        text: "Scoring and assignment that never forgets.",
        icon: ScanSearch,
      },
      { title: "Integrations", text: "Forms, calendars, payments and sheets.", icon: Code2 },
      { title: "Messaging", text: "SMS, WhatsApp and email sequences.", icon: MessagesSquare },
      { title: "Dashboards", text: "Pipeline value and team performance.", icon: LineChart },
    ],
    stack: ["HubSpot", "Zoho", "n8n", "Make", "Zapier"],
    faqs: [
      {
        q: "We already have a CRM. Can you work with it?",
        a: "Yes — most projects improve and connect an existing CRM rather than replace it.",
      },
      {
        q: "n8n, Make or Zapier?",
        a: "We pick by volume, cost and hosting needs; n8n is our default for complex or self-hosted flows.",
      },
      {
        q: "Will my team need training?",
        a: "We document every workflow and run a handover session.",
      },
    ],
    sample: "pipeline-autopilot",
    related: ["instagram-comment-dm-automation", "ai-video-automation", "ai-receptionist"],
    mode: "Automate",
  },
  {
    slug: "ecommerce",
    index: "07",
    name: "Ecommerce",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "Stores that feel premium and sell properly.",
    seoTitle: "Ecommerce Store Design & Development | Winspire Labs",
    intro:
      "Shopify, WooCommerce and custom storefronts with fast product pages, 3D and configurators, smooth checkout and the order automations behind them.",
    outcomes: [
      "Faster product pages",
      "Checkout that converts",
      "Orders, stock and fulfilment automated",
    ],
    deliverables: [
      { title: "Storefront design", text: "Product storytelling that sells.", icon: ShoppingBag },
      {
        title: "3D & configurators",
        text: "Products customers can spin and customise.",
        icon: Sparkles,
      },
      {
        title: "Checkout & payments",
        text: "Stripe, Shopify Payments and PayPal.",
        icon: CreditCard,
      },
      { title: "Order automation", text: "Fulfilment, stock and notifications.", icon: Workflow },
      { title: "Integrations", text: "ERP, shipping, reviews and email.", icon: Code2 },
      { title: "Speed & SEO", text: "Fast pages that rank and convert.", icon: Gauge },
    ],
    stack: ["Shopify", "WooCommerce", "Stripe", "Three.js", "Next.js"],
    faqs: [
      {
        q: "Shopify or custom?",
        a: "Shopify for most stores; custom or headless when the experience needs more control.",
      },
      {
        q: "Can you add 3D to product pages?",
        a: "Yes — real-time 3D viewers and configurators that work on phones.",
      },
      {
        q: "Can you migrate my store?",
        a: "We migrate products, customers and orders with redirects to protect SEO.",
      },
    ],
    sample: "product-configurator",
    related: ["rockys-hot-honey", "2dot4-diamonds", "kiss-agency"],
    mode: "Build",
  },
  {
    slug: "fix-rescue",
    index: "08",
    name: "Fix & Rescue",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "When it's broken, slow or about to fall over.",
    seoTitle: "Website & App Bug Fixing and Rescue | Winspire Labs",
    intro:
      "Root-cause debugging for broken builds, failed deployments, slow pages and unstable apps — fixed properly, with tests and monitoring so it stays fixed.",
    outcomes: [
      "Root cause found, not patched",
      "Faster, more stable app",
      "Monitoring so it stays fixed",
    ],
    deliverables: [
      { title: "Diagnosis", text: "Logs, traces and reproduction steps.", icon: ScanSearch },
      { title: "Bug fixing", text: "Fixes with tests that prevent regressions.", icon: Wrench },
      { title: "Performance", text: "Core Web Vitals, bundles and queries.", icon: Gauge },
      { title: "Deploy recovery", text: "Broken builds and hosting issues solved.", icon: Server },
      {
        title: "Security review",
        text: "Auth, data access and dependency risks.",
        icon: ShieldCheck,
      },
      { title: "Monitoring", text: "Alerts before your users notice.", icon: LineChart },
    ],
    stack: ["React", "Supabase", "Vercel", "Cloudflare", "PostgreSQL"],
    faqs: [
      {
        q: "How fast can you start?",
        a: "Urgent rescues usually start within a day of the first call.",
      },
      {
        q: "Can you fix code someone else wrote?",
        a: "That's most rescue work — including AI-generated code.",
      },
      {
        q: "Do you offer ongoing support?",
        a: "Yes, monthly support with monitoring and a response time that suits you.",
      },
    ],
    sample: "performance-rescue",
    related: ["pandgroup-website-redesign", "qc-advanced", "funded-base"],
    mode: "Fix",
  },
  {
    slug: "games-servers",
    index: "09",
    name: "Games & Servers",
    color: "#2563ff",
    partner: "#06b6d4",
    tagline: "2D, 3D, Roblox, Minecraft and the servers behind them.",
    seoTitle: "Roblox, Minecraft & 2D/3D Game Development | Winspire Labs",
    intro:
      "Browser and 3D games, Roblox experiences and Minecraft builds — plus mods, plugins and reliable game servers for communities that play every day.",
    outcomes: [
      "Playable builds early and often",
      "Roblox and Minecraft expertise",
      "Stable servers and tooling",
    ],
    deliverables: [
      { title: "2D & 3D games", text: "Browser games with Three.js and canvas.", icon: Gamepad2 },
      { title: "Roblox", text: "Luau systems, economies, UI and data saving.", icon: Swords },
      { title: "Minecraft", text: "Datapacks, plugins, mods and builds.", icon: Layers },
      { title: "Game servers", text: "Hosting, performance and anti-cheat basics.", icon: Server },
      { title: "Multiplayer", text: "Networking, matchmaking and persistence.", icon: Code2 },
      { title: "Community tools", text: "Discord bots, dashboards and stats.", icon: Bot },
    ],
    stack: ["Three.js", "Roblox", "Lua", "Unity", "Godot"],
    faqs: [
      {
        q: "Do you build Roblox games?",
        a: "Yes — gameplay systems, economies, UI, data saving and monetisation in Luau.",
      },
      {
        q: "Minecraft servers or mods?",
        a: "Both: Paper plugins, Fabric/NeoForge mods, datapacks and server setup.",
      },
      {
        q: "Can you make a browser game?",
        a: "Yes — playable on desktop and mobile, like the samples in our Lab.",
      },
    ],
    sample: "voxel-builder",
    related: ["medieval-3d-chess"],
    mode: "Build",
  },
];

export function serviceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

/** Studio-wide questions, shown on the Services overview page and in its FAQ structured data. */
export const generalServiceFaqs: { question: string; answer: string }[] = [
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
