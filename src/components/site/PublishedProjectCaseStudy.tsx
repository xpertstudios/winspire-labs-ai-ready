import { BlurWords } from "@/components/fx/BlurWords";
import { ShaderField } from "@/components/fx/ShaderField";
import { Model3D } from "@/components/fx/Model3D";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { FinalCta } from "./FinalCta";
import { Tags } from "./primitives";
import { ProjectScreens } from "./ProjectScreens";
import { ProjectVideo } from "./ProjectVideo";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { portfolioProjects } from "@/data/portfolio";
import {
  projectComparisons,
  publishedProjectDetails,
  type PublishedProjectSlug,
} from "@/data/published-projects";

export function PublishedProjectCaseStudy({ slug }: { slug: PublishedProjectSlug }) {
  const project = portfolioProjects.find((item) => item.slug === slug)!;
  const details = publishedProjectDetails[slug];
  const comparison =
    slug in projectComparisons ? projectComparisons[slug as keyof typeof projectComparisons] : null;
  const next = portfolioProjects.find((item) => item.slug === details.next)!;
  const isBrowserProject = project.device === "browser";
  const galleryScreens =
    project.screenshots ??
    (project.image ? [{ ...project.image, label: "Published homepage" }] : []);
  const useLandscapeScreens = isBrowserProject || !project.screenshots?.length;
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink pt-28 pb-16 text-ink-foreground md:pt-36 md:pb-24">
          <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.4} />
          <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <a
                href="/portfolio"
                className="mono-label inline-flex min-h-11 items-center gap-2 text-ink-muted hover:text-chrome"
              >
                <ArrowLeft size={14} aria-hidden /> Portfolio
              </a>
              <p className="mono-label mt-6 text-chrome">{project.category}</p>
              <h1 className="display-lg mt-4">
                <BlurWords>{project.title}</BlurWords>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
                {project.description}
              </p>
              <Tags items={project.tags} className="text-ink-muted" />
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-ink mt-8"
              >
                Visit Website <ArrowUpRight size={16} aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
            {!project.video && !project.screenshots?.length && project.image ? (
              <div className="relative aspect-[5/4]">
                <Model3D
                  model="laptop"
                  colors={["#2563ff", "#06b6d4", "#ffffff"]}
                  image={project.image.src}
                  label={project.image.alt}
                  className="absolute inset-0"
                />
              </div>
            ) : (
              <div
                data-tilt
                className="group aspect-[5/4] overflow-hidden rounded-xl border border-white/15"
              >
                {project.video ? (
                  <ProjectVideo video={project.video} />
                ) : project.screenshots?.length ? (
                  <ProjectScreens project={project} eager />
                ) : project.image ? (
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    width={1440}
                    height={1000}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015] motion-reduce:transform-none"
                  />
                ) : null}
              </div>
            )}
          </div>
        </section>
        <section className="section-y">
          <div className="container-x grid gap-8 md:grid-cols-[.7fr_1fr]">
            <div>
              <p className="mono-label">01 / Overview</p>
              <h2 className="display-md mt-5 max-w-md">{details.headline}</h2>
            </div>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {details.overview}
            </p>
          </div>
        </section>
        {comparison ? (
          <section className="section-y bg-ink text-ink-foreground">
            <div className="container-x grid gap-10 lg:grid-cols-[minmax(16rem,.55fr)_minmax(0,1.45fr)] lg:items-center">
              <div>
                <p className="mono-label text-chrome">{comparison.eyebrow}</p>
                <h2 className="display-md mt-5 max-w-md">{comparison.title}</h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-muted md:text-base">
                  {comparison.copy}
                </p>
                <p className="mono-label mt-7 text-chrome">Drag, tap or use the arrow keys</p>
              </div>
              <BeforeAfterSlider before={comparison.before} after={comparison.after} />
            </div>
          </section>
        ) : null}
        <section className="section-y bg-surface">
          <div className="container-x">
            <p className="mono-label">{comparison ? "03" : "02"} / Product experience</p>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {details.experience.map((item, index) => (
                <article key={item.title} className="border-t border-border pt-6">
                  <span className="mono-label text-primary">0{index + 1}</span>
                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {item.copy}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section-y">
          <div className="container-x">
            <p className="mono-label">{comparison ? "04" : "03"} / Inside the product</p>
            <h2 className="display-md mt-4">The details, up close.</h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Screens captured from the published project. Select a screen to explore it.
            </p>
            <div
              className={`mt-10 grid gap-8 ${isBrowserProject ? "md:grid-cols-2" : "sm:grid-cols-3"}`}
            >
              {galleryScreens.map((screen) => (
                <figure
                  key={screen.src}
                  className={useLandscapeScreens ? "first:md:col-span-2" : undefined}
                >
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        aria-label={`Enlarge ${screen.label}`}
                        className="group relative block w-full overflow-hidden rounded-xl border border-border bg-surface p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <img
                          src={screen.src}
                          alt={screen.alt}
                          width={useLandscapeScreens ? 1440 : 672}
                          height={useLandscapeScreens ? 1000 : 1500}
                          loading="lazy"
                          className={`mx-auto h-auto w-full rounded-lg shadow-xl transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transform-none ${useLandscapeScreens ? "aspect-[36/25] object-cover object-top" : "max-w-64"}`}
                        />
                        <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-ink text-white">
                          <Maximize2 size={16} aria-hidden />
                        </span>
                      </button>
                    </DialogTrigger>
                    <DialogContent
                      className={`max-h-[92svh] w-[calc(100%-2rem)] overflow-y-auto [&>button]:min-h-11 [&>button]:min-w-11 ${isBrowserProject ? "max-w-6xl" : "max-w-xl"}`}
                    >
                      <DialogTitle className="pr-10">{screen.label}</DialogTitle>
                      <DialogDescription>
                        {project.title} — published project screenshot.
                      </DialogDescription>
                      <img
                        src={screen.src}
                        alt={screen.alt}
                        width={useLandscapeScreens ? 1440 : 672}
                        height={useLandscapeScreens ? 1000 : 1500}
                        className={`mx-auto h-auto w-full rounded-lg ${useLandscapeScreens ? "max-w-5xl" : "max-w-[448px]"}`}
                      />
                    </DialogContent>
                  </Dialog>
                  <figcaption className="mono-label mt-4">{screen.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="section-y border-t border-border">
          <div className="container-x">
            <div className="grid gap-12 md:grid-cols-2">
              <div>
                <p className="mono-label">{comparison ? "05" : "04"} / Visual direction</p>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {details.direction}
                </p>
              </div>
              <div>
                <p className="mono-label">{comparison ? "06" : "05"} / Platform</p>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {details.platform}
                </p>
              </div>
            </div>
            <div className="mt-14 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-base btn-primary"
              >
                Visit Website <ArrowUpRight size={16} aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={next.caseStudyHref}
                className="mono-label inline-flex min-h-11 items-center gap-2 hover:text-primary"
              >
                Next: {next.title}
                <ArrowRight size={15} aria-hidden />
              </a>
            </div>
          </div>
        </section>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
