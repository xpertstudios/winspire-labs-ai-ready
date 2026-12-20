import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { BlurWords } from "@/components/fx/BlurWords";
import { clientWork, workCategories, type WorkItem } from "@/lib/portfolioView";
import { playCue } from "@/lib/sound";
import { KindBadge, WorkPoster } from "./shared";

const buses = workCategories
  .map((category) => ({ category, items: clientWork.filter((item) => item.category === category) }))
  .filter((bus) => bus.items.length > 0);

/**
 * Portfolio as a circuit board: each service is a trace, each project a chip on it, with
 * pulses running along the traces. Pointing at (or focusing) a chip powers it up and shows
 * its real screenshot on the scope panel beside the board.
 */
export function CircuitMap() {
  const [active, setActive] = useState<WorkItem>(buses[0]!.items[0]!);

  function power(item: WorkItem) {
    if (item.slug === active.slug) return;
    setActive(item);
    playCue("tick");
  }

  return (
    <section
      aria-labelledby="circuit-title"
      className="ps-circuit relative overflow-hidden bg-ink text-ink-foreground"
    >
      <span aria-hidden className="ps-circuit-dots pointer-events-none absolute inset-0" />
      <div className="container-x relative section-y">
        <div data-reveal className="max-w-3xl">
          <p className="mono-label text-chrome">Portfolio map</p>
          <h2 id="circuit-title" className="display-lg mt-4">
            <BlurWords>
              Every project, wired to <span className="text-cyan">the service behind it.</span>
            </BlurWords>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            Each trace is a service line. Each chip is a project we shipped or prototyped on it.
            Point at one to power it up.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
          <ol className="ps-board relative rounded-3xl border border-white/10 p-4 sm:p-6">
            {buses.map((bus, busIndex) => (
              <li
                key={bus.category}
                className="ps-bus relative grid gap-3 py-5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-center"
                style={{ "--bus": busIndex } as CSSProperties}
              >
                <div className="relative z-10">
                  <p className="font-mono text-[0.62rem] tracking-[0.18em] text-ink-muted uppercase">
                    Bus {String(busIndex + 1).padStart(2, "0")} · {bus.items.length}{" "}
                    {bus.items.length === 1 ? "chip" : "chips"}
                  </p>
                  <p className="mt-1 font-semibold">{bus.category}</p>
                </div>
                <div className="ps-trace relative">
                  <span aria-hidden className="ps-trace-line" />
                  <span aria-hidden className="ps-pulse" />
                  <span aria-hidden className="ps-pulse ps-pulse-late" />
                  <ul className="relative z-10 flex flex-wrap gap-2.5">
                    {bus.items.map((item) => {
                      const on = item.slug === active.slug;
                      return (
                        <li key={item.slug}>
                          <a
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noreferrer" : undefined}
                            data-on={on ? "true" : "false"}
                            data-cursor-label="Open"
                            onPointerEnter={() => power(item)}
                            onFocus={() => power(item)}
                            className="ps-chip inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 font-mono text-[0.68rem] tracking-[0.08em] uppercase"
                          >
                            <span aria-hidden className="ps-chip-led" />
                            {item.name}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <aside
            aria-live="polite"
            className="ps-scope rounded-3xl border border-white/10 p-4 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="flex items-center justify-between font-mono text-[0.62rem] tracking-[0.18em] text-ink-muted uppercase">
              <span>Scope</span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden className="ps-scope-led" /> Live signal
              </span>
            </div>
            <div
              key={active.slug}
              className="ps-scope-screen mt-3 aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#0e1529]"
            >
              <WorkPoster item={active} eager />
            </div>
            <div key={`${active.slug}-text`} className="ps-scope-text mt-4">
              <div className="flex items-center justify-between gap-3">
                <p className="mono-label text-ink-muted">{active.category}</p>
                <KindBadge kind={active.kind} />
              </div>
              <h3 className="mt-2 text-xl font-semibold">{active.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{active.summary}</p>
              <a
                href={active.href}
                target={active.external ? "_blank" : undefined}
                rel={active.external ? "noreferrer" : undefined}
                data-magnetic
                className="btn-base btn-primary mt-5"
              >
                {active.action} <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
