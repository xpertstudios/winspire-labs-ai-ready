import { BlurWords } from "@/components/fx/BlurWords";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Play, RotateCcw, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { range, useInView, useMediaQuery, useMotionAllowed, useScrollProgress } from "./motion";
import { playCue } from "@/lib/sound";

type Fix = { key: string; label: string; detail: string; start: number; end: number };

const fixes: Fix[] = [
  { key: "database", label: "Database", detail: "Schema + row-level security", start: 6, end: 20 },
  {
    key: "auth",
    label: "Authentication",
    detail: "Sessions + protected routes",
    start: 16,
    end: 32,
  },
  { key: "api", label: "APIs", detail: "Validated, retried, logged", start: 28, end: 44 },
  { key: "payments", label: "Payments", detail: "Verified webhooks", start: 40, end: 56 },
  { key: "testing", label: "Testing", detail: "Critical flows covered", start: 52, end: 68 },
  {
    key: "performance",
    label: "Performance",
    detail: "Faster loads, lighter bundle",
    start: 64,
    end: 80,
  },
  { key: "deploy", label: "Deployment", detail: "CI/CD to production", start: 76, end: 92 },
];

const errors = [
  {
    fix: "auth",
    text: "TypeError: Cannot read properties of undefined (reading 'user')",
    x: "-4%",
    y: "18%",
  },
  { fix: "database", text: "new row violates row-level security policy", x: "46%", y: "4%" },
  { fix: "payments", text: "Webhook signature verification failed", x: "38%", y: "70%" },
  { fix: "deploy", text: "Build failed — 3 errors", x: "-2%", y: "84%" },
];

function amount(percent: number, key: string) {
  const fix = fixes.find((item) => item.key === key)!;
  return range(percent, fix.start, fix.end);
}

/** Inline style for a block that starts misplaced and snaps into place as it gets fixed. */
function broken(percent: number, key: string, x: number, y: number, rotate: number): CSSProperties {
  const left = 1 - amount(percent, key);
  return {
    "--broken": left.toFixed(3),
    transform: `translate(${(x * left).toFixed(1)}px, ${(y * left).toFixed(1)}px) rotate(${(rotate * left).toFixed(2)}deg)`,
  } as CSSProperties;
}

