import { ShaderField } from "@/components/fx/ShaderField";
import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleAlert,
  Code2,
  Database,
  Gauge,
  GitBranch,
  LoaderCircle,
  MessageSquareText,
  PlugZap,
  Rocket,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { Section, SectionHeading } from "./primitives";

const blockers = [
  {
    id: "bugs",
    label: "Bugs & broken flows",
    icon: Wrench,
    signal: "The interface exists, but key journeys fail or behave unpredictably.",
    response: "Trace the failure, isolate the cause and repair the smallest responsible layer.",
    checks: ["Reproduce the issue", "Inspect state and data flow", "Fix and regression-test"],
  },
  {
    id: "data",
    label: "Auth & data",
    icon: Database,
    signal: "Sign-in, permissions, database rules or saved data are blocking progress.",
    response: "Review the data model and access boundaries before touching the visible symptoms.",
    checks: ["Map auth states", "Review schema and permissions", "Test failure paths"],
  },
  {
    id: "integrations",
    label: "APIs & integrations",
    icon: PlugZap,
    signal: "Payments, email, automation or a third-party API will not connect reliably.",
    response:
      "Validate credentials and request flow, then add safe handling for real-world failures.",
    checks: ["Inspect request lifecycle", "Validate server boundaries", "Add observable errors"],
  },
  {
    id: "ship",
    label: "Deploy & mobile",
    icon: Rocket,
    signal: "The prototype works in preview but not on a real domain, device or production build.",
    response:
      "Stabilize the build, environment and responsive behavior without discarding good work.",
    checks: ["Audit build settings", "Test responsive states", "Verify the live release"],
  },
] as const;

const builders = ["Lovable", "Base44", "Replit", "v0", "Bolt", "Other"];

const rescueAreas = [
  {
    icon: Code2,
    title: "App rescue",
    copy: "Broken screens, state issues, incomplete flows and code that became difficult to extend.",
  },
  {
    icon: Database,
    title: "Backend reliability",
    copy: "Authentication, schemas, permissions, edge cases and safe handling of user data.",
  },
  {
    icon: PlugZap,
    title: "Integration recovery",
    copy: "Payments, email, APIs, webhooks, automation tools and services that need to work together.",
  },
  {
    icon: Smartphone,
    title: "Mobile usability",
    copy: "Responsive layouts, touch behavior, overflow, navigation and device-specific friction.",
  },
  {
    icon: Gauge,
    title: "Production readiness",
    copy: "Build failures, deployment configuration, performance, error handling and release checks.",
  },
  {
    icon: MessageSquareText,
    title: "Engineering handover",
    copy: "A clear explanation of what changed, what remains and how to operate the project next.",
  },
];

const principles = [
  {
    number: "01",
    title: "Keep the builder",
    copy: "We work inside your current AI-builder workflow whenever the architecture makes that responsible.",
  },
  {
    number: "02",
    title: "Fix the constraint",
    copy: "The goal is not a dramatic rewrite. It is the smallest reliable change that gets progress moving again.",
  },
  {
    number: "03",
    title: "Leave clarity behind",
    copy: "You receive a diagnosis, targeted implementation and an understandable record of the decisions made.",
  },
];

const faqs = [
  {
    question: "Do I have to move away from my AI builder?",
    answer:
      "No. Winspire Labs first evaluates whether the project can be repaired within its current workflow. A move or rebuild is recommended only when a verified limitation makes it the safer path.",
  },
  {
    question: "Can you review a project before I commit to a full build?",
    answer:
      "Yes. The review request is designed for exactly that: share the project link, the builder and the main blocker so the studio can identify a realistic next step before a larger scope is discussed.",
  },
  {
    question: "What kinds of issues can you investigate?",
    answer:
      "Typical reviews cover broken user flows, authentication and data, API integrations, deployment failures, mobile usability and production-readiness concerns. Access and scope determine what can be verified.",
  },
  {
    question: "Will you rewrite the entire app?",
    answer:
      "Not by default. The rescue approach favors diagnosis and bounded fixes. If a deeper rebuild is justified, the reason and tradeoffs are explained before that direction is taken.",
  },
];

