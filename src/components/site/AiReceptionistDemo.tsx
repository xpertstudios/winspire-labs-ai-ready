import {
  CalendarCheck2,
  Check,
  MessageSquareText,
  Pause,
  PhoneIncoming,
  Play,
  RotateCcw,
} from "lucide-react";
import { useEffect, useState } from "react";

const finalStep = 6;

const stages = [
  "Customer is calling",
  "Call missed",
  "Recovery message sent",
  "Customer request received",
  "Assistant offered an appointment",
  "Customer confirmed",
  "Booking updated",
];

type AiReceptionistDemoProps = {
  compact?: boolean;
  interactive?: boolean;
};

function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/8 px-2.5 py-1 font-mono text-[0.54rem] font-medium uppercase tracking-[0.13em] text-primary">
      Fictional demo data
    </span>
  );
}

function PhoneDemo({ step, compact }: { step: number; compact: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[17rem] rounded-[2rem] border-[5px] border-foreground bg-foreground p-1 shadow-[0_22px_55px_-30px_rgba(16,16,16,0.65)]">
      <div
        className={`relative overflow-hidden rounded-[1.55rem] bg-[#f8f7f3] px-3 pb-4 pt-3 text-foreground ${compact ? "min-h-[15.5rem]" : "min-h-[22rem] sm:min-h-[24rem]"}`}
      >
        <div className="mx-auto mb-3 h-4 w-16 rounded-full bg-foreground" />
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <p className="font-display text-sm font-semibold">Harbour Home Care</p>
            <p className="text-[0.62rem] text-muted-foreground">Automated assistant · Demo</p>
          </div>
          <MessageSquareText aria-hidden className="size-4 text-primary" />
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-xl border border-border bg-white px-3 py-2.5">
          <span className="grid size-7 place-items-center rounded-full bg-primary/10 text-primary">
            <PhoneIncoming aria-hidden className="size-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[0.66rem] font-semibold">
              {step === 0 ? "Incoming call" : "Missed call"}
            </p>
            <p className="text-[0.56rem] text-muted-foreground">Maya T. · Mobile ••• 0241</p>
          </div>
          <span className="text-[0.54rem] text-muted-foreground">Now</span>
        </div>

        <div className="mt-4 space-y-2.5 text-[0.64rem] leading-relaxed">
          {compact ? (
            <>
              <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-primary px-3 py-2 text-white">
                Sorry we missed your call. How can we help?
              </div>
              <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-border bg-white px-3 py-2">
                Boiler repair tomorrow, please.
              </div>
              <div className="ml-auto flex max-w-[90%] items-start gap-2 rounded-2xl rounded-tr-sm bg-foreground px-3 py-2 text-background">
                <Check aria-hidden className="mt-0.5 size-3 shrink-0 text-chrome" />
                Booked · 10:30 AM
              </div>
            </>
          ) : step >= 2 ? (
            <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-primary px-3 py-2.5 text-white">
              Hi Maya — sorry we missed your call. How can we help today?
            </div>
          ) : null}
          {!compact && step >= 3 ? (
            <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-white px-3 py-2.5">
              Our boiler has stopped heating. Could someone visit tomorrow?
            </div>
          ) : null}
          {!compact && step >= 4 ? (
            <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-primary px-3 py-2.5 text-white">
              I can offer 10:30 AM or 2:00 PM tomorrow. Which works best?
            </div>
          ) : null}
          {!compact && step >= 5 ? (
            <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-border bg-white px-3 py-2.5">
              10:30 AM, please.
            </div>
          ) : null}
          {!compact && step >= 6 ? (
            <div className="ml-auto flex max-w-[88%] items-start gap-2 rounded-2xl rounded-tr-sm bg-foreground px-3 py-2.5 text-background">
              <Check aria-hidden className="mt-0.5 size-3 shrink-0 text-chrome" />
              Confirmed for tomorrow at 10:30 AM.
            </div>
          ) : null}
        </div>

        {!compact && step < 2 ? (
          <p className="absolute inset-x-4 bottom-5 text-center font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted-foreground">
            Waiting for recovery sequence
          </p>
        ) : null}
      </div>
    </div>
  );
}

