import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Braces,
  Clapperboard,
  ExternalLink,
  Film,
  Send,
  Sheet,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { Tags } from "@/components/site/primitives";
import { portfolioProjects } from "@/data/portfolio";
import { absoluteSiteUrl } from "@/config/site";
import { caseStudyScript } from "@/lib/seo";

const title = "AI Video Production & YouTube Automation | Winspire Labs";
const description =
  "Prototype case study for a multi-stage n8n workflow connecting AI storytelling, video generation, assembly, production tracking and YouTube publishing.";
const pageUrl = absoluteSiteUrl("/work/ai-video-automation");
const workflowImage = "/media/ai-video-automation/n8n-workflow.png";
const project = portfolioProjects.find((item) => item.slug === "ai-video-automation")!;
const nextProject = portfolioProjects.find((item) => item.slug === "medieval-3d-chess")!;

const architecture: Array<{
  icon: LucideIcon;
  title: string;
  technology: string;
  copy: string;
}> = [
  {
    icon: Sparkles,
    title: "Story structure",
    technology: "OpenAI",
    copy: "Designed to produce a structured eight-scene story and generation prompts.",
  },
  {
    icon: Film,
    title: "Scene generation",
    technology: "Kie AI API / Veo 3 Fast",
    copy: "Routes each planned scene to the video-generation service and checks its status.",
  },
  {
    icon: Clapperboard,
    title: "Clip assembly",
    technology: "fal.ai / FFmpeg",
    copy: "Combines the returned scene clips into a single production asset.",
  },
  {
    icon: Sheet,
    title: "Production tracking",
    technology: "Google Sheets",
    copy: "Keeps video details, processing state and output references in one record.",
  },
  {
    icon: Send,
    title: "Publishing handoff",
    technology: "Blotato / YouTube",
    copy: "Prepares the completed asset and metadata for the publishing stage.",
  },
];

export const Route = createFileRoute("/work/ai-video-automation")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: pageUrl },
      { property: "og:image", content: absoluteSiteUrl(workflowImage) },
      {
        property: "og:image:alt",
        content: "n8n workflow canvas for AI video creation, tracking and publishing",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: absoluteSiteUrl(workflowImage) },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [caseStudyScript("ai-video-automation")],
  }),
  component: AiVideoAutomationCaseStudy,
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

