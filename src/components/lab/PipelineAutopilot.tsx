import { useState, type DragEvent } from "react";
import { ArrowRight, Workflow, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type Stage = "new" | "qualified" | "proposal" | "won";
type Deal = { id: string; company: string; contact: string; value: number; stage: Stage };
type Event = { id: number; stage: Stage; deal: string; actions: string[] };

const stages: { id: Stage; label: string }[] = [
  { id: "new", label: "New lead" },
  { id: "qualified", label: "Qualified" },
  { id: "proposal", label: "Proposal" },
  { id: "won", label: "Won" },
];

const rules: Record<Stage, string[]> = {
  new: ["Lead captured from website form", "Owner assigned by round-robin"],
  qualified: ["Lead score updated", "Discovery call task created", "Calendar invite sent"],
  proposal: ["Proposal generated from template", "Follow-up scheduled in 3 days"],
  won: ["Invoice sent", "Onboarding project created", "Team notified in Slack"],
};

const initial: Deal[] = [
  { id: "d1", company: "Brightpath Clinics", contact: "Nadia", value: 4800, stage: "new" },
  { id: "d2", company: "Lumen Logistics", contact: "Tom", value: 12500, stage: "new" },
  { id: "d3", company: "Oakline Legal", contact: "Priya", value: 3200, stage: "qualified" },
  { id: "d4", company: "Northwind Studio", contact: "Kofi", value: 7600, stage: "proposal" },
  { id: "d5", company: "Harbour Home Care", contact: "Sam", value: 5400, stage: "won" },
];

const order: Stage[] = ["new", "qualified", "proposal", "won"];

/** "Autopilot" — a sample CRM pipeline where every stage change triggers visible automations. */
export function PipelineAutopilot() {
  const [deals, setDeals] = useState(initial);
  const [events, setEvents] = useState<Event[]>([]);
  const [over, setOver] = useState<Stage | null>(null);
  const [runs, setRuns] = useState(0);

  function move(id: string, stage: Stage) {
    const deal = deals.find((item) => item.id === id);
    if (!deal || deal.stage === stage) return;
    setDeals((list) => list.map((item) => (item.id === id ? { ...item, stage } : item)));
    setEvents((list) =>
      [{ id: Date.now(), stage, deal: deal.company, actions: rules[stage] }, ...list].slice(0, 5),
    );
    setRuns((value) => value + rules[stage].length);
  }

  function advance(id: string) {
    const deal = deals.find((item) => item.id === id);
    if (!deal) return;
    const next = order[order.indexOf(deal.stage) + 1];
    if (next) move(id, next);
  }

  function onDrop(event: DragEvent<HTMLElement>, stage: Stage) {
    event.preventDefault();
    setOver(null);
    move(event.dataTransfer.getData("text/plain"), stage);
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid min-w-0 gap-3 overflow-x-auto pb-2 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage) => {
          const items = deals.filter((deal) => deal.stage === stage.id);
          const total = items.reduce((sum, deal) => sum + deal.value, 0);
          return (
            <section
              key={stage.id}
              aria-label={`${stage.label}, ${items.length} deals`}
              onDragOver={(event) => {
                event.preventDefault();
                setOver(stage.id);
              }}
              onDragLeave={() => setOver(null)}
              onDrop={(event) => onDrop(event, stage.id)}
              className={cn(
                "min-h-72 rounded-2xl border p-3 transition-colors",
                over === stage.id
                  ? "border-primary bg-primary-soft/50"
                  : "border-border bg-surface",
              )}
            >
              <header className="flex items-center justify-between px-1">
                <p className="text-sm font-semibold">{stage.label}</p>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  ${(total / 1000).toFixed(1)}k
                </span>
              </header>
              <ul className="mt-3 grid gap-2">
                {items.map((deal) => (
                  <li
                    key={deal.id}
                    draggable
                    onDragStart={(event) => event.dataTransfer.setData("text/plain", deal.id)}
                    data-cursor-label="Drag"
                    className="home-log-line group cursor-grab rounded-xl border border-border bg-card p-3 shadow-sm active:cursor-grabbing"
                  >
                    <p className="text-sm font-semibold">{deal.company}</p>
                    <p className="text-xs text-muted-foreground">
                      {deal.contact} · ${deal.value.toLocaleString("en")}
                    </p>
                    {deal.stage !== "won" ? (
                      <button
                        type="button"
                        onClick={() => advance(deal.id)}
                        className="mt-2 inline-flex min-h-9 items-center gap-1 rounded-full bg-ink px-3 text-xs font-semibold text-ink-foreground hover:bg-primary"
                      >
                        Move to {stages[order.indexOf(deal.stage) + 1]?.label}{" "}
                        <ArrowRight aria-hidden className="size-3" />
                      </button>
                    ) : (
                      <span className="mt-2 inline-block rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        Closed won
                      </span>
                    )}
                  </li>
                ))}
                {items.length === 0 ? (
                  <li className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                    Drop a deal here
                  </li>
                ) : null}
              </ul>
            </section>
          );
        })}
      </div>

      <aside className="rounded-3xl bg-ink p-5 text-ink-foreground">
        <div className="flex items-center justify-between">
          <p className="mono-label flex items-center gap-2 text-ink-muted">
            <Workflow aria-hidden className="size-3.5" /> Automations
          </p>
          <span className="font-mono text-xs text-cyan tabular-nums">{runs} actions run</span>
        </div>
        <ol className="mt-4 grid gap-3" aria-live="polite">
          {events.map((event) => (
            <li
              key={event.id}
              className="home-log-line rounded-xl border border-ink-border bg-white/[0.03] p-3"
            >
              <p className="text-sm">
                <span className="font-semibold">{event.deal}</span> →{" "}
                {stages.find((stage) => stage.id === event.stage)?.label}
              </p>
              <ul className="mt-2 grid gap-1">
                {event.actions.map((action) => (
                  <li key={action} className="flex items-center gap-2 text-xs text-ink-muted">
                    <Zap aria-hidden className="size-3 text-chrome" /> {action}
                  </li>
                ))}
              </ul>
            </li>
          ))}
          {events.length === 0 ? (
            <li className="text-sm text-ink-muted">
              Move a deal to another stage and watch the rules fire.
            </li>
          ) : null}
        </ol>
        <p className="mt-5 border-t border-ink-border pt-4 text-xs text-ink-muted">
          Sample pipeline with fictional companies. Real builds run on HubSpot, GoHighLevel, Zoho or
          a custom CRM with n8n, Make or Zapier.
        </p>
      </aside>
    </div>
  );
}
