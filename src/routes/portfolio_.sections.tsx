import type { ComponentType } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScrollMotion } from "@/components/site/ScrollMotion";
import { ShaderField } from "@/components/fx/ShaderField";
import { BlurWords } from "@/components/fx/BlurWords";
import { CircuitMap } from "@/components/portfolio-sections/CircuitMap";
import { CaseStack } from "@/components/portfolio-sections/CaseStack";
import { BeforeAfter } from "@/components/portfolio-sections/BeforeAfter";
import { Spotlight } from "@/components/portfolio-sections/Spotlight";
import { ProjectSentence } from "@/components/portfolio-sections/ProjectSentence";
import { ProjectIndex } from "@/components/portfolio-sections/ProjectIndex";
import { IndexFloat } from "@/components/portfolio-sections/IndexFloat";
import { PerspectiveWall } from "@/components/portfolio-sections/PerspectiveWall";
import { StickerGrid } from "@/components/portfolio-sections/StickerGrid";
import { NightWall } from "@/components/portfolio-sections/NightWall";
import { BackdropIndex } from "@/components/portfolio-sections/BackdropIndex";
import { ColourChapters } from "@/components/portfolio-sections/ColourChapters";
import { SignalTV } from "@/components/portfolio-sections/SignalTV";

const styles: Array<{
  id: string;
  name: string;
  fits: string;
  isNew?: boolean;
  Component: ComponentType;
}> = [
  {
    id: "sky",
    name: "Backdrop index",
    fits: "Opening of /portfolio, or the homepage work section",
    isNew: true,
    Component: BackdropIndex,
  },
  {
    id: "chapters",
    name: "Colour chapters",
    fits: "Featured case studies on /portfolio",
    isNew: true,
    Component: ColourChapters,
  },
  {
    id: "tv",
    name: "Signal TV",
    fits: "Games & 3D on /portfolio, or the Games & Servers service page",
    isNew: true,
    Component: SignalTV,
  },
  {
    id: "float",
    name: "Index float",
    fits: "Top of /portfolio as the featured list",
    Component: IndexFloat,
  },
  {
    id: "wall",
    name: "Perspective wall",
    fits: "Opening of /portfolio, or a break on the homepage",
    Component: PerspectiveWall,
  },
  {
    id: "stickers",
    name: "Sticker grid",
    fits: "Featured work on the homepage or /portfolio",
    Component: StickerGrid,
  },
  {
    id: "night",
    name: "Night wall",
    fits: "Middle of /portfolio, or the Games & 3D service page",
    Component: NightWall,
  },
  {
    id: "circuit",
    name: "Circuit map",
    fits: "Top of /portfolio, or the homepage work section",
    Component: CircuitMap,
  },
  {
    id: "stack",
    name: "Case-file stack",
    fits: "Homepage featured work, or the top of /portfolio",
    Component: CaseStack,
  },
  {
    id: "compare",
    name: "Before and after",
    fits: "Vibe Rescue page, Fix & Rescue service page, or a case study",
    Component: BeforeAfter,
  },
  {
    id: "spotlight",
    name: "Spotlight grid",
    fits: "Main project list on /portfolio",
    Component: Spotlight,
  },
  {
    id: "sentence",
    name: "Project sentence",
    fits: "Homepage intro, or the About section",
    Component: ProjectSentence,
  },
  {
    id: "index",
    name: "Project index",
    fits: "Bottom of /portfolio as the full list",
    Component: ProjectIndex,
  },
];

export const Route = createFileRoute("/portfolio_/sections")({
  head: () => ({
    meta: [
      { title: "Portfolio section styles — Winspire Labs" },
      { name: "description", content: "Thirteen portfolio section styles to choose from." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PortfolioSectionsPreview,
});

function PortfolioSectionsPreview() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink text-ink-foreground">
          <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.4} />
          <div className="container-x relative pt-32 pb-16 md:pt-40">
            <p className="mono-label text-chrome">Preview / not linked in the menu</p>
            <h1 className="display-hero mt-6 max-w-4xl">
              <BlurWords>
                Portfolio sections, <span className="text-cyan">thirteen ways.</span>
              </BlurWords>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
              Each style uses the real projects from the portfolio data. Pick the ones you like and
              where they should go.
            </p>
            <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {styles.map((style, index) => (
                <li key={style.id}>
                  <a
                    href={`#style-${style.id}`}
                    className="group flex min-h-11 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-cyan/50"
                  >
                    <span className="font-mono text-xs text-chrome">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold">{style.name}</span>
                    {style.isNew ? (
                      <span className="ml-auto rounded-full bg-cyan px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.14em] text-ink uppercase">
                        New
                      </span>
                    ) : null}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {styles.map(({ id, name, fits, Component }, index) => (
          <div key={id} id={`style-${id}`} className="scroll-mt-16">
            <div className="border-y border-border bg-card">
              <div className="container-x flex flex-wrap items-center justify-between gap-2 py-3">
                <p className="font-mono text-[0.68rem] tracking-[0.16em] uppercase">
                  <span className="text-primary">Style {String(index + 1).padStart(2, "0")}</span> ·{" "}
                  {name}
                </p>
                <p className="text-sm text-muted-foreground">Fits: {fits}</p>
              </div>
            </div>
            <Component />
          </div>
        ))}
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
