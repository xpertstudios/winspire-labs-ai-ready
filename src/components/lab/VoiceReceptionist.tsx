import { useEffect, useRef, useState } from "react";
import { CalendarCheck, Phone, PhoneOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMotionAllowed } from "@/components/home/motion";

type Line = { who: "agent" | "caller"; text: string; field?: [string, string] };

const script: Line[] = [
  { who: "agent", text: "Thanks for calling Harbour Home Care, this is Ava. How can I help?" },
  {
    who: "caller",
    text: "Hi, my boiler stopped working this morning and there's no hot water.",
    field: ["Issue", "Boiler — no hot water"],
  },
  {
    who: "agent",
    text: "Sorry to hear that. Is anyone at home vulnerable, or is it safe to wait until tomorrow?",
  },
  {
    who: "caller",
    text: "We're fine, but tomorrow morning would be great.",
    field: ["Urgency", "Next morning"],
  },
  { who: "agent", text: "I have 10:30 tomorrow with an engineer near you. Shall I book it?" },
  { who: "caller", text: "Yes please, it's Sam Patel.", field: ["Customer", "Sam Patel"] },
  {
    who: "agent",
    text: "Booked for 10:30 tomorrow. I've texted you the details and a link to reschedule.",
    field: ["Booking", "Tue · 10:30"],
  },
];

const LINE_MS = 1900;
const BARS = 28;

export function VoiceReceptionist() {
  const motion = useMotionAllowed();
  const [state, setState] = useState<"idle" | "live" | "done">("idle");
  const [shown, setShown] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const barsRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };
  useEffect(() => clear, []);

  useEffect(() => {
    if (state !== "live") return;
    const clock = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    let frame = 0;
    const animate = () => {
      const bars = barsRef.current?.children;
      if (bars) {
        const t = performance.now() / 160;
        for (let i = 0; i < bars.length; i += 1) {
          const level = 0.2 + Math.abs(Math.sin(t + i * 0.55) * Math.cos(t * 0.7 + i * 0.21)) * 0.8;
          (bars[i] as HTMLElement).style.transform = `scaleY(${level.toFixed(2)})`;
        }
      }
      frame = window.requestAnimationFrame(animate);
    };
    if (motion) frame = window.requestAnimationFrame(animate);
    return () => {
      window.clearInterval(clock);
      window.cancelAnimationFrame(frame);
    };
  }, [state, motion]);

  function call() {
    clear();
    setSeconds(0);
    if (!motion) {
      setShown(script.length);
      setState("done");
      return;
    }
    setState("live");
    setShown(1);
    script.forEach((_, index) => {
      if (index === 0) return;
      timers.current.push(window.setTimeout(() => setShown(index + 1), index * LINE_MS));
    });
    timers.current.push(window.setTimeout(() => setState("done"), script.length * LINE_MS));
  }

  function hangUp() {
    clear();
    setState("done");
    setShown(script.length);
  }

  const fields = script
    .slice(0, shown)
    .filter((line) => line.field)
    .map((line) => line.field!);
  const latest = script[shown - 1];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-ink-foreground">
        <span
          aria-hidden
          className="absolute -top-24 -right-16 size-64 rounded-full bg-primary/25 blur-3xl"
        />
        <p className="mono-label relative text-ink-muted">Inbound call · AI receptionist</p>
        <div className="relative mt-8 flex flex-col items-center text-center">
          <span
            className={cn(
              "grid size-20 place-items-center rounded-full bg-gradient-to-br from-primary to-cyan text-2xl font-semibold",
              state === "live" && "home-voice-ring",
            )}
          >
            SP
          </span>
          <p className="mt-4 text-lg font-semibold">+1 (555) 014-2290</p>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            {state === "idle"
              ? "Ready"
              : state === "live"
                ? `Live · 00:${String(seconds).padStart(2, "0")}`
                : "Call ended"}
          </p>
          <div ref={barsRef} aria-hidden className="mt-8 flex h-16 items-center gap-1">
            {Array.from({ length: BARS }, (_, index) => (
              <span
                key={index}
                className={cn(
                  "h-full w-1.5 origin-center rounded-full transition-colors",
                  latest?.who === "caller" ? "bg-chrome" : "bg-cyan",
                  state !== "live" && "opacity-30",
                )}
                style={{ transform: "scaleY(0.2)" }}
              />
            ))}
          </div>
          <p className="mt-3 min-h-10 text-xs text-ink-muted">
            {state === "live"
              ? latest?.who === "agent"
                ? "Ava (AI) is speaking"
                : "Caller is speaking"
              : "Press call to hear how it handles a real request"}
          </p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={call}
              disabled={state === "live"}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-semibold text-ink disabled:opacity-40"
            >
              <Phone aria-hidden className="size-4" /> {state === "done" ? "Call again" : "Call"}
            </button>
            {state === "live" ? (
              <button
                type="button"
                onClick={hangUp}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#ff3d5a] px-5 text-sm font-semibold"
              >
                <PhoneOff aria-hidden className="size-4" /> End
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid min-w-0 content-start gap-4">
        <ol
          className="grid max-h-[22rem] gap-2 overflow-y-auto rounded-2xl border border-border bg-card p-4"
          aria-live="polite"
        >
          {script.slice(0, shown).map((line, index) => (
            <li
              key={index}
              className={cn("home-log-line flex", line.who === "caller" && "justify-end")}
            >
              <span
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  line.who === "agent"
                    ? "rounded-bl-md bg-surface text-foreground"
                    : "rounded-br-md bg-primary text-primary-foreground",
                )}
              >
                <span className="sr-only">{line.who === "agent" ? "Agent: " : "Caller: "}</span>
                {line.text}
              </span>
            </li>
          ))}
          {shown === 0 ? (
            <li className="text-sm text-muted-foreground">The live transcript appears here.</li>
          ) : null}
        </ol>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="mono-label">Captured automatically</p>
          <dl className="mt-3 grid grid-cols-2 gap-2">
            {["Issue", "Urgency", "Customer", "Booking"].map((name) => {
              const value = fields.find(([key]) => key === name)?.[1];
              return (
                <div
                  key={name}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 transition-colors",
                    value ? "border-primary/40 bg-primary-soft/50" : "border-dashed border-border",
                  )}
                >
                  <dt className="mono-label">{name}</dt>
                  <dd className="mt-1 text-sm font-medium">{value ?? "—"}</dd>
                </div>
              );
            })}
          </dl>
          {state === "done" ? (
            <p className="home-log-line mt-3 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <CalendarCheck aria-hidden className="size-4" /> Calendar updated · CRM contact
              created · SMS sent
            </p>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">
          Fictional caller and business. Built for Vapi, Retell or Twilio voice stacks.
        </p>
      </div>
    </div>
  );
}
