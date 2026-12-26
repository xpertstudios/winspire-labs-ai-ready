import { labSamples } from "./lab";

export type PortfolioDevice = "browser" | "phone" | "panel";

export type PortfolioProject = {
  slug: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  device: PortfolioDevice;
  year: string;
  featured?: boolean;
  featuredPriority?: number;
  video?: { src: string; poster: string; label: string };
  status?: string;
  /** Internal case-study page */
  caseStudyHref?: string;
  /** External live demo, opens in a new tab */
  liveUrl?: string;
  /** Optional label for the external live link */
  liveLabel?: string;
  image?: {
    src: string;
    alt: string;
  };
  screenshots?: { src: string; alt: string; label: string }[];
  /** Not ready for the live site: shown only in development and on the staging build. */
  draft?: boolean;
};

/** Roblox combat and VFX gameplay clips (real in-game captures). */
const robloxVfxClips = [
  {
    title: "Roblox Sword Combat",
    description:
      "A sword combat moveset with slash effects and ground impact debris, captured in game.",
    label: "Roblox gameplay: sword combat with slash effects and ground debris",
  },
  {
    title: "Roblox Awakening VFX",
    description:
      "A red-aura awakening sequence with a cinematic camera and layered particle effects.",
    label: "Roblox gameplay: red-aura awakening sequence with cinematic camera",
  },
  {
    title: "Roblox Ultimate Ability",
    description:
      "An ultimate ability with a full-screen impact sequence, light beams and an on-screen move title.",
    label: "Roblox gameplay: ultimate ability with full-screen impact and light beams",
  },
  {
    title: "Roblox Battlegrounds Moveset",
    description:
      "A battlegrounds-style moveset demo with in-game dialogue, ability effects and a mobile-ready HUD.",
    label: "Roblox gameplay: battlegrounds moveset demo with ability effects and mobile HUD",
  },
  {
    title: "Roblox Destruction VFX",
    description:
      "A ground-shattering attack that tears up rock terrain, with debris and impact effects.",
    label: "Roblox gameplay: ground-shattering attack breaking up rock terrain",
  },
];

