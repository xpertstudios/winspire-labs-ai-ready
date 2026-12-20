import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Instagram,
  MessageCircle,
  SearchCheck,
  Send,
  Sheet,
  ShieldCheck,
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

const title = "Instagram Comment-to-DM Automation | Winspire Labs";
const description =
  "Prototype case study for an n8n workflow that matches Instagram comments with Google Sheets configurations and prepares eligible private replies.";
const pageUrl = absoluteSiteUrl("/work/instagram-comment-dm-automation");
const workflowImage = "/media/instagram-comment-dm-automation/n8n-workflow.png";
const project = portfolioProjects.find((item) => item.slug === "instagram-comment-dm-automation")!;
const nextProject = portfolioProjects.find((item) => item.slug === "ai-video-automation")!;

const workflowSteps: Array<{
  icon: LucideIcon;
  title: string;
  copy: string;
}> = [
  {
    icon: Instagram,
    title: "Instagram comment trigger",
    copy: "Receives a new comment event from the selected Instagram account.",
  },
  {
    icon: CheckCircle2,
    title: "Comment validation",
    copy: "Checks that the incoming event is a comment before continuing.",
  },
  {
    icon: Sheet,
    title: "Configuration lookup",
    copy: "Reads the campaign rules stored in Google Sheets.",
  },
  {
    icon: SearchCheck,
    title: "Post and keyword match",
    copy: "Matches the post or Reel ID and the configured comment keyword.",
  },
  {
    icon: MessageCircle,
    title: "Message preparation",
    copy: "Builds the response from the saved message text and destination link.",
  },
  {
    icon: Send,
    title: "Instagram private reply",
    copy: "Passes the prepared message to the eligible Instagram messaging action.",
  },
  {
    icon: ArrowRight,
    title: "No-match exit",
    copy: "Stops safely when the event, post or keyword does not match a configured rule.",
  },
];

const applications = [
  "Lead magnet delivery",
  "Product information requests",
  "Course and webinar links",
  "Ecommerce inquiries",
  "Marketing campaign engagement",
];

export const Route = createFileRoute("/work/instagram-comment-dm-automation")({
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
        content: "Instagram comment-to-DM automation workflow shown in the n8n editor",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: absoluteSiteUrl(workflowImage) },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [caseStudyScript("instagram-comment-dm-automation")],
  }),
  component: InstagramCommentDmCaseStudy,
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

function FlowDiagram() {
  const stages = ["Comment", "Match", "Build message", "Send DM"];

  return (
    <div
      className="grid gap-3 rounded-xl border border-ink-border bg-black/25 p-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] sm:items-center sm:p-6"
      aria-label="Comment to direct message automation flow"
    >
      {stages.map((stage, index) => (
        <div key={stage} className="contents">
          <div className="relative overflow-hidden rounded-lg border border-ink-border bg-white/[0.04] px-4 py-5 text-center">
            <span
              aria-hidden
              className="absolute top-0 left-0 h-0.5 w-full origin-left animate-pulse bg-gradient-to-r from-transparent via-primary to-transparent motion-reduce:animate-none"
            />
            <span className="mono-label text-ink-foreground">{stage}</span>
          </div>
          {index < stages.length - 1 ? (
            <ArrowRight aria-hidden className="mx-auto size-4 rotate-90 text-primary sm:rotate-0" />
          ) : null}
        </div>
      ))}
    </div>
  );
}

