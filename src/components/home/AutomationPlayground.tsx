import { BlurWords } from "@/components/fx/BlurWords";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  Bot,
  BriefcaseBusiness,
  CalendarCheck,
  Check,
  Database,
  Move,
  Play,
  RotateCcw,
  UserRound,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView, useMediaQuery, useMotionAllowed } from "./motion";
import { playCue } from "@/lib/sound";

type NodeId = "customer" | "agent" | "crm" | "calendar" | "database" | "team";
type Position = { x: number; y: number };
type Step = { node: NodeId; from?: NodeId; log: string };
type Scenario = { id: string; label: string; steps: Step[] };

const nodes: Record<
  NodeId,
  {
    label: string;
    sub: string;
    icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  }
> = {
  customer: { label: "Customer", sub: "Call · chat · form", icon: UserRound },
  agent: { label: "AI Agent", sub: "Understands & acts", icon: Bot },
  crm: { label: "CRM", sub: "Leads & pipeline", icon: BriefcaseBusiness },
  calendar: { label: "Calendar", sub: "Bookings", icon: CalendarCheck },
  database: { label: "Database", sub: "Context & history", icon: Database },
  team: { label: "Team", sub: "Notified", icon: Users },
};

const edges: [NodeId, NodeId][] = [
  ["customer", "agent"],
  ["agent", "crm"],
  ["agent", "calendar"],
  ["agent", "database"],
  ["crm", "team"],
  ["calendar", "team"],
];

const wideLayout: Record<NodeId, Position> = {
  customer: { x: 0.1, y: 0.5 },
  agent: { x: 0.35, y: 0.5 },
  crm: { x: 0.63, y: 0.17 },
  calendar: { x: 0.63, y: 0.5 },
  database: { x: 0.63, y: 0.83 },
  team: { x: 0.89, y: 0.5 },
};

const narrowLayout: Record<NodeId, Position> = {
  customer: { x: 0.5, y: 0.08 },
  agent: { x: 0.5, y: 0.3 },
  crm: { x: 0.17, y: 0.57 },
  calendar: { x: 0.5, y: 0.57 },
  database: { x: 0.83, y: 0.57 },
  team: { x: 0.5, y: 0.89 },
};

const scenarios: Scenario[] = [
  {
    id: "missed-call",
    label: "Missed call",
    steps: [
      { node: "customer", log: "Missed call from a new customer" },
      { node: "agent", from: "customer", log: "Voice agent calls back and answers questions" },
      { node: "crm", from: "agent", log: "Lead created and qualified in the CRM" },
      { node: "calendar", from: "agent", log: "Appointment booked into the next free slot" },
      { node: "database", from: "agent", log: "Call summary saved to the customer record" },
      { node: "team", from: "calendar", log: "Team notified with the full context" },
    ],
  },
  {
    id: "web-lead",
    label: "New web lead",
    steps: [
      { node: "customer", log: "Enquiry form submitted on the website" },
      { node: "agent", from: "customer", log: "AI agent enriches and scores the lead" },
      { node: "database", from: "agent", log: "Answers and lead source stored" },
      { node: "crm", from: "agent", log: "High-intent lead routed to the right pipeline" },
      { node: "team", from: "crm", log: "Sales rep alerted on WhatsApp" },
    ],
  },
  {
    id: "support",
    label: "Support request",
    steps: [
      { node: "customer", log: "Customer asks where their order is" },
      { node: "agent", from: "customer", log: "Agent identifies the customer and the order" },
      { node: "database", from: "agent", log: "Live order status pulled and shared instantly" },
      { node: "crm", from: "agent", log: "Conversation logged to the customer profile" },
      { node: "team", from: "crm", log: "Edge case escalated to a human with context" },
    ],
  },
];

const highlights = [
  "AI assistants",
  "Voice agents",
  "Lead qualification",
  "Booking",
  "Support",
  "Workflow automation",
];

const edgeKey = (a: NodeId, b: NodeId) => `${a}-${b}`;
const STEP_MS = 1100;

function edgePath(a: Position, b: Position, width: number, height: number) {
  const x1 = a.x * width;
  const y1 = a.y * height;
  const x2 = b.x * width;
  const y2 = b.y * height;
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.abs(dx) >= Math.abs(dy)) {
    return `M ${x1} ${y1} C ${x1 + dx / 2} ${y1}, ${x2 - dx / 2} ${y2}, ${x2} ${y2}`;
  }
  return `M ${x1} ${y1} C ${x1} ${y1 + dy / 2}, ${x2} ${y2 - dy / 2}, ${x2} ${y2}`;
}

