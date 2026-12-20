import { BlurWords } from "@/components/fx/BlurWords";
import { ShaderField } from "@/components/fx/ShaderField";
import { Suspense, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowUpRight, FlaskConical, Play } from "lucide-react";
import { BrandIcon } from "@/components/site/BrandIcon";
import { labSamples, labServices, type LabSample } from "@/data/lab";
import { cn } from "@/lib/utils";
import { fullBleedSamples, sampleComponents } from "./registry";

export function LabCard({ sample, priority = false }: { sample: LabSample; priority?: boolean }) {
  return (
    <a
      href={`/lab/${sample.slug}`}
      data-tilt
      data-cursor-label="Play"
      className="lab-card group relative block overflow-hidden rounded-3xl border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-ink">
        <img
          src={sample.image}
          alt={sample.imageAlt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ink/80 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-ink-foreground uppercase backdrop-blur">
          {sample.serviceIndex} · {sample.service}
        </span>
        <span className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
          <Play aria-hidden className="size-5" />
        </span>
        <span aria-hidden className="lab-card-glare pointer-events-none absolute inset-0" />
      </div>
      <div className="p-5 md:p-6">
        <h3 className="text-lg leading-snug font-semibold md:text-xl">{sample.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{sample.tagline}</p>
      </div>
    </a>
  );
}

function FloatingStack() {
  const picks = [
    "product-configurator",
    "voxel-builder",
    "saas-dashboard",
    "habit-app",
    "orbit-patch",
  ]
    .map((slug) => labSamples.find((sample) => sample.slug === slug)!)
    .filter(Boolean);
  return (
    <div aria-hidden className="lab-stack relative mx-auto h-[22rem] w-full max-w-xl md:h-[28rem]">
      {picks.map((sample, index) => (
        <img
          key={sample.slug}
          src={sample.image}
          alt=""
          loading="eager"
          className="lab-stack-card absolute top-1/2 left-1/2 w-[72%] rounded-2xl border border-white/10 object-cover shadow-2xl"
          style={{ "--i": index, "--n": picks.length } as CSSProperties}
        />
      ))}
    </div>
  );
}

export function LabIndex() {
  const [service, setService] = useState<string>("All");
  const visible =
    service === "All" ? labSamples : labSamples.filter((sample) => sample.service === service);

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-28 pb-16 text-ink-foreground md:pt-36 md:pb-24">
        <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.4} />
        <span
          aria-hidden
          className="grid-faint absolute inset-0 text-ink-foreground opacity-[0.07]"
        />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="mono-label flex items-center gap-2 text-chrome">
              <FlaskConical aria-hidden className="size-3.5" /> Winspire Labs / The Lab
            </p>
            <h1 className="lab-title mt-6">
              <BlurWords>
                Play with
                <br />
                the <span className="text-chrome">work.</span>
              </BlurWords>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted md:text-lg">
              Playable studio samples for every service we offer — 3D commerce, games, AI agents,
              voice AI, automation, apps and rescues. Built by us, running live in your browser.
            </p>
            <dl className="mt-8 flex gap-10">
              <div>
                <dt className="mono-label text-ink-muted">Samples</dt>
                <dd className="mt-1 text-3xl font-semibold">{labSamples.length}</dd>
              </div>
              <div>
                <dt className="mono-label text-ink-muted">Services</dt>
                <dd className="mt-1 text-3xl font-semibold">{labServices.length}</dd>
              </div>
            </dl>
          </div>
          <FloatingStack />
        </div>
      </section>

      <section aria-labelledby="lab-grid-title" className="bg-background">
        <div className="container-x py-16 md:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="lab-grid-title" className="display-lg">
              <BlurWords>
                Every service,
                <br />
                <span className="text-primary">playable.</span>
              </BlurWords>
            </h2>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter samples by service"
            >
              {["All", ...labServices].map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={service === item}
                  onClick={() => setService(item)}
                  className={cn(
                    "min-h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                    service === item
                      ? "border-ink bg-ink text-ink-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((sample, index) => (
              <li key={sample.slug}>
                <LabCard sample={sample} priority={index < 3} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="lab-process-title" className="border-y border-border bg-surface">
        <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="mono-label">How every sample is made</p>
            <h2 id="lab-process-title" className="display-lg mt-4">
              <BlurWords>
                Built fast.
                <br />
                <span className="text-primary">Finished properly.</span>
              </BlurWords>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Each sample goes through the same path as client work: a tight brief, a quick
              prototype, real engineering, playtesting on phones and desktops, then polish.
            </p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {[
              ["01", "Brief", "One question the sample must answer."],
              ["02", "Prototype", "Rough but playable within hours."],
              ["03", "Engineer", "Real state, real performance, accessible controls."],
              ["04", "Playtest", "Keyboard, mouse, touch and reduced motion."],
              ["05", "Polish", "Motion, sound design for UI, empty and error states."],
              ["06", "Ship", "Live on this site, measured and maintained."],
            ].map(([index, title, text]) => (
              <li key={index} className="bg-background p-5">
                <p className="font-mono text-xs text-chrome">{index}</p>
                <p className="mt-2 text-sm font-semibold">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

export function LabSampleView({ sample }: { sample: LabSample }) {
  const Sample = sampleComponents[sample.slug];
  const fullBleed = fullBleedSamples.has(sample.slug);
  const related = [
    ...labSamples.filter((item) => item.slug !== sample.slug && item.service === sample.service),
    ...labSamples.filter((item) => item.slug !== sample.slug && item.service !== sample.service),
  ].slice(0, 3);

  const stage = Sample ? (
    <Suspense
      fallback={<div className="mono-label grid min-h-96 place-items-center">Loading sample…</div>}
    >
      <Sample />
    </Suspense>
  ) : null;

  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-background pt-28 pb-12 md:pt-36 md:pb-16">
        <span aria-hidden className="home-hero-grid pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <a
            href="/lab"
            className="mono-label inline-flex items-center gap-2 hover:text-foreground"
          >
            <ArrowLeft aria-hidden className="size-3.5" /> The Lab
          </a>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
            <div>
              <p className="mono-label text-chrome">
                Studio sample · {sample.serviceIndex} {sample.service}
              </p>
              <h1 className="lab-sample-title mt-4">
                <BlurWords>{sample.title}</BlurWords>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">{sample.tagline}</p>
            </div>
            <div>
              <p className="text-base leading-relaxed text-muted-foreground">
                {sample.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/#contact" className="btn-base btn-primary" data-magnetic>
                  Build something like this <ArrowUpRight aria-hidden className="size-4" />
                </a>
                <a href="/lab" className="btn-base btn-outline">
                  All samples
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {fullBleed ? (
        stage
      ) : (
        <section
          aria-label={`${sample.title} live sample`}
          className={cn(sample.tone === "dark" ? "bg-ink" : "bg-surface")}
        >
          <div className="container-x py-12 md:py-16">{stage}</div>
        </section>
      )}

      <section className="bg-background">
        <div className="container-x grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="mono-label">What it shows</p>
            <ul className="mt-4 grid gap-2.5">
              {sample.highlights.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed">
                  <span aria-hidden className="text-chrome">
                    ✦
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono-label">Built with</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {sample.stack.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm"
                >
                  <BrandIcon name={item} className="size-4" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-samples" className="border-t border-border bg-surface">
        <div className="container-x py-16 md:py-24">
          <div className="flex items-end justify-between gap-6">
            <h2 id="more-samples" className="display-md">
              More from the Lab
            </h2>
            <a
              href="/lab"
              className="mono-label inline-flex items-center gap-2 hover:text-foreground"
            >
              All {labSamples.length} samples <ArrowUpRight aria-hidden className="size-3.5" />
            </a>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <LabCard sample={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
