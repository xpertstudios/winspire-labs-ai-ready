import { useEffect, useRef, useState } from "react";
import { Bot, Check, CircleDashed, Play, RotateCcw, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView, useMotionAllowed } from "@/components/home/motion";

type ToolCall = { tool: string; args: string; result: string };
type Task = {
  id: string;
  label: string;
  prompt: string;
  plan: string[];
  calls: ToolCall[];
  answer: string[];
};

const tasks: Task[] = [
  {
    id: "competitors",
    label: "Competitor scan",
    prompt:
      "Compare three competitors for a home-services booking app and tell me where we can win.",
    plan: [
      "Find the main competitors",
      "Read their pricing and feature pages",
      "Extract features into one table",
      "Recommend a positioning",
    ],
    calls: [
      {
        tool: "web.search",
        args: '"home services booking app" pricing',
        result: "9 relevant results",
      },
      {
        tool: "browser.read",
        args: "3 pricing pages",
        result: "Plans, fees and features captured",
      },
      { tool: "sheet.write", args: "comparison.xlsx", result: "18 features × 3 competitors" },
    ],
    answer: [
      "All three charge a per-booking fee; none offers instant re-booking.",
      "Two of three have no same-day slots on weekends.",
      "Win on: one-tap re-booking, weekend availability and flat monthly pricing.",
    ],
  },
  {
    id: "inbox",
    label: "Inbox triage",
    prompt: "Triage this morning's support inbox and draft replies for anything routine.",
    plan: [
      "Fetch unread messages",
      "Classify by intent and urgency",
      "Look up each customer in the CRM",
      "Draft replies, escalate edge cases",
    ],
    calls: [
      { tool: "inbox.list", args: "unread, last 12h", result: "14 messages" },
      { tool: "classify", args: "intent + urgency", result: "billing 6 · how-to 5 · bug 3" },
      { tool: "crm.lookup", args: "14 senders", result: "12 matched, 2 new contacts" },
      { tool: "helpdesk.create", args: "3 bug tickets", result: "Assigned to engineering" },
    ],
    answer: [
      "11 replies drafted and waiting for your approval.",
      "3 bug reports turned into tickets with reproduction steps.",
      "2 new contacts added to the CRM as leads.",
    ],
  },
  {
    id: "proposal",
    label: "Proposal draft",
    prompt: "Turn yesterday's discovery call into a proposal draft with a timeline.",
    plan: [
      "Read the call transcript",
      "Pull our proposal template",
      "Estimate scope and timeline",
      "Write the draft",
    ],
    calls: [
      {
        tool: "drive.read",
        args: "discovery-call-transcript.txt",
        result: "42 min call, 7 requirements",
      },
      { tool: "docs.search", args: "proposal template · web app", result: "Template v4 found" },
      { tool: "estimate", args: "7 requirements", result: "3 milestones over 6 weeks" },
    ],
    answer: [
      "Draft saved: scope, three milestones, risks and next steps.",
      "Flagged one unclear requirement (payments provider) to confirm with the client.",
      "Ready to send after your review.",
    ],
  },
];

const STEP_MS = 850;

