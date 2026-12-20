import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, MousePointer2, Orbit, ScanLine } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FinalCta } from "@/components/site/FinalCta";
import { Tags } from "@/components/site/primitives";
import { portfolioProjects } from "@/data/portfolio";
import { absoluteSiteUrl } from "@/config/site";
import { caseStudyScript } from "@/lib/seo";

const title = "Medieval 3D Chess — King's Gambit | Winspire Labs";
const description =
  "Case study: King's Gambit, a cinematic medieval 3D chess experience built for the browser.";
const pageUrl = absoluteSiteUrl("/work/medieval-3d-chess");
const heroImage = "/media/medieval-3d-chess/gameplay-board.jpg";
const bannerImage = "/media/medieval-3d-chess/gameplay-banner.jpg";
const project = portfolioProjects.find((item) => item.slug === "medieval-3d-chess")!;
const nextProject = portfolioProjects.find((item) => item.slug === "fixora")!;

const interactions: Array<{ icon: LucideIcon; title: string; copy: string }> = [
  {
    icon: MousePointer2,
    title: "Select and move",
    copy: "Choose a figure, then a highlighted square.",
  },
  {
    icon: Orbit,
    title: "Orbit and zoom",
    copy: "Change the perspective around the full 3D board.",
  },
  {
    icon: ScanLine,
    title: "Read the position",
    copy: "Faction crests and rings keep each army distinct.",
  },
];

export const Route = createFileRoute("/work/medieval-3d-chess")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: absoluteSiteUrl(heroImage) },
      {
        property: "og:image:alt",
        content: "King's Gambit 3D chess board with two sculpted medieval armies",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: absoluteSiteUrl(heroImage) },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [caseStudyScript("medieval-3d-chess")],
  }),
  component: MedievalChessCaseStudy,
});

function StoryBlock({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-6 border-t border-border py-12 md:grid-cols-[14rem_1fr] md:py-16">
      <p className="mono-label">
        {index} / {label}
      </p>
      <div className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
        {children}
      </div>
    </div>
  );
}

function MedievalChessCaseStudy() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink pt-16 text-ink-foreground">
          <div className="container-x relative py-12 md:py-20">
            <Link
              to="/portfolio"
              className="mono-label inline-flex min-h-11 items-center gap-2 text-ink-muted transition-colors hover:text-primary"
            >
              <ArrowLeft aria-hidden className="size-3.5" /> Portfolio
            </Link>
            <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.48fr)] lg:items-end">
              <div>
                <p className="mono-label text-primary">King's Gambit / {project.category}</p>
                <h1 className="display-lg mt-4 max-w-5xl text-balance">
                  Medieval 3D Chess — A Medieval Strategy Experience
                </h1>
              </div>
              <div>
                <p className="text-base leading-relaxed text-ink-muted md:text-lg">
                  {project.description}
                </p>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base mt-7 bg-primary text-primary-foreground hover:opacity-90"
                >
                  Play the Game <ArrowUpRight aria-hidden className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <figure className="group relative aspect-[16/8.2] min-h-72 overflow-hidden border-y border-ink-border bg-black md:min-h-[32rem]">
            <img
              src={heroImage}
              alt="Complete King's Gambit chessboard showing the Ivory Kingdom facing the Sun Empire in a dark medieval hall"
              width={1600}
              height={872}
              fetchPriority="high"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"
            />
            <figcaption className="mono-label absolute right-5 bottom-5 left-5 flex flex-wrap justify-between gap-3 text-white/75 md:right-10 md:bottom-8 md:left-10">
              <span>Ivory Kingdom / Sun Empire</span>
              <span className="hidden lg:inline">Live browser game / Rork</span>
            </figcaption>
          </figure>
        </section>

        <section className="section-y">
          <div className="container-x">
            <StoryBlock index="01" label="Overview">
              King's Gambit reframes a familiar strategy game as a cinematic 3D encounter. The
              playable board sits inside a shadowed medieval hall, with sculpted armies, luminous
              faction markers and a camera angle that makes every square feel part of a larger
              battlefield.
            </StoryBlock>

            <StoryBlock index="02" label="Game Experience">
              <p>
                The published game supports direct piece selection and highlighted legal moves.
                Players can orbit and zoom the board to inspect the position, while the interface
                keeps turn information, captured pieces and camera controls around the play area.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {interactions.map(({ icon: Icon, title: interactionTitle, copy }) => (
                  <li
                    key={interactionTitle}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <Icon aria-hidden className="size-5 text-primary" />
                    <p className="mt-4 font-medium text-foreground">{interactionTitle}</p>
                    <p className="mt-2 text-sm leading-relaxed">{copy}</p>
                  </li>
                ))}
              </ul>
            </StoryBlock>

            <StoryBlock index="03" label="Visual Design">
              The visual direction pairs a marble-and-basalt board with low-lit architecture, warm
              gold details and opposing blue and ember accents. Human-scale 3D figures replace
              abstract chess pieces, while floating rank crests and illuminated tile rings make the
              board readable from its cinematic camera perspective.
            </StoryBlock>

            <StoryBlock index="04" label="Development">
              <p>
                The verified implementation is a browser-based Rork project built with Vite, React
                19, TypeScript and Three.js. Chess.js supplies the chess rules, while a Web Worker
                runs the computer-opponent search away from the rendering thread.
              </p>
              <Tags
                items={[
                  "Rork",
                  "Vite",
                  "React 19",
                  "TypeScript",
                  "Three.js",
                  "chess.js",
                  "Web Worker",
                ]}
              />
            </StoryBlock>
          </div>
        </section>

        <section className="section-y bg-surface">
          <div className="container-x">
            <div className="grid gap-6 border-b border-border pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="mono-label">05 / Gameplay Gallery</p>
                <h2 className="display-md mt-4">The board, in play.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:justify-self-end md:text-base">
                Authentic imagery from the published game, showing the complete board, sculpted
                armies and medieval hall presentation.
              </p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
              <figure className="group overflow-hidden rounded-xl border border-border bg-ink shadow-soft">
                <img
                  src={heroImage}
                  alt="Wide gameplay view of the complete Medieval 3D Chess board and both armies"
                  width={1600}
                  height={872}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none"
                />
              </figure>
              <figure className="group overflow-hidden rounded-xl border border-border bg-ink shadow-soft">
                <img
                  src={bannerImage}
                  alt="Closer promotional gameplay view of the sculpted blue and red chess armies facing across the board"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover object-[72%_center] transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none"
                />
              </figure>
            </div>
          </div>
        </section>

        <section className="section-y bg-ink text-ink-foreground">
          <div className="container-x grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <p className="mono-label text-chrome">06 / Play the Game</p>
              <h2 className="display-lg mt-4 max-w-4xl text-balance">
                Take your place at the board.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
                Open King's Gambit in a modern desktop or tablet browser with WebGL enabled.
              </p>
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-ink w-full sm:w-auto"
            >
              Play Medieval 3D Chess <ArrowUpRight aria-hidden className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="container-x flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="mono-label">Next project</p>
            <Link
              to="/work/fixora"
              className="group inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.035em] transition-colors hover:text-primary md:text-3xl"
            >
              {nextProject.title}
              <ArrowRight
                aria-hidden
                className="size-5 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
