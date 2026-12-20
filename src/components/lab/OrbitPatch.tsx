import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { readBest, writeBest } from "@/lib/bestScore";
import { playCue } from "@/lib/sound";

type Thing = {
  angle: number;
  lane: 0 | 1;
  kind: "patch" | "bug" | "deploy";
  alive: boolean;
  spin: number;
};
type Phase = "ready" | "playing" | "over";

const BEST_KEY = "winspire-orbit-patch-best";

/**
 * Orbit Patch — a one-button arcade game. The player orbits a core and switches
 * between two rings to collect patches and dodge bugs. Canvas 2D, no libraries.
 */
export function OrbitPatch() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const game = useRef({
    phase: "ready" as Phase,
    angle: -Math.PI / 2,
    lane: 1 as 0 | 1,
    radius: 1,
    speed: 0.022,
    things: [] as Thing[],
    spawnIn: 40,
    score: 0,
    shake: 0,
    trail: [] as { x: number; y: number }[],
    pulse: 0,
  });

  useEffect(() => {
    setBest(readBest(BEST_KEY));
  }, []);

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

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && !frame) frame = window.requestAnimationFrame(tick);
    });
    io.observe(wrap);

    const rings = () => {
      const base = Math.min(width, height);
      return [base * 0.24, base * 0.37] as const;
    };

    function spawn() {
      const g = game.current;
      const ahead = g.angle + Math.PI * (0.75 + Math.random() * 0.9);
      const roll = Math.random();
      const kind: Thing["kind"] = roll < 0.5 ? "bug" : roll < 0.93 ? "patch" : "deploy";
      g.things.push({
        angle: ahead,
        lane: Math.random() < 0.5 ? 0 : 1,
        kind,
        alive: true,
        spin: Math.random() * 6,
      });
      g.spawnIn = Math.max(16, 46 - g.score * 0.9) + Math.random() * 18;
    }

    function update() {
      const g = game.current;
      g.pulse += 0.04;
      g.radius += ((g.lane === 1 ? 1 : 0) - g.radius) * 0.22;
      if (g.phase !== "playing") return;
      g.angle += g.speed;
      g.speed = Math.min(0.055, 0.022 + g.score * 0.0007);
      g.spawnIn -= 1;
      if (g.spawnIn <= 0) spawn();
      const playerLane = g.radius > 0.5 ? 1 : 0;
      for (const thing of g.things) {
        if (!thing.alive) continue;
        thing.spin += 0.05;
        const delta = Math.atan2(Math.sin(thing.angle - g.angle), Math.cos(thing.angle - g.angle));
        if (
          Math.abs(delta) < 0.09 &&
          thing.lane === playerLane &&
          Math.abs(g.radius - thing.lane) < 0.35
        ) {
          thing.alive = false;
          if (thing.kind === "bug") {
            g.phase = "over";
            g.shake = 18;
            playCue("error");
            setPhase("over");
            const record = Math.max(g.score, readBest(BEST_KEY));
            writeBest(BEST_KEY, record);
            setBest(record);
          } else {
            g.score += thing.kind === "deploy" ? 5 : 1;
            playCue(thing.kind === "deploy" ? "chime" : "pop");
            setScore(g.score);
          }
        }
        if (delta < -1.2) thing.alive = false;
      }
      g.things = g.things.filter((thing) => thing.alive);
    }

    function draw() {
      const g = game.current;
      const [inner, outer] = rings();
      const cx = width / 2 + (g.shake ? (Math.random() - 0.5) * g.shake : 0);
      const cy = height / 2 + (g.shake ? (Math.random() - 0.5) * g.shake : 0);
      g.shake *= 0.86;
      if (g.shake < 0.4) g.shake = 0;

      context.fillStyle = "#0b1020";
      context.fillRect(0, 0, width, height);
      // starfield grid
      context.fillStyle = "rgba(248,250,255,0.06)";
      for (let x = 12; x < width; x += 26)
        for (let y = 12; y < height; y += 26) context.fillRect(x, y, 1, 1);

      for (const [index, radius] of [inner, outer].entries()) {
        context.beginPath();
        context.arc(cx, cy, radius, 0, Math.PI * 2);
        context.strokeStyle =
          index === (g.radius > 0.5 ? 1 : 0) ? "rgba(37,99,255,0.55)" : "rgba(248,250,255,0.14)";
        context.lineWidth = 2;
        context.setLineDash([6, 8]);
        context.stroke();
      }
      context.setLineDash([]);

      // core
      const glow = context.createRadialGradient(cx, cy, 0, cx, cy, inner * 0.7);
      glow.addColorStop(0, "rgba(37,99,255,0.9)");
      glow.addColorStop(0.45, "rgba(6,182,212,0.35)");
      glow.addColorStop(1, "rgba(6,182,212,0)");
      context.fillStyle = glow;
      context.beginPath();
      context.arc(cx, cy, inner * (0.62 + Math.sin(g.pulse) * 0.03), 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#f8faff";
      context.font = `700 ${Math.round(inner * 0.32)}px Inter, sans-serif`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(String(g.score), cx, cy);

      for (const thing of g.things) {
        const radius = thing.lane === 1 ? outer : inner;
        const x = cx + Math.cos(thing.angle) * radius;
        const y = cy + Math.sin(thing.angle) * radius;
        context.save();
        context.translate(x, y);
        context.rotate(thing.spin);
        if (thing.kind === "bug") {
          context.fillStyle = "#ff3d5a";
          context.shadowColor = "#ff3d5a";
          context.shadowBlur = 14;
          context.beginPath();
          for (let i = 0; i < 8; i += 1) {
            const r = i % 2 === 0 ? 11 : 5;
            const a = (i / 8) * Math.PI * 2;
            context.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          context.closePath();
          context.fill();
        } else {
          const size = thing.kind === "deploy" ? 11 : 7;
          context.fillStyle = thing.kind === "deploy" ? "#22d3ee" : "#f59e0b";
          context.shadowColor = context.fillStyle;
          context.shadowBlur = 16;
          context.beginPath();
          context.moveTo(0, -size);
          context.lineTo(size, 0);
          context.lineTo(0, size);
          context.lineTo(-size, 0);
          context.closePath();
          context.fill();
        }
        context.restore();
      }

      const radius = inner + (outer - inner) * g.radius;
      const px = cx + Math.cos(g.angle) * radius;
      const py = cy + Math.sin(g.angle) * radius;
      g.trail.push({ x: px, y: py });
      if (g.trail.length > 18) g.trail.shift();
      g.trail.forEach((point, index) => {
        context.fillStyle = `rgba(91,140,255,${(index / g.trail.length) * 0.45})`;
        context.beginPath();
        context.arc(point.x, point.y, 2 + index * 0.35, 0, Math.PI * 2);
        context.fill();
      });
      context.fillStyle = "#ffffff";
      context.shadowColor = "#2563ff";
      context.shadowBlur = 22;
      context.beginPath();
      context.arc(px, py, 9, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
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

  function start() {
    const g = game.current;
    Object.assign(g, {
      phase: "playing",
      angle: -Math.PI / 2,
      lane: 1,
      speed: 0.022,
      things: [],
      spawnIn: 50,
      score: 0,
      trail: [],
    });
    setScore(0);
    setPhase("playing");
    wrapRef.current?.focus();
  }

  function act() {
    const g = game.current;
    if (g.phase !== "playing") return start();
    g.lane = g.lane === 1 ? 0 : 1;
  }

  return (
    <div className="grid gap-4">
      <div
        ref={wrapRef}
        tabIndex={0}
        role="application"
        aria-label="Orbit Patch game. Press space, enter or tap to switch rings. Collect gold patches and cyan deploys, avoid red bugs."
        onPointerDown={(event) => {
          event.preventDefault();
          act();
        }}
        onKeyDown={(event) => {
          if ([" ", "Enter", "ArrowUp", "ArrowDown"].includes(event.key)) {
            event.preventDefault();
            act();
          }
        }}
        data-cursor-label="Tap"
        className="relative aspect-[4/3] w-full cursor-pointer touch-none overflow-hidden rounded-2xl border border-ink-border bg-ink outline-none select-none focus-visible:ring-2 focus-visible:ring-chrome sm:aspect-[16/10]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        {phase !== "playing" ? (
          <div className="absolute inset-0 grid place-items-center bg-ink/55 backdrop-blur-[2px]">
            <div className="px-6 text-center text-ink-foreground">
              <p className="font-brand text-4xl uppercase md:text-6xl">
                {phase === "over" ? "Bug hit." : "Orbit Patch"}
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm text-ink-muted">
                {phase === "over"
                  ? `You shipped ${score} patch${score === 1 ? "" : "es"}. Best: ${best}.`
                  : "Tap, click or press space to jump between rings. Grab gold patches, cyan deploys are worth five, dodge the red bugs."}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold">
                {phase === "over" ? (
                  <RotateCcw aria-hidden className="size-4" />
                ) : (
                  <Play aria-hidden className="size-4" />
                )}
                {phase === "over" ? "Play again" : "Start"}
              </span>
            </div>
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <p aria-live="polite">
          Score <strong className="text-foreground tabular-nums">{score}</strong> · Best{" "}
          <strong className="text-foreground tabular-nums">{best}</strong>
        </p>
        <p className="mono-label">One button · keyboard, mouse or touch</p>
      </div>
    </div>
  );
}
