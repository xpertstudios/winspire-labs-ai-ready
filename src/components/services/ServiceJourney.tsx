import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import { ImageShowcase } from "@/components/fx/ImageShowcase";
import { ShaderField } from "@/components/fx/ShaderField";
import { useScrollProgress } from "@/components/home/motion";
import { labSample } from "@/data/lab";
import { services } from "@/data/services";
import { serviceShots } from "@/lib/serviceShots";
import { playCue } from "@/lib/sound";

/**
 * Pinned scroll guide for the nine service lines (desktop). The service nearest the middle of
 * the screen lights up and the pinned panel shows its real work (playable sample in front,
 * client projects behind) as a 3D deck that turns with scroll. Smaller screens get the
 * ServiceLines card grid.
 */
export function ServiceJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const barRef = useRef<HTMLDivElement>(null);

  useScrollProgress(sectionRef, (value) => {
    stageRef.current?.style.setProperty("--turn", `${(-14 + value * 28).toFixed(2)}deg`);
    if (barRef.current) barRef.current.style.transform = `scaleX(${value})`;
    const middle = window.innerHeight / 2;
    let closest = activeRef.current;
    let best = Number.POSITIVE_INFINITY;
    rowRefs.current.forEach((row, index) => {
      if (!row) return;
      const bounds = row.getBoundingClientRect();
      const distance = Math.abs(bounds.top + bounds.height / 2 - middle);
      if (distance < best) {
        best = distance;
        closest = index;
      }
    });
    if (closest !== activeRef.current) {
      activeRef.current = closest;
      setActive(closest);
      playCue("tick");
    }
  });

  const current = services[active] ?? services[0]!;
  const sample = labSample(current.sample);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="service-journey-title"
      className="service-journey relative hidden bg-ink text-ink-foreground lg:block"
    >
      <div className="container-x grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] gap-16 py-28">
        <div>
          <p className="mono-label text-ink-muted">Nine service lines</p>
          <h2 id="service-journey-title" className="display-lg mt-4 max-w-xl">
            <BlurWords>
              Pick a line.
              <br />
              <span className="text-primary">Ride it to launch.</span>
            </BlurWords>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted">
            Scroll through every service. Each one has its own page and a playable sample you can
            try before you talk to us.
          </p>

          <ol className="mt-16">
            {services.map((service, index) => (
              <li
                key={service.slug}
                ref={(node) => {
                  rowRefs.current[index] = node;
                }}
                data-active={index === active ? "true" : "false"}
                className="service-journey-row flex min-h-[46svh] flex-col justify-center border-t border-white/10"
              >
                <a
                  href={`/services/${service.slug}`}
                  data-cursor-label="Open"
                  className="group block py-10"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-ink-muted uppercase">
                    {service.index} · {service.mode}
                  </span>
                  <span className="mt-3 flex items-center gap-4">
                    <span className="service-journey-name text-[clamp(2.4rem,4.4vw,4.2rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
                      {service.name}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-7 shrink-0 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                    />
                  </span>
                  <span className="mt-4 block max-w-lg text-lg leading-relaxed text-ink-muted">
                    {service.tagline}
                  </span>
                  <span className="service-journey-outcomes mt-6 flex flex-wrap gap-2">
                    {service.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="rounded-full border border-white/12 px-3 py-1.5 text-xs text-ink-muted"
                      >
                        {outcome}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative">
          <div className="sticky top-24 flex h-[calc(100svh-8rem)] flex-col">
            <div
              ref={stageRef}
              className="service-journey-stage relative flex-1 overflow-hidden rounded-[2rem] border border-white/10"
            >
              <ShaderField colors={["#2563ff", "#06b6d4", "#1e3a8a"]} intensity={0.35} />
              <ImageShowcase
                key={current.slug}
                shots={serviceShots(current)}
                caption={sample ? `winspirelabs / lab / ${sample.slug}` : undefined}
                className="absolute inset-x-8 top-14 bottom-32"
              />
              <div className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between font-mono text-[0.65rem] tracking-[0.18em] text-ink-muted uppercase">
                <span>Service guide</span>
                <span aria-live="polite">
                  {current.index} / {String(services.length).padStart(2, "0")}
                </span>
              </div>
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="mono-label text-primary">Now viewing</p>
                  <p
                    key={current.slug}
                    className="service-journey-label mt-2 text-2xl font-semibold"
                  >
                    {current.name}
                  </p>
                </div>
                {sample ? (
                  <a
                    href={`/services/${current.slug}#sample`}
                    data-cursor-label="Play"
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-white/20 bg-ink/60 px-4 text-sm font-medium whitespace-nowrap backdrop-blur transition-colors hover:border-primary hover:bg-primary"
                  >
                    Play the sample <ArrowRight aria-hidden className="size-4" />
                  </a>
                ) : null}
              </div>
            </div>
            <div aria-hidden className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                ref={barRef}
                className="h-full origin-left bg-primary"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
