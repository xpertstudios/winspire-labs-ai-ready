import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarCheck2,
  CheckCircle2,
  Database,
  Headphones,
  MessageSquareText,
  PhoneMissed,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { AiReceptionistDemo } from "@/components/site/AiReceptionistDemo";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { Tags } from "@/components/site/primitives";
import { portfolioProjects } from "@/data/portfolio";
import { absoluteSiteUrl } from "@/config/site";
import { caseStudyScript } from "@/lib/seo";

const title = "AI Receptionist & Missed-Call Recovery | Winspire Labs";
const description =
  "Interactive prototype for recovering missed calls, understanding customer requests and demonstrating an appointment-booking follow-up flow.";
const pageUrl = absoluteSiteUrl("/work/ai-receptionist");
const nextProject = portfolioProjects.find((item) => item.slug === "ai-video-automation")!;

const workflowSteps: Array<{ icon: LucideIcon; title: string; copy: string }> = [
  {
    icon: PhoneMissed,
    title: "Detect the missed call",
    copy: "The product story begins when a business cannot answer an incoming customer call.",
  },
  {
    icon: MessageSquareText,
    title: "Start a useful follow-up",
    copy: "A short recovery message invites the customer to explain what they need.",
  },
  {
    icon: UserCheck,
    title: "Understand the request",
    copy: "The conversation captures the service need and a suitable appointment preference.",
  },
  {
    icon: CalendarCheck2,
    title: "Confirm and update",
    copy: "The simulated booking appears in the receptionist dashboard as the final demo step.",
  },
];

const potentialIntegrations: Array<{ icon: LucideIcon; name: string; detail: string }> = [
  { icon: CalendarCheck2, name: "Calendar", detail: "Availability checks and confirmed bookings" },
  { icon: Database, name: "CRM", detail: "Customer records, lead stages and follow-up history" },
  {
    icon: Headphones,
    name: "Human handoff",
    detail: "Escalation when a request needs a team member",
  },
  {
    icon: Bot,
    name: "Knowledge source",
    detail: "Approved answers for services, hours and policies",
  },
];

export const Route = createFileRoute("/work/ai-receptionist")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [caseStudyScript("ai-receptionist")],
  }),
  component: AiReceptionistCaseStudy,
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