export function AutomationPlayground() {
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const narrow = useMediaQuery("(max-width: 767px)");
  const motion = useMotionAllowed();
  const inView = useInView(sectionRef, { rootMargin: "-25% 0px", once: true });
  const [positions, setPositions] = useState<Record<NodeId, Position>>(wideLayout);
  const [size, setSize] = useState({ width: 1000, height: 480 });
  const [scenarioId, setScenarioId] = useState(scenarios[0]!.id);
  const [stepIndex, setStepIndex] = useState(-1);
  const [running, setRunning] = useState(false);
  const [autoplayed, setAutoplayed] = useState(false);
  const timers = useRef<number[]>([]);
  const drag = useRef<{ id: NodeId; startX: number; startY: number; origin: Position } | null>(
    null,
  );
  const scenario = scenarios.find((item) => item.id === scenarioId)!;

  useEffect(() => setPositions(narrow ? narrowLayout : wideLayout), [narrow]);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const update = () => setSize({ width: board.clientWidth, height: board.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  const run = useCallback(
    (target: Scenario) => {
      clearTimers();
      if (!motion) {
        setStepIndex(target.steps.length - 1);
        setRunning(false);
        return;
      }
      setRunning(true);
      setStepIndex(0);
      target.steps.forEach((_, index) => {
        if (index === 0) return;
        timers.current.push(window.setTimeout(() => setStepIndex(index), index * STEP_MS));
      });
      timers.current.push(
        window.setTimeout(() => setRunning(false), target.steps.length * STEP_MS),
      );
    },
    [motion],
  );

  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (!inView || autoplayed) return;
    setAutoplayed(true);
    run(scenarios[0]!);
  }, [inView, autoplayed, run]);

  function chooseScenario(next: Scenario) {
    setScenarioId(next.id);
    run(next);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>, id: NodeId) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id, startX: event.clientX, startY: event.clientY, origin: positions[id] };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (!current) return;
    const x = current.origin.x + (event.clientX - current.startX) / size.width;
    const y = current.origin.y + (event.clientY - current.startY) / size.height;
    setPositions((previous) => ({
      ...previous,
      [current.id]: {
        x: Math.min(0.92, Math.max(0.08, x)),
        y: Math.min(0.9, Math.max(0.1, y)),
      },
    }));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>, id: NodeId) {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-0.03, 0],
      ArrowRight: [0.03, 0],
      ArrowUp: [0, -0.04],
      ArrowDown: [0, 0.04],
    };
    const delta = moves[event.key];
    if (!delta) return;
    event.preventDefault();
    setPositions((previous) => ({
      ...previous,
      [id]: {
        x: Math.min(0.92, Math.max(0.08, previous[id].x + delta[0])),
        y: Math.min(0.9, Math.max(0.1, previous[id].y + delta[1])),
      },
    }));
  }

  const visited = new Set(scenario.steps.slice(0, stepIndex + 1).map((step) => step.node));
  const visitedEdges = new Set(
    scenario.steps
      .slice(0, stepIndex + 1)
      .filter((step) => step.from)
      .map((step) => edgeKey(step.from!, step.node)),
  );
  const currentStep = stepIndex >= 0 ? scenario.steps[stepIndex] : undefined;
  const liveEdge = currentStep?.from ? edgeKey(currentStep.from, currentStep.node) : null;
  const finished = stepIndex === scenario.steps.length - 1 && !running;

  useEffect(() => {
    if (stepIndex < 0) return;
    playCue(stepIndex === scenario.steps.length - 1 ? "chime" : "tick");
  }, [stepIndex, scenario.steps.length]);

  return (
    <section
      ref={sectionRef}
      id="automation"
      aria-labelledby="automation-title"
      className="relative scroll-mt-16 bg-background"
    >
      <div className="container-x py-20 md:py-32">
        <p className="mono-label flex items-center gap-3">
          <span className="text-chrome">03</span> Automation playground
          <span aria-hidden className="rule-line flex-1" />
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end md:mt-14">
          <h2 id="automation-title" className="display-lg home-section-title text-balance">
            <BlurWords>
              Systems that run
              <br />
              while you <span className="text-primary">sleep.</span>
            </BlurWords>
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            Pick a moment from a real business day and press run. One connected system answers,
            qualifies, books and updates every tool — then tells your team.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap items-center gap-2 md:mt-14"
          role="group"
          aria-label="Choose a scenario"
        >
          {scenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === scenarioId}
              onClick={() => chooseScenario(item)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                item.id === scenarioId
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => run(scenario)}
            disabled={running}
            className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-ink-foreground transition-colors hover:bg-primary disabled:opacity-60"
          >
            {finished ? (
              <RotateCcw aria-hidden className="size-4" />
            ) : (
              <Play aria-hidden className="size-4" />
            )}
            {running ? "Running…" : finished ? "Run again" : "Run automation"}
          </button>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div
            ref={boardRef}
            className="home-board relative h-[34rem] overflow-hidden rounded-3xl border border-border bg-card md:h-[30rem]"
            data-cursor-label="Drag"
          >
            <svg
              aria-hidden
              className="absolute inset-0 h-full w-full"
              viewBox={`0 0 ${size.width} ${size.height}`}
              preserveAspectRatio="none"
            >
              {edges.map(([from, to]) => {
                const key = edgeKey(from, to);
                const d = edgePath(positions[from], positions[to], size.width, size.height);
                return (
                  <g key={key}>
                    <path
                      d={d}
                      className="home-edge"
                      data-state={visitedEdges.has(key) ? "done" : "idle"}
                    />
                    {key === liveEdge && motion ? <path d={d} className="home-edge-live" /> : null}
                    {key === liveEdge && motion ? (
                      <circle key={`${key}-${stepIndex}`} r="6" className="home-edge-pulse">
                        <animateMotion dur={`${STEP_MS * 0.7}ms`} fill="freeze" path={d} />
                      </circle>
                    ) : null}
                  </g>
                );
              })}
            </svg>

            {(Object.keys(nodes) as NodeId[]).map((id) => {
              const node = nodes[id];
              const Icon = node.icon;
              const state = currentStep?.node === id ? "live" : visited.has(id) ? "done" : "idle";
              return (
                <div
                  key={id}
                  role="button"
                  tabIndex={0}
                  aria-roledescription="movable node"
                  aria-label={`${node.label}: ${node.sub}. Use arrow keys to move.`}
                  data-state={state}
                  onPointerDown={(event) => onPointerDown(event, id)}
                  onPointerMove={onPointerMove}
                  onPointerUp={() => (drag.current = null)}
                  onPointerCancel={() => (drag.current = null)}
                  onKeyDown={(event) => onKeyDown(event, id)}
                  className="home-node absolute flex touch-none items-center gap-2.5 rounded-2xl border bg-card p-2 pr-3 select-none md:p-2.5 md:pr-4"
                  style={{ left: `${positions[id].x * 100}%`, top: `${positions[id].y * 100}%` }}
                >
                  <span className="home-node-icon grid size-9 shrink-0 place-items-center rounded-xl md:size-10">
                    {state === "done" ? (
                      <Check aria-hidden className="size-4" strokeWidth={2.5} />
                    ) : (
                      <Icon aria-hidden className="size-4 md:size-[1.15rem]" />
                    )}
                  </span>
                  <span className="hidden min-w-0 sm:block">
                    <span className="block text-sm font-semibold leading-tight">{node.label}</span>
                    <span className="block text-[0.7rem] text-muted-foreground">{node.sub}</span>
                  </span>
                  <span className="text-xs font-semibold sm:hidden">{node.label}</span>
                </div>
              );
            })}

            <p className="mono-label pointer-events-none absolute bottom-4 left-4 flex items-center gap-2">
              <Move aria-hidden className="size-3.5" /> Drag nodes to rewire the layout
            </p>
          </div>

          <div className="flex flex-col rounded-3xl bg-ink p-5 text-ink-foreground">
            <div className="flex items-center justify-between">
              <p className="mono-label text-ink-muted">Run log</p>
              <span
                className={cn(
                  "flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.14em] uppercase",
                  running ? "text-cyan" : "text-ink-muted",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rounded-full",
                    running ? "home-live-dot bg-cyan" : "bg-ink-muted",
                  )}
                />
                {running ? "Live" : finished ? "Complete" : "Idle"}
              </span>
            </div>
            <ol className="mt-5 flex-1 space-y-3" aria-live="polite">
              {scenario.steps.slice(0, stepIndex + 1).map((step, index) => (
                <li
                  key={`${scenario.id}-${index}`}
                  className="home-log-line grid grid-cols-[3rem_minmax(0,1fr)] gap-2 text-sm"
                >
                  <span className="font-mono text-[0.7rem] text-chrome tabular-nums">
                    +{((index * STEP_MS) / 1000).toFixed(1)}s
                  </span>
                  <span className="text-ink-muted">
                    <span className="font-semibold text-ink-foreground">
                      {nodes[step.node].label}
                    </span>{" "}
                    — {step.log}
                  </span>
                </li>
              ))}
              {stepIndex < 0 ? (
                <li className="text-sm text-ink-muted">Choose a scenario and press run.</li>
              ) : null}
            </ol>
            <p className="mt-5 border-t border-ink-border pt-4 text-xs leading-relaxed text-ink-muted">
              Illustrative flow. Real builds connect your phone line, CRM, calendar and database.
            </p>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {highlights.map((item) => (
            <li key={item} className="chip text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
