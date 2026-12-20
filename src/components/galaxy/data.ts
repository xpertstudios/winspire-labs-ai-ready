import { clientWork, studioWork, workCategories, type WorkItem } from "@/lib/portfolioView";

/** One brand tone per line of work; the planets and their orbit share it. */
export const galaxyTones: Record<string, string> = {
  "Web & SaaS": "#2563ff",
  "AI & Automation": "#06b6d4",
  "Mobile Apps": "#93c5fd",
  "Games & 3D": "#f59e0b",
  Ecommerce: "#f8faff",
};

/** One orbit per line of work, fewest planets on the inside so the busiest orbit has room. */
export const galaxyRings = workCategories
  .map((category) => ({
    category,
    items: [...clientWork, ...studioWork].filter((item) => item.category === category),
  }))
  .filter((ring) => ring.items.length > 0)
  .sort((a, b) => a.items.length - b.items.length);

export type GalaxyPlanet = { item: WorkItem; ringIndex: number; index: number; count: number };

export const galaxyPlanets: GalaxyPlanet[] = galaxyRings.flatMap((ring, ringIndex) =>
  ring.items.map((item, index) => ({ item, ringIndex, index, count: ring.items.length })),
);

/** Orbit radius for a ring, in scene units. */
export const ringRadius = (ringIndex: number) => 3.2 + ringIndex * 1.55;

/** Where a planet starts on its orbit, in radians. */
export const planetAngle = (planet: GalaxyPlanet) =>
  (planet.index / planet.count) * Math.PI * 2 + planet.ringIndex * 0.8;
