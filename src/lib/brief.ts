import { services, type Service } from "@/data/services";

export type BriefMode = "Build" | "Fix" | "Automate";

export type Brief = {
  codename: string;
  reference: string;
  idea: string;
  mode: BriefMode;
  service: Service;
  scope: string[];
  stack: string[];
  phases: { name: string; weeks: string }[];
  weeks: [number, number];
  /** Values that match the contact form's options. */
  projectType: string;
  timeline: string;
};

/** Brief handed from the builder to the contact form. */
export type BriefHandoff = { projectType: string; timeline: string; description: string };

export const briefStorageKey = "winspire-brief";
export const briefEvent = "winspire:brief";

const signals: Record<string, string[]> = {
  "games-servers": [
    "game",
    "roblox",
    "minecraft",
    "unity",
    "unreal",
    "godot",
    "multiplayer",
    "server",
    "player",
    "level",
    "tycoon",
    "obby",
    "rpg",
    "shooter",
    "3d",
    "2d",
    "mod",
  ],
  "voice-ai": [
    "voice",
    "call",
    "calls",
    "phone line",
    "receptionist",
    "ivr",
    "booking line",
    "speak",
  ],
  "ai-agents": [
    "agent",
    "chatbot",
    "bot",
    "gpt",
    "claude",
    "llm",
    "ai",
    "assistant",
    "rag",
    "knowledge",
    "support",
    "research",
  ],
  "crm-automation": [
    "crm",
    "automate",
    "automation",
    "zapier",
    "n8n",
    "make.com",
    "workflow",
    "lead",
    "leads",
    "pipeline",
    "hubspot",
    "zoho",
    "sync",
    "follow-up",
    "invoice",
    "email sequence",
  ],
  ecommerce: [
    "shop",
    "store",
    "shopify",
    "ecommerce",
    "e-commerce",
    "checkout",
    "cart",
    "sell",
    "products",
    "woocommerce",
  ],
  "mobile-apps": [
    "mobile",
    "ios",
    "android",
    "iphone",
    "app store",
    "play store",
    "react native",
    "flutter",
    "expo",
  ],
  "fix-rescue": [
    "bug",
    "bugs",
    "broken",
    "slow",
    "fix",
    "rescue",
    "crash",
    "crashes",
    "error",
    "errors",
    "performance",
    "legacy",
    "breaks",
  ],
  "vibe-coding": [
    "lovable",
    "bolt",
    "replit",
    "v0",
    "base44",
    "cursor",
    "vibe",
    "prototype",
    "mvp",
    "no-code",
  ],
  "web-saas": [
    "website",
    "landing",
    "saas",
    "dashboard",
    "portal",
    "platform",
    "subscription",
    "web app",
    "marketplace",
    "booking",
  ],
};

const modeBias: Record<BriefMode, Partial<Record<string, number>>> = {
  Build: { "web-saas": 0.5 },
  Fix: { "fix-rescue": 1.5, "vibe-coding": 0.75 },
  Automate: { "crm-automation": 1, "ai-agents": 0.75, "voice-ai": 0.5 },
};

const baseWeeks: Record<string, [number, number]> = {
  "vibe-coding": [2, 4],
  "ai-agents": [3, 6],
  "voice-ai": [3, 5],
  "web-saas": [4, 8],
  "mobile-apps": [6, 10],
  "crm-automation": [2, 4],
  ecommerce: [4, 8],
  "fix-rescue": [1, 3],
  "games-servers": [6, 12],
};

const phaseNames: Record<BriefMode, string[]> = {
  Build: ["Discover", "Design", "Build", "Launch"],
  Fix: ["Audit", "Stabilise", "Harden", "Hand over"],
  Automate: ["Map", "Connect", "Test", "Monitor"],
};

const phaseShare = [0.15, 0.25, 0.45, 0.15];

const codenames = [
  "Cobalt",
  "Northstar",
  "Halcyon",
  "Vector",
  "Lumen",
  "Atlas",
  "Quartz",
  "Meridian",
  "Signal",
  "Harbor",
  "Orbit",
  "Keystone",
  "Beacon",
  "Summit",
  "Tidewater",
  "Ember",
];

function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

function matches(text: string, word: string) {
  if (word.includes(" ") || word.includes(".") || word.includes("-")) return text.includes(word);
  return new RegExp(`\\b${word}\\b`).test(text);
}

function projectTypeFor(service: Service, text: string) {
  switch (service.slug) {
    case "mobile-apps":
      return "Mobile App";
    case "ai-agents":
    case "voice-ai":
      return "AI Agent";
    case "crm-automation":
      return "Automation";
    case "ecommerce":
      return "Ecommerce";
    case "fix-rescue":
    case "vibe-coding":
      return "Fix Existing Project";
    case "web-saas":
      return /\b(saas|dashboard|platform|subscription|portal|web app)\b/.test(text)
        ? "SaaS"
        : "Website";
    default:
      return "Other";
  }
}

function timelineFor([, high]: [number, number]) {
  if (high <= 4) return "2–4 weeks";
  if (high <= 12) return "1–3 months";
  return "3+ months";
}

/** Deterministic instant brief from a one-line idea (no network, no AI call). */
export function draftBrief(idea: string, mode: BriefMode): Brief {
  const text = idea.toLowerCase();
  let best = services.find((service) => service.mode === mode) ?? services[0]!;
  let bestScore = 0;
  for (const service of services) {
    const hits = (signals[service.slug] ?? []).filter((word) => matches(text, word)).length;
    const score = hits + (hits > 0 ? (modeBias[mode][service.slug] ?? 0) : 0);
    if (score > bestScore) {
      best = service;
      bestScore = score;
    }
  }
  if (bestScore === 0) {
    const fallback = { Build: "web-saas", Fix: "fix-rescue", Automate: "crm-automation" }[mode];
    best = services.find((service) => service.slug === fallback) ?? best;
  }

  // Bigger ideas (more features joined with "and", commas or "with") take longer.
  const features = (text.match(/,| and | with | plus /g) ?? []).length;
  const [low, high] = baseWeeks[best.slug] ?? [3, 6];
  const stretch = Math.min(4, features);
  const weeks: [number, number] = [low + Math.floor(stretch / 2), high + stretch];
  const span = weeks[1];
  const phases = phaseNames[mode].map((name, index) => {
    const share = phaseShare[index] ?? 0.25;
    const length = Math.max(0.5, Math.round(span * share * 2) / 2);
    return { name, weeks: `${length} wk` };
  });

  const seed = hash(`${idea.trim()}|${mode}`);
  return {
    codename: `Project ${codenames[seed % codenames.length]}`,
    reference: `WL-${String(seed % 10000).padStart(4, "0")}`,
    idea: idea.trim(),
    mode,
    service: best,
    scope: best.deliverables.slice(0, 4).map((item) => item.title),
    stack: best.stack.slice(0, 5),
    phases,
    weeks,
    projectType: projectTypeFor(best, text),
    timeline: timelineFor(weeks),
  };
}

export function briefDescription(brief: Brief) {
  return [
    brief.idea,
    "",
    `— Drafted with the Winspire brief builder (${brief.codename}, ${brief.reference}) —`,
    `Service: ${brief.service.name} (${brief.mode})`,
    `Scope: ${brief.scope.join(", ")}`,
    `Suggested stack: ${brief.stack.join(", ")}`,
    `Estimated: ${brief.weeks[0]}–${brief.weeks[1]} weeks`,
  ].join("\n");
}
