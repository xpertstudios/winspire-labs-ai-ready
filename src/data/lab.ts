/**
 * Studio samples: real, playable demos built by Winspire Labs to show each service.
 * They are labelled as samples everywhere — never as client work.
 * Screenshots in /public/media/lab are captured from the live samples.
 */

export type LabService =
  | "Vibe Coding"
  | "AI Agents"
  | "Voice AI"
  | "Web & SaaS"
  | "Mobile Apps"
  | "CRM & Automation"
  | "Ecommerce"
  | "Fix & Rescue"
  | "Games & Servers";

export type LabSample = {
  slug: string;
  title: string;
  service: LabService;
  serviceIndex: string;
  /** Matches a portfolio category so samples appear in the portfolio filters. */
  category: "Web & SaaS" | "AI & Automation" | "Mobile Apps" | "Games & 3D" | "Ecommerce";
  tagline: string;
  description: string;
  /** The search-result description, under 155 characters. Defaults to the description. */
  metaDescription?: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  /** Stage background for the live sample. */
  tone: "light" | "dark";
};

export const labSamples: LabSample[] = [
  {
    slug: "product-configurator",
    title: "Halo Flask — 3D Product Configurator",
    service: "Ecommerce",
    serviceIndex: "07",
    category: "Ecommerce",
    tagline: "Spin it, colour it, engrave it, buy it.",
    metaDescription:
      "A real-time 3D product page: rotate the product, change colour, finish and size, add an engraving and watch the price update before adding to cart.",
    description:
      "A real-time 3D product page: customers rotate the product, change colour, finish and size, add an engraving and see the price update before adding it to the cart.",
    highlights: [
      "Real-time 3D with physically based materials",
      "Live pricing from options",
      "Engraving rendered onto the product",
      "Cart state ready for Shopify or Stripe checkout",
    ],
    stack: ["Three.js", "React", "Shopify", "Stripe"],
    image: "/media/lab/product-configurator.webp",
    imageAlt: "3D configurator showing a blue insulated bottle with engraving options and a cart",
    tone: "light",
  },
  {
    slug: "voxel-builder",
    title: "Voxel Builder — 3D Sandbox",
    service: "Games & Servers",
    serviceIndex: "09",
    category: "Games & 3D",
    tagline: "A creative-mode block world in the browser.",
    metaDescription:
      "A Three.js voxel sandbox with procedurally generated islands: place and erase blocks, orbit the camera and generate new worlds in your browser.",
    description:
      "A Three.js voxel sandbox with procedurally generated islands. Place and erase blocks, orbit the camera and generate a new world — the same building blocks we use for Minecraft-style tools and browser games.",
    highlights: [
      "Procedural terrain from seeded noise",
      "Raycast block placing and erasing",
      "Soft shadows and fog",
      "Mouse and touch controls",
    ],
    stack: ["Three.js", "TypeScript", "WebGL"],
    image: "/media/lab/voxel-builder.webp",
    imageAlt: "Procedurally generated voxel island with a small timber tower in a 3D scene",
    tone: "dark",
  },
  {
    slug: "project-galaxy",
    title: "Project Galaxy — 3D Portfolio Map",
    service: "Games & Servers",
    serviceIndex: "09",
    category: "Games & 3D",
    tagline: "Every project as a planet you can visit.",
    metaDescription:
      "A Three.js map of the studio's real projects as glowing planets, one orbit per line of work. Drag to turn it, point at a planet and click to open it.",
    description:
      "A Three.js map of the studio's real projects: each one is a glowing planet on the orbit of its line of work, around a bright core. Drag to turn the system, point at a planet to read it and click to open the project.",
    highlights: [
      "Bloom post-processing, as in the official three.js examples",
      "Raycast hover and click on every planet",
      "Built from the live portfolio data",
      "Orbit controls, with zoom buttons so the page still scrolls",
      "Comes with a full scroll-through 3D website at /galaxy",
    ],
    stack: ["Three.js", "TypeScript", "WebGL"],
    image: "/media/lab/project-galaxy.webp",
    imageAlt: "Glowing blue, cyan and gold planets on orbits around a bright core in a starfield",
    tone: "dark",
  },
  {
    slug: "orbit-patch",
    title: "Orbit Patch — One-Button Arcade Game",
    service: "Games & Servers",
    serviceIndex: "09",
    category: "Games & 3D",
    tagline: "Jump rings. Grab patches. Dodge bugs.",
    metaDescription:
      "A one-button 2D arcade game on canvas: switch orbits to collect patches and dodge bugs, with rising difficulty, screen shake and a saved high score.",
    description:
      "A fast one-button 2D arcade game built on canvas: switch between orbits to collect patches and avoid bugs, with rising difficulty, screen shake and a saved high score.",
    highlights: [
      "60 fps canvas game loop",
      "Difficulty curve and saved best score",
      "Keyboard, mouse and touch",
      "Game feel: trails, glow and screen shake",
    ],
    stack: ["Canvas 2D", "TypeScript", "React"],
    image: "/media/lab/orbit-patch.webp",
    imageAlt: "Arcade game with a glowing player orbiting a core between gold patches and red bugs",
    tone: "dark",
  },
  {
    slug: "gravity-well",
    title: "Gravity Well — Physics Puzzle Game",
    service: "Games & Servers",
    serviceIndex: "09",
    category: "Games & 3D",
    tagline: "Slingshot a probe around planets.",
    metaDescription:
      "A slingshot physics puzzle: drag back to aim, release to launch and bend the shot around planets into the goal across five hand-built levels.",
    description:
      "A slingshot physics puzzle: drag back to aim, release to launch and bend the shot around planets into the goal across five hand-built levels, with a live trajectory preview.",
    highlights: [
      "Real-time n-body gravity with sub-stepping",
      "Live trajectory preview while aiming",
      "Five hand-built levels and a saved best",
      "Drag on touch or mouse, or aim with the keyboard",
    ],
    stack: ["Canvas 2D", "TypeScript", "React"],
    image: "/media/lab/gravity-well.webp",
    imageAlt: "A glowing probe curving around blue and amber planets towards a white goal ring",
    tone: "dark",
  },
  {
    slug: "shard-siege",
    title: "Shard Siege — Tower Defense",
    service: "Games & Servers",
    serviceIndex: "09",
    category: "Games & 3D",
    tagline: "Build, upgrade, hold ten waves.",
    metaDescription:
      "A compact tower defense: place Pulse and Nova towers beside a neon circuit, upgrade them between waves and hold back ten waves of glitches.",
    description:
      "A compact tower defense: place Pulse and Nova towers beside a neon circuit, upgrade them between waves and hold back ten waves of glitches that grow tougher and faster.",
    highlights: [
      "Wave scaling with fast and tough enemy types",
      "Two tower types: single-target and splash",
      "In-place upgrades and a Bits economy",
      "Mouse, touch and keyboard controls",
    ],
    stack: ["Canvas 2D", "TypeScript", "React"],
    image: "/media/lab/shard-siege.webp",
    imageAlt:
      "Tower defense grid with cyan and blue towers firing at amber glitches along a neon path",
    tone: "dark",
  },
  {
    slug: "pulse-dash",
    title: "Pulse Dash — Lane Runner",
    service: "Games & Servers",
    serviceIndex: "09",
    category: "Games & 3D",
    tagline: "Three lanes. Rising speed. Don't blink.",
    description:
      "A pseudo-3D endless runner drawn in perspective on canvas: switch lanes to dodge amber firewalls and grab cyan Bits while the speed keeps climbing.",
    highlights: [
      "Perspective road with no 3D library",
      "Procedural gates and a rising speed curve",
      "Swipe, tap or keyboard steering",
      "Saved best score and game-feel effects",
    ],
    stack: ["Canvas 2D", "TypeScript", "React"],
    image: "/media/lab/pulse-dash.webp",
    imageAlt:
      "A white craft racing down a neon perspective road towards amber firewalls and cyan Bits",
    tone: "dark",
  },
  {
    slug: "economy-tuner",
    title: "Roblox Simulator Economy Tuner",
    service: "Games & Servers",
    serviceIndex: "09",
    category: "Games & 3D",
    tagline: "Balance a Roblox simulator, then copy the Luau.",
    metaDescription:
      "A design tool for Roblox simulator and tycoon games: tune upgrade costs, income and rebirths, see the curve and copy a typed Luau module.",
    description:
      "A design tool for Roblox simulator and tycoon games: tune upgrade costs, income and rebirths, see the progression curve and copy a strictly typed Luau module generated from your numbers.",
    highlights: [
      "Progression simulation per upgrade",
      "Pacing check before the first rebirth",
      "Generated --!strict Luau ModuleScript",
      "Copy straight into Roblox Studio or Rojo",
    ],
    stack: ["Roblox", "Lua", "TypeScript"],
    image: "/media/lab/economy-tuner.webp",
    imageAlt: "Economy sliders beside a progression chart and generated Luau code",
    tone: "light",
  },
  {
    slug: "research-agent",
    title: "Ops Agent — AI Research & Triage",
    service: "AI Agents",
    serviceIndex: "02",
    category: "AI & Automation",
    tagline: "Give it a job, watch it plan, use tools and report back.",
    metaDescription:
      "An AI agent that plans, calls tools and reports back on business jobs like competitor research, inbox triage and proposals, with approval before sending.",
    description:
      "An AI agent that plans, calls tools and reports results for real business jobs: competitor research, inbox triage and proposal drafting — with approval before anything is sent.",
    highlights: [
      "Visible plan and tool calls",
      "CRM, inbox, drive and web tools",
      "Human approval step",
      "Clear, actionable results",
    ],
    stack: ["Claude", "OpenAI", "n8n", "Supabase"],
    image: "/media/lab/research-agent.webp",
    imageAlt: "Agent console showing a plan, tool calls and results for a competitor scan",
    tone: "light",
  },
  {
    slug: "voice-receptionist",
    title: "Ava — AI Voice Receptionist",
    service: "Voice AI",
    serviceIndex: "03",
    category: "AI & Automation",
    tagline: "Answers, qualifies and books — on the phone.",
    metaDescription:
      "A voice receptionist that answers calls, asks the right questions, books the appointment and updates the calendar and CRM, with a live transcript.",
    description:
      "A voice receptionist that answers calls, asks the right questions, books the appointment and updates the calendar and CRM, with a live transcript and captured details.",
    highlights: [
      "Live transcript",
      "Details captured into structured fields",
      "Calendar booking and SMS confirmation",
      "Works with Vapi, Retell or Twilio",
    ],
    stack: ["Vapi", "Retell", "Twilio", "n8n"],
    image: "/media/lab/voice-receptionist.webp",
    imageAlt: "Phone call card with waveform next to a live transcript and booking details",
    tone: "light",
  },
  {
    slug: "saas-dashboard",
    title: "Pulse — SaaS Analytics Dashboard",
    service: "Web & SaaS",
    serviceIndex: "04",
    category: "Web & SaaS",
    tagline: "Revenue, users and accounts at a glance.",
    metaDescription:
      "A SaaS analytics dashboard with KPI tiles, revenue and channel charts, account health and light and dark themes, the kind we build for startups.",
    description:
      "A SaaS analytics dashboard with KPI tiles, revenue and channel charts, account health and a light/dark theme — the kind of product interface we design and build for startups.",
    highlights: [
      "Interactive charts and date ranges",
      "Light and dark themes",
      "Responsive app shell",
      "Ready to wire to Supabase or Postgres",
    ],
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/media/lab/saas-dashboard.webp",
    imageAlt: "Analytics dashboard with revenue area chart, KPI tiles and an accounts table",
    tone: "light",
  },
  {
    slug: "habit-app",
    title: "Steady — Cross-Platform Habit App",
    service: "Mobile Apps",
    serviceIndex: "05",
    category: "Mobile Apps",
    tagline: "One codebase. iPhone and Android.",
    description:
      "A habit-tracking mobile app with progress rings, streaks, stats and a profile — designed once and shipped to iOS and Android with React Native and Expo.",
    highlights: [
      "Tap-to-complete habits with feedback",
      "Progress ring and streaks",
      "Tabbed navigation",
      "iOS and Android framing",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    image: "/media/lab/habit-app.webp",
    imageAlt: "Phone mock-up of a habit app with a progress ring and a list of habits",
    tone: "light",
  },
  {
    slug: "pipeline-autopilot",
    title: "Autopilot — CRM Pipeline Automation",
    service: "CRM & Automation",
    serviceIndex: "06",
    category: "AI & Automation",
    tagline: "Move a deal. Everything else happens.",
    metaDescription:
      "A CRM pipeline where each stage change triggers tasks, invites, proposals, invoices and alerts, like the automations we build on HubSpot and n8n.",
    description:
      "A CRM pipeline where every stage change triggers automations: tasks, calendar invites, proposals, invoices and team alerts — the systems we build on HubSpot, GoHighLevel, Zoho and n8n.",
    highlights: [
      "Drag-and-drop pipeline",
      "Rules that fire per stage",
      "Live automation log",
      "Pipeline value per stage",
    ],
    stack: ["HubSpot", "Zoho", "n8n", "Make"],
    image: "/media/lab/pipeline-autopilot.webp",
    imageAlt: "Kanban CRM pipeline with deals and an automation log",
    tone: "light",
  },
  {
    slug: "performance-rescue",
    title: "Performance Rescue — Core Web Vitals",
    service: "Fix & Rescue",
    serviceIndex: "08",
    category: "Web & SaaS",
    tagline: "From a 20-something score to green vitals.",
    metaDescription:
      "Switch on real fixes (images, bundle splitting, caching, fonts and more) and watch the Core Web Vitals, score and load waterfall recover.",
    description:
      "A performance rescue you can play with: switch on real fixes — images, bundle splitting, caching, indexes, layout stability, fonts — and watch the vitals, score and load waterfall recover.",
    highlights: [
      "Core Web Vitals thresholds",
      "Fix-by-fix impact",
      "Load waterfall",
      "The exact checklist we use on rescues",
    ],
    stack: ["React", "Vercel", "PostgreSQL", "Cloudflare"],
    image: "/media/lab/performance-rescue.webp",
    imageAlt: "Performance score gauge, Core Web Vitals and fix toggles",
    tone: "light",
  },
  {
    slug: "prototype-to-production",
    title: "Prototype → Production — Vibe Code Rescue",
    service: "Vibe Coding",
    serviceIndex: "01",
    category: "Web & SaaS",
    tagline: "Watch a broken AI-built app get engineered.",
    metaDescription:
      "A broken vibe-coded app repaired area by area: database security, auth, APIs, payments, testing, performance and deployment, the path real builds take.",
    description:
      "A broken, vibe-coded app repaired area by area — database security, authentication, APIs, payments, testing, performance and deployment — the same path we take Lovable, Base44, Bolt and Replit builds through.",
    highlights: [
      "Seven production areas",
      "Broken-to-stable visual",
      "Scroll or slider controlled",
      "Mirrors our real rescue checklist",
    ],
    stack: ["Lovable", "Supabase", "React", "Vercel"],
    image: "/media/lab/prototype-to-production.webp",
    imageAlt: "Broken app dashboard with error toasts being repaired",
    tone: "dark",
  },
];

export const labServices: LabService[] = [
  "Vibe Coding",
  "AI Agents",
  "Voice AI",
  "Web & SaaS",
  "Mobile Apps",
  "CRM & Automation",
  "Ecommerce",
  "Fix & Rescue",
  "Games & Servers",
];

export function labSample(slug: string) {
  return labSamples.find((sample) => sample.slug === slug);
}
