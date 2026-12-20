import type { PortfolioProject } from "@/data/portfolio";

export function ProjectScreens({
  project,
  eager = false,
}: {
  project: PortfolioProject;
  eager?: boolean;
}) {
  if (project.device === "browser" && project.screenshots?.length) {
    const screen = project.screenshots[0]!;
    return (
      <div className="relative isolate h-full overflow-hidden bg-ink">
        <span aria-hidden className="grid-faint absolute inset-0 text-white opacity-20" />
        <span
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,#9d66d94d,transparent_70%)]"
        />
        <div className="absolute inset-5 flex items-center justify-center md:inset-8">
          <div className="relative w-full overflow-hidden rounded-xl border border-white/20 bg-[#f7f5f2] shadow-2xl transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transform-none">
            <div
              aria-hidden
              className="flex h-7 items-center gap-1.5 border-b border-black/10 bg-white/90 px-3"
            >
              <span className="size-1.5 rounded-full bg-[#ff7b72]" />
              <span className="size-1.5 rounded-full bg-[#f7c843]" />
              <span className="size-1.5 rounded-full bg-[#56d364]" />
            </div>
            <img
              src={screen.src}
              alt={screen.alt}
              width={1440}
              height={1000}
              loading={eager ? "eager" : "lazy"}
              className="aspect-[36/25] h-auto w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative isolate h-full overflow-hidden bg-ink">
      <span aria-hidden className="grid-faint absolute inset-0 text-white opacity-20" />
      <span
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,#9d66d94d,transparent_70%)]"
      />
      <div className="absolute inset-6 flex items-center justify-center gap-5 md:inset-8 md:gap-7">
        {project.screenshots?.slice(0, 2).map((screen, index) => (
          <div
            key={screen.src}
            className={`relative aspect-[448/1000] h-full max-w-[44%] overflow-hidden rounded-xl border border-white/20 shadow-2xl transition-transform duration-500 group-hover:rotate-0 motion-reduce:transform-none ${index === 0 ? "-rotate-3" : "translate-y-3 rotate-3"}`}
          >
            <img
              src={screen.src}
              alt={screen.alt}
              width={672}
              height={1500}
              loading={eager ? "eager" : "lazy"}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
