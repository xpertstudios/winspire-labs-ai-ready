import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { readBest, writeBest } from "@/lib/bestScore";
import { playCue } from "@/lib/sound";

type Planet = { x: number; y: number; r: number; mass: number; tone: "blue" | "cyan" | "amber" };
type Level = {
  start: { x: number; y: number };
  goal: { x: number; y: number; r: number };
  planets: Planet[];
};
type Phase = "ready" | "aiming" | "flying" | "between" | "done";

const BEST_KEY = "winspire-gravity-well-best";
/** Logical playfield; the canvas scales it to fit. */
const W = 1000;
const H = 625;
const G = 0.9;
const MAX_POWER = 11;

const LEVELS: Level[] = [
  {
    start: { x: 130, y: 320 },
    goal: { x: 860, y: 320, r: 34 },
    planets: [{ x: 500, y: 430, r: 60, mass: 900, tone: "blue" }],
  },
  {
    start: { x: 120, y: 500 },
    goal: { x: 880, y: 130, r: 32 },
    planets: [
      { x: 420, y: 300, r: 70, mass: 1300, tone: "cyan" },
      { x: 720, y: 420, r: 40, mass: 600, tone: "amber" },
    ],
  },
  {
    start: { x: 110, y: 110 },
    goal: { x: 120, y: 520, r: 30 },
    planets: [{ x: 380, y: 320, r: 85, mass: 2200, tone: "blue" }],
  },
  {
    start: { x: 120, y: 320 },
    goal: { x: 890, y: 320, r: 28 },
    planets: [
      { x: 360, y: 200, r: 55, mass: 1000, tone: "cyan" },
      { x: 360, y: 450, r: 55, mass: 1000, tone: "cyan" },
      { x: 650, y: 320, r: 60, mass: 1300, tone: "amber" },
    ],
  },
  {
    start: { x: 500, y: 560 },
    goal: { x: 500, y: 90, r: 26 },
    planets: [
      { x: 500, y: 330, r: 75, mass: 2000, tone: "blue" },
      { x: 230, y: 200, r: 40, mass: 700, tone: "amber" },
      { x: 770, y: 200, r: 40, mass: 700, tone: "amber" },
    ],
  },
];

const TONES: Record<Planet["tone"], [string, string]> = {
  blue: ["#5b8cff", "#2563ff"],
  cyan: ["#67e8f9", "#06b6d4"],
  amber: ["#fcd34d", "#d97706"],
};

function gravity(planets: Planet[], x: number, y: number) {
  let ax = 0;
  let ay = 0;
  for (const planet of planets) {
    const dx = planet.x - x;
    const dy = planet.y - y;
    const d2 = Math.max(dx * dx + dy * dy, planet.r * planet.r);
    const d = Math.sqrt(d2);
    const force = (G * planet.mass) / d2;
    ax += (dx / d) * force;
    ay += (dy / d) * force;
  }
  return { ax, ay };
}

/**
 * Gravity Well — a slingshot physics puzzle. Drag back from the probe to aim, release to
 * launch, and bend the shot around planets into the goal. Canvas 2D, no libraries.
 */
