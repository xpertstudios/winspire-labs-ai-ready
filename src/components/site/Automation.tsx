import {
  ArrowDown,
  CalendarDays,
  ChartNoAxesCombined,
  Mail,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import { Section, SectionIndex } from "./primitives";

const highlights = [
  { title: "AI assistants", copy: "Answer questions and act on your data." },
  { title: "Voice agents", copy: "Handle inbound and outbound calls." },
  { title: "Lead qualification", copy: "Score and route every enquiry." },
  { title: "Booking", copy: "Calendar sync and confirmations." },
  { title: "Support", copy: "Triage, replies and escalation." },
  { title: "Workflow automation", copy: "Connect the tools you already use." },
];

const channels = [
  { label: "Website", icon: MessageCircle },
  { label: "Phone", icon: Phone },
  { label: "WhatsApp", icon: Users },
];

const outcomes = [
  { label: "CRM", icon: Users },
  { label: "Calendar", icon: CalendarDays },
  { label: "Email", icon: Mail },
  { label: "Support", icon: MessageCircle },
];

const finalOutcomes = [
  { label: "Team", icon: Users },
  { label: "Analytics", icon: ChartNoAxesCombined },
  { label: "Follow-up", icon: Mail },
];

function FlowConnector({ horizontal = false }: { horizontal?: boolean }) {
  return (
    <div
      className={horizontal ? "system-connector system-connector-horizontal" : "system-connector"}
      aria-hidden
    >
      <span className="system-signal-dot" />
      <ArrowDown className={horizontal ? "size-5 -rotate-90" : "size-5"} />
    </div>
  );
}

export function Automation() {
  return (
    <Section id="automation" tone="dark">
      <SectionIndex index="03" label="SYSTEMS" dark />

      <div className="mt-10 max-w-3xl md:mt-14">
        <h2 className="display-lg text-balance text-ink-foreground">
          Systems that run
          <br />
          while you <span className="text-chrome">sleep.</span>
        </h2>
        <p className="mt-6 text-base leading-relaxed text-ink-muted md:text-lg">
          One connected architecture links every customer signal to the tools and people that move
          the work forward.
        </p>
      </div>

      <figure className="relative mt-12 overflow-hidden rounded-lg border border-ink-border bg-white/[0.025] p-5 md:mt-16 md:p-8">
        <span aria-hidden className="grid-faint absolute inset-0 text-ink-foreground opacity-25" />
        <figcaption className="relative flex flex-wrap items-center justify-between gap-4 border-b border-ink-border pb-5">
          <span className="mono-label text-chrome">System architecture / Live flow</span>
          <span className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.16em] uppercase text-ink-muted">
            <span className="pulse-soft size-1.5 rounded-full bg-chrome" /> Signal moving
          </span>
        </figcaption>

        <div className="relative mt-8 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1fr)_auto_minmax(0,1.15fr)] lg:items-center">
          <div className="rounded-lg border border-ink-border bg-ink p-5 text-center">
            <p className="mono-label text-ink-muted">Origin</p>
            <p className="mt-3 font-display text-2xl font-semibold text-ink-foreground">Customer</p>
          </div>

          <FlowConnector horizontal />

          <ul className="grid grid-cols-3 gap-2">
            {channels.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex min-h-24 flex-col items-center justify-center gap-3 rounded-lg border border-ink-border bg-white/[0.035] p-3 text-center"
              >
                <Icon aria-hidden className="size-4 text-chrome" />
                <span className="font-mono text-[0.6rem] tracking-[0.1em] uppercase text-ink-muted">
                  {label}
                </span>
              </li>
            ))}
          </ul>

          <FlowConnector horizontal />

          <div className="relative rounded-lg border border-chrome/40 bg-chrome/[0.07] p-6">
            <span
              aria-hidden
              className="signal-orbit absolute inset-3 rounded-lg border border-dashed border-chrome/30"
            />
            <div className="relative">
              <p className="mono-label text-chrome">Intelligence layer</p>
              <p className="mt-4 font-display text-3xl font-semibold text-ink-foreground">
                AI + Automation
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Understand intent, trigger the next action and keep every system in sync.
              </p>
            </div>
          </div>
        </div>

        <FlowConnector />

        <ul className="relative grid grid-cols-2 gap-2 md:grid-cols-4">
          {outcomes.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex min-h-20 items-center justify-center gap-3 rounded-lg border border-ink-border bg-white/[0.035] p-3"
            >
              <Icon aria-hidden className="size-4 text-chrome" />
              <span className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-foreground">
                {label}
              </span>
            </li>
          ))}
        </ul>

        <FlowConnector />

        <ul className="relative mx-auto grid w-full max-w-2xl grid-cols-3 gap-2">
          {finalOutcomes.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex min-h-16 items-center justify-center gap-2 rounded-lg border border-chrome/25 bg-chrome/[0.055] p-3"
            >
              <Icon aria-hidden className="size-3.5 text-chrome" />
              <span className="font-mono text-[0.56rem] tracking-[0.09em] uppercase text-ink-foreground">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </figure>

      <ul className="mt-14 grid gap-x-10 gap-y-8 border-t border-ink-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((highlight) => (
          <li key={highlight.title}>
            <h3 className="text-base font-semibold tracking-tight text-ink-foreground">
              {highlight.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{highlight.copy}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
