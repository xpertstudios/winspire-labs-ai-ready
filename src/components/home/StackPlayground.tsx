import { BlurWords } from "@/components/fx/BlurWords";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Hand, Shuffle } from "lucide-react";
import { BrandIcon } from "@/components/site/BrandIcon";
import { useInView, useMotionAllowed } from "./motion";

const groups = [
  { label: "Build", items: ["React", "Next.js", "React Native", "Flutter"] },
  { label: "AI", items: ["OpenAI", "Claude", "Vapi", "Retell"] },
  { label: "Data", items: ["Supabase", "PostgreSQL", "Firebase"] },
  { label: "Automate", items: ["n8n", "Make", "Zapier"] },
  { label: "Business", items: ["Zoho", "HubSpot", "GoHighLevel", "Shopify"] },
  { label: "Ship", items: ["Vercel", "Docker", "AWS"] },
  { label: "AI builders", items: ["Lovable", "Base44", "Replit", "Bolt", "v0", "Claude Code"] },
];

const tools = groups.flatMap((group) =>
  group.items.map((item) => ({ name: item, group: group.label })),
);

type Body = { x: number; y: number; vx: number; vy: number; r: number; held: boolean };

const GRAVITY = 0.42;
const BOUNCE = 0.38;

export function StackPlayground() {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const tokenRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodies = useRef<Body[]>([]);
  const loop = useRef<{ start: () => void }>({ start: () => undefined });
  const drag = useRef<{
    index: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
  } | null>(null);
  const motion = useMotionAllowed();
  const inView = useInView(sectionRef, { rootMargin: "-15% 0px", once: true });
  const [radius, setRadius] = useState(40);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || !motion || !inView) return;
    let frame = 0;
    let quiet = 0;
    let width = box.clientWidth;
    let height = box.clientHeight;
    const r = Math.round(Math.min(44, Math.max(29, width / 15)));
    setRadius(r);

    bodies.current = tools.map((_, index) => ({
      x: r + Math.random() * (width - r * 2),
      y: -r - index * (r * 0.9) - Math.random() * 40,
      vx: (Math.random() - 0.5) * 2,
      vy: 0,
      r,
      held: false,
    }));

    const render = () => {
      bodies.current.forEach((body, index) => {
        const token = tokenRefs.current[index];
        if (token)
          token.style.transform = `translate3d(${(body.x - body.r).toFixed(1)}px, ${(body.y - body.r).toFixed(1)}px, 0)`;
      });
    };

    const step = () => {
      const list = bodies.current;
      for (const body of list) {
        if (body.held) continue;
        body.vy += GRAVITY;
        body.vx *= 0.995;
        body.x += body.vx;
        body.y += body.vy;
      }
      for (let pass = 0; pass < 3; pass += 1) {
        for (let i = 0; i < list.length; i += 1) {
          const a = list[i]!;
          for (let j = i + 1; j < list.length; j += 1) {
            const b = list[j]!;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const min = a.r + b.r;
            const distanceSquared = dx * dx + dy * dy;
            if (distanceSquared >= min * min || distanceSquared === 0) continue;
            const distance = Math.sqrt(distanceSquared);
            const nx = dx / distance;
            const ny = dy / distance;
            const overlap = min - distance;
            const shareA = a.held ? 0 : b.held ? 1 : 0.5;
            const shareB = b.held ? 0 : a.held ? 1 : 0.5;
            a.x -= nx * overlap * shareA;
            a.y -= ny * overlap * shareA;
            b.x += nx * overlap * shareB;
            b.y += ny * overlap * shareB;
            if (pass === 0) {
              const relative = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
              if (relative < 0) {
                const impulse = (-(1 + BOUNCE) * relative) / 2;
                if (!a.held) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (!b.held) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }
        for (const body of list) {
          if (body.held) continue;
          if (body.x < body.r) {
            body.x = body.r;
            body.vx = Math.abs(body.vx) * BOUNCE;
          } else if (body.x > width - body.r) {
            body.x = width - body.r;
            body.vx = -Math.abs(body.vx) * BOUNCE;
          }
          if (body.y > height - body.r) {
            body.y = height - body.r;
            body.vy = -Math.abs(body.vy) * BOUNCE;
            body.vx *= 0.92;
          }
        }
      }
    };

    const tick = () => {
      step();
      render();
      const energy = bodies.current.reduce(
        (sum, body) => sum + body.vx * body.vx + body.vy * body.vy,
        0,
      );
      quiet = energy < 0.05 * bodies.current.length && !drag.current ? quiet + 1 : 0;
      frame = quiet > 45 ? 0 : window.requestAnimationFrame(tick);
    };
    const start = () => {
      quiet = 0;
      if (!frame) frame = window.requestAnimationFrame(tick);
    };
    const controls = loop.current;
    controls.start = start;
    start();

    const observer = new ResizeObserver(() => {
      width = box.clientWidth;
      height = box.clientHeight;
      start();
    });
    observer.observe(box);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      controls.start = () => undefined;
    };
  }, [motion, inView]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>, index: number) {
    const body = bodies.current[index];
    const box = boxRef.current;
    if (!body || !box || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const bounds = box.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    body.held = true;
    body.vx = 0;
    body.vy = 0;
    drag.current = { index, offsetX: x - body.x, offsetY: y - body.y, lastX: x, lastY: y };
    loop.current.start();
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    const box = boxRef.current;
    if (!current || !box) return;
    const body = bodies.current[current.index];
    if (!body) return;
    const bounds = box.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    body.x = Math.min(bounds.width - body.r, Math.max(body.r, x - current.offsetX));
    body.y = Math.min(bounds.height - body.r, Math.max(body.r, y - current.offsetY));
    body.vx = (x - current.lastX) * 0.9;
    body.vy = (y - current.lastY) * 0.9;
    current.lastX = x;
    current.lastY = y;
  }

  function release() {
    const current = drag.current;
    if (!current) return;
    const body = bodies.current[current.index];
    if (body) body.held = false;
    drag.current = null;
    loop.current.start();
  }

  function shake() {
    for (const body of bodies.current) {
      body.vx += (Math.random() - 0.5) * 18;
      body.vy -= 6 + Math.random() * 12;
    }
    loop.current.start();
  }

  const live = motion && inView;

  return (
    <section
      ref={sectionRef}
      id="stack"
      aria-labelledby="stack-title"
      className="relative scroll-mt-16 border-y border-border bg-surface"
    >
      <div className="container-x grid gap-12 py-20 md:py-32 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div>
          <p className="mono-label flex items-center gap-3">
            <span className="text-chrome">07</span> Toolbox
            <span aria-hidden className="rule-line flex-1" />
          </p>
          <h2 id="stack-title" className="display-lg home-section-title mt-8 text-balance">
            <BlurWords>
              Tools change.
              <br />
              <span className="text-primary">The standard</span> doesn't.
            </BlurWords>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            We pick the right tool for the job — and stay fluent in the AI builders our clients
            start with.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.label}>
                <dt className="mono-label text-accent-foreground">{group.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <div
            ref={boxRef}
            aria-hidden
            data-cursor-label={live ? "Grab" : undefined}
            className="home-stack-box relative h-[26rem] overflow-hidden rounded-3xl border border-border bg-card md:h-[32rem]"
          >
            <span className="grid-faint absolute inset-0 text-foreground opacity-60" />
            {live ? (
              tools.map((tool, index) => (
                <div
                  key={tool.name}
                  ref={(node) => {
                    tokenRefs.current[index] = node;
                  }}
                  onPointerDown={(event) => onPointerDown(event, index)}
                  onPointerMove={onPointerMove}
                  onPointerUp={release}
                  onPointerCancel={release}
                  className="home-token absolute top-0 left-0 flex cursor-grab touch-none flex-col items-center justify-center gap-1 rounded-full border border-border bg-background text-center select-none active:cursor-grabbing"
                  style={{
                    width: radius * 2,
                    height: radius * 2,
                    transform: "translate3d(-200px,-200px,0)",
                  }}
                >
                  <BrandIcon name={tool.name} className={radius > 34 ? "size-6" : "size-5"} />
                  <span className="px-1 text-[0.6rem] leading-tight font-semibold text-foreground md:text-[0.65rem]">
                    {tool.name}
                  </span>
                </div>
              ))
            ) : (
              <div className="relative flex h-full flex-wrap content-end justify-center gap-2 p-5">
                {tools.map((tool) => (
                  <span
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs font-semibold"
                  >
                    <BrandIcon name={tool.name} className="size-4" />
                    {tool.name}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="mono-label flex items-center gap-2">
              <Hand aria-hidden className="size-3.5" /> Grab, drag and throw
            </p>
            <button
              type="button"
              onClick={shake}
              disabled={!live}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium whitespace-nowrap transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
            >
              <Shuffle aria-hidden className="size-4" /> Shake the stack
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
