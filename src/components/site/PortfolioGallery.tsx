import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolioCategories, portfolioProjects } from "@/data/portfolio";
import { PortfolioFrame } from "./PortfolioFrame";
import { Tags } from "./primitives";
import { ProjectLinks } from "./Work";

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const visibleProjects =
    activeCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === activeCategory);

  return (
    <>
      <div role="group" className="flex flex-wrap gap-2" aria-label="Filter portfolio projects">
        {portfolioCategories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`chip min-h-9 px-4 transition-colors ${
              activeCategory === category
                ? "border-ink bg-ink text-ink-foreground"
                : "text-muted-foreground hover:border-primary hover:text-foreground"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <ul className="mt-10 flex flex-col gap-6 md:gap-8">
        {visibleProjects.map((project, index) => (
          <li
            id={project.slug}
            key={project.slug}
            className={`portfolio-editorial-card card-surface group grid scroll-mt-24 overflow-hidden lg:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)] ${index % 2 === 1 ? "lg:[&>figure]:order-2" : ""}`}
          >
            <figure className="min-h-64 overflow-hidden lg:min-h-[30rem]">
              <PortfolioFrame project={project} />
            </figure>
            <div className="flex flex-col justify-between p-6 md:p-9 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="mono-label text-primary">
                  CASE {(index + 1).toString().padStart(2, "0")}
                </span>
                <span className="mono-label flex items-center gap-2 text-muted-foreground">
                  {project.category} / {project.year}
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-colors group-hover:text-primary"
                  />
                </span>
              </div>
              <div className="mt-16 lg:mt-auto">
                {project.status ? (
                  <p className="mono-label mb-3 text-primary">{project.status}</p>
                ) : null}
                <h3 className="display-md">{project.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {project.description}
                </p>
                <Tags items={project.tags} />
                {project.caseStudyHref || project.liveUrl ? (
                  <ProjectLinks project={project} />
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p className="mono-label mt-8 text-center">
        {visibleProjects.length.toString().padStart(2, "0")} project frames
      </p>
    </>
  );
}