export function ResearchAgent() {
  const motion = useMotionAllowed();
  const [taskId, setTaskId] = useState(tasks[0]!.id);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);
  const task = tasks.find((item) => item.id === taskId)!;
  const total = task.plan.length + task.calls.length + task.answer.length;

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { rootMargin: "-20% 0px", once: true });
  const autoRan = useRef(false);
  useEffect(() => {
    if (!inView || autoRan.current) return;
    autoRan.current = true;
    run();
    // Fires once, the first time the agent scrolls into view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  function run(next = task) {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    const steps = next.plan.length + next.calls.length + next.answer.length;
    if (!motion) {
      setStep(steps);
      setRunning(false);
      return;
    }
    setRunning(true);
    setStep(0);
    for (let i = 1; i <= steps; i += 1) {
      timers.current.push(window.setTimeout(() => setStep(i), i * STEP_MS));
    }
    timers.current.push(window.setTimeout(() => setRunning(false), steps * STEP_MS));
  }

  const planDone = Math.min(step, task.plan.length);
  const callsDone = Math.max(0, Math.min(step - task.plan.length, task.calls.length));
  const answerDone = Math.max(0, step - task.plan.length - task.calls.length);
  const finished = step >= total && !running;

  return (
    <div ref={rootRef} className="grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
      <div className="grid content-start gap-3">
        <p className="mono-label">Give the agent a job</p>
        {tasks.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === taskId}
            onClick={() => {
              setTaskId(item.id);
              run(item);
            }}
            className={cn(
              "rounded-2xl border p-4 text-left transition-colors",
              item.id === taskId
                ? "border-primary bg-primary-soft/60"
                : "border-border bg-card hover:border-primary/40",
            )}
          >
            <span className="block text-sm font-semibold">{item.label}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{item.prompt}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => run()}
          disabled={running}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-ink-foreground hover:bg-primary disabled:opacity-60"
        >
          {finished ? (
            <RotateCcw aria-hidden className="size-4" />
          ) : (
            <Play aria-hidden className="size-4" />
          )}
          {running ? "Agent working…" : finished ? "Run again" : "Run agent"}
        </button>
      </div>

      <div className="min-w-0 rounded-3xl bg-ink p-5 text-ink-foreground md:p-6" aria-live="polite">
        <div className="flex items-center gap-3 border-b border-ink-border pb-4">
          <span className="grid size-10 place-items-center rounded-xl bg-primary">
            <Bot aria-hidden className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">Ops agent</p>
            <p className="truncate text-xs text-ink-muted">{task.prompt}</p>
          </div>
        </div>

        <p className="mono-label mt-5 text-ink-muted">Plan</p>
        <ol className="mt-3 grid gap-2">
          {task.plan.map((item, index) => {
            const done = index < planDone;
            const live = index === planDone && running && step < task.plan.length;
            return (
              <li key={item} className="flex items-center gap-3 text-sm">
                {done ? (
                  <Check aria-hidden className="size-4 text-emerald-400" />
                ) : (
                  <CircleDashed
                    aria-hidden
                    className={cn("size-4 text-ink-muted", live && "animate-spin text-cyan")}
                  />
                )}
                <span className={done ? "text-ink-foreground" : "text-ink-muted"}>{item}</span>
              </li>
            );
          })}
        </ol>

        <p className="mono-label mt-6 text-ink-muted">Tool calls</p>
        <ul className="mt-3 grid gap-2">
          {task.calls.slice(0, callsDone).map((call) => (
            <li
              key={call.tool + call.args}
              className="home-log-line grid gap-1 rounded-xl border border-ink-border bg-white/[0.03] px-3 py-2.5 font-mono text-[0.7rem]"
            >
              <span className="flex items-center gap-2 text-cyan">
                <Wrench aria-hidden className="size-3.5" /> {call.tool}
                <span className="truncate text-ink-muted">({call.args})</span>
              </span>
              <span className="text-emerald-300">→ {call.result}</span>
            </li>
          ))}
          {callsDone === 0 ? (
            <li className="text-xs text-ink-muted">Waiting for the plan…</li>
          ) : null}
        </ul>

        <p className="mono-label mt-6 text-ink-muted">Result</p>
        <ul className="mt-3 grid gap-2">
          {task.answer.slice(0, answerDone).map((line) => (
            <li key={line} className="home-log-line flex gap-2 text-sm leading-relaxed">
              <span aria-hidden className="text-chrome">
                ✦
              </span>
              {line}
            </li>
          ))}
          {answerDone === 0 ? <li className="text-xs text-ink-muted">—</li> : null}
        </ul>
        <p className="mt-6 border-t border-ink-border pt-4 text-xs text-ink-muted">
          Illustrative, scripted run. Real agents connect to your inbox, CRM, documents and the web
          with approval steps before anything is sent.
        </p>
      </div>
    </div>
  );
}