const fieldClass =
  "mt-2 min-h-12 w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-60";

type FormStatus = "idle" | "submitting" | "success" | "error";

function RescueDiagnostic() {
  const [activeId, setActiveId] = useState<(typeof blockers)[number]["id"]>("bugs");
  const active = blockers.find((blocker) => blocker.id === activeId) ?? blockers[0];
  const ActiveIcon = active.icon;

  return (
    <div className="card-ink relative overflow-hidden p-5 md:p-7">
      <span aria-hidden className="grid-faint absolute inset-0 opacity-25" />
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-ink-border pb-5">
        <span className="mono-label text-chrome">Rescue signal / interactive triage</span>
        <span className="flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink-muted">
          <span className="size-1.5 rounded-full bg-cyan" /> Select a blocker
        </span>
      </div>

      <div className="relative mt-5 grid grid-cols-2 gap-2 md:grid-cols-4" role="tablist">
        {blockers.map((blocker) => {
          const Icon = blocker.icon;
          const selected = blocker.id === active.id;
          return (
            <button
              key={blocker.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(blocker.id)}
              className={`min-h-24 rounded-xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan ${
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-ink-border bg-white/[0.035] text-ink-muted hover:border-cyan/60 hover:text-ink-foreground"
              }`}
            >
              <Icon aria-hidden className="size-4" />
              <span className="mt-4 block text-xs font-medium leading-snug">{blocker.label}</span>
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        role="tabpanel"
        className="relative mt-4 grid gap-5 rounded-xl border border-ink-border bg-black/20 p-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:p-6"
      >
        <div>
          <div className="flex items-center gap-3 text-chrome">
            <ActiveIcon aria-hidden className="size-5" />
            <span className="mono-label text-chrome">Observed pattern</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">{active.signal}</p>
        </div>
        <div className="border-t border-ink-border pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <p className="text-base font-medium text-ink-foreground">{active.response}</p>
          <ul className="mt-5 grid gap-2">
            {active.checks.map((check) => (
              <li key={check} className="flex items-center gap-2 text-xs text-ink-muted">
                <Check aria-hidden className="size-3.5 text-cyan" /> {check}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ProjectReviewForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("submitting");

    const builder = String(formData.get("builder") ?? "Not specified");
    const blocker = String(formData.get("blocker") ?? "Not specified");
    const notes = String(formData.get("notes") ?? "").trim();

    try {
      const response = await fetch("/api/project-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? "").trim(),
          email: String(formData.get("email") ?? "").trim(),
          company: null,
          website: String(formData.get("website") ?? "").trim(),
          project_type: "Fix Existing Project",
          description: `Vibe Code Rescue review request\nBuilder: ${builder}\nPrimary blocker: ${blocker}\n\n${notes}`,
          budget: null,
          timeline: String(formData.get("timeline") ?? "Flexible"),
          contact_url: String(formData.get("contact_url") ?? ""),
        }),
      });

      if (!response.ok) throw new Error(`Submission failed with status ${response.status}`);
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("Vibe Code Rescue review request failed", error);
      setStatus("error");
    }
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className="card-surface p-5 md:p-8" aria-busy={submitting}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
        <div>
          <p className="mono-label text-accent-foreground">Short intake / no generic brief</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">Request a project review</h3>
        </div>
        <span className="chip text-muted-foreground">Existing builds welcome</span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="rescue-name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="rescue-name"
            name="name"
            required
            minLength={2}
            maxLength={100}
            disabled={submitting}
            className={fieldClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="rescue-email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="rescue-email"
            name="email"
            type="email"
            required
            maxLength={255}
            disabled={submitting}
            className={fieldClass}
            placeholder="you@company.com"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="rescue-website" className="text-sm font-medium">
            Project or preview URL
          </label>
          <input
            id="rescue-website"
            name="website"
            type="url"
            required
            maxLength={500}
            disabled={submitting}
            className={fieldClass}
            placeholder="https://your-project.com"
          />
        </div>
        <div>
          <label htmlFor="rescue-builder" className="text-sm font-medium">
            Current builder
          </label>
          <select
            id="rescue-builder"
            name="builder"
            required
            defaultValue=""
            disabled={submitting}
            className={fieldClass}
          >
            <option value="" disabled>
              Select builder
            </option>
            {builders.map((builder) => (
              <option key={builder}>{builder}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="rescue-blocker" className="text-sm font-medium">
            Main blocker
          </label>
          <select
            id="rescue-blocker"
            name="blocker"
            required
            defaultValue=""
            disabled={submitting}
            className={fieldClass}
          >
            <option value="" disabled>
              Select the closest match
            </option>
            {blockers.map((blocker) => (
              <option key={blocker.id}>{blocker.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="rescue-timeline" className="text-sm font-medium">
            Timing
          </label>
          <select
            id="rescue-timeline"
            name="timeline"
            defaultValue="Flexible"
            disabled={submitting}
            className={fieldClass}
          >
            <option>ASAP</option>
            <option>2–4 weeks</option>
            <option>Flexible</option>
          </select>
        </div>
        <div className="hidden" aria-hidden>
          <label htmlFor="rescue-contact-url">Contact URL</label>
          <input id="rescue-contact-url" name="contact_url" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="rescue-notes" className="text-sm font-medium">
            What is stopping you?
          </label>
          <textarea
            id="rescue-notes"
            name="notes"
            required
            minLength={10}
            maxLength={3500}
            rows={5}
            disabled={submitting}
            className={fieldClass}
            placeholder="Tell us what works, what fails and what you have already tried."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-base btn-primary mt-6 w-full sm:w-auto"
      >
        {submitting ? (
          <LoaderCircle aria-hidden className="size-4 animate-spin" />
        ) : (
          <ArrowRight aria-hidden className="size-4" />
        )}
        {submitting ? "Sending review request" : "Send for review"}
      </button>

      {status === "success" ? (
        <p role="status" className="mt-4 flex items-start gap-2 text-sm text-emerald-700">
          <Check aria-hidden className="mt-0.5 size-4 shrink-0" /> Your review request was sent.
          Winspire Labs will reply with the next useful step.
        </p>
      ) : null}
      {status === "error" ? (
        <p role="alert" className="mt-4 flex items-start gap-2 text-sm text-destructive">
          <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0" /> The request could not be
          sent. Please try again or email Winspire Labs directly.
        </p>
      ) : null}
    </form>
  );
}

export function VibeCodeRescuePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-28 pb-20 text-ink-foreground md:pt-36 md:pb-28">
        <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.4} />
        <span aria-hidden className="grid-faint absolute inset-0 opacity-20" />
        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(24rem,1.05fr)] lg:items-start xl:gap-16">
            <div className="min-w-0" data-reveal>
              <p className="eyebrow text-chrome">Vibe Code Rescue / Engineering support</p>
              <h1 className="mt-6 max-w-[8.5ch] font-display text-[clamp(3.3rem,7vw,6.4rem)] font-semibold uppercase leading-[0.86] tracking-[-0.06em] text-ink-foreground">
                Keep the build.
                <span className="mt-2 block text-primary">Lose the blocker.</span>
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink-muted md:text-xl">
                Your AI builder got the product moving. Winspire Labs helps diagnose what stopped
                it—then fixes, connects and prepares the project for real use without forcing an
                unnecessary restart.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#review" className="btn-base btn-ink">
                  Request a project review <ArrowDown aria-hidden className="size-4" />
                </a>
                <a
                  href="#how-it-works"
                  className="btn-base border border-ink-border text-ink-foreground hover:border-cyan"
                >
                  See the rescue model
                </a>
              </div>
            </div>
            <div className="min-w-0 lg:pt-14" data-reveal>
              <RescueDiagnostic />
            </div>
          </div>

          <div
            className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-border bg-ink-border sm:grid-cols-3"
            data-reveal
          >
            {principles.map((principle) => (
              <div key={principle.number} className="bg-ink p-5 md:p-6">
                <span className="font-mono text-xs text-chrome">{principle.number}</span>
                <h2 className="mt-5 text-lg font-semibold text-ink-foreground">
                  {principle.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{principle.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-b border-border bg-card py-6"
        aria-label="Compatible builder workflows"
      >
        <div className="container-x flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <p className="mono-label text-foreground">We meet the project where it is</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-4">
            {builders.slice(0, -1).map((builder) => (
              <li key={builder} className="flex items-center gap-2 text-sm text-muted-foreground">
                <BrandIcon name={builder} className="size-4" /> {builder}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="how-it-works">
        <SectionHeading
          eyebrow="Repair the constraint / Preserve the momentum"
          title="A rescue system, not a rewrite reflex."
          copy="The work begins by separating the visible symptom from the engineering cause. That keeps the scope honest and prevents good parts of the project from being discarded without evidence."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rescueAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <article key={area.title} className="card-surface group min-h-64 p-6" data-reveal>
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold tracking-tight">{area.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{area.copy}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start">
          <div className="lg:sticky lg:top-24" data-reveal>
            <p className="eyebrow">What happens next</p>
            <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(2.4rem,4.2vw,4rem)] font-semibold uppercase leading-[0.92] tracking-[-0.045em]">
              From stuck to <span className="block text-primary">understood.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Each stage creates a clearer decision. The result may be a focused fix, a
              stabilization plan or a justified rebuild—not a predetermined sales answer.
            </p>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {[
              [
                "01",
                "Review",
                "Share the current app, builder and blocker. We inspect the available evidence and define what can be verified.",
              ],
              [
                "02",
                "Diagnose",
                "Reproduce the issue, trace its cause and separate immediate repairs from later improvements.",
              ],
              [
                "03",
                "Rescue",
                "Implement the agreed fix inside the existing workflow whenever technically responsible.",
              ],
              [
                "04",
                "Verify",
                "Test the repaired path, document the change and identify any remaining production risk.",
              ],
              [
                "05",
                "Continue",
                "Choose a clean handover or optional ongoing engineering support—without lock-in.",
              ],
            ].map(([number, title, copy]) => (
              <li
                key={number}
                className="grid gap-4 py-7 sm:grid-cols-[4rem_9rem_minmax(0,1fr)] sm:items-baseline"
                data-reveal
              >
                <span className="font-mono text-xs text-accent-foreground">{number}</span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <div data-reveal>
            <p className="eyebrow text-chrome">Decision framework</p>
            <h2 className="display-lg mt-4 text-ink-foreground">
              Fix now. Stabilize next. Rebuild only with reason.
            </h2>
          </div>
          <div className="grid gap-3">
            {[
              {
                icon: Wrench,
                title: "Repair",
                copy: "A bounded defect or integration can be corrected without changing the product foundation.",
              },
              {
                icon: ShieldCheck,
                title: "Stabilize",
                copy: "The product works, but needs stronger data, error, security or deployment boundaries.",
              },
              {
                icon: GitBranch,
                title: "Rebuild selectively",
                copy: "A verified architectural limit requires replacing one part—not automatically starting over.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-ink-border bg-white/[0.035] p-5"
                  data-reveal
                >
                  <div className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/30 text-cyan">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink-foreground">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.copy}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <Section id="review" tone="surface">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
          <div data-reveal>
            <p className="eyebrow">Start with the real blocker</p>
            <h2 className="display-lg mt-4">Send the project, not a polished pitch.</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              A preview link and a clear description of what fails are more useful than a long
              generic enquiry. Share what you have and what is stopping the next step.
            </p>
            <div className="mt-8 rounded-2xl border border-border bg-card p-5">
              <div className="flex items-start gap-3">
                <CircleAlert
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-accent-foreground"
                />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Please do not send passwords, private API keys or production secrets through this
                  form. Access can be arranged safely after the initial review.
                </p>
              </div>
            </div>
          </div>
          <div data-reveal>
            <ProjectReviewForm />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div data-reveal>
            <p className="eyebrow">Vibe Code Rescue / FAQ</p>
            <h2 className="display-lg mt-4">Before you send the build.</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6" data-reveal>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {faq.question}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
        <div
          className="mt-14 flex flex-col gap-5 rounded-2xl bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-8"
          data-reveal
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground/75">
              Already know what is broken?
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">
              Bring the current build. We’ll start from there.
            </p>
          </div>
          <a href="#review" className="btn-base bg-white text-foreground">
            Request a review <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </Section>
    </>
  );
}
