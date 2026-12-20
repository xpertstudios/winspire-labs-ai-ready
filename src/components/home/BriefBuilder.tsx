import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import {
  briefDescription,
  briefEvent,
  briefStorageKey,
  draftBrief,
  type Brief,
  type BriefHandoff,
  type BriefMode,
} from "@/lib/brief";
import { playCue } from "@/lib/sound";

const modes: BriefMode[] = ["Build", "Fix", "Automate"];

const examples: { idea: string; mode: BriefMode }[] = [
  { idea: "A Roblox tycoon game with a shop and daily rewards", mode: "Build" },
  { idea: "An AI receptionist that answers calls and books appointments", mode: "Automate" },
  { idea: "My Lovable app is slow and breaks on login", mode: "Fix" },
  { idea: "Sync Shopify orders into HubSpot and send follow-up emails", mode: "Automate" },
];

/**
 * Idea → instant project brief. Visitors describe an idea in one line and get a brief card
 * (service, scope, stack, phases, estimate). "Send this brief" pre-fills the contact form.
 * Everything runs locally and deterministically: no network call, no AI request.
 */
export function BriefBuilder() {
  const [idea, setIdea] = useState("");
  const [mode, setMode] = useState<BriefMode>("Build");
  const [brief, setBrief] = useState<Brief | null>(null);
  const [error, setError] = useState("");
  const stageRef = useRef<HTMLDivElement>(null);

  function generate(nextIdea = idea, nextMode = mode) {
    if (nextIdea.trim().length < 8) {
      setError("Describe your idea in a few more words.");
      playCue("error");
      return;
    }
    setError("");
    setBrief(draftBrief(nextIdea, nextMode));
    playCue("chime");
    // On stacked layouts the card renders below the form: bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      window.requestAnimationFrame(() =>
        stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    generate();
  }

  function pickExample(example: (typeof examples)[number]) {
    setIdea(example.idea);
    setMode(example.mode);
    generate(example.idea, example.mode);
  }

  function send() {
    if (!brief) return;
    const handoff: BriefHandoff = {
      projectType: brief.projectType,
      timeline: brief.timeline,
      description: briefDescription(brief),
    };
    try {
      window.sessionStorage.setItem(briefStorageKey, JSON.stringify(handoff));
    } catch {
      // Storage can be unavailable (private mode); the event below still fills the form.
    }
    window.dispatchEvent(new CustomEvent<BriefHandoff>(briefEvent, { detail: handoff }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#contact");
  }

  return (
    <section aria-labelledby="brief-title" className="brief-builder relative bg-background">
      <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <div>
          <p className="mono-label">Brief builder / instant draft</p>
          <h2 id="brief-title" className="display-lg mt-4 max-w-xl">
            <BlurWords>
              Say it in one line.
              <br />
              <span className="text-primary">Get a project brief.</span>
            </BlurWords>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Describe what you want to build, fix or automate. You get a first-draft brief you can
            send straight to us — it fills in the project form for you.
          </p>

          <form onSubmit={onSubmit} className="mt-10 max-w-xl">
            <fieldset>
              <legend className="text-sm font-medium">What do you need?</legend>
              <div className="mt-3 inline-flex rounded-full border border-border bg-card p-1">
                {modes.map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input
                      type="radio"
                      name="brief-mode"
                      value={option}
                      checked={mode === option}
                      onChange={() => setMode(option)}
                      className="peer sr-only"
                    />
                    <span className="block rounded-full px-5 py-2 text-sm font-medium text-muted-foreground transition-colors peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40">
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label htmlFor="brief-idea" className="mt-6 block text-sm font-medium">
              Your idea
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="brief-idea"
                value={idea}
                onChange={(event) => setIdea(event.target.value)}
                maxLength={240}
                placeholder="e.g. A booking app for my salon with reminders"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "brief-error" : undefined}
                className="min-h-12 flex-1 rounded-xl border border-input bg-card px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
              />
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                <Sparkles aria-hidden className="size-4" /> Draft my brief
              </button>
            </div>
            {error ? (
              <p id="brief-error" className="mt-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </form>

          <div className="mt-6 max-w-xl">
            <p className="mono-label">Or try one</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {examples.map((example) => (
                <li key={example.idea}>
                  <button
                    type="button"
                    onClick={() => pickExample(example)}
                    className="rounded-full border border-border px-3.5 py-2 text-left text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    {example.idea}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={stageRef} className="brief-stage relative scroll-mt-24" aria-live="polite">
          {brief ? (
            <article
              key={`${brief.reference}-${brief.mode}`}
              data-tilt
              className="brief-card relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink p-7 text-ink-foreground shadow-2xl md:p-9"
            >
              <span aria-hidden className="lab-card-glare pointer-events-none absolute inset-0" />
              <header className="flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <p className="font-mono text-[0.65rem] tracking-[0.18em] text-ink-muted uppercase">
                    {brief.reference} · {brief.mode}
                  </p>
                  <h3 className="mt-2 text-3xl font-semibold tracking-tight">{brief.codename}</h3>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.16em] text-chrome uppercase">
                  Instant draft
                </span>
              </header>
              <p className="mt-6 text-lg leading-relaxed">“{brief.idea}”</p>
              <dl className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="mono-label text-ink-muted">Service line</dt>
                  <dd className="mt-2">
                    <a
                      href={`/services/${brief.service.slug}`}
                      className="font-semibold text-primary hover:underline"
                    >
                      {brief.service.index} · {brief.service.name}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="mono-label text-ink-muted">Estimate</dt>
                  <dd className="mt-2 font-semibold">
                    {brief.weeks[0]}–{brief.weeks[1]} weeks
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="mono-label text-ink-muted">First scope</dt>
                  <dd className="mt-2">
                    <ul className="grid gap-1.5 text-sm text-ink-muted sm:grid-cols-2">
                      {brief.scope.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span
                            aria-hidden
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="mono-label text-ink-muted">Phases</dt>
                  <dd className="mt-3">
                    <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {brief.phases.map((phase, index) => (
                        <li
                          key={phase.name}
                          className="brief-phase rounded-xl border border-white/10 bg-white/[0.03] p-3"
                          style={{ animationDelay: `${0.25 + index * 0.1}s` }}
                        >
                          <span className="block font-mono text-[0.6rem] text-ink-muted">
                            0{index + 1}
                          </span>
                          <span className="mt-1 block text-sm font-medium">{phase.name}</span>
                          <span className="mt-1 block text-xs text-ink-muted">{phase.weeks}</span>
                        </li>
                      ))}
                    </ol>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="mono-label text-ink-muted">Suggested stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {brief.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/12 px-3 py-1 text-xs text-ink-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-ink-muted">
                  A starting point, not a quote. We refine it with you.
                </p>
                <button
                  type="button"
                  onClick={send}
                  data-cursor-label="Send"
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold whitespace-nowrap text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Send this brief <ArrowRight aria-hidden className="size-4" />
                </button>
              </div>
            </article>
          ) : (
            <div className="brief-placeholder relative overflow-hidden rounded-[1.75rem] border border-dashed border-border bg-card p-7 md:p-9">
              <p className="font-mono text-[0.65rem] tracking-[0.18em] text-muted-foreground uppercase">
                WL-0000 · Waiting for your idea
              </p>
              <div aria-hidden className="mt-5 space-y-3">
                <span className="block h-7 w-2/3 rounded-lg bg-muted" />
                <span className="block h-4 w-full rounded bg-muted/70" />
                <span className="block h-4 w-5/6 rounded bg-muted/70" />
              </div>
              <div aria-hidden className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[0, 1, 2, 3].map((item) => (
                  <span key={item} className="h-16 rounded-xl bg-muted/60" />
                ))}
              </div>
              <p className="mt-8 text-sm text-muted-foreground">
                Your brief appears here — service line, first scope, phases, stack and an estimate.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