/**
 * Add new portfolio work here. Every entry automatically appears on /portfolio.
 * Set `featured: true` to also show it in the homepage Work section.
 * For a real screenshot, import the image above and add `image: { src, alt }`.
 * Without an image, the project uses the matching branded device frame.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "pandgroup-website-redesign",
    category: "Web & SaaS",
    title: "PandGroup — Energy Consultancy Redesign",
    description:
      "A complete website redesign that transforms PandGroup's legacy energy-consultancy site into a modern, structured and responsive client experience.",
    tags: ["Website Redesign", "UX/UI Design", "Responsive Development"],
    device: "browser",
    year: "2026",
    caseStudyHref: "/work/pandgroup-website-redesign",
    liveUrl: "https://pandgroup-redesign.vercel.app/",
    liveLabel: "View Redesign",
    screenshots: [
      {
        src: "/media/pandgroup-redesign/after-pandgroup.webp",
        alt: "Redesigned PandGroup homepage with clear navigation, an energy-consultancy value proposition and a structured hero layout",
        label: "Redesigned homepage",
      },
      {
        src: "/media/pandgroup-redesign/before-pandgroup.webp",
        alt: "Legacy PandGroup homepage with a dark header, search control and a dense text-led hero",
        label: "Original homepage",
      },
    ],
  },
  {
    slug: "summit-solar-commons",
    category: "Web & SaaS",
    title: "Summit Solar Commons",
    description:
      "An investor-facing digital experience presenting Pandgroup's integrated Red Hook vision for food, community infrastructure and clean energy.",
    tags: ["Investor Website", "Clean Energy", "Interactive Data"],
    device: "browser",
    year: "2026",
    featured: true,
    caseStudyHref: "/work/summit-solar-commons",
    liveUrl: "https://summitsolarcommons.com/",
    liveLabel: "Visit Website",
    screenshots: [
      {
        src: "/media/summit-solar-commons/home.jpg",
        alt: "Summit Solar Commons homepage presenting the Red Hook clean-energy investment concept",
        label: "Investor-facing homepage",
      },
      {
        src: "/media/summit-solar-commons/energy-strategy.jpg",
        alt: "Summit Solar Commons integrated energy strategy with interconnection information and value streams",
        label: "Integrated energy strategy",
      },
      {
        src: "/media/summit-solar-commons/investment-case.jpg",
        alt: "Summit Solar Commons preliminary investment case with selectable scenarios and clearly labeled assumptions",
        label: "Investment case",
      },
    ],
  },
  {
    slug: "pandestate",
    category: "Web & SaaS",
    title: "Sunset Camp — Pandgroup Hospitality",
    description:
      "A nature-led hospitality website for Pandgroup, presenting Sunset Camp's Catskills stay, sustainable amenities and direct booking journey.",
    tags: ["Hospitality Website", "Responsive Design", "Booking Journey"],
    device: "browser",
    year: "2026",
    featured: true,
    caseStudyHref: "/work/pandestate",
    liveUrl: "https://www.pandestate.com/",
    liveLabel: "Visit Website",
    screenshots: [
      {
        src: "/media/pandestate/home.jpg",
        alt: "Sunset Camp homepage with Catskills landscape, eco-friendly camping headline and booking calls to action",
        label: "Nature-led homepage",
      },
      {
        src: "/media/pandestate/stay.jpg",
        alt: "Sunset Camp accommodations page describing the luxury tent experience with real property photography",
        label: "Stay experience",
      },
      {
        src: "/media/pandestate/sustainability.jpg",
        alt: "Sunset Camp sustainability page with a forest hero and carbon-free hospitality message",
        label: "Sustainability story",
      },
    ],
  },
  {
    slug: "inspire24",
    category: "Web & SaaS",
    title: "INSPIRE²⁴ — Daily Planner",
    description:
      "A focused daily planning app bringing a 24-hour schedule, upcoming activities and progress tracking into one mobile-first experience.",
    tags: ["Lovable", "Daily Planning", "Progress Tracking"],
    device: "phone",
    year: "2026",
    featured: true,
    caseStudyHref: "/work/inspire24",
    liveUrl: "https://inspire24.lovable.app/home",
    liveLabel: "Visit Website",
    screenshots: [
      {
        src: "/media/inspire24/home.jpg",
        alt: "INSPIRE24 daily dashboard with planned hours, activity progress and a 24-hour timeline",
        label: "Today at a glance",
      },
      {
        src: "/media/inspire24/planner.jpg",
        alt: "INSPIRE24 planner showing scheduled activities and their completion statuses",
        label: "The 24-hour planner",
      },
      {
        src: "/media/inspire24/progress.jpg",
        alt: "INSPIRE24 progress screen showing daily activity completion",
        label: "Progress overview",
      },
    ],
  },
  {
    slug: "marketwise",
    category: "Web & SaaS",
    title: "MarketWise — Community Price Discovery",
    description:
      "A community platform for exploring member-reported prices, local market discussions, resale finds and trading conversations.",
    tags: ["Base44", "Community Platform", "Price Discovery"],
    device: "phone",
    year: "2026",
    featured: true,
    caseStudyHref: "/work/marketwise",
    liveUrl: "https://my-market-wise-hub.base44.app",
    liveLabel: "Visit Website",
    screenshots: [
      {
        src: "/media/marketwise/home.jpg",
        alt: "MarketWise community homepage with trending discussions and member-reported prices",
        label: "Community discovery",
      },
      {
        src: "/media/marketwise/prices.jpg",
        alt: "MarketWise price reports page showing products, locations and reported prices",
        label: "Price reports",
      },
      {
        src: "/media/marketwise/discussion.jpg",
        alt: "MarketWise discussion about used camera pricing with community replies",
        label: "A closer conversation",
      },
    ],
  },
  {
    slug: "rockys-hot-honey",
    category: "Ecommerce",
    title: "Rocky's Hot Honey",
    description:
      "A character-led ecommerce experience for a small-batch hot-honey brand, combining bold product storytelling, playful illustration and a direct purchase journey.",
    tags: ["Ecommerce", "Product Storytelling", "Brand Experience"],
    device: "browser",
    year: "2026",
    featured: true,
    caseStudyHref: "/work/rockys-hot-honey",
    liveUrl: "https://rockyshothoney.com/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/rockys-hot-honey.jpg",
      alt: "Rocky's Hot Honey ecommerce homepage with a hot-honey bottle, illustrated peppers and product messaging",
    },
  },
  {
    slug: "qc-advanced",
    category: "Web & SaaS",
    title: "QC Advanced — Restaurant Quality Platform",
    description:
      "A restaurant quality-control platform presentation for managing operational checklists, business actions and service standards from one digital experience.",
    tags: ["SaaS Platform", "Restaurant Operations", "Quality Control"],
    device: "browser",
    year: "2026",
    featured: true,
    caseStudyHref: "/work/qc-advanced",
    liveUrl: "https://qc-advanced.vercel.app/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/qc-advanced.jpg",
      alt: "QC Advanced restaurant quality-control homepage with checklist and dashboard product screens",
    },
  },
  {
    slug: "xrp-aggregator",
    category: "Web & SaaS",
    title: "XRPScanTrade — XRP Aggregator",
    description:
      "A dark, market-focused XRP information experience that brings exchange discovery, ecosystem education and frequently asked questions into one interface.",
    tags: ["Crypto Information", "Exchange Discovery", "Responsive Web"],
    device: "browser",
    year: "2026",
    caseStudyHref: "/work/xrp-aggregator",
    liveUrl: "https://xrp-aggregator.vercel.app/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/xrp-aggregator.jpg",
      alt: "XRPScanTrade homepage presenting XRP exchange information in a dark market-focused interface",
    },
  },
  {
    slug: "kiss-agency",
    featured: true,
    featuredPriority: 0,
    video: {
      src: "/media/client-portfolio/kiss-agency.webm",
      poster: "/media/client-portfolio/kiss-agency.jpg",
      label:
        "Kiss Agency website walkthrough: animated cube, split-screen typography and scrolling interaction",
    },
    category: "Web & SaaS",
    title: "Kiss Agency — Digital Experience",
    description:
      "An experimental digital-agency website presenting design, development, marketing and AI services through an interactive split-screen identity.",
    tags: ["Agency Website", "Interactive Design", "Service Marketing"],
    device: "browser",
    year: "2026",
    caseStudyHref: "/work/kiss-agency",
    liveUrl: "https://kiss-agency.netlify.app/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/kiss-agency.jpg",
      alt: "Kiss Agency homepage with a split black-and-white interactive digital-services presentation",
    },
  },
  {
    slug: "ergsec-energy-security-token",
    category: "Web & SaaS",
    title: "ERGSEC — Energy Security Token",
    description:
      "A token-concept landing page presenting a renewable-energy investment narrative, project benefits, tokenomics and roadmap content.",
    tags: ["Concept Website", "Renewable Energy", "Tokenomics"],
    device: "browser",
    year: "2026",
    caseStudyHref: "/work/ergsec-energy-security-token",
    liveUrl: "https://security-token-two.vercel.app/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/security-token.jpg",
      alt: "ERGSEC energy security token concept landing page with black and green visual styling",
    },
  },
  {
    slug: "funded-base",
    category: "Web & SaaS",
    title: "FundedBase — Trading Funding Platform",
    description:
      "A trading-funding platform website presenting evaluation paths, account options, payout methods and trader-focused onboarding.",
    tags: ["Fintech Website", "Trading Experience", "Conversion Design"],
    device: "browser",
    year: "2026",
    caseStudyHref: "/work/funded-base",
    liveUrl: "https://funded-base.vercel.app/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/funded-base.jpg",
      alt: "FundedBase homepage with trading-funding messaging, account calls to action and market ticker",
    },
  },
  {
    slug: "2dot4-diamonds",
    category: "Web & SaaS",
    title: "2DOT4 Diamonds — Lab-Grown Diamond Technology",
    description:
      "A refined corporate experience for a lab-grown diamond company, presenting its technology, production journey, applications and careers.",
    tags: ["Corporate Website", "Deep Tech", "Editorial Design"],
    device: "browser",
    year: "2026",
    caseStudyHref: "/work/2dot4-diamonds",
    liveUrl: "https://2dot4.netlify.app/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/2dot4-diamonds.jpg",
      alt: "2DOT4 Diamonds corporate homepage showing a lab-grown diamond inspection and technology navigation",
    },
  },
  {
    slug: "5iv-fitness",
    category: "Mobile Apps",
    title: "5IV — Personalized Fitness",
    description:
      "A fitness-app product website showcasing personalized workout creation, exercise discovery, training styles and progress-focused mobile experiences.",
    tags: ["Fitness App", "Product Website", "Mobile Experience"],
    device: "phone",
    year: "2026",
    caseStudyHref: "/work/5iv-fitness",
    liveUrl: "https://iv-project-59c93.web.app/",
    liveLabel: "Visit Website",
    image: {
      src: "/media/client-portfolio/5iv-fitness.jpg",
      alt: "5IV fitness product website with a personalized workout mobile interface and app-store links",
    },
  },
  {
    slug: "ai-receptionist",
    category: "AI & Automation",
    title: "AI Receptionist & Missed-Call Recovery",
    description:
      "An AI-powered customer communication system designed to recover missed calls, respond to inquiries, qualify leads, manage appointments and support customer follow-up.",
    tags: ["Vapi", "Twilio", "n8n"],
    device: "panel",
    year: "2026",
    featured: true,
    status: "Interactive Prototype",
    caseStudyHref: "/work/ai-receptionist",
  },
  {
    slug: "ai-video-automation",
    category: "AI & Automation",
    title: "AI Video Production & YouTube Automation",
    description:
      "An automated video production pipeline connecting AI storytelling, scene-based generation, editing, production tracking and YouTube publishing.",
    tags: ["n8n", "OpenAI", "Veo 3 Fast", "fal.ai"],
    device: "browser",
    year: "2026",
    featured: true,
    status: "Prototype",
    caseStudyHref: "/work/ai-video-automation",
    image: {
      src: "/media/ai-video-automation/n8n-workflow.png",
      alt: "n8n workflow canvas for an AI video production and YouTube publishing prototype",
    },
  },
  {
    slug: "instagram-comment-dm-automation",
    category: "AI & Automation",
    title: "Instagram Comment-to-DM Automation",
    description:
      "A keyword-triggered Instagram workflow designed to match comments with configured responses and send an eligible private reply.",
    tags: ["n8n", "Instagram API", "Google Sheets"],
    device: "browser",
    year: "2026",
    featured: true,
    status: "Prototype",
    caseStudyHref: "/work/instagram-comment-dm-automation",
    image: {
      src: "/media/instagram-comment-dm-automation/n8n-workflow.png",
      alt: "n8n workflow for matching Instagram comments to Google Sheets configurations and preparing direct messages",
    },
  },
  {
    slug: "fixora",
    category: "Mobile Apps",
    title: "Fixora — Home Services Booking App",
    description:
      "A modern home services booking experience that helps users discover services, select appointments, and manage their bookings through a clean, mobile-first interface.",
    tags: ["Base44", "Responsive Web UI", "App Prototyping"],
    device: "phone",
    year: "2026",
    featured: true,
    status: "Interactive Prototype",
    caseStudyHref: "/work/fixora",
    liveUrl: "https://fixorahealth.base44.app/",
  },
  {
    slug: "medieval-3d-chess",
    category: "Games & 3D",
    title: "Medieval 3D Chess",
    description:
      "A medieval-themed 3D chess experience combining classic strategy with an immersive visual presentation.",
    tags: ["Rork", "React", "Three.js"],
    device: "browser",
    year: "2026",
    featured: true,
    status: "3D Game Development / Interactive Experience",
    caseStudyHref: "/work/medieval-3d-chess",
    liveUrl: "https://medieval-3d-chess.rork.app/",
    liveLabel: "Play Game",
    image: {
      src: "/media/medieval-3d-chess/gameplay-board.jpg",
      alt: "Medieval 3D Chess gameplay showing the complete marble board with the Ivory Kingdom and Sun Empire armies",
    },
  },
  ...robloxVfxClips.map((clip, index): PortfolioProject => ({
    slug: `roblox-combat-vfx-${index + 1}`,
    category: "Games & 3D",
    title: clip.title,
    description: clip.description,
    tags: ["Roblox", "Luau", "Combat VFX"],
    device: "panel",
    year: "2026",
    status: "Roblox Combat & VFX",
    video: {
      src: `/media/roblox-vfx/clip-${index + 1}.mp4`,
      poster: `/media/roblox-vfx/clip-${index + 1}.jpg`,
      label: clip.label,
    },
    image: { src: `/media/roblox-vfx/clip-${index + 1}.jpg`, alt: clip.label },
  })),
];

/** Playable studio samples from the Lab, listed after client work and clearly labelled. */
export const studioSampleProjects: PortfolioProject[] = labSamples.map((sample) => ({
  slug: `lab-${sample.slug}`,
  category: sample.category,
  title: sample.title,
  description: sample.description,
  tags: [sample.service, ...sample.stack.slice(0, 2)],
  device: "browser",
  year: "2026",
  status: "Studio sample · Playable",
  caseStudyHref: `/lab/${sample.slug}`,
  image: { src: sample.image, alt: sample.imageAlt },
}));

