import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { readBest, writeBest } from "@/lib/bestScore";
import { playCue } from "@/lib/sound";

type Thing = { lane: number; depth: number; kind: "wall" | "bit"; alive: boolean };
type Phase = "ready" | "playing" | "over";

const BEST_KEY = "winspire-pulse-dash-best";
const LANES = [-1, 0, 1];
const PLAYER_DEPTH = 0.05;

/** Perspective: depth 0 is at the player's feet, depth 1 on the horizon. */
function project(depth: number) {
  return 1 / (1 + depth * 7);
}

/**
 * Pulse Dash — a pseudo-3D lane runner. Switch between three lanes to dodge firewalls and
 * collect Bits while the speed climbs. Canvas 2D perspective, no libraries.
 */
export function PulseDash() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const game = useRef({
    phase: "ready" as Phase,
    lane: 0,
    x: 0,
    speed: 0.45,
    travel: 0,
    things: [] as Thing[],
    spawnIn: 0.6,
    bits: 0,
    score: 0,
    shake: 0,
    tilt: 0,
    sparks: [] as { x: number; y: number; vx: number; vy: number; life: number }[],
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
    let last = performance.now();
    let shownScore = 0;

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
      if (visible && !frame) {
        last = performance.now();
        frame = window.requestAnimationFrame(tick);
      }
    });
    io.observe(wrap);

    const horizon = () => height * 0.36;
    const roadHalf = () => width * 0.46;

    function screen(lane: number, depth: number) {
      const p = project(depth);
      return {
        x: width / 2 + lane * (roadHalf() / 1.5) * p,
        y: horizon() + (height - horizon()) * p,
        scale: p,
      };
    }

    function spawn() {
      const g = game.current;
      const roll = Math.random();
      if (roll < 0.35) {
        // a gate: walls in two lanes, one open lane with a Bit in it
        const open = LANES[Math.floor(Math.random() * 3)]!;
        for (const lane of LANES) {
          g.things.push({ lane, depth: 1, kind: lane === open ? "bit" : "wall", alive: true });
        }
      } else if (roll < 0.75) {
        g.things.push({
          lane: LANES[Math.floor(Math.random() * 3)]!,
          depth: 1,
          kind: "wall",
          alive: true,
        });
      } else {
        const lane = LANES[Math.floor(Math.random() * 3)]!;
        for (let i = 0; i < 3; i += 1)
          g.things.push({ lane, depth: 1 + i * 0.08, kind: "bit", alive: true });
      }
      g.spawnIn = Math.max(0.42, 1.1 - g.speed * 0.6) + Math.random() * 0.35;
    }

    function update(dt: number) {
      const g = game.current;
      g.x += (g.lane - g.x) * Math.min(1, dt * 16);
      g.tilt += ((g.lane - g.x) * 0.5 - g.tilt) * Math.min(1, dt * 10);
      g.shake = Math.max(0, g.shake - dt * 40);
      for (const spark of g.sparks) {
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
        spark.vy += 600 * dt;
        spark.life -= dt * 1.6;
      }
      g.sparks = g.sparks.filter((spark) => spark.life > 0);
      const speed = g.phase === "playing" ? g.speed : 0.12;
      g.travel += speed * dt;
      if (g.phase !== "playing") return;

      g.speed = Math.min(1.25, g.speed + dt * 0.012);
      g.spawnIn -= dt;
      if (g.spawnIn <= 0) spawn();
      for (const thing of g.things) {
        if (!thing.alive) continue;
        const before = thing.depth;
        thing.depth -= g.speed * dt;
        // Crossed the player's depth this frame (a fixed window can be skipped at top speed).
        const near = before >= PLAYER_DEPTH - 0.015 && thing.depth <= PLAYER_DEPTH + 0.015;
        if (near && Math.abs(thing.lane - g.x) < 0.45) {
          thing.alive = false;
          const at = screen(thing.lane, thing.depth);
          if (thing.kind === "bit") {
            g.bits += 1;
            playCue("pop");
            for (let i = 0; i < 8; i += 1) {
              g.sparks.push({
                x: at.x,
                y: at.y - 30,
                vx: (Math.random() - 0.5) * 300,
                vy: -Math.random() * 300,
                life: 1,
              });
            }
          } else {
            g.phase = "over";
            g.shake = 22;
            playCue("error");
            setPhase("over");
            // Count the final score before saving it, so the best always matches.
            g.score = Math.floor(g.travel * 40) + g.bits * 25;
            setScore(g.score);
            const record = Math.max(g.score, readBest(BEST_KEY));
            writeBest(BEST_KEY, record);
            setBest(record);
            break;
          }
        }
        if (thing.depth < -0.05) thing.alive = false;
      }
      g.things = g.things.filter((thing) => thing.alive);
      g.score = Math.floor(g.travel * 40) + g.bits * 25;
      if (g.score !== shownScore) {
        shownScore = g.score;
        setScore(g.score);
      }
    }

    function draw() {
      const g = game.current;
      const sx = g.shake ? (Math.random() - 0.5) * g.shake : 0;
      const sy = g.shake ? (Math.random() - 0.5) * g.shake : 0;
      context.save();
      context.translate(sx, sy);

      const sky = context.createLinearGradient(0, 0, 0, horizon());
      sky.addColorStop(0, "#050816");
      sky.addColorStop(1, "#14204a");
      context.fillStyle = sky;
      context.fillRect(-20, -20, width + 40, horizon() + 20);
      context.fillStyle = "#0b1020";
      context.fillRect(-20, horizon(), width + 40, height - horizon() + 20);

      // sun and skyline
      const sunY = horizon() - height * 0.02;
      const sun = context.createRadialGradient(width / 2, sunY, 0, width / 2, sunY, height * 0.26);
      sun.addColorStop(0, "rgba(6,182,212,0.55)");
      sun.addColorStop(1, "rgba(37,99,255,0)");
      context.fillStyle = sun;
      context.fillRect(0, 0, width, horizon());
      context.fillStyle = "#0e1633";
      for (let i = 0; i < 24; i += 1) {
        const bw = width / 24;
        const bh = height * (0.04 + ((i * 37) % 11) / 90);
        context.fillRect(i * bw, horizon() - bh, bw - 2, bh);
      }

      // road edges
      const leftFar = screen(-1.5, 1);
      const leftNear = screen(-1.5, -0.08);
      const rightFar = screen(1.5, 1);
      const rightNear = screen(1.5, -0.08);
      context.fillStyle = "#0f1730";
      context.beginPath();
      context.moveTo(leftFar.x, leftFar.y);
      context.lineTo(rightFar.x, rightFar.y);
      context.lineTo(rightNear.x, rightNear.y);
      context.lineTo(leftNear.x, leftNear.y);
      context.closePath();
      context.fill();

      context.strokeStyle = "#2563ff";
      context.lineWidth = 3;
      context.shadowColor = "#2563ff";
      context.shadowBlur = 16;
      for (const edge of [-1.5, 1.5]) {
        const far = screen(edge, 1);
        const near = screen(edge, -0.08);
        context.beginPath();
        context.moveTo(far.x, far.y);
        context.lineTo(near.x, near.y);
        context.stroke();
      }
      context.shadowBlur = 0;
      context.strokeStyle = "rgba(6,182,212,0.35)";
      context.lineWidth = 1.5;
      for (const divider of [-0.5, 0.5]) {
        const far = screen(divider, 1);
        const near = screen(divider, -0.08);
        context.beginPath();
        context.moveTo(far.x, far.y);
        context.lineTo(near.x, near.y);
        context.stroke();
      }
      // scrolling cross lines sell the speed
      for (let i = 0; i < 14; i += 1) {
        const depth = (((i / 14 - g.travel * 1.5) % 1) + 1) % 1;
        const a = screen(-1.5, depth);
        const b = screen(1.5, depth);
        context.strokeStyle = `rgba(37,99,255,${0.35 * a.scale})`;
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      }

      const sorted = [...g.things].sort((a, b) => b.depth - a.depth);
      for (const thing of sorted) {
        if (thing.depth > 1.2 || thing.depth < -0.05) continue;
        const at = screen(thing.lane, thing.depth);
        const lanePx = (roadHalf() / 1.5) * at.scale;
        if (thing.kind === "wall") {
          const w = lanePx * 0.86;
          const h = lanePx * 0.55;
          context.fillStyle = "rgba(245,158,11,0.22)";
          context.fillRect(at.x - w / 2, at.y - h, w, h);
          context.strokeStyle = "#f59e0b";
          context.lineWidth = Math.max(1.5, 4 * at.scale);
          context.shadowColor = "#f59e0b";
          context.shadowBlur = 18 * at.scale + 4;
          context.strokeRect(at.x - w / 2, at.y - h, w, h);
          context.beginPath();
          for (let k = 1; k < 4; k += 1) {
            context.moveTo(at.x - w / 2, at.y - (h * k) / 4);
            context.lineTo(at.x + w / 2, at.y - (h * k) / 4);
          }
          context.stroke();
          context.shadowBlur = 0;
        } else {
          const size = lanePx * 0.16;
          const y = at.y - lanePx * 0.3 + Math.sin(g.travel * 20 + thing.depth * 10) * size * 0.3;
          context.fillStyle = "#67e8f9";
          context.shadowColor = "#06b6d4";
          context.shadowBlur = 16;
          context.beginPath();
          context.moveTo(at.x, y - size);
          context.lineTo(at.x + size, y);
          context.lineTo(at.x, y + size);
          context.lineTo(at.x - size, y);
          context.closePath();
          context.fill();
          context.shadowBlur = 0;
        }
      }

      // player craft
      if (g.phase !== "over" || g.shake > 4) {
        const at = screen(g.x, PLAYER_DEPTH);
        const s = (roadHalf() / 1.5) * at.scale * 0.32;
        context.save();
        context.translate(at.x, at.y - s * 0.6);
        context.rotate(g.tilt * 0.35);
        context.fillStyle = "rgba(6,182,212,0.25)";
        context.beginPath();
        context.ellipse(0, s * 0.55, s * 1.1, s * 0.22, 0, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#f8faff";
        context.shadowColor = "#2563ff";
        context.shadowBlur = 24;
        context.beginPath();
        context.moveTo(0, -s * 0.7);
        context.lineTo(s, s * 0.45);
        context.lineTo(0, s * 0.2);
        context.lineTo(-s, s * 0.45);
        context.closePath();
        context.fill();
        context.fillStyle = "#06b6d4";
        context.fillRect(-s * 0.5, s * 0.35, s, s * 0.12);
        context.restore();
        context.shadowBlur = 0;
      }

      for (const spark of g.sparks) {
        context.fillStyle = `rgba(103,232,249,${spark.life})`;
        context.fillRect(spark.x - 2, spark.y - 2, 4, 4);
      }

      context.fillStyle = "#f8faff";
      context.font = `700 ${Math.round(Math.max(18, width * 0.035))}px Inter, sans-serif`;
      context.textAlign = "left";
      context.textBaseline = "top";
      if (g.phase === "playing") context.fillText(String(g.score), 18, 14);
      context.restore();
    }

    function tick(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      update(dt);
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
    Object.assign(game.current, {
      phase: "playing",
      lane: 0,
      x: 0,
      speed: 0.45,
      travel: 0,
      things: [],
      spawnIn: 0.8,
      bits: 0,
      score: 0,
      sparks: [],
    });
    setScore(0);
    setPhase("playing");
    playCue("whoosh");
    wrapRef.current?.focus();
  }

  function steer(direction: -1 | 1) {
    const g = game.current;
    if (g.phase !== "playing") return start();
    g.lane = Math.max(-1, Math.min(1, g.lane + direction));
  }

  const swipe = useRef<{ x: number; y: number } | null>(null);

  return (
    <div className="grid gap-4">
      <div
        ref={wrapRef}
        tabIndex={0}
        role="application"
        aria-label="Pulse Dash runner. Use the left and right arrow keys, A and D, swipe, or tap the left or right side to change lanes. Dodge amber firewalls and collect cyan Bits."
        onPointerDown={(event) => {
          event.preventDefault();
          swipe.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={(event) => {
          const from = swipe.current;
          swipe.current = null;
          if (game.current.phase !== "playing") return start();
          if (!from) return;
          const dx = event.clientX - from.x;
          if (Math.abs(dx) > 24) return steer(dx < 0 ? -1 : 1);
          const rect = event.currentTarget.getBoundingClientRect();
          steer(event.clientX - rect.left < rect.width / 2 ? -1 : 1);
        }}
        onKeyDown={(event) => {
          if (["ArrowLeft", "a", "A"].includes(event.key)) {
            event.preventDefault();
            steer(-1);
          } else if (["ArrowRight", "d", "D"].includes(event.key)) {
            event.preventDefault();
            steer(1);
          } else if (
            (event.key === " " || event.key === "Enter") &&
            game.current.phase !== "playing"
          ) {
            event.preventDefault();
            start();
          }
        }}
        data-cursor-label="Steer"
        className="relative aspect-[4/3] w-full cursor-pointer touch-none overflow-hidden rounded-2xl border border-ink-border bg-ink outline-none select-none focus-visible:ring-2 focus-visible:ring-chrome sm:aspect-[16/10]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        {phase !== "playing" ? (
          <div className="absolute inset-0 grid place-items-center bg-ink/55 backdrop-blur-[2px]">
            <div className="px-6 text-center text-ink-foreground">
              <p className="font-brand text-4xl uppercase md:text-6xl">
                {phase === "over" ? "Firewall hit." : "Pulse Dash"}
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm text-ink-muted">
                {phase === "over"
                  ? `You scored ${score}. Best: ${best}.`
                  : "Swipe, tap a side or use the arrow keys to switch lanes. Dodge the amber firewalls, grab cyan Bits, and hold on as the speed climbs."}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold">
                {phase === "over" ? (
                  <RotateCcw aria-hidden className="size-4" />
                ) : (
                  <Play aria-hidden className="size-4" />
                )}
                {phase === "over" ? "Run again" : "Start"}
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
        <p className="mono-label">Arrows or A/D · swipe or tap a side</p>
      </div>
    </div>
  );
}
