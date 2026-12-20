import { useEffect, useRef, type ComponentType } from "react";
import { Bug, Lightbulb, Sparkles, Workflow } from "lucide-react";
import { useMotionAllowed } from "./motion";

type Chip = {
  text: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  tone: "blue" | "gold" | "cyan" | "ink";
};

const chips: Record<string, Chip> = {
  ideas: { text: "ideas", icon: Lightbulb, tone: "blue" },
  prototypes: { text: "AI-generated prototypes", icon: Sparkles, tone: "cyan" },
  broken: { text: "broken apps", icon: Bug, tone: "gold" },
  manual: { text: "manual processes", icon: Workflow, tone: "ink" },
};

const statement =
  "Winspire Labs is a multidisciplinary studio for founders and growing teams. We turn [ideas], [prototypes], [broken] and [manual] into working digital products — designed with care, engineered to last and automated to scale.";

type Unit = { kind: "word"; text: string } | { kind: "chip"; chip: Chip; suffix: string };

function toUnits(text: string): Unit[] {
  const units: Unit[] = [];
  for (const part of text.split(/(\[[a-z]+\])/)) {
    if (!part) continue;
    const key = /^\[([a-z]+)\]$/.exec(part)?.[1];
    const chip = key ? chips[key] : undefined;
    if (chip) {
      units.push({ kind: "chip", chip, suffix: "" });
      continue;
    }
    let rest = part;
    const last = units[units.length - 1];
    const punctuation = /^[,.;:]/.exec(rest)?.[0];
    if (punctuation && last?.kind === "chip") {
      last.suffix = punctuation;
      rest = rest.slice(1);
    }
    for (const word of rest.split(/\s+/)) if (word) units.push({ kind: "word", text: word });
  }
  return units;
}

const units = toUnits(statement);
const facts = [
  { label: "Studio", value: "Remote — working worldwide" },
  { label: "Approach", value: "AI-assisted, engineer-finished" },
  { label: "Range", value: "Rapid MVPs to production systems" },
];

/** Studio statement whose words light up as it scrolls through the viewport. */
export function ScrollStatement() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const motion = useMotionAllowed();

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;
    const spans = [...text.querySelectorAll<HTMLElement>("[data-unit]")];
    if (!motion) {
      spans.forEach((span) => (span.dataset["lit"] = "true"));
      return;
    }
    let frame = 0;
    let lit = -1;
    const render = () => {
      frame = 0;
      const bounds = text.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = (viewport * 0.85 - bounds.top) / (bounds.height + viewport * 0.35);
      const next = Math.round(Math.min(1, Math.max(0, progress)) * spans.length);
      if (next === lit) return;
      lit = next;
      spans.forEach((span, index) => (span.dataset["lit"] = index < next ? "true" : "false"));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, [motion]);

  return (
    <section
      id="intro"
      aria-label="About the studio"
      className="relative scroll-mt-20 bg-background"
    >
      <div className="container-x py-20 md:py-32">
        <p className="mono-label flex items-center gap-3">
          <span className="text-chrome">00</span> The studio
          <span aria-hidden className="rule-line flex-1" />
        </p>
        <p ref={textRef} className="home-statement mt-10 md:mt-14">
          {units.map((unit, index) =>
            unit.kind === "word" ? (
              <span key={index} data-unit data-lit="true" className="home-statement-word">
                {unit.text}{" "}
              </span>
            ) : (
              <span key={index} data-unit data-lit="true" className="home-statement-word">
                <span className="whitespace-nowrap">
                  <span className="home-statement-chip" data-tone={unit.chip.tone}>
                    <span className="home-statement-chip-icon">
                      <unit.chip.icon aria-hidden className="size-[0.55em]" />
                    </span>
                    {unit.chip.text}
                  </span>
                  {unit.suffix}
                </span>{" "}
              </span>
            ),
          )}
        </p>
        <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3 md:mt-20">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-background p-5 md:p-6">
              <dt className="mono-label">{fact.label}</dt>
              <dd className="mt-3 text-base font-medium text-foreground md:text-lg">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
