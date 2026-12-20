import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, Home, Moon, Settings, Sun, Users, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type Range = 7 | 30 | 90;

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function series(range: Range) {
  const random = seeded(range * 97);
  let mrr = 18400;
  return Array.from({ length: range }, (_, index) => {
    mrr += 60 + random() * 260 - (random() < 0.15 ? 400 : 0);
    const date = new Date(2026, 11, 17 - (range - 1 - index));
    return {
      label: date.toLocaleDateString("en", { month: "short", day: "numeric" }),
      mrr: Math.round(mrr),
      active: Math.round(1200 + index * (900 / range) + random() * 140),
    };
  });
}

const channels = [
  { name: "Organic", value: 42 },
  { name: "Referral", value: 27 },
  { name: "Ads", value: 18 },
  { name: "Partners", value: 13 },
];

const accounts = [
  { name: "Northwind Studio", plan: "Scale", status: "Active", mrr: 499 },
  { name: "Brightpath Clinics", plan: "Growth", status: "Trial", mrr: 0 },
  { name: "Lumen Logistics", plan: "Scale", status: "Active", mrr: 499 },
  { name: "Oakline Legal", plan: "Starter", status: "At risk", mrr: 79 },
];

/** "Pulse" — a sample SaaS analytics dashboard with range switching and theming. */
export function SaasDashboard() {
  const [range, setRange] = useState<Range>(30);
  const [dark, setDark] = useState(false);
  const data = useMemo(() => series(range), [range]);
  const first = data[0]!;
  const last = data[data.length - 1]!;
  const growth = ((last.mrr - first.mrr) / first.mrr) * 100;
  const tick = dark ? "#94a3b8" : "#64748b";
  const grid = dark ? "#1e293b" : "#e2e8f0";

  const kpis = [
    { label: "MRR", value: `$${(last.mrr / 1000).toFixed(1)}k`, delta: `+${growth.toFixed(1)}%` },
    { label: "Active users", value: last.active.toLocaleString("en"), delta: "+8.2%" },
    { label: "Trial → paid", value: "31%", delta: "+2.4 pts" },
    { label: "Churn", value: "1.9%", delta: "−0.3 pts" },
  ];

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border shadow-2xl",
        dark
          ? "border-slate-800 bg-[#0b1020] text-slate-100"
          : "border-border bg-white text-slate-900",
      )}
    >
      <div className="grid md:grid-cols-[4rem_minmax(0,1fr)]">
        <nav
          aria-label="Sample app"
          className={cn(
            "hidden flex-col items-center gap-3 border-r py-5 md:flex",
            dark ? "border-slate-800" : "border-slate-100",
          )}
        >
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
            <Zap aria-hidden className="size-4" />
          </span>
          {[Home, BarChart3, Users, Settings].map((Icon, index) => (
            <span
              key={index}
              className={cn(
                "grid size-9 place-items-center rounded-xl",
                index === 1 ? (dark ? "bg-slate-800" : "bg-slate-100") : "opacity-60",
              )}
            >
              <Icon aria-hidden className="size-4" />
            </span>
          ))}
        </nav>
        <div className="min-w-0 p-4 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className={cn("text-xs", dark ? "text-slate-400" : "text-slate-500")}>
                Pulse · Analytics
              </p>
              <p className="text-lg font-semibold">Revenue overview</p>
            </div>
            <div className="flex items-center gap-2">
              <div
                className={cn("flex rounded-full p-1", dark ? "bg-slate-800" : "bg-slate-100")}
                role="group"
                aria-label="Date range"
              >
                {([7, 30, 90] as Range[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={range === value}
                    onClick={() => setRange(value)}
                    className={cn(
                      "min-h-9 rounded-full px-3 text-xs font-semibold",
                      range === value ? "bg-primary text-white" : "opacity-70",
                    )}
                  >
                    {value}d
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setDark((value) => !value)}
                aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
                className={cn(
                  "grid size-9 place-items-center rounded-full",
                  dark ? "bg-slate-800" : "bg-slate-100",
                )}
              >
                {dark ? (
                  <Sun aria-hidden className="size-4" />
                ) : (
                  <Moon aria-hidden className="size-4" />
                )}
              </button>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {kpis.map((kpi) => (
              <div
                key={kpi.label}
                className={cn(
                  "rounded-2xl border p-4",
                  dark ? "border-slate-800 bg-slate-900/60" : "border-slate-100 bg-slate-50",
                )}
              >
                <dt className={cn("text-xs", dark ? "text-slate-400" : "text-slate-500")}>
                  {kpi.label}
                </dt>
                <dd className="mt-1 flex items-baseline gap-2">
                  <span className="text-xl font-semibold tabular-nums">{kpi.value}</span>
                  <span className="text-xs font-semibold text-emerald-500">{kpi.delta}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div
              className={cn(
                "rounded-2xl border p-4",
                dark ? "border-slate-800" : "border-slate-100",
              )}
            >
              <p className="text-sm font-semibold">Monthly recurring revenue</p>
              <div className="mt-3 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data} margin={{ left: -12, right: 8, top: 8 }}>
                    <defs>
                      <linearGradient id="pulse-mrr" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#2563ff" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#2563ff" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={grid} vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: tick, fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      minTickGap={24}
                    />
                    <YAxis
                      tick={{ fill: tick, fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "none",
                        background: dark ? "#111a33" : "#ffffff",
                        boxShadow: "0 10px 30px -10px rgb(0 0 0 / 0.3)",
                      }}
                      formatter={(value) => [`$${Number(value).toLocaleString("en")}`, "MRR"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="mrr"
                      stroke="#2563ff"
                      strokeWidth={2.5}
                      fill="url(#pulse-mrr)"
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div
              className={cn(
                "rounded-2xl border p-4",
                dark ? "border-slate-800" : "border-slate-100",
              )}
            >
              <p className="text-sm font-semibold">Signups by channel</p>
              <div className="mt-3 h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={channels} margin={{ left: -18, right: 4, top: 8 }}>
                    <CartesianGrid stroke={grid} vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: tick, fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      tick={{ fill: tick, fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      unit="%"
                    />
                    <Bar
                      dataKey="value"
                      fill="#06b6d4"
                      radius={[8, 8, 0, 0]}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div
            className={cn(
              "mt-4 overflow-x-auto rounded-2xl border",
              dark ? "border-slate-800" : "border-slate-100",
            )}
          >
            <table className="w-full min-w-[30rem] text-left text-sm">
              <thead className={cn("text-xs", dark ? "text-slate-400" : "text-slate-500")}>
                <tr>
                  <th className="px-4 py-3 font-medium">Account</th>
                  <th className="px-4 py-3 font-medium">Plan</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">MRR</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((account) => (
                  <tr
                    key={account.name}
                    className={cn("border-t", dark ? "border-slate-800" : "border-slate-100")}
                  >
                    <td className="px-4 py-3 font-medium">{account.name}</td>
                    <td className="px-4 py-3">{account.plan}</td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-xs font-semibold",
                          account.status === "Active" && "bg-emerald-500/15 text-emerald-600",
                          account.status === "Trial" && "bg-primary/15 text-primary",
                          account.status === "At risk" && "bg-amber-500/15 text-amber-600",
                        )}
                      >
                        {account.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">${account.mrr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={cn("mt-3 text-xs", dark ? "text-slate-500" : "text-slate-400")}>
            Sample data · fictional accounts
          </p>
        </div>
      </div>
    </div>
  );
}