export function RescueLab({ index = "02" }: { index?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const motion = useMotionAllowed();
  const desktop = useMediaQuery("(min-width: 1024px) and (min-height: 640px)");
  const pinned = motion && desktop;
  const inView = useInView(sectionRef, { rootMargin: "-20% 0px" });
  const [percent, setPercent] = useState(100);
  const [played, setPlayed] = useState(false);
  const autoplayFrame = useRef(0);

  // Start broken whenever motion is available; fully fixed otherwise (and on the server).
  useEffect(() => {
    setPercent(motion ? 0 : 100);
    setPlayed(false);
  }, [motion, pinned]);

  useScrollProgress(
    sectionRef,
    (progress) => setPercent(Math.round(range(progress, 0.05, 0.86) * 100)),
    pinned,
  );

  function runFix(from = 0) {
    window.cancelAnimationFrame(autoplayFrame.current);
    const start = performance.now();
    const duration = 4200 * (1 - from / 100);
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 2);
      setPercent(Math.round(from + (100 - from) * eased));
      if (t < 1) autoplayFrame.current = window.requestAnimationFrame(tick);
    };
    autoplayFrame.current = window.requestAnimationFrame(tick);
  }

  // On phones and tablets, play the rescue once when it first comes into view.
  useEffect(() => {
    if (pinned || !motion || !inView || played) return;
    setPlayed(true);
    runFix(0);
  }, [pinned, motion, inView, played]);

  useEffect(() => () => window.cancelAnimationFrame(autoplayFrame.current), []);

  const wasStable = useRef(true);
  useEffect(() => {
    const isStable = percent >= 92;
    if (isStable && !wasStable.current) playCue("chime");
    wasStable.current = isStable;
  }, [percent]);

  const fixedCount = fixes.filter((fix) => percent >= fix.end).length;
  const stable = percent >= 92;
  const stability = Math.round(14 + percent * 0.86);
  const noise = (1 - percent / 100).toFixed(3);

  return (
    <section
      ref={sectionRef}
      id="vibe-coding"
      data-pin={pinned ? "true" : undefined}
      aria-labelledby="rescue-title"
      className={cn("relative scroll-mt-16 bg-ink text-ink-foreground", pinned && "h-[270vh]")}
    >
      <div className={cn("overflow-hidden", pinned ? "sticky top-0 flex h-svh items-center" : "")}>
        <span
          aria-hidden
          className="grid-faint absolute inset-0 text-ink-foreground opacity-[0.08]"
        />
        <div
          className={cn(
            "container-x relative grid w-full gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center lg:gap-14",
            pinned ? "pt-16" : "py-20 md:py-28",
          )}
        >
          <div>
            <p className="mono-label flex items-center gap-3 text-ink-muted">
              <span className="text-chrome">{index}</span> Rescue lab
              <span aria-hidden className="rule-line flex-1 text-ink-muted" />
            </p>
            <h2 id="rescue-title" className="home-rescue-heading mt-7 text-ink-foreground">
              <BlurWords>
                Vibe coded.
                <br />
                <span className="text-chrome">Engineer finished.</span>
              </BlurWords>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted md:text-lg">
              AI can get you to version one fast. We take it the rest of the way — the parts that
              decide whether real users can trust it.
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:max-w-md">
              {fixes.map((fix) => {
                const done = percent >= fix.end;
                return (
                  <li key={fix.key} className="flex items-center gap-2.5 text-sm">
                    <span
                      className={cn(
                        "grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                        done
                          ? "border-emerald-400 bg-emerald-400 text-ink"
                          : "border-ink-border text-transparent",
                      )}
                    >
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    <span className={done ? "text-ink-foreground" : "text-ink-muted"}>
                      {fix.label}
                      <span className="sr-only">{done ? " — fixed" : " — pending"}</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="/vibe-code-rescue" className="btn-base btn-ink" data-magnetic>
                Make My App Production Ready <ArrowUpRight aria-hidden className="size-4" />
              </a>
              {pinned ? (
                <span className="mono-label text-ink-muted">Scroll to run the rescue ↓</span>
              ) : null}
            </div>

            {!pinned ? (
              <div className="mt-8 rounded-2xl border border-ink-border p-4">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="rescue-progress" className="mono-label text-ink-muted">
                    Drag to fix it
                  </label>
                  <button
                    type="button"
                    onClick={() => runFix(percent >= 100 ? 0 : percent)}
                    className="mono-label inline-flex min-h-11 items-center gap-2 text-chrome hover:text-ink-foreground"
                  >
                    {percent >= 100 ? (
                      <RotateCcw aria-hidden className="size-3.5" />
                    ) : (
                      <Play aria-hidden className="size-3.5" />
                    )}
                    {percent >= 100 ? "Replay" : "Auto-fix"}
                  </button>
                </div>
                <input
                  id="rescue-progress"
                  type="range"
                  min={0}
                  max={100}
                  value={percent}
                  aria-valuetext={`${percent}% repaired, ${fixedCount} of ${fixes.length} areas fixed`}
                  onChange={(event) => {
                    window.cancelAnimationFrame(autoplayFrame.current);
                    setPercent(Number(event.target.value));
                  }}
                  className="home-range mt-3 w-full"
                />
              </div>
            ) : null}
          </div>

          <figure
            className="home-rescue relative"
            style={{ "--noise": noise } as CSSProperties}
            aria-label={`Illustrative app repair: ${fixedCount} of ${fixes.length} areas fixed`}
          >
            <div className="home-rescue-window relative overflow-hidden rounded-2xl border border-ink-border bg-[#0e1529] shadow-2xl">
              <div className="flex items-center gap-3 border-b border-ink-border px-4 py-3">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="min-w-0 flex-1 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[0.65rem] text-ink-muted">
                  your-app.preview / dashboard
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.12em] uppercase transition-colors",
                    stable
                      ? "bg-emerald-400/15 text-emerald-300"
                      : "bg-[#ff3d5a]/15 text-[#ff8095]",
                  )}
                >
                  {stable ? "Stable" : "Broken"}
                </span>
              </div>

              <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-4 p-4 sm:grid-cols-[8.5rem_minmax(0,1fr)] md:p-5">
                <div
                  className="home-rescue-block space-y-2.5 rounded-xl border border-white/5 bg-white/[0.03] p-2.5 sm:p-3"
                  style={broken(percent, "auth", -18, 26, -6)}
                >
                  <span className="block h-6 rounded-md bg-primary/70" />
                  {[0, 1, 2, 3, 4].map((item) => (
                    <span
                      key={item}
                      className="block h-2 rounded-full bg-white/10"
                      style={{ width: `${88 - item * 9}%` }}
                    />
                  ))}
                </div>

                <div className="min-w-0 space-y-4">
                  <div
                    className="home-rescue-block flex items-center justify-between gap-3"
                    style={broken(percent, "testing", 30, -14, 3)}
                  >
                    <span className="home-rescue-title text-base font-semibold sm:text-lg">
                      Dashboard
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="hidden h-7 w-24 rounded-lg bg-white/[0.06] sm:block" />
                      <span className="size-7 rounded-full bg-gradient-to-br from-primary to-cyan" />
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {[
                      [-24, 18, -8],
                      [10, -26, 7],
                      [26, 14, -4],
                    ].map(([x, y, r], item) => (
                      <div
                        key={item}
                        className="home-rescue-block rounded-xl border border-white/5 bg-white/[0.04] p-2.5 sm:p-3"
                        style={broken(percent, "database", x!, y!, r!)}
                      >
                        <span className="block h-1.5 w-10 rounded-full bg-white/15" />
                        <span className="mt-3 block h-4 w-3/4 rounded bg-white/25" />
                        <span className="mt-2 block h-1.5 w-1/2 rounded-full bg-emerald-400/50" />
                      </div>
                    ))}
                  </div>

                  <div
                    className="home-rescue-block rounded-xl border border-white/5 bg-white/[0.03] p-3"
                    style={broken(percent, "performance", -30, 20, 4)}
                  >
                    <div className="flex h-24 items-end gap-1.5 sm:h-28">
                      {[38, 54, 46, 70, 62, 84, 76, 92, 68, 88, 96, 80].map((height, item) => (
                        <span
                          key={item}
                          className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary"
                          style={{
                            height: `${height * (0.35 + 0.65 * amount(percent, "performance"))}%`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div
                    className="home-rescue-block space-y-2"
                    style={broken(percent, "api", 22, 16, -3)}
                  >
                    {[0, 1, 2].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2"
                      >
                        <span className="size-5 rounded-full bg-white/10" />
                        <span className="h-2 flex-1 rounded-full bg-white/10" />
                        <span className="h-5 w-14 rounded-full bg-cyan/20" />
                      </div>
                    ))}
                  </div>

                  <div
                    className="home-rescue-block flex justify-end"
                    style={broken(percent, "payments", -40, 10, 8)}
                  >
                    <span className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
                      Upgrade plan
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-ink-border px-4 py-3 font-mono text-[0.65rem]">
                <span className={stable ? "text-emerald-300" : "text-[#ff8095]"}>
                  {stable
                    ? "✓ Deployed to production"
                    : percent > 8
                      ? "… Diagnosing and repairing"
                      : "✗ Build failed"}
                </span>
                <span className="text-ink-muted">
                  Stability <span className="tabular-nums text-ink-foreground">{stability}%</span>
                </span>
              </div>
              <span aria-hidden className="home-rescue-scan pointer-events-none absolute inset-0" />
            </div>

            {errors.map((error) => {
              const left = 1 - amount(percent, error.fix);
              return (
                <span
                  key={error.text}
                  aria-hidden
                  className="home-rescue-toast pointer-events-none absolute flex max-w-[15rem] items-start gap-2 rounded-lg border border-[#ff3d5a]/50 bg-[#1a0d16]/95 px-3 py-2 font-mono text-[0.6rem] leading-snug text-[#ffb3c0] shadow-xl sm:max-w-[17rem] sm:text-[0.65rem]"
                  style={{
                    left: error.x,
                    top: error.y,
                    opacity: left,
                    transform: `translateY(${((1 - left) * -14).toFixed(1)}px) scale(${(0.94 + left * 0.06).toFixed(3)})`,
                  }}
                >
                  <TriangleAlert aria-hidden className="mt-px size-3 shrink-0" />
                  {error.text}
                  <X aria-hidden className="ml-1 mt-px size-3 shrink-0 opacity-60" />
                </span>
              );
            })}

            <figcaption className="mono-label mt-4 flex items-center justify-between gap-4 text-ink-muted">
              <span>Illustrative rescue — not client data</span>
              <span className="tabular-nums">
                {fixedCount}/{fixes.length} fixed
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
