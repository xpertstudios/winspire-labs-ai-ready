import { useState } from "react";
import { Check, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Fix = {
  id: string;
  label: string;
  detail: string;
  lcp: number;
  inp: number;
  cls: number;
  js: number;
  api: number;
};

const fixes: Fix[] = [
  {
    id: "images",
    label: "Compress and lazy-load images",
    detail: "AVIF/WebP, sized srcset, priority hero",
    lcp: 2.6,
    inp: 0,
    cls: 0,
    js: 0,
    api: 0,
  },
  {
    id: "bundle",
    label: "Split the JavaScript bundle",
    detail: "Route-level chunks, drop unused libraries",
    lcp: 0.9,
    inp: 300,
    cls: 0,
    js: 1.5,
    api: 0,
  },
  {
    id: "cache",
    label: "Cache API responses",
    detail: "Edge cache + stale-while-revalidate",
    lcp: 0.7,
    inp: 60,
    cls: 0,
    js: 0,
    api: 1250,
  },
  {
    id: "indexes",
    label: "Add database indexes",
    detail: "Fix two slow queries found in logs",
    lcp: 0.4,
    inp: 0,
    cls: 0,
    js: 0,
    api: 380,
  },
  {
    id: "layout",
    label: "Reserve space for late content",
    detail: "Fixed media ratios, skeletons",
    lcp: 0,
    inp: 0,
    cls: 0.26,
    js: 0,
    api: 0,
  },
  {
    id: "fonts",
    label: "Stop render-blocking fonts",
    detail: "Preload + font-display: swap",
    lcp: 0.5,
    inp: 0,
    cls: 0.03,
    js: 0,
    api: 0,
  },
];

const base = { lcp: 6.9, inp: 560, cls: 0.32, js: 2.4, api: 1850 };

function rate(value: number, good: number, poor: number): "good" | "ok" | "poor" {
  return value <= good ? "good" : value <= poor ? "ok" : "poor";
}

const tone = {
  good: "text-emerald-600 bg-emerald-500/10 border-emerald-500/30",
  ok: "text-amber-600 bg-amber-500/10 border-amber-500/30",
  poor: "text-[#e11d48] bg-[#e11d48]/10 border-[#e11d48]/30",
} as const;

/** A sample performance rescue: toggle the fixes and watch the Core Web Vitals recover. */
export function PerformanceRescue() {
  const [applied, setApplied] = useState<string[]>([]);
  const active = fixes.filter((fix) => applied.includes(fix.id));
  const sum = (key: keyof Omit<Fix, "id" | "label" | "detail">) =>
    active.reduce((total, fix) => total + fix[key], 0);
  const metrics = {
    lcp: Math.max(1.4, base.lcp - sum("lcp")),
    inp: Math.max(90, base.inp - sum("inp")),
    cls: Math.max(0.02, base.cls - sum("cls")),
    js: Math.max(0.6, base.js - sum("js")),
    api: Math.max(140, base.api - sum("api")),
  };
  const score = Math.round(
    Math.min(
      100,
      Math.max(
        5,
        100 -
          (metrics.lcp - 1.2) * 6 -
          (metrics.inp - 80) * 0.03 -
          metrics.cls * 60 -
          (metrics.api - 120) * 0.004,
      ),
    ),
  );
  const scoreTone = score >= 90 ? "#10b981" : score >= 50 ? "#f59e0b" : "#e11d48";
  const circumference = 2 * Math.PI * 52;

  const vitals = [
    {
      label: "Largest Contentful Paint",
      value: `${metrics.lcp.toFixed(1)} s`,
      state: rate(metrics.lcp, 2.5, 4),
    },
    {
      label: "Interaction to Next Paint",
      value: `${Math.round(metrics.inp)} ms`,
      state: rate(metrics.inp, 200, 500),
    },
    {
      label: "Cumulative Layout Shift",
      value: metrics.cls.toFixed(2),
      state: rate(metrics.cls, 0.1, 0.25),
    },
  ];

  const waterfall = [
    { label: "HTML", start: 0, length: 0.4 },
    { label: "Fonts", start: 0.4, length: applied.includes("fonts") ? 0.3 : 1.1 },
    { label: "app.js", start: 0.5, length: metrics.js * 1.1 },
    { label: "hero.jpg", start: 0.6, length: applied.includes("images") ? 0.6 : 3.2 },
    { label: "/api/data", start: 1, length: metrics.api / 600 },
  ];
  const span = Math.max(...waterfall.map((item) => item.start + item.length));

  function toggle(id: string) {
    setApplied((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="grid content-start gap-3">
        <div className="flex items-center justify-between">
          <p className="mono-label">Apply fixes</p>
          <button
            type="button"
            onClick={() =>
              setApplied(applied.length === fixes.length ? [] : fixes.map((fix) => fix.id))
            }
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-xs font-semibold text-ink-foreground hover:bg-primary"
          >
            <Wand2 aria-hidden className="size-3.5" />{" "}
            {applied.length === fixes.length ? "Reset" : "Apply all"}
          </button>
        </div>
        {fixes.map((fix) => {
          const on = applied.includes(fix.id);
          return (
            <button
              key={fix.id}
              type="button"
              role="switch"
              aria-checked={on}
              onClick={() => toggle(fix.id)}
              className={cn(
                "flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors",
                on
                  ? "border-emerald-500/40 bg-emerald-500/5"
                  : "border-border bg-card hover:border-primary/40",
              )}
            >
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors",
                  on ? "border-emerald-500 bg-emerald-500 text-white" : "border-border",
                )}
              >
                {on ? <Check aria-hidden className="size-3.5" strokeWidth={3} /> : null}
              </span>
              <span>
                <span className="block text-sm font-semibold">{fix.label}</span>
                <span className="block text-xs text-muted-foreground">{fix.detail}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="grid min-w-0 content-start gap-4 rounded-3xl bg-ink p-5 text-ink-foreground md:p-6"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-center gap-6">
          <div className="relative size-32">
            <svg viewBox="0 0 120 120" className="-rotate-90" aria-hidden>
              <circle cx="60" cy="60" r="52" stroke="#1e293b" strokeWidth="10" fill="none" />
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke={scoreTone}
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - score / 100)}
                style={{ transition: "stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1), stroke .4s" }}
              />
            </svg>
            <span
              className="absolute inset-0 grid place-items-center text-4xl font-semibold tabular-nums"
              style={{ color: scoreTone }}
            >
              {score}
            </span>
          </div>
          <div>
            <p className="mono-label text-ink-muted">Performance score</p>
            <p className="mt-1 text-sm text-ink-muted">
              {applied.length}/{fixes.length} fixes · JS {metrics.js.toFixed(1)} MB · API p95{" "}
              {Math.round(metrics.api)} ms
            </p>
          </div>
        </div>
        <ul className="grid gap-2 sm:grid-cols-3">
          {vitals.map((vital) => (
            <li key={vital.label} className={cn("rounded-xl border p-3", tone[vital.state])}>
              <p className="text-[0.65rem] leading-tight font-medium opacity-90">{vital.label}</p>
              <p className="mt-1 text-lg font-semibold tabular-nums">{vital.value}</p>
            </li>
          ))}
        </ul>
        <div>
          <p className="mono-label text-ink-muted">Load waterfall</p>
          <ul className="mt-3 grid gap-2">
            {waterfall.map((item) => (
              <li
                key={item.label}
                className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3 font-mono text-[0.7rem]"
              >
                <span className="text-ink-muted">{item.label}</span>
                <span className="relative h-3 rounded-full bg-white/5">
                  <span
                    className="absolute inset-y-0 rounded-full bg-gradient-to-r from-primary to-cyan transition-all duration-500"
                    style={{
                      left: `${(item.start / span) * 100}%`,
                      width: `${(item.length / span) * 100}%`,
                    }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-ink-border pt-4 text-xs text-ink-muted">
          Illustrative audit of a sample app. Thresholds follow Google's Core Web Vitals guidance.
        </p>
      </div>
    </div>
  );
}