function InstagramCommentDmCaseStudy() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink pt-16 text-ink-foreground">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_72%_18%,hsl(var(--primary)/0.24),transparent_28%),linear-gradient(hsl(var(--ink-border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--ink-border))_1px,transparent_1px)] [background-size:auto,4rem_4rem,4rem_4rem]"
          />
          <div className="container-x relative py-12 md:py-20">
            <Link
              to="/portfolio"
              className="mono-label inline-flex min-h-11 items-center gap-2 text-ink-muted transition-colors hover:text-primary"
            >
              <ArrowLeft aria-hidden className="size-3.5" /> Portfolio
            </Link>

            <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.46fr)] lg:items-end">
              <div>
                <p className="mono-label text-primary">Social Media Automation / n8n</p>
                <h1 className="display-lg mt-4 max-w-5xl text-balance">
                  Instagram Comment-to-DM Automation
                </h1>
              </div>
              <div>
                <span className="chip border-primary/50 text-primary">Prototype</span>
                <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
                  Turn Instagram comment engagement into automated conversations.
                </p>
              </div>
            </div>
          </div>

          <figure className="group relative border-y border-ink-border bg-black">
            <a
              href={workflowImage}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              aria-label="Open the Instagram comment-to-DM workflow screenshot at full size in a new tab"
            >
              <img
                src={workflowImage}
                alt="n8n editor showing New Comment, validation, Google Sheets lookup, match, message building and Instagram send nodes with no-action branches"
                width={1911}
                height={937}
                fetchPriority="high"
                className="aspect-[1911/937] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.012] motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />
              <span className="btn-base absolute right-4 bottom-4 bg-background/95 text-foreground shadow-soft sm:right-8 sm:bottom-7">
                <ZoomIn aria-hidden className="size-4" /> Open full size
              </span>
            </a>
            <figcaption className="mono-label absolute bottom-7 left-8 hidden text-white/70 md:block">
              n8n workflow canvas / authentic project capture
            </figcaption>
          </figure>
        </section>

        <section className="section-y">
          <div className="container-x">
            <StoryBlock index="01" label="The Challenge">
              Businesses and creators can spend significant time checking comments and manually
              sending requested links or information. Campaign-specific keywords and different post
              destinations add another layer of repetitive lookup work.
            </StoryBlock>

            <StoryBlock index="02" label="The Solution">
              This n8n prototype receives a comment event, validates it, checks the post and keyword
              against Google Sheets, prepares the configured message and routes an eligible private
              reply through Instagram. No-match branches stop without sending.
            </StoryBlock>
          </div>
        </section>

        <section className="section-y bg-ink text-ink-foreground">
          <div className="container-x">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(18rem,0.28fr)] lg:items-end">
              <div>
                <p className="mono-label text-chrome">03 / Automation Flow</p>
                <h2 className="display-md mt-4 max-w-3xl">
                  One clear path from public intent to a prepared reply.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted md:text-base">
                The flow moves only when the incoming event, post and keyword satisfy the saved
                campaign rules.
              </p>
            </div>
            <div className="mt-10">
              <FlowDiagram />
            </div>
          </div>
        </section>

        <section className="section-y bg-surface">
          <div className="container-x">
            <div className="grid gap-6 border-b border-border pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="mono-label">04 / Workflow Breakdown</p>
                <h2 className="display-md mt-4">Seven deliberate decision points.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:justify-self-end md:text-base">
                The supplied canvas shows a successful one-item path through the principal nodes,
                plus separate exits for invalid events and missing configurations.
              </p>
            </div>

            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {workflowSteps.map(({ icon: Icon, title: stepTitle, copy }, index) => (
                <li
                  key={stepTitle}
                  className="group rounded-xl border border-border bg-card p-6 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon aria-hidden className="size-5 text-primary" />
                    <span className="mono-label">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="my-5 h-px bg-gradient-to-r from-primary via-chrome to-transparent" />
                  <h3 className="font-medium text-foreground">{stepTitle}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x">
            <StoryBlock index="05" label="Configuration">
              <p>
                Google Sheets acts as the editable campaign configuration layer. Each row can store
                a Post or Reel ID, post details, the trigger keyword, short message copy and a
                destination link. New campaign rules can therefore be managed without changing the
                workflow structure.
              </p>
              <div className="mt-7 overflow-x-auto rounded-xl border border-border bg-card p-5">
                <code className="whitespace-nowrap text-sm text-foreground">
                  Post/Reel ID → Comment keyword → Message text → Destination link
                </code>
              </div>
            </StoryBlock>

            <StoryBlock index="06" label="Business Applications">
              <ul className="grid gap-3 sm:grid-cols-2">
                {applications.map((application) => (
                  <li
                    key={application}
                    className="flex min-h-12 items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground"
                  >
                    <CheckCircle2 aria-hidden className="size-4 shrink-0 text-primary" />
                    {application}
                  </li>
                ))}
              </ul>
            </StoryBlock>

            <StoryBlock index="07" label="Technology">
              <p>
                The workflow combines orchestration, platform events and a lightweight campaign
                configuration source.
              </p>
              <Tags items={["n8n", "Instagram API", "Google Sheets"]} />
            </StoryBlock>
          </div>
        </section>

        <section className="section-y bg-ink text-ink-foreground">
          <div className="container-x">
            <div className="grid gap-6 border-b border-ink-border pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="mono-label text-chrome">08 / Workflow Showcase</p>
                <h2 className="display-md mt-4">Inspect every node without losing context.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-ink-muted md:justify-self-end md:text-base">
                The original capture remains uncropped. On smaller screens, open it at full size to
                zoom into labels and connection paths.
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
                alt="Full uncropped Instagram comment-to-DM n8n workflow with validation, matching, message building and exit branches"
                width={1911}
                height={937}
                loading="lazy"
                className="aspect-[1911/937] w-full object-contain transition-transform duration-700 group-hover:scale-[1.01] motion-reduce:transition-none"
              />
              <span className="flex min-h-14 items-center justify-between gap-4 border-t border-ink-border px-5 py-3 text-sm text-ink-muted md:px-7">
                View the authentic workflow capture at its original resolution
                <ExternalLink aria-hidden className="size-4 shrink-0 text-primary" />
              </span>
            </a>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,0.68fr)_minmax(20rem,0.32fr)]">
            <div>
              <p className="mono-label">09 / Results</p>
              <h2 className="display-md mt-4 max-w-3xl">A connected prototype, honestly framed.</h2>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                The supplied capture verifies the workflow design and shows one item progressing
                through its comment, sheet lookup, match, build and send nodes. It does not show the
                resulting Instagram inbox, delivery analytics or a live production campaign, so no
                delivery, conversion, engagement or time-saving claims are made.
              </p>
            </div>

            <aside className="rounded-xl border border-primary/30 bg-primary/5 p-6">
              <div className="flex items-center gap-3 text-primary">
                <ShieldCheck aria-hidden className="size-5" />
                <p className="mono-label">API readiness</p>
              </div>
              <p className="mt-5 font-medium text-foreground">
                Prototype / production validation pending
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Production use requires an eligible Instagram Professional account, the correct Meta
                app permissions and access token, approved webhook setup, and compliance with Meta’s
                private-reply and messaging-window rules. This flow should send only an eligible
                reply to a qualifying commenter, not an unsolicited cold DM.
              </p>
              <a
                href="https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies"
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label mt-5 inline-flex min-h-11 items-center gap-2 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
              >
                Meta private replies guidance
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            </aside>
          </div>
        </section>

        <section className="border-y border-border bg-surface">
          <div className="container-x flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="mono-label">Next project</p>
            <Link
              to="/work/ai-video-automation"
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
