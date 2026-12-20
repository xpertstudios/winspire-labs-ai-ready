import { Spotlight } from "@/components/portfolio-sections/Spotlight";
import { IndexFloat } from "@/components/portfolio-sections/IndexFloat";
import { PerspectiveWall } from "@/components/portfolio-sections/PerspectiveWall";
import { NightWall } from "@/components/portfolio-sections/NightWall";
import { StickerGrid } from "@/components/portfolio-sections/StickerGrid";
import { ColourChapters } from "@/components/portfolio-sections/ColourChapters";
import { BackdropIndex } from "@/components/portfolio-sections/BackdropIndex";
import { SignalTV } from "@/components/portfolio-sections/SignalTV";
import { BlurWords } from "@/components/fx/BlurWords";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { PortfolioGallery } from "@/components/site/PortfolioGallery";
import { FinalCta } from "@/components/site/FinalCta";
import { portfolioProjects } from "@/data/portfolio";
import { ShaderField } from "@/components/fx/ShaderField";
import { ImageShowcase } from "@/components/fx/ImageShowcase";
import { useMotionAllowed } from "@/components/home/motion";
import { useEffect, useState } from "react";

const worlds = [
  { name: "Web & SaaS", image: "/media/summit-solar-commons/home.jpg" },
  { name: "AI & Automation", image: "/media/instagram-comment-dm-automation/n8n-workflow.png" },
  { name: "Mobile Apps", image: "/media/inspire24/home.jpg" },
  { name: "Games & 3D", image: "/media/medieval-3d-chess/gameplay-board.jpg" },
  { name: "Ecommerce", image: "/media/client-portfolio/2dot4-diamonds.jpg" },
];

/** Client projects that rotate through the hero deck. */
const heroProjects = [
  "summit-solar-commons",
  "pandgroup-website-redesign",
  "medieval-3d-chess",
  "2dot4-diamonds",
  "funded-base",
  "rockys-hot-honey",
].flatMap((slug) => {
  const project = portfolioProjects.find((item) => item.slug === slug);
  const src = project?.image?.src ?? project?.screenshots?.[0]?.src;
  if (!project || !src) return [];
  const alt = project.image?.alt ?? project.screenshots?.[0]?.alt ?? project.title;
  return [{ slug, title: project.title, href: project.caseStudyHref ?? "#projects", src, alt }];
});
import { absoluteSiteUrl, socialPreviewUrl } from "@/config/site";

const title = "Portfolio — Winspire Labs";
const description =
  "Explore Winspire Labs project work across AI, software, mobile, automation, ecommerce and app rescue.";
const pageUrl = absoluteSiteUrl("/portfolio");

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: socialPreviewUrl },
      { property: "og:image:alt", content: "Winspire Labs — Ideas × Build × Impact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: socialPreviewUrl },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main>
        <section id="top" className="relative overflow-hidden bg-ink text-ink-foreground">
          <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.45} />
          <div className="container-x relative grid min-h-[78svh] items-center gap-10 pt-28 pb-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:pt-32">
            <div>
              <p className="mono-label text-chrome">SELECTED WORK / PROJECT FRAMES</p>
              <h1 className="display-hero mt-7 text-balance">
                <BlurWords>
                  Work built
                  <br />
                  to <span className="text-chrome">work.</span>
                </BlurWords>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
                Products, systems and digital experiences across AI, software and automation — plus
                playable studio samples from the Lab.
              </p>
              <a href="#projects" className="btn-base btn-ink mt-8" data-magnetic>
                Explore the work
                <ArrowDownRight aria-hidden className="size-4" />
              </a>
            </div>
            <PortfolioHeroDeck />
          </div>
        </section>

        <section aria-label="Project worlds" className="border-b border-border bg-background">
          <ul className="container-x grid gap-3 py-8 sm:grid-cols-3 lg:grid-cols-5">
            {worlds.map((world) => (
              <li key={world.name}>
                <a
                  href="#projects"
                  data-tilt
                  className="portfolio-world group flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
                >
                  <img
                    src={world.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="portfolio-world-thumb size-12 shrink-0 rounded-xl object-cover"
                  />
                  <span>
                    <span className="block text-sm font-semibold">{world.name}</span>
                    <span className="mono-label">
                      {
                        portfolioProjects.filter((project) => project.category === world.name)
                          .length
                      }{" "}
                      projects
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <IndexFloat />

        <PerspectiveWall browseHref="#spotlight" />

        <Spotlight id="spotlight" />

        <NightWall />

        <StickerGrid allHref="#projects" />

        <ColourChapters />

        <BackdropIndex />

        <SignalTV />

        <section id="projects" className="section-y scroll-mt-20 bg-surface">
          <div className="container-x">
            <div className="mb-10 grid gap-6 border-b border-border pb-10 md:mb-14 md:grid-cols-2 md:items-end">
              <div>
                <p className="eyebrow">The portfolio</p>
                <h2 className="display-lg mt-3">All projects.</h2>
              </div>
              <div className="md:justify-self-end">
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  Browse published work with authentic screenshots, focused case studies and direct
                  links to the live experiences. Filter by capability to explore the studio’s range.
                </p>
                <div className="mt-6 flex gap-8 border-t border-border pt-5">
                  <div>
                    <strong className="font-display text-3xl">
                      {
                        portfolioProjects.filter((project) => !project.slug.startsWith("lab-"))
                          .length
                      }
                    </strong>
                    <span className="mono-label mt-1 block">Projects</span>
                  </div>
                  <div>
                    <a href="/lab" className="font-display text-3xl font-bold hover:text-primary">
                      {
                        portfolioProjects.filter((project) => project.slug.startsWith("lab-"))
                          .length
                      }
                    </a>
                    <span className="mono-label mt-1 block">Playable samples</span>
                  </div>
                  <div>
                    <strong className="font-display text-3xl">05</strong>
                    <span className="mono-label mt-1 block">Capabilities</span>
                  </div>
                </div>
              </div>
            </div>
            <PortfolioGallery />
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

/** Hero deck that cycles through real client projects (paused on hover and for reduced motion). */
function PortfolioHeroDeck() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const motion = useMotionAllowed();
  const count = heroProjects.length;

  useEffect(() => {
    if (!motion || paused || count < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((value) => (value + 1) % count);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [motion, paused, count]);

  const current = heroProjects[index];
  if (!current) return null;
  const shots = [0, 1, 2].map((offset) => heroProjects[(index + offset) % count]!);

  return (
    <div
      className="relative h-[22rem] sm:h-[28rem] lg:h-[34rem]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ImageShowcase
        key={current.slug}
        shots={shots}
        caption={`winspirelabs / work / ${current.slug}`}
        className="absolute inset-x-0 top-0 bottom-20"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4">
        <a href={current.href} className="group min-w-0" data-cursor-label="Open">
          <span className="mono-label block text-ink-muted">Now showing</span>
          <span className="mt-1 block truncate text-lg font-semibold group-hover:text-primary">
            {current.title}
          </span>
        </a>
        <div className="flex shrink-0 gap-1">
          {heroProjects.map((project, dot) => (
            <button
              key={project.slug}
              type="button"
              aria-label={`Show ${project.title}`}
              aria-pressed={dot === index}
              onClick={() => setIndex(dot)}
              className="grid size-7 place-items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all ${
                  dot === index ? "w-5 bg-primary" : "w-1.5 bg-white/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
