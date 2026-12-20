import { labSample } from "@/data/lab";
import { portfolioProjects } from "@/data/portfolio";
import type { Service } from "@/data/services";

export type Shot = { src: string; alt: string };

/** Real screenshots for a service: its playable sample first, then related client work. */
export function serviceShots(service: Service, limit = 3): Shot[] {
  const shots: Shot[] = [];
  const sample = labSample(service.sample);
  if (sample) shots.push({ src: sample.image, alt: sample.imageAlt });
  for (const slug of service.related) {
    const project = portfolioProjects.find((item) => item.slug === slug);
    if (!project) continue;
    const src = project.image?.src ?? project.screenshots?.[0]?.src;
    if (!src || src.endsWith(".webm") || shots.some((shot) => shot.src === src)) continue;
    shots.push({ src, alt: project.image?.alt ?? project.screenshots?.[0]?.alt ?? project.title });
  }
  return shots.slice(0, limit);
}

/** Screenshots of the given Lab samples, in order. */
export function labShots(slugs: string[]): Shot[] {
  return slugs.flatMap((slug) => {
    const sample = labSample(slug);
    return sample ? [{ src: sample.image, alt: sample.imageAlt }] : [];
  });
}
