import { useState, type CSSProperties } from "react";
import {
  BarChart3,
  Bell,
  Check,
  Droplets,
  Dumbbell,
  Flame,
  House,
  Moon,
  Sparkles,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";

const habits = [
  { id: "water", name: "Drink water", goal: "8 glasses", icon: Droplets, color: "#06b6d4" },
  { id: "move", name: "Move 30 min", goal: "Workout or walk", icon: Dumbbell, color: "#2563ff" },
  { id: "read", name: "Read 10 pages", goal: "Any book", icon: Sparkles, color: "#f59e0b" },
  { id: "sleep", name: "Lights out by 11", goal: "Wind down", icon: Moon, color: "#0e7490" },
];

const week = [3, 4, 2, 4, 3, 1, 0];
type Tab = "today" | "stats" | "profile";
type Platform = "ios" | "android";

function Ring({
  value,
  size = 120,
  stroke = 10,
  color = "#2563ff",
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden
      className="-rotate-90"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="#e2e8f0"
        strokeWidth={stroke}
        fill="none"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - value)}
        style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.2,0.8,0.2,1)" }}
      />
    </svg>
  );
}

/** "Steady" — a sample cross-platform habit app (React Native / Expo style) in an interactive device frame. */
export function HabitApp() {
  const [done, setDone] = useState<string[]>(["water"]);
  const [tab, setTab] = useState<Tab>("today");
  const [platform, setPlatform] = useState<Platform>("ios");
  const [burst, setBurst] = useState<string | null>(null);
  const progress = done.length / habits.length;
  const streak = 12 + (done.length === habits.length ? 1 : 0);

  function toggle(id: string) {
    setDone((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
    if (!done.includes(id)) {
      setBurst(id);
      window.setTimeout(() => setBurst((value) => (value === id ? null : value)), 700);
    }
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
      <div className="order-2 grid gap-4 lg:order-1">
        <p className="mono-label">One codebase · iOS and Android</p>
        <div
          className="flex w-fit rounded-full border border-border bg-card p-1"
          role="group"
          aria-label="Device style"
        >
          {(["ios", "android"] as Platform[]).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={platform === item}
              onClick={() => setPlatform(item)}
              className={cn(
                "min-h-10 rounded-full px-4 text-sm font-medium",
                platform === item ? "bg-ink text-ink-foreground" : "text-muted-foreground",
              )}
            >
              {item === "ios" ? "iPhone" : "Android"}
            </button>
          ))}
        </div>
        <ul className="grid gap-2 text-sm text-muted-foreground">
          {[
            "Offline-first with background sync",
            "Push reminders at the right moment",
            "Streaks, stats and home-screen widgets",
            "Health data sync (Apple Health / Health Connect)",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check aria-hidden className="size-4 text-primary" /> {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="order-1 mx-auto lg:order-2">
        <div
          className={cn(
            "home-device relative h-[38rem] w-[19rem] overflow-hidden border-[10px] border-[#0b1020] bg-[#f6f8fc] shadow-[0_40px_80px_-30px_rgb(11_16_32/0.55)]",
            platform === "ios" ? "rounded-[3rem]" : "rounded-[2rem]",
          )}
        >
          {platform === "ios" ? (
            <span
              aria-hidden
              className="absolute top-2 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-[#0b1020]"
            />
          ) : (
            <span
              aria-hidden
              className="absolute top-3 left-1/2 z-20 size-3 -translate-x-1/2 rounded-full bg-[#0b1020]"
            />
          )}
          <div className="flex items-center justify-between px-6 pt-3 text-[0.65rem] font-semibold text-slate-700">
            <span>9:41</span>
            <span>5G ▮▮▮</span>
          </div>

          <div className="h-[calc(100%-6.5rem)] overflow-y-auto px-5 pt-6 text-slate-900">
            {tab === "today" ? (
              <div key="today" className="home-log-line">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Wednesday</p>
                    <p className="text-xl font-bold">Hi, Ada</p>
                  </div>
                  <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm">
                    <Bell aria-hidden className="size-4" />
                  </span>
                </div>
                <div className="mt-5 flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm">
                  <div className="relative">
                    <Ring value={progress} size={86} stroke={9} />
                    <span className="absolute inset-0 grid place-items-center text-lg font-bold tabular-nums">
                      {Math.round(progress * 100)}%
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">
                      {done.length} of {habits.length} done
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-orange-500">
                      <Flame aria-hidden className="size-3.5" /> {streak}-day streak
                    </p>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2.5">
                  {habits.map((habit) => {
                    const checked = done.includes(habit.id);
                    const Icon = habit.icon;
                    return (
                      <li key={habit.id}>
                        <button
                          type="button"
                          aria-pressed={checked}
                          onClick={() => toggle(habit.id)}
                          className="relative flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm transition-transform active:scale-[0.98]"
                        >
                          <span
                            className="grid size-10 place-items-center rounded-xl"
                            style={{ background: `${habit.color}1f`, color: habit.color }}
                          >
                            <Icon aria-hidden className="size-5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={cn(
                                "block text-sm font-semibold",
                                checked && "text-slate-400 line-through",
                              )}
                            >
                              {habit.name}
                            </span>
                            <span className="block text-xs text-slate-500">{habit.goal}</span>
                          </span>
                          <span
                            className={cn(
                              "grid size-7 place-items-center rounded-full border-2 transition-colors",
                              checked ? "border-transparent text-white" : "border-slate-200",
                            )}
                            style={checked ? { background: habit.color } : undefined}
                          >
                            {checked ? (
                              <Check aria-hidden className="size-4" strokeWidth={3} />
                            ) : null}
                          </span>
                          {burst === habit.id ? (
                            <span
                              aria-hidden
                              className="pointer-events-none absolute top-1/2 right-6"
                            >
                              {Array.from({ length: 8 }, (_, index) => (
                                <i
                                  key={index}
                                  className="home-confetti absolute block size-1.5 rounded-full"
                                  style={
                                    {
                                      background: habit.color,
                                      "--a": `${index * 45}deg`,
                                    } as CSSProperties
                                  }
                                />
                              ))}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
            {tab === "stats" ? (
              <div key="stats" className="home-log-line">
                <p className="text-xl font-bold">This week</p>
                <div className="mt-5 rounded-3xl bg-white p-4 shadow-sm">
                  <div className="flex h-36 items-end justify-between gap-2">
                    {week.map((value, index) => (
                      <div key={index} className="flex flex-1 flex-col items-center gap-2">
                        <span
                          className="w-full rounded-lg bg-primary/85"
                          style={{ height: `${(value / 4) * 100}%`, minHeight: 4 }}
                        />
                        <span className="text-[0.65rem] text-slate-500">{"MTWTFSS"[index]}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {[
                    ["Best streak", "21 days"],
                    ["Completion", "74%"],
                    ["Top habit", "Water"],
                    ["Reminders", "On"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl bg-white p-3 shadow-sm">
                      <p className="text-[0.65rem] text-slate-500">{label}</p>
                      <p className="text-sm font-semibold">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
            {tab === "profile" ? (
              <div key="profile" className="home-log-line text-center">
                <span className="mx-auto mt-4 grid size-20 place-items-center rounded-full bg-gradient-to-br from-primary to-cyan text-2xl font-bold text-white">
                  A
                </span>
                <p className="mt-3 text-lg font-bold">Ada Okafor</p>
                <p className="text-xs text-slate-500">Member since March</p>
                <ul className="mt-6 grid gap-2 text-left text-sm">
                  {["Reminders", "Health sync", "Widgets", "Export data"].map((item) => (
                    <li key={item} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <nav
            aria-label="Sample app tabs"
            className="absolute inset-x-0 bottom-0 flex justify-around border-t border-slate-200 bg-white/95 px-4 pt-2 pb-5 backdrop-blur"
          >
            {(
              [
                ["today", House, "Today"],
                ["stats", BarChart3, "Stats"],
                ["profile", UserRound, "Profile"],
              ] as const
            ).map(([id, Icon, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={tab === id}
                onClick={() => setTab(id)}
                className={cn(
                  "flex min-h-11 min-w-14 flex-col items-center gap-0.5 text-[0.65rem] font-medium",
                  tab === id ? "text-primary" : "text-slate-400",
                )}
              >
                <Icon aria-hidden className="size-5" />
                {label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="order-3 grid gap-3 text-sm text-muted-foreground">
        <p className="mono-label">Try it</p>
        <p>
          Tap habits to complete them, switch tabs, and flip between iPhone and Android framing.
        </p>
        <p className="text-xs">
          Sample app · fictional user. Built with React Native and Expo patterns.
        </p>
      </div>
    </div>
  );
}
