import { BlurWords } from "@/components/fx/BlurWords";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { labSample } from "@/data/lab";
import { services } from "@/data/services";

/** Colour-coded service lines (one per service page), each with its playable sample. */
export function ServiceLines() {
  return (
    <section aria-labelledby="service-lines-title" className="relative bg-background lg:hidden">
      <div className="container-x py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mono-label">Nine service lines</p>
            <h2 id="service-lines-title" className="display-lg mt-4">
              <BlurWords>
                Pick a line.
                <br />
                <span className="text-primary">Ride it to launch.</span>
              </BlurWords>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Every service has its own page and a playable sample you can try before you talk to us.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const sample = labSample(service.sample);
            return (
              <li key={service.slug}>
                <a
                  href={`/services/${service.slug}`}
                  data-tilt
                  data-cursor-label="Open"
                  className="service-lines-card group relative block overflow-hidden rounded-3xl border border-border bg-card"
                  style={{ "--line": service.color } as CSSProperties}
                >
                  <span aria-hidden className="service-lines-bar block h-1.5" />
                  <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                    {sample ? (
                      <img
                        src={sample.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top opacity-90 transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : null}
                    <span className="absolute top-4 left-4 rounded-full bg-ink/80 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.14em] text-ink-foreground uppercase backdrop-blur">
                      {service.index} · {service.mode}
                    </span>
                    <span
                      aria-hidden
                      className="lab-card-glare pointer-events-none absolute inset-0"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4 p-5">
                    <div>
                      <h3 className="text-xl font-semibold">{service.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{service.tagline}</p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border transition-colors group-hover:border-transparent group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