function AiVideoAutomationCaseStudy() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink pt-16 text-ink-foreground">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_72%_18%,hsl(var(--primary)/0.22),transparent_28%),linear-gradient(hsl(var(--ink-border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--ink-border))_1px,transparent_1px)] [background-size:auto,4rem_4rem,4rem_4rem]"
          />
          <div className="container-x relative py-12 md:py-20">
            <Link
              to="/portfolio"
              className="mono-label inline-flex min-h-11 items-center gap-2 text-ink-muted transition-colors hover:text-primary"
            >
              <ArrowLeft aria-hidden className="size-3.5" /> Portfolio
            </Link>

            <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.48fr)] lg:items-end">
              <div>
                <p className="mono-label text-primary">AI Agents / n8n Automation</p>
                <h1 className="display-lg mt-4 max-w-5xl text-balance">
                  From AI Story to Published Video.
                </h1>
              </div>
              <div>
                <span className="chip border-primary/50 text-primary">Prototype</span>
                <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
                  {project.description}
                </p>
              </div>
            </div>
          </div>

          <figure className="group relative border-y border-ink-border bg-black">
            <a
              href={workflowImage}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block min-h-72 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset md:min-h-[32rem]"
              aria-label="Open the n8n workflow screenshot at full size in a new tab"
            >
              <img
                src={workflowImage}
                alt="Full n8n workflow canvas connecting a schedule or manual trigger, Google Sheets, video generation requests, status checks, OpenAI, Google Drive and publishing steps"
                width={1400}
                height={788}
                fetchPriority="high"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.012] motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5"
              />
              <span className="btn-base absolute right-5 bottom-5 bg-background/95 text-foreground shadow-soft md:right-10 md:bottom-8">
                <ZoomIn aria-hidden className="size-4" /> Open full size
              </span>
            </a>
            <figcaption className="mono-label absolute bottom-5 left-5 hidden text-white/75 md:bottom-8 md:left-10 md:block">
              Active n8n workflow canvas / supplied project capture
            </figcaption>
          </figure>
        </section>

        <section className="section-y">
          <div className="container-x">
            <StoryBlock index="01" label="Project Overview">
              This prototype explores how one orchestrated workflow can move a video concept through
              story planning, scene generation, clip assembly, production tracking and a publishing
              handoff. The aim is a clearer production system with fewer disconnected transfers
              between tools.
            </StoryBlock>

            <StoryBlock index="02" label="The Challenge">
              AI video production can spread one job across prompt writing, generation APIs, status
              polling, downloaded clips, editing tools, tracking sheets and publishing dashboards.
              Repeating those handoffs manually makes production harder to follow and easier to
              interrupt.
            </StoryBlock>

            <StoryBlock index="03" label="The Solution">
              The proposed solution uses n8n as the central control layer. It coordinates structured
              inputs, API requests, completion checks, file handling, tracking updates and the final
              publishing path while leaving each specialist service responsible for its own stage.
            </StoryBlock>
          </div>
        </section>

        <section className="section-y bg-surface">
          <div className="container-x">
            <div className="grid gap-6 border-b border-border pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="mono-label">04 / Workflow Architecture</p>
                <h2 className="display-md mt-4">One production path, five coordinated stages.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:justify-self-end md:text-base">
                This is the prototype architecture supplied for the project. Operational status for
                every stage remains subject to an end-to-end execution check.
              </p>
            </div>

            <ol className="mt-10 grid gap-4 lg:grid-cols-5">
              {architecture.map(({ icon: Icon, title: stageTitle, technology, copy }, index) => (
                <li
                  key={stageTitle}
                  className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon aria-hidden className="size-5 text-primary" />
                    <span className="mono-label">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div
                    aria-hidden
                    className="my-5 h-px bg-gradient-to-r from-primary via-chrome to-transparent transition-[background-position] duration-500 [background-size:200%_100%] group-hover:[background-position:100%_0]"
                  />
                  <p className="font-medium text-foreground">{stageTitle}</p>
                  <p className="mono-label mt-2 text-primary">{technology}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x">
            <StoryBlock index="05" label="Technology Stack">
              <p>
                The supplied architecture combines a visual workflow orchestrator, language and
                video models, media-processing services, production records and publishing tools.
              </p>
              <Tags
                items={[
                  "n8n",
                  "OpenAI",
                  "Veo 3 Fast",
                  "Kie AI API",
                  "fal.ai FFmpeg",
                  "Google Sheets",
                  "Blotato",
                  "YouTube",
                ]}
              />
            </StoryBlock>
          </div>
        </section>

        <section className="section-y bg-ink text-ink-foreground">
          <div className="container-x">
            <div className="grid gap-6 border-b border-ink-border pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="mono-label text-chrome">06 / Workflow Showcase</p>
                <h2 className="display-md mt-4">The automation canvas, in context.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-ink-muted md:justify-self-end md:text-base">
                Open the original capture to inspect node labels and connections without reducing
                the workflow to unreadable mobile text.
              </p>
            </div>

            <a
              href={workflowImage}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 block overflow-hidden rounded-xl border border-ink-border bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <img
                src={workflowImage}
                alt="Large readable view of the n8n AI video workflow and its connected automation nodes"
                width={1400}
                height={788}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.01] motion-reduce:transition-none"
              />
              <span className="flex min-h-14 items-center justify-between gap-4 border-t border-ink-border px-5 py-3 text-sm text-ink-muted md:px-7">
                View the workflow at its original resolution
                <ExternalLink aria-hidden className="size-4 shrink-0 text-primary" />
              </span>
            </a>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(18rem,0.28fr)]">
            <div>
              <p className="mono-label">07 / Outcome</p>
              <h2 className="display-md mt-4 max-w-3xl">
                A connected prototype ready for end-to-end validation.
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                The supplied capture confirms an active n8n workflow canvas with connected trigger,
                spreadsheet, generation-request, status, OpenAI, storage and publishing-related
                nodes. Execution success, assembled-video output and a completed YouTube publication
                have not yet been evidenced, so no performance or production claims are made here.
              </p>
            </div>
            <aside className="rounded-xl border border-primary/30 bg-primary/5 p-6">
              <div className="flex items-center gap-3 text-primary">
                <Braces aria-hidden className="size-5" />
                <p className="mono-label">Verification status</p>
              </div>
              <p className="mt-5 font-medium text-foreground">Prototype / owner review pending</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Add an execution record, generated-video capture and published YouTube result before
                upgrading this project to completed.
              </p>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-surface">
          <div className="container-x flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="mono-label">Next project</p>
            <Link
              to="/work/medieval-3d-chess"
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