portfolioProjects.push(...studioSampleProjects);

/**
 * The studio's own games and builds. They are not client work, so they stay out of the client
 * lists and counts, carry a "Studio build" badge and open their gameplay footage.
 *
 * Drafts wait on their real gameplay capture. They sit inside the `__STAGING_BUILD__` branch so
 * they show in development and on the staging build only, and the live build drops them entirely.
 * When the capture arrives: cut the card clip into /media/previews/<slug>.mp4 (+ .webp), add the
 * slug to `previewSlugs` in src/lib/portfolioView.ts, set `video` to the full capture, remove
 * `draft` and move the entry out of the branch.
 */
export const studioBuilds: PortfolioProject[] = [
  {
    slug: "glitchbreak-arena",
    category: "Games & 3D",
    title: "Glitchbreak Arena — Roblox Wave-Survival Game",
    description:
      "An original Roblox sword-combat game: fight off waves of glitches with a three-hit blade combo and face a Core boss every fifth wave. Between waves, players spend Bits on upgrades, and the server owns combat, enemies and saved stats. Written in Luau with Rojo. The footage is real Roblox Studio gameplay by a scripted test player; for the boss fight its health was raised to 5000, as the HUD and a caption show.",
    tags: ["Roblox", "Luau", "Rojo"],
    device: "panel",
    year: "2026",
    status: "Studio build · Roblox game",
    video: {
      src: "/media/glitchbreak-arena/gameplay.mp4",
      poster: "/media/glitchbreak-arena/core-boss.jpg",
      label:
        "Glitchbreak Arena gameplay: wave 1, then the wave-5 Core boss, recorded in Roblox Studio",
    },
    image: {
      src: "/media/glitchbreak-arena/core-boss.jpg",
      alt: "A sword-wielding player facing the glowing gold Core boss in a neon circuit arena",
    },
  },
  // Base44 sample apps, published on Base44 with real clips; copy approved by the owner.
  {
    slug: "ai-quote-builder",
    category: "AI & Automation",
    title: "AI Quote Builder — Itemised Quotes from Plain Words",
    description:
      "A tradesperson describes a job in plain words and AI drafts an itemised quote, priced only from the business's own rates and rate card. Lines stay editable with live totals, and the client approves by typing their name or declines with a reason from a private link. Built on Base44 with a fictional electrician's demo data.",
    tags: ["Base44", "AI drafting", "Client approvals"],
    device: "browser",
    year: "2026",
    status: "Studio build · Base44 app",
    liveUrl: "https://ai-quote-builder-66a5fb27.base44.app",
    liveLabel: "Open the app",
  },
  {
    slug: "lead-desk",
    category: "Web & SaaS",
    title: "Lead Desk — Mini CRM with AI Lead Scoring",
    description:
      "Enquiries from a public form land on a drag-and-drop pipeline. AI scores each lead's fit and urgency with a one-line reason and drafts a short, personal first reply, both editable before anything is saved. A Today view lists follow-ups due, and reports show leads by source and conversion by stage.",
    tags: ["Base44", "Pipeline board", "AI lead scoring"],
    device: "browser",
    year: "2026",
    status: "Studio build · Base44 app",
    liveUrl: "https://lead-desk-e713fbcf.base44.app",
    liveLabel: "Open the app",
  },
  {
    slug: "melvane",
    category: "Web & SaaS",
    title: "Melvane — Scroll-Driven 3D Website",
    description:
      "A concept website for a fictional raw-honey brand, told in one long scroll. A single cloud of particles reshapes into a helix, a honeybee and a honey dipper as you go, and ends as a solid, lit jar of honey. Built with Three.js and GSAP, with lighter versions for phones and a still version for visitors who prefer reduced motion. The brand, its products and its figures are invented.",
    tags: ["Three.js", "GSAP", "TypeScript"],
    device: "browser",
    year: "2026",
    status: "Studio build · Concept website",
    liveUrl: "https://scroll-worlds.vercel.app",
    liveLabel: "Open the site",
  },
  ...(import.meta.env.DEV || __STAGING_BUILD__
    ? [
        {
          slug: "relay-rush",
          category: "Games & 3D",
          title: "Relay Rush — Minecraft Server Minigame",
          description:
            "An original Minecraft minigame: capture relays on an arena floating in the void while glitch mobs swarm the pads. Built as a Paper server plugin for Java Edition, it builds its own arena and runs five-minute rounds with three ability cores, a mini-boss called Kernel Panic, live scoreboards and lifetime stats. 82 automated tests cover the rules, and two bots played full rounds on a test server.",
          tags: ["Minecraft Java Edition", "Paper plugin", "Java 21"],
          device: "panel" as const,
          year: "2026",
          status: "Studio build · Minecraft server plugin",
          draft: true,
        },
      ]
    : []),
];

export const portfolioCategories = [
  "All",
  "Web & SaaS",
  "AI & Automation",
  "Mobile Apps",
  "Games & 3D",
  "Ecommerce",
];
