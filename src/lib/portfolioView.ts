import { portfolioProjects, studioBuilds, type PortfolioProject } from "@/data/portfolio";

/** What a visitor gets when they open an item; drives the badge and the action wording. */
export type WorkKind =
  "Case study" | "Live site" | "Prototype" | "Playable demo" | "Gameplay" | "Studio build";

export type WorkItem = {
  slug: string;
  /** Full title, e.g. "PandGroup — Energy Consultancy Redesign". */
  title: string;
  /** Short name, the part before the dash, e.g. "PandGroup". */
  name: string;
  category: string;
  year: string;
  kind: WorkKind;
  /** Where the card goes. A studio build has none: it opens its gameplay footage instead. */
  href: string | undefined;
  external: boolean;
  /** The public site, when there is one. */
  liveUrl: string | undefined;
  image: string | undefined;
  alt: string;
  summary: string;
  tags: string[];
  /** A short silent clip of the work, looped on the card. */
  preview: { src: string; poster: string } | undefined;
  /** What the full-screen player shows: a longer walkthrough when there is one, else the clip. */
  fullVideo: string | undefined;
  /** Waiting on its real footage; only on the staging build and in development. */
  draft: boolean;
  /** What the card's main action says, e.g. "Visit the live site" or "Open the app". */
  action: string;
  /** The one-word cursor label for that action. */
  cursor: string;
};

/**
 * Work that has a recorded clip in /media/previews/<slug>.mp4 (with a matching .webp still).
 * Clips are real footage: scroll-throughs of the shipped screens and recordings of the Lab demos.
 */
const previewSlugs = new Set([
  "pandgroup-website-redesign",
  "summit-solar-commons",
  "pandestate",
  "inspire24",
  "marketwise",
  "rockys-hot-honey",
  "qc-advanced",
  "xrp-aggregator",
  "kiss-agency",
  "ergsec-energy-security-token",
  "funded-base",
  "2dot4-diamonds",
  "5iv-fitness",
  "ai-receptionist",
  "ai-video-automation",
  "instagram-comment-dm-automation",
  "fixora",
  "medieval-3d-chess",
  "roblox-combat-vfx-1",
  "roblox-combat-vfx-2",
  "roblox-combat-vfx-3",
  "roblox-combat-vfx-4",
  "roblox-combat-vfx-5",
  "lab-product-configurator",
  "lab-voxel-builder",
  "lab-project-galaxy",
  "lab-orbit-patch",
  "lab-economy-tuner",
  "lab-gravity-well",
  "lab-shard-siege",
  "lab-pulse-dash",
  "lab-research-agent",
  "lab-voice-receptionist",
  "lab-saas-dashboard",
  "lab-habit-app",
  "lab-pipeline-autopilot",
  "lab-performance-rescue",
  "lab-prototype-to-production",
  "glitchbreak-arena",
  "ai-quote-builder",
  "lead-desk",
  "melvane",
]);

const fallbackImages: Record<string, string> = {
  fixora: "/media/fixora/home.jpg",
};

/** The action wording that matches what opens. */
export const actionLabel: Record<WorkKind, string> = {
  "Case study": "Read the case study",
  "Live site": "Visit the live site",
  Prototype: "Try the prototype",
  "Playable demo": "Play the demo",
  Gameplay: "Watch the gameplay",
  "Studio build": "Watch the gameplay",
};

/** One-word cursor labels, matching the actions above. */
export const cursorLabel: Record<WorkKind, string> = {
  "Case study": "Read",
  "Live site": "Visit",
  Prototype: "Try",
  "Playable demo": "Play",
  Gameplay: "Watch",
  "Studio build": "Watch",
};

function kindOf(project: PortfolioProject, studio: boolean): WorkKind {
  if (studio) return "Studio build";
  if (project.slug.startsWith("lab-")) return "Playable demo";
  if (/prototype/i.test(project.status ?? "")) return "Prototype";
  if (project.caseStudyHref) return "Case study";
  // Footage-only work (no case study or live link) opens its video.
  if (!project.liveUrl && project.video) return "Gameplay";
  return "Live site";
}

function firstSentence(text: string, max = 140) {
  const sentence = text.split(/(?<=[.!?])\s/)[0] ?? text;
  return sentence.length > max ? `${sentence.slice(0, max - 1).trimEnd()}…` : sentence;
}

function toItem(project: PortfolioProject, studio = false): WorkItem {
  const kind = kindOf(project, studio);
  const external = !project.caseStudyHref && Boolean(project.liveUrl);
  // A studio build with a published app links out to it; one without opens its footage.
  const opensApp = studio && Boolean(project.liveUrl);
  const preview = previewSlugs.has(project.slug)
    ? {
        src: `/media/previews/${project.slug}.mp4`,
        poster: `/media/previews/${project.slug}.webp`,
      }
    : undefined;
  return {
    slug: project.slug,
    title: project.title,
    name: project.title.split(" — ")[0]!.trim(),
    category: project.category,
    year: project.year,
    kind,
    href: studio
      ? project.liveUrl
      : (project.caseStudyHref ?? project.liveUrl ?? project.video?.src ?? "/portfolio"),
    external,
    liveUrl: project.liveUrl,
    image:
      project.image?.src ??
      project.screenshots?.[0]?.src ??
      project.video?.poster ??
      fallbackImages[project.slug] ??
      preview?.poster,
    alt: project.image?.alt ?? project.screenshots?.[0]?.alt ?? `${project.title} preview`,
    summary: firstSentence(project.description),
    tags: project.tags.slice(0, 3),
    preview,
    fullVideo: project.video?.src ?? preview?.src,
    draft: project.draft === true,
    action: opensApp ? (project.liveLabel ?? "Open the app") : actionLabel[kind],
    cursor: opensApp ? "Open" : cursorLabel[kind],
  };
}

/** Client work (no Lab demos), in the order of the portfolio data. */
export const clientWork: WorkItem[] = portfolioProjects
  .filter((project) => !project.slug.startsWith("lab-"))
  .map((project) => toItem(project));

/** Lab demos as work items. */
export const labWork: WorkItem[] = portfolioProjects
  .filter((project) => project.slug.startsWith("lab-"))
  .map((project) => toItem(project));

/** The studio's own builds. Never counted as client work. */
export const studioWork: WorkItem[] = studioBuilds.map((project) => toItem(project, true));

export const allWork: WorkItem[] = [...clientWork, ...labWork];

export function workBySlug(slug: string) {
  return (
    allWork.find((item) => item.slug === slug) ?? studioWork.find((item) => item.slug === slug)
  );
}

/** Picks work (client, Lab or studio builds) by slug, in order, skipping any that no longer exist. */
export function pickWork(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const item = workBySlug(slug);
    return item ? [item] : [];
  });
}

/** The categories used across the portfolio, in a fixed order. */
export const workCategories = [
  "Web & SaaS",
  "AI & Automation",
  "Mobile Apps",
  "Games & 3D",
  "Ecommerce",
] as const;

/** Honest counts for stat strips: every number is counted from the data above. */
export const workCounts = {
  shipped: clientWork.filter((item) => item.kind !== "Prototype").length,
  caseStudies: clientWork.filter((item) => item.kind === "Case study").length,
  liveSites: clientWork.filter((item) => item.kind !== "Prototype" && Boolean(item.liveUrl)).length,
  prototypes: clientWork.filter((item) => item.kind === "Prototype").length,
  demos: labWork.length,
  categories: workCategories.filter((category) =>
    clientWork.some((item) => item.category === category),
  ).length,
};
