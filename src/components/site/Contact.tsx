import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, LoaderCircle, TriangleAlert } from "lucide-react";
import { Section, SectionHeading } from "./primitives";
import { brand } from "./brand";
import { briefEvent, briefStorageKey, type BriefHandoff } from "@/lib/brief";

const projectTypes = [
  "Website",
  "Mobile App",
  "SaaS",
  "AI Agent",
  "Automation",
  "Ecommerce",
  "Fix Existing Project",
  "Other",
];

const budgets = ["Under $500", "$500–$1,000", "$1,000–$3,000", "$3,000–$5,000", "$5,000+"];
const timelines = ["ASAP", "2–4 weeks", "1–3 months", "3+ months", "Flexible"];

const fieldClass =
  "mt-2 min-h-11 w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-60";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fromBrief, setFromBrief] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // A brief drafted with the BriefBuilder pre-fills the form (same page via an event,
  // or from another page via sessionStorage).
  useEffect(() => {
    const apply = (handoff: BriefHandoff) => {
      const form = formRef.current;
      if (!form) return;
      const description = form.elements.namedItem("description");
      if (description instanceof HTMLTextAreaElement) description.value = handoff.description;
      const timeline = form.elements.namedItem("timeline");
      if (timeline instanceof HTMLSelectElement) timeline.value = handoff.timeline;
      const radio = form.querySelector<HTMLInputElement>(
        `input[name="project_type"][value="${CSS.escape(handoff.projectType)}"]`,
      );
      if (radio) radio.checked = true;
      setFromBrief(true);
    };
    try {
      const stored = window.sessionStorage.getItem(briefStorageKey);
      if (stored) apply(JSON.parse(stored) as BriefHandoff);
    } catch {
      // Ignore unavailable storage or a malformed brief.
    }
    const onBrief = (event: Event) => apply((event as CustomEvent<BriefHandoff>).detail);
    window.addEventListener(briefEvent, onBrief);
    return () => window.removeEventListener(briefEvent, onBrief);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");

    try {
      const response = await fetch("/api/project-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name") ?? "").trim(),
          email: String(formData.get("email") ?? "").trim(),
          company: String(formData.get("company") ?? "").trim() || null,
          website: String(formData.get("website") ?? "").trim() || null,
          project_type: String(formData.get("project_type") ?? ""),
          description: String(formData.get("description") ?? "").trim(),
          budget: String(formData.get("budget") ?? "") || null,
          timeline: String(formData.get("timeline") ?? "") || null,
          contact_url: String(formData.get("contact_url") ?? ""),
        }),
      });

      if (!response.ok) throw new Error(`Submission failed with status ${response.status}`);
    } catch (error) {
      console.error("Project request submission failed", error);
      setStatus("error");
      return;
    }

    form.reset();
    try {
      window.sessionStorage.removeItem(briefStorageKey);
    } catch {
      // Storage unavailable: nothing to clear.
    }
    setFromBrief(false);
    setStatus("success");
  }

  const submitting = status === "submitting";

  return (
    <Section id="contact" tone="surface">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact / Project request"
            title="Start a project."
            copy="Tell Winspire Labs about the problem, opportunity or system you want to improve. We'll reply with useful next steps and a realistic path forward."
          />
          <dl className="mt-10 divide-y divide-border border-t border-border">
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
              <dt className="mono-label">Email</dt>
              <dd>
                <a
                  href={`mailto:${brand.email}`}
                  className="break-all text-sm transition-colors hover:text-primary"
                >
                  {brand.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
              <dt className="mono-label">Phone</dt>
              <dd>
                <a
                  href={`tel:${brand.phoneHref}`}
                  className="text-sm transition-colors hover:text-primary"
                >
                  {brand.phone}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
              <dt className="mono-label">Message</dt>
              <dd>
                <a
                  href={brand.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm transition-colors hover:text-primary"
                  aria-label={`Message Winspire Labs at ${brand.whatsapp}`}
                >
                  {brand.whatsapp}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[6rem_minmax(0,1fr)]">
              <dt className="mono-label">Based</dt>
              <dd className="font-mono text-xs tracking-[0.14em] uppercase">Remote / Global</dd>
            </div>
          </dl>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="card-surface p-6 md:p-8"
          aria-busy={submitting}
        >
          <div className="mb-7 flex items-center justify-between border-b border-border pb-5">
            <span className="mono-label text-foreground">Project brief / WL-REQ</span>
            <span className="flex items-center gap-2 font-mono text-[0.625rem] tracking-[0.12em] uppercase text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" /> Secure submission
            </span>
          </div>
          {fromBrief ? (
            <p
              role="status"
              className="mb-6 rounded-xl border border-primary/30 bg-primary/5 px-4 py-3 text-sm"
            >
              Your drafted brief is filled in below. Add your name and email, adjust anything, then
              send.
            </p>
          ) : null}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                disabled={submitting}
                className={fieldClass}
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={255}
                disabled={submitting}
                className={fieldClass}
                placeholder="you@company.com"
              />
            </div>
            <div className="sm:col-span-2">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="company" className="text-sm font-medium">
                    Company <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    maxLength={150}
                    disabled={submitting}
                    className={fieldClass}
                    placeholder="Company or organization"
                  />
                </div>
                <div>
                  <label htmlFor="website" className="text-sm font-medium">
                    Website <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="website"
                    name="website"
                    type="url"
                    autoComplete="url"
                    maxLength={500}
                    disabled={submitting}
                    className={fieldClass}
                    placeholder="https://yourproject.com"
                  />
                </div>
              </div>
            </div>
            <fieldset className="sm:col-span-2" disabled={submitting}>
              <legend className="text-sm font-medium">Project type</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {projectTypes.map((projectType) => {
                  const inputId = `project-type-${projectType.toLowerCase().replaceAll(" ", "-")}`;
                  return (
                    <label key={projectType} htmlFor={inputId} className="cursor-pointer">
                      <input
                        id={inputId}
                        name="project_type"
                        type="radio"
                        value={projectType}
                        required
                        className="peer sr-only"
                      />
                      <span className="flex min-h-12 items-center justify-center rounded-lg border border-input bg-card px-3 py-2 text-center font-mono text-[0.58rem] uppercase tracking-[0.09em] text-muted-foreground transition-colors hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40">
                        {projectType}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <div className="sm:col-span-2">
              <label htmlFor="description" className="text-sm font-medium">
                Project description
              </label>
              <textarea
                id="description"
                name="description"
                required
                minLength={20}
                maxLength={5000}
                rows={6}
                disabled={submitting}
                className={fieldClass}
                placeholder="What are you building, fixing or automating? What does success look like?"
              />
            </div>
            <div>
              <label htmlFor="budget" className="text-sm font-medium">
                Budget
              </label>
              <select
                id="budget"
                name="budget"
                defaultValue=""
                disabled={submitting}
                className={fieldClass}
              >
                <option value="">Select a range</option>
                {budgets.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="timeline" className="text-sm font-medium">
                Timeline
              </label>
              <select
                id="timeline"
                name="timeline"
                defaultValue=""
                disabled={submitting}
                className={fieldClass}
              >
                <option value="">Select a timeline</option>
                {timelines.map((timeline) => (
                  <option key={timeline} value={timeline}>
                    {timeline}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact_url">Leave this field empty</label>
            <input
              id="contact_url"
              name="contact_url"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || status === "success"}
            className="btn-base btn-primary mt-7 min-h-11 w-full sm:w-auto"
          >
            {submitting ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : null}
            {submitting ? "Sending project brief…" : "Send project brief"}
            {!submitting ? <ArrowRight aria-hidden className="size-4" /> : null}
          </button>

          <div className="mt-5 min-h-12" role="status" aria-live="polite">
            {status === "success" ? (
              <p className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/10 p-4 text-sm leading-relaxed">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>
                  <strong>Project received.</strong> Thanks—we'll review your brief and get back to
                  you.
                </span>
              </p>
            ) : null}
            {status === "error" ? (
              <p className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm leading-relaxed">
                <TriangleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
                <span>
                  Something went wrong. Please try again or email us directly at{" "}
                  <a className="underline" href={`mailto:${brand.email}`}>
                    {brand.email}
                  </a>
                  .
                </span>
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  );
}