function DashboardDemo({ step, compact }: { step: number; compact: boolean }) {
  const bookingStatus = step >= 6 ? "Booked" : step >= 2 ? "Following up" : "Missed";

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-white shadow-[0_22px_55px_-35px_rgba(16,16,16,0.45)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <p className="font-display text-sm font-semibold text-foreground">Reception desk</p>
          <p className="text-[0.62rem] text-muted-foreground">Harbour Home Care · Demo workspace</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-primary/8 px-2.5 py-1 text-[0.58rem] font-medium text-primary">
          <span className="size-1.5 rounded-full bg-primary" /> Live simulation
        </span>
      </div>

      <div className="grid grid-cols-3 gap-px border-b border-border bg-border">
        {[
          ["Calls", "12"],
          ["Recovered", "8"],
          ["Bookings", step >= 6 ? "4" : "3"],
        ].map(([label, value]) => (
          <div key={label} className="bg-[#faf9f6] px-3 py-3">
            <p className="font-display text-lg font-semibold text-foreground">{value}</p>
            <p className="mt-0.5 text-[0.55rem] uppercase tracking-[0.08em] text-muted-foreground">
              {label}
            </p>
          </div>
        ))}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.13em] text-muted-foreground">
            Recent requests
          </p>
          <span className="text-[0.58rem] text-muted-foreground">Today</span>
        </div>

        <div className="mt-3 space-y-2">
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-foreground">Maya Thompson</p>
                <p className="mt-1 truncate text-[0.62rem] text-muted-foreground">
                  Boiler repair · Tomorrow, 10:30 AM
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-1 text-[0.54rem] font-semibold ${step >= 6 ? "bg-primary text-white" : "bg-surface text-muted-foreground"}`}
              >
                {bookingStatus}
              </span>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-primary/10">
              <span
                className="block h-full bg-primary transition-[width] duration-500 motion-reduce:transition-none"
                style={{ width: `${Math.max(14, ((step + 1) / 7) * 100)}%` }}
              />
            </div>
          </div>

          {!compact ? (
            <>
              <div className="flex items-center justify-between rounded-lg border border-border px-3 py-3">
                <div>
                  <p className="text-xs font-semibold text-foreground">Jon Bell</p>
                  <p className="mt-1 text-[0.62rem] text-muted-foreground">
                    Quote request · Kitchen tap
                  </p>
                </div>
                <span className="rounded-full bg-surface px-2 py-1 text-[0.54rem] font-semibold text-muted-foreground">
                  Replied
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border px-3 py-3">
                <div>
                  <p className="text-xs font-semibold text-foreground">Rina Cole</p>
                  <p className="mt-1 text-[0.62rem] text-muted-foreground">Appointment change</p>
                </div>
                <span className="rounded-full bg-foreground px-2 py-1 text-[0.54rem] font-semibold text-background">
                  Assigned
                </span>
              </div>
            </>
          ) : null}
        </div>

        <div className="mt-4 rounded-lg bg-foreground p-3 text-background">
          <div className="flex items-center gap-2">
            <CalendarCheck2 aria-hidden className="size-4 text-chrome" />
            <p className="text-[0.64rem] font-semibold">Next confirmed booking</p>
          </div>
          <p className="mt-2 text-[0.58rem] text-ink-muted">
            {step >= 6
              ? "Maya Thompson · Boiler repair · 10:30 AM"
              : "Waiting for customer confirmation"}
          </p>
        </div>
      </div>
    </div>
  );
}

export function AiReceptionistDemo({
  compact = false,
  interactive = false,
}: AiReceptionistDemoProps) {
  const [step, setStep] = useState(compact ? finalStep : 0);
  const [isPlaying, setIsPlaying] = useState(interactive);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (!interactive) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) setIsPlaying(false);
    };
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, [interactive]);

  useEffect(() => {
    if (!interactive || !isPlaying || step >= finalStep) return;
    const timer = window.setTimeout(() => setStep((current) => current + 1), 1250);
    return () => window.clearTimeout(timer);
  }, [interactive, isPlaying, step]);

  useEffect(() => {
    if (step >= finalStep) setIsPlaying(false);
  }, [step]);

  function replay() {
    setStep(0);
    setIsPlaying(!prefersReducedMotion);
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#eceae4] text-foreground ${compact ? "h-full p-3 sm:p-5" : "rounded-2xl border border-border p-4 shadow-lift md:p-7"}`}
    >
      <div
        aria-hidden
        className="absolute -right-20 -top-20 size-64 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-3">
        <DemoBadge />
        {!compact ? (
          <p
            aria-live="polite"
            className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted-foreground"
          >
            {String(step + 1).padStart(2, "0")} / 07 · {stages[step]}
          </p>
        ) : null}
      </div>

      <div
        className={`relative grid items-center gap-4 ${compact ? "grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]" : "lg:grid-cols-[minmax(15rem,0.72fr)_minmax(24rem,1.28fr)] lg:gap-7"}`}
      >
        <PhoneDemo step={step} compact={compact} />
        <DashboardDemo step={step} compact={compact} />
      </div>

      {interactive ? (
        <div className="relative mt-5 flex flex-wrap items-center gap-3 border-t border-foreground/10 pt-5">
          <button type="button" onClick={replay} className="btn-base btn-ink min-h-11">
            <RotateCcw aria-hidden className="size-4" /> Replay demo
          </button>
          <button
            type="button"
            onClick={() => {
              if (step >= finalStep) setStep(0);
              setIsPlaying((playing) => !playing);
            }}
            className="btn-base btn-outline min-h-11"
            aria-label={isPlaying ? "Pause demo" : "Play demo"}
          >
            {isPlaying ? (
              <Pause aria-hidden className="size-4" />
            ) : (
              <Play aria-hidden className="size-4" />
            )}
            {isPlaying ? "Pause" : "Play"}
          </button>
          <p className="max-w-lg text-xs leading-relaxed text-muted-foreground">
            Local browser simulation only. No calls, messages or appointments are sent.
          </p>
        </div>
      ) : null}
    </div>
  );
}