export function GravityWell() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [level, setLevel] = useState(0);
  const [shots, setShots] = useState(0);
  const [best, setBest] = useState(0);
  const game = useRef({
    phase: "ready" as Phase,
    level: 0,
    shots: 0,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    power: 6,
    dragging: false,
    trail: [] as { x: number; y: number }[],
    burst: [] as { x: number; y: number; vx: number; vy: number; life: number }[],
    pulse: 0,
    banner: 0,
    // canvas transform, logical -> pixels
    scale: 1,
    ox: 0,
    oy: 0,
  });

  useEffect(() => {
    setBest(readBest(BEST_KEY));
  }, []);

  function placeProbe(index: number) {
    const g = game.current;
    const start = LEVELS[index]!.start;
    const goal = LEVELS[index]!.goal;
    g.x = start.x;
    g.y = start.y;
    g.vx = 0;
    g.vy = 0;
    g.angle = Math.atan2(goal.y - start.y, goal.x - start.x);
    g.trail = [];
  }

  function burst(x: number, y: number, count: number) {
    const g = game.current;
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const s = 1 + Math.random() * 4;
      g.burst.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1 });
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const maybeContext = canvas.getContext("2d");
    if (!maybeContext) return;
    const context: CanvasRenderingContext2D = maybeContext;
    let frame = 0;
    let width = 0;
    let height = 0;
    let visible = true;
    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      a: 0.1 + Math.random() * 0.35,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const g = game.current;
      g.scale = Math.min(width / W, height / H);
      g.ox = (width - W * g.scale) / 2;
      g.oy = (height - H * g.scale) / 2;
    };
    resize();
    placeProbe(0);
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && !frame) frame = window.requestAnimationFrame(tick);
    });
    io.observe(wrap);

    function crash() {
      const g = game.current;
      burst(g.x, g.y, 26);
      playCue("error");
      placeProbe(g.level);
      g.phase = "aiming";
      setPhase("aiming");
    }

    function update() {
      const g = game.current;
      g.pulse += 0.05;
      g.banner = Math.max(0, g.banner - 0.012);
      for (const p of g.burst) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= 0.025;
      }
      g.burst = g.burst.filter((p) => p.life > 0);
      if (g.phase !== "flying") return;
      const current = LEVELS[g.level]!;
      // Two sub-steps per frame keep fast slingshots stable.
      for (let step = 0; step < 2; step += 1) {
        const { ax, ay } = gravity(current.planets, g.x, g.y);
        g.vx += ax * 0.5;
        g.vy += ay * 0.5;
        g.x += g.vx * 0.5;
        g.y += g.vy * 0.5;
        for (const planet of current.planets) {
          if (Math.hypot(planet.x - g.x, planet.y - g.y) < planet.r + 6) return crash();
        }
        if (Math.hypot(current.goal.x - g.x, current.goal.y - g.y) < current.goal.r) {
          burst(g.x, g.y, 40);
          playCue("chime");
          if (g.level === LEVELS.length - 1) {
            g.phase = "done";
            setPhase("done");
            const previous = readBest(BEST_KEY);
            if (!previous || g.shots < previous) {
              writeBest(BEST_KEY, g.shots);
              setBest(g.shots);
            }
          } else {
            g.level += 1;
            setLevel(g.level);
            placeProbe(g.level);
            g.phase = "aiming";
            g.banner = 1;
            setPhase("aiming");
          }
          return;
        }
      }
      g.trail.push({ x: g.x, y: g.y });
      if (g.trail.length > 60) g.trail.shift();
      if (g.x < -250 || g.x > W + 250 || g.y < -250 || g.y > H + 250) crash();
    }

    function draw() {
      const g = game.current;
      const current = LEVELS[g.level]!;
      context.fillStyle = "#0b1020";
      context.fillRect(0, 0, width, height);
      context.save();
      context.translate(g.ox, g.oy);
      context.scale(g.scale, g.scale);

      for (const star of stars) {
        context.fillStyle = `rgba(248,250,255,${star.a})`;
        context.fillRect(star.x, star.y, 2, 2);
      }

      // gravity field rings
      for (const planet of current.planets) {
        for (let ring = 1; ring <= 3; ring += 1) {
          context.beginPath();
          context.arc(
            planet.x,
            planet.y,
            planet.r + ring * 34 + Math.sin(g.pulse + ring) * 3,
            0,
            Math.PI * 2,
          );
          context.strokeStyle = `rgba(91,140,255,${0.12 / ring})`;
          context.lineWidth = 2;
          context.stroke();
        }
      }

      for (const planet of current.planets) {
        const [light, dark] = TONES[planet.tone];
        const body = context.createRadialGradient(
          planet.x - planet.r * 0.35,
          planet.y - planet.r * 0.35,
          planet.r * 0.1,
          planet.x,
          planet.y,
          planet.r,
        );
        body.addColorStop(0, light);
        body.addColorStop(1, dark);
        context.shadowColor = dark;
        context.shadowBlur = 30;
        context.fillStyle = body;
        context.beginPath();
        context.arc(planet.x, planet.y, planet.r, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      }

      // goal
      const goal = current.goal;
      context.strokeStyle = "#f8faff";
      context.lineWidth = 3;
      context.shadowColor = "#06b6d4";
      context.shadowBlur = 24;
      context.beginPath();
      context.arc(goal.x, goal.y, goal.r + Math.sin(g.pulse * 2) * 3, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = "rgba(6,182,212,0.25)";
      context.fill();
      context.shadowBlur = 0;

      // aim preview: simulate the first stretch of the shot
      if (g.phase === "aiming" || g.phase === "ready") {
        let px = g.x;
        let py = g.y;
        let vx = Math.cos(g.angle) * g.power;
        let vy = Math.sin(g.angle) * g.power;
        for (let i = 0; i < 70; i += 1) {
          const { ax, ay } = gravity(current.planets, px, py);
          vx += ax;
          vy += ay;
          px += vx;
          py += vy;
          if (i % 4 === 0) {
            context.fillStyle = `rgba(248,250,255,${0.55 - i / 150})`;
            context.beginPath();
            context.arc(px, py, 2.5, 0, Math.PI * 2);
            context.fill();
          }
        }
        context.strokeStyle = "rgba(37,99,255,0.8)";
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(g.x, g.y);
        context.lineTo(
          g.x + Math.cos(g.angle) * g.power * 9,
          g.y + Math.sin(g.angle) * g.power * 9,
        );
        context.stroke();
      }

      g.trail.forEach((point, index) => {
        context.fillStyle = `rgba(103,232,249,${(index / g.trail.length) * 0.6})`;
        context.beginPath();
        context.arc(point.x, point.y, 1.5 + (index / g.trail.length) * 3, 0, Math.PI * 2);
        context.fill();
      });

      for (const p of g.burst) {
        context.fillStyle = `rgba(248,250,255,${p.life})`;
        context.fillRect(p.x - 2, p.y - 2, 4, 4);
      }

      if (g.phase !== "done") {
        context.fillStyle = "#ffffff";
        context.shadowColor = "#2563ff";
        context.shadowBlur = 20;
        context.beginPath();
        context.arc(g.x, g.y, 8, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      }

      if (g.banner > 0) {
        context.globalAlpha = Math.min(1, g.banner * 2);
        context.fillStyle = "#f8faff";
        context.font = "700 54px Inter, sans-serif";
        context.textAlign = "center";
        context.fillText(`Level ${g.level + 1}`, W / 2, H / 2 - 150);
        context.globalAlpha = 1;
      }
      context.restore();
    }

    function tick() {
      frame = 0;
      if (!visible || document.hidden) return;
      update();
      draw();
      frame = window.requestAnimationFrame(tick);
    }
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      io.disconnect();
    };
  }, []);

  function toLogical(clientX: number, clientY: number) {
    const g = game.current;
    const rect = wrapRef.current!.getBoundingClientRect();
    return { x: (clientX - rect.left - g.ox) / g.scale, y: (clientY - rect.top - g.oy) / g.scale };
  }

  function start() {
    const g = game.current;
    g.level = 0;
    g.shots = 0;
    g.burst = [];
    g.banner = 1;
    placeProbe(0);
    g.phase = "aiming";
    setLevel(0);
    setShots(0);
    setPhase("aiming");
    wrapRef.current?.focus();
  }

  function launch() {
    const g = game.current;
    if (g.phase !== "aiming") return;
    g.vx = Math.cos(g.angle) * g.power;
    g.vy = Math.sin(g.angle) * g.power;
    g.shots += 1;
    setShots(g.shots);
    g.phase = "flying";
    setPhase("flying");
    playCue("whoosh");
  }

  function aimFrom(clientX: number, clientY: number) {
    const g = game.current;
    const point = toLogical(clientX, clientY);
    // Slingshot: pull back away from the direction of travel.
    const dx = g.x - point.x;
    const dy = g.y - point.y;
    g.angle = Math.atan2(dy, dx);
    g.power = Math.min(MAX_POWER, Math.max(2, Math.hypot(dx, dy) / 14));
  }

  return (
    <div className="grid gap-4">
      <div
        ref={wrapRef}
        tabIndex={0}
        role="application"
        aria-label="Gravity Well game. Drag back from the probe and release to launch, or use the arrow keys to aim and space to launch. Curve the shot around planets into the glowing goal."
        onPointerDown={(event) => {
          event.preventDefault();
          const g = game.current;
          if (g.phase === "ready" || g.phase === "done") return start();
          if (g.phase !== "aiming") return;
          g.dragging = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          aimFrom(event.clientX, event.clientY);
        }}
        onPointerMove={(event) => {
          if (game.current.dragging) aimFrom(event.clientX, event.clientY);
        }}
        onPointerUp={() => {
          const g = game.current;
          if (!g.dragging) return;
          g.dragging = false;
          launch();
        }}
        onKeyDown={(event) => {
          const g = game.current;
          const handled = [
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            " ",
            "Enter",
            "r",
            "R",
          ];
          if (!handled.includes(event.key)) return;
          event.preventDefault();
          if (g.phase === "ready" || g.phase === "done") return start();
          if (event.key === "ArrowLeft") g.angle -= 0.05;
          if (event.key === "ArrowRight") g.angle += 0.05;
          if (event.key === "ArrowUp") g.power = Math.min(MAX_POWER, g.power + 0.3);
          if (event.key === "ArrowDown") g.power = Math.max(2, g.power - 0.3);
          if (event.key === " " || event.key === "Enter") launch();
          if ((event.key === "r" || event.key === "R") && g.phase === "flying") {
            placeProbe(g.level);
            g.phase = "aiming";
            setPhase("aiming");
          }
        }}
        data-cursor-label="Aim"
        className="relative aspect-[4/3] w-full cursor-crosshair touch-none overflow-hidden rounded-2xl border border-ink-border bg-ink outline-none select-none focus-visible:ring-2 focus-visible:ring-chrome sm:aspect-[16/10]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        {phase === "ready" || phase === "done" ? (
          <div className="absolute inset-0 grid place-items-center bg-ink/55 backdrop-blur-[2px]">
            <div className="px-6 text-center text-ink-foreground">
              <p className="font-brand text-4xl uppercase md:text-6xl">
                {phase === "done" ? "All wells cleared." : "Gravity Well"}
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm text-ink-muted">
                {phase === "done"
                  ? `Five levels in ${shots} shot${shots === 1 ? "" : "s"}. Best: ${best || shots}.`
                  : "Drag back from the probe and let go to launch. Bend the shot around the planets into the glowing ring."}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold">
                {phase === "done" ? (
                  <RotateCcw aria-hidden className="size-4" />
                ) : (
                  <Play aria-hidden className="size-4" />
                )}
                {phase === "done" ? "Play again" : "Start"}
              </span>
            </div>
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p aria-live="polite">
          Level <strong className="text-foreground tabular-nums">{level + 1}</strong> /{" "}
          {LEVELS.length} · Shots <strong className="text-foreground tabular-nums">{shots}</strong>{" "}
          · Best <strong className="text-foreground tabular-nums">{best || "—"}</strong>
        </p>
        <p className="mono-label">Drag to aim · arrows + space · R resets a shot</p>
      </div>
    </div>
  );
}
