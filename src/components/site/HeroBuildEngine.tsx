import { ArrowUpRight, Bot, Braces, Gamepad2, Smartphone } from "lucide-react";

const projects = [
  {
    title: "Fixora",
    label: "Mobile product",
    href: "/work/fixora",
    image: "/media/fixora/home.jpg",
    icon: Smartphone,
    className: "hero-engine-card-fixora",
    imageClassName: "object-cover object-top",
  },
  {
    title: "Video automation",
    label: "AI workflow",
    href: "/work/ai-video-automation",
    image: "/media/ai-video-automation/n8n-workflow.png",
    icon: Braces,
    className: "hero-engine-card-automation",
    imageClassName: "object-cover object-center",
  },
  {
    title: "King's Gambit",
    label: "Interactive 3D",
    href: "/work/medieval-3d-chess",
    image: "/media/medieval-3d-chess/gameplay-banner.jpg",
    icon: Gamepad2,
    className: "hero-engine-card-chess",
    imageClassName: "object-cover object-center",
  },
] as const;

export function HeroBuildEngine() {
  return (
    <div className="hero-engine relative isolate aspect-[4/5] min-h-[32rem] overflow-hidden bg-ink text-white lg:h-[min(67svh,46rem)] lg:aspect-auto">
      <div aria-hidden className="hero-engine-grid absolute inset-0" />
      <div aria-hidden className="hero-engine-glow absolute inset-0" />

      <div className="absolute inset-x-5 top-5 z-20 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[0.5rem] uppercase tracking-[0.16em] text-white/55">
        <span className="flex items-center gap-2">
          <span className="hero-engine-live size-1.5 rounded-full bg-chrome" />
          Xpert build engine
        </span>
        <span>Studio / 01</span>
      </div>

      <svg
        aria-hidden="true"
        className="absolute inset-0 z-[1] h-full w-full"
        viewBox="0 0 600 750"
        preserveAspectRatio="none"
      >
        <path className="hero-engine-path" d="M300 375 C236 310 188 238 132 178" />
        <path className="hero-engine-path" d="M300 375 C368 305 425 236 480 180" />
        <path className="hero-engine-path" d="M300 375 C236 438 190 520 134 575" />
        <path className="hero-engine-path" d="M300 375 C370 444 426 520 482 574" />
      </svg>

      <div className="absolute inset-x-5 top-[4.4rem] bottom-[8.7rem] z-10 grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <a
              key={project.title}
              href={project.href}
              className={`hero-engine-card group relative min-h-0 overflow-hidden rounded-lg border border-white/15 bg-black/55 ${project.className}`}
              style={{ animationDelay: `${index * 3}s` }}
              aria-label={`View ${project.title} case study`}
            >
              <img
                src={project.image}
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-85 motion-reduce:transition-none ${project.imageClassName}`}
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/5"
              />
              <span className="absolute inset-x-3 top-3 flex items-center justify-between">
                <span className="grid size-7 place-items-center rounded-full border border-white/15 bg-black/45 backdrop-blur-md">
                  <Icon aria-hidden className="size-3 text-white/75" />
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 text-white/65 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
              <span className="absolute inset-x-3 bottom-3">
                <span className="block font-mono text-[0.46rem] uppercase tracking-[0.14em] text-chrome">
                  {project.label}
                </span>
                <span className="mt-1 block font-display text-sm font-semibold tracking-[-0.02em] text-white sm:text-base">
                  {project.title}
                </span>
              </span>
            </a>
          );
        })}

        <a
          href="/work/ai-receptionist"
          className="hero-engine-card hero-engine-card-reception group relative min-h-0 overflow-hidden rounded-lg border border-white/15 bg-[#f3f0ea] p-3 text-foreground"
          style={{ animationDelay: "9s" }}
          aria-label="View AI Receptionist case study"
        >
          <div className="flex items-center justify-between border-b border-black/10 pb-2">
            <span className="flex items-center gap-2 font-mono text-[0.45rem] uppercase tracking-[0.12em] text-black/55">
              <Bot aria-hidden className="size-3 text-primary" /> Voice AI
            </span>
            <span className="flex items-center gap-1 text-[0.45rem] text-primary">
              <span className="size-1.5 rounded-full bg-primary" /> Live demo
            </span>
          </div>
          <div className="mt-3 space-y-2 text-[0.52rem] leading-snug sm:text-[0.58rem]">
            <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm bg-primary px-2.5 py-2 text-white">
              Sorry we missed your call. How can we help?
            </div>
            <div className="max-w-[82%] rounded-xl rounded-tl-sm bg-white px-2.5 py-2 shadow-sm">
              Boiler repair tomorrow, please.
            </div>
            <div className="ml-auto flex max-w-[76%] items-center gap-1.5 rounded-xl rounded-tr-sm bg-foreground px-2.5 py-2 text-background">
              <span className="size-1.5 rounded-full bg-chrome" /> Booked · 10:30 AM
            </div>
          </div>
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
            <span>
              <span className="block font-mono text-[0.46rem] uppercase tracking-[0.14em] text-primary">
                Business automation
              </span>
              <span className="mt-1 block font-display text-sm font-semibold tracking-[-0.02em] sm:text-base">
                AI Receptionist
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-3.5 text-foreground/55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>
        </a>
      </div>

      <div className="hero-engine-core pointer-events-none absolute top-1/2 left-1/2 z-20 grid size-[5.25rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/70 shadow-[0_0_45px_rgba(162,102,255,0.4)] backdrop-blur-xl sm:size-24">
        <span
          aria-hidden
          className="hero-engine-core-ring absolute inset-2 rounded-full border border-primary/50"
        />
        <span className="font-display text-[1.35rem] font-semibold tracking-[-0.08em] text-white sm:text-2xl">
          X<span className="text-primary">S</span>
        </span>
      </div>

      <div className="absolute right-5 bottom-5 left-5 z-20 rounded-lg border border-white/15 bg-black/55 p-3 backdrop-blur-xl md:p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[0.48rem] uppercase tracking-[0.14em] text-white/55">
          <span>Product delivery</span>
          <span className="text-chrome">Signal / Live</span>
        </div>
        <ol className="hero-pipeline grid grid-cols-5" aria-label="Delivery stages">
          {["Idea", "Design", "Build", "Automate", "Launch"].map((stage, index) => (
            <li key={stage} className="relative min-w-0 text-center">
              <span
                aria-hidden
                className="hero-pipeline-node mx-auto block size-2 rounded-full border border-white/50 bg-ink"
                style={{ animationDelay: `${index * 0.55}s` }}
              />
              <span className="mt-2 block truncate font-mono text-[0.43rem] uppercase tracking-[0.06em] text-white/65 sm:text-[0.5rem]">
                {stage}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