function AiReceptionistCaseStudy() {
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-ink pt-16 text-ink-foreground">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-45 [background-image:radial-gradient(circle_at_72%_18%,hsl(var(--primary)/0.28),transparent_28%),linear-gradient(hsl(var(--ink-border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--ink-border))_1px,transparent_1px)] [background-size:auto,4rem_4rem,4rem_4rem]"
          />
          <div className="container-x relative py-12 md:py-20">
            <Link
              to="/portfolio"
              className="mono-label inline-flex min-h-11 items-center gap-2 text-ink-muted transition-colors hover:text-primary"
            >
              <ArrowLeft aria-hidden className="size-3.5" /> Portfolio
            </Link>

            <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.42fr)] lg:items-end">
              <div>
                <p className="mono-label text-primary">Voice AI / Business Automation</p>
                <h1 className="display-lg mt-4 max-w-5xl text-balance">
                  AI Receptionist &amp; Missed-Call Recovery
                </h1>
              </div>
              <div>
                <span className="chip border-primary/50 text-primary">Interactive Prototype</span>
                <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
                  A realistic product demonstration for turning unanswered calls into structured,
                  useful customer follow-up.
                </p>
              </div>
            </div>
          </div>

          <div className="container-x relative pb-12 md:pb-20">
            <AiReceptionistDemo interactive />
          </div>
        </section>

        <section className="section-y">
          <div className="container-x">
            <StoryBlock index="01" label="Project Overview">
              This prototype presents an AI-powered customer communication system designed to
              recover missed calls, respond to inquiries, qualify leads, manage appointments and
              support customer follow-up. The demonstration uses local fictional data so the
              complete product journey can be reviewed safely in a browser.
            </StoryBlock>

            <StoryBlock index="02" label="The Missed-Call Problem">
              When a team cannot answer, a high-intent customer can disappear before anyone returns
              the call. The experience reframes that gap as a clear recovery sequence: acknowledge
              the missed call, learn what the customer needs and move a qualified request toward a
              useful next step.
            </StoryBlock>
          </div>
        </section>

        <section className="section-y bg-surface">
          <div className="container-x">
            <div className="grid gap-7 border-b border-border pb-10 lg:grid-cols-2 lg:items-end">
              <div>
                <p className="mono-label">03 / How It Works</p>
                <h2 className="display-md mt-4 max-w-3xl">
                  A short path from unanswered call to confirmed next step.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground lg:justify-self-end md:text-base">
                Each stage is presented as an interface state, not as a claim that a live carrier,
                calendar or CRM is currently connected.
              </p>
            </div>

            <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {workflowSteps.map(({ icon: Icon, title: stepTitle, copy }, index) => (
                <li
                  key={stepTitle}
                  className="rounded-xl border border-border bg-card p-6 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-3">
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
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(20rem,0.38fr)] lg:items-start">
              <div>
                <p className="mono-label">04 / Interactive SMS Conversation</p>
                <h2 className="display-md mt-4 max-w-3xl">
                  The conversation explains the product by showing it in motion.
                </h2>
                <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Replay the sequence to see the missed call, recovery message, customer request,
                  appointment options and confirmation. Pause and play controls remain available,
                  and automatic motion is disabled when reduced motion is preferred.
                </p>
              </div>
              <aside className="rounded-xl border border-primary/30 bg-primary/5 p-6">
                <ShieldCheck aria-hidden className="size-5 text-primary" />
                <p className="mono-label mt-4 text-primary">Safe product demo</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  All names, phone details, messages, call totals and appointment records shown in
                  the interface are fictional. The controls update local React state only.
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section className="section-y bg-ink text-ink-foreground">
          <div className="container-x grid gap-10 lg:grid-cols-2">
            <div className="rounded-xl border border-ink-border bg-white/[0.04] p-6 md:p-8">
              <p className="mono-label text-chrome">05 / Call-Management Dashboard</p>
              <h2 className="display-md mt-4">The team sees what needs attention.</h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                The dashboard pairs each request with a clear state—missed, following up or
                booked—while keeping the customer need and next appointment visible. The highlighted
                record updates at the end of the local demo.
              </p>
            </div>
            <div className="rounded-xl border border-ink-border bg-white/[0.04] p-6 md:p-8">
              <p className="mono-label text-chrome">06 / Appointment Experience</p>
              <h2 className="display-md mt-4">Confirmation stays connected to context.</h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted">
                Instead of showing an isolated booking, the interface keeps the original request,
                selected time and follow-up status together. A production build would still need a
                verified calendar integration and conflict-handling rules.
              </p>
            </div>
          </div>
        </section>

        <section className="section-y bg-surface">
          <div className="container-x">
            <div className="grid gap-6 border-b border-border pb-10 md:grid-cols-2 md:items-end">
              <div>
                <p className="mono-label">07 / Potential Integrations</p>
                <h2 className="display-md mt-4">Connection points for a production phase.</h2>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground md:justify-self-end md:text-base">
                These are planned integration directions, not verified live connections in this
                portfolio demonstration.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {potentialIntegrations.map(({ icon: Icon, name, detail }) => (
                <article
                  key={name}
                  className="rounded-xl border border-border bg-card p-5 shadow-soft"
                >
                  <Icon aria-hidden className="size-5 text-primary" />
                  <h3 className="mt-5 font-medium text-foreground">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                  <p className="mono-label mt-5">Potential</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x">
            <StoryBlock index="08" label="Technology Stack">
              <p>
                The existing project record lists Vapi, Twilio and n8n. Those services were not
                independently connected or tested during this presentation redesign, so no claim is
                made that the browser demo sends live calls, SMS messages or workflow events.
              </p>
              <Tags items={["Vapi", "Twilio", "n8n", "React UI Demo"]} />
            </StoryBlock>

            <StoryBlock index="09" label="Status & Capabilities">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
                  <p className="font-medium text-foreground">Verified in this build</p>
                  <ul className="mt-4 space-y-3 text-sm">
                    {[
                      "Seven-stage local demo sequence",
                      "Pause, play and replay controls",
                      "Dashboard booking-state update",
                      "Reduced-motion support",
                      "Responsive phone and dashboard layout",
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="font-medium text-foreground">Requires production validation</p>
                  <ul className="mt-4 space-y-3 text-sm">
                    {[
                      "Inbound and outbound telephony",
                      "Live SMS delivery",
                      "Calendar availability and booking",
                      "CRM synchronization",
                      "AI response and escalation policies",
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </StoryBlock>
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
