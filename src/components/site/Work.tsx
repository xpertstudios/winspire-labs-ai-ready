import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Section, SectionIndex, Tags } from "./primitives";
import { portfolioProjects, type PortfolioProject } from "@/data/portfolio";
import { PortfolioFrame } from "./PortfolioFrame";

export function ProjectLinks({ project }: { project: PortfolioProject }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
      {project.caseStudyHref || !project.liveUrl ? (
        <a
          href={project.caseStudyHref ?? `/portfolio#${project.slug}`}
          className="group/link mono-label inline-flex min-h-11 items-center gap-2 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
        >
          View project
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform group-hover/link:translate-x-1 motion-reduce:transition-none"
          />
        </a>
      ) : null}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mono-label inline-flex min-h-11 items-center gap-2 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
        >
          {project.liveLabel ?? "Live demo"} <ArrowUpRight aria-hidden className="size-3.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : null}
    </div>
  );
}

export function Work() {
  const featuredProjects = portfolioProjects
    .filter((project) => project.featured && project.featuredPriority !== 0)
    .sort((a, b) => (a.featuredPriority ?? 100) - (b.featuredPriority ?? 100));

  return (
    <Section id="work">
      <SectionIndex index="04" label="WORK" />

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end md:mt-14">
        <h2 className="display-lg text-balance">
          Selected
          <br />
          project types.
        </h2>
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          Product interfaces, mobile experiences and connected systems presented through the work
          they are designed to do.
        </p>
      </div>

      <ul className="mt-12 flex flex-col gap-4 md:mt-16">
        {featuredProjects.map((p, i) => {
          const primaryHref = p.caseStudyHref ?? p.liveUrl ?? `/portfolio#${p.slug}`;
          const primaryIsExternal = !p.caseStudyHref && Boolean(p.liveUrl);

          return (
            <li
              key={p.title}
              data-parallax="-10"
              className={`card-surface group grid overflow-hidden lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>figure]:order-first" : ""
              }`}
            >
              <div className="flex flex-col justify-between gap-8 p-7 md:p-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="chip text-muted-foreground">{p.category}</span>
                  <a
                    href={primaryHref}
                    target={primaryIsExternal ? "_blank" : undefined}
                    rel={primaryIsExternal ? "noopener noreferrer" : undefined}
                    aria-label={`View ${p.title} project${primaryIsExternal ? " (opens in a new tab)" : ""}`}
                    className="grid min-h-11 min-w-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ArrowUpRight aria-hidden className="size-5" />
                  </a>
                </div>
                <div>
                  {p.status ? <p className="mono-label mb-3 text-primary">{p.status}</p> : null}
                  <h3 className="display-md">{p.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                    {p.description}
                  </p>
                  <Tags items={p.tags} />
                  <ProjectLinks project={p} />
                </div>
              </div>
              <figure className="min-h-56 lg:min-h-72">
                <PortfolioFrame project={p} />
              </figure>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex justify-center md:mt-14">
        <a href="/portfolio" className="btn-base btn-outline">
          View Full Portfolio
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </Section>
  );
}

export function FeaturedProjectSpotlight() {
  const project = portfolioProjects.find((item) => item.featuredPriority === 0);
  if (!project) return null;
  return (
    <section aria-labelledby="featured-project-title" className="container-x py-12 md:py-20">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="mono-label text-primary">Featured client project / In motion</p>
        <span className="mono-label text-muted-foreground">{project.category}</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-black">
        <PortfolioFrame project={project} />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 id="featured-project-title" className="display-md">
            {project.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {project.description}
          </p>
        </div>
        <ProjectLinks project={project} />
      </div>
    </section>
  );
}
