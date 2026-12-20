import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { readBest, writeBest } from "@/lib/bestScore";
import { playCue } from "@/lib/sound";

type TowerKind = "pulse" | "nova";
type Tower = {
  col: number;
  row: number;
  kind: TowerKind;
  level: number;
  cooldown: number;
  flash: number;
  tx: number;
  ty: number;
};
type Enemy = {
  dist: number;
  hp: number;
  maxHp: number;
  speed: number;
  reward: number;
  fast: boolean;
  hit: number;
};
type Ring = { x: number; y: number; r: number; life: number };
type Phase = "ready" | "build" | "wave" | "won" | "lost";

const COLS = 16;
const ROWS = 10;
const WAVES = 10;
const START_BITS = 90;
const START_LIVES = 15;
const BEST_KEY = "winspire-shard-siege-best";

const TOWERS: Record<
  TowerKind,
  { name: string; cost: number; range: number; damage: number; rate: number; color: string }
> = {
  pulse: { name: "Pulse", cost: 30, range: 2.6, damage: 5, rate: 0.32, color: "#06b6d4" },
  nova: { name: "Nova", cost: 55, range: 2.2, damage: 13, rate: 1.1, color: "#2563ff" },
};
const UPGRADE_COST = 40;
const MAX_LEVEL = 3;

/** The enemy path as tile waypoints (tile centres). */
const WAYPOINTS: [number, number][] = [
  [-1, 2],
  [4, 2],
  [4, 7],
  [9, 7],
  [9, 1],
  [13, 1],
  [13, 6],
  [16, 6],
];

const SEGMENTS = WAYPOINTS.slice(1).map((point, index) => {
  const from = WAYPOINTS[index]!;
  return { from, to: point, length: Math.abs(point[0] - from[0]) + Math.abs(point[1] - from[1]) };
});
const PATH_LENGTH = SEGMENTS.reduce((sum, segment) => sum + segment.length, 0);

const PATH_TILES = new Set<string>();
for (const { from, to } of SEGMENTS) {
  const steps = Math.abs(to[0] - from[0]) + Math.abs(to[1] - from[1]);
  for (let i = 0; i <= steps; i += 1) {
    const col = from[0] + Math.sign(to[0] - from[0]) * i;
    const row = from[1] + Math.sign(to[1] - from[1]) * i;
    PATH_TILES.add(`${col},${row}`);
  }
}

/** Position (in tiles) of something `dist` tiles along the path. */
function pointAt(dist: number): [number, number] {
  let remaining = dist;
  for (const { from, to, length } of SEGMENTS) {
    if (remaining <= length) {
      const t = length ? remaining / length : 0;
      return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
    }
    remaining -= length;
  }
  const last = WAYPOINTS[WAYPOINTS.length - 1]!;
  return [last[0], last[1]];
}

function waveEnemies(wave: number): Enemy[] {
  const count = 6 + wave * 2;
  const hp = Math.round(18 * 1.28 ** (wave - 1));
  return Array.from({ length: count }, (_, index) => {
    const fast = wave >= 3 && index % 3 === 2;
    return {
      dist: -index * (fast ? 0.7 : 1.1),
      hp: fast ? Math.round(hp * 0.6) : hp,
      maxHp: fast ? Math.round(hp * 0.6) : hp,
      speed: fast ? 2.6 : 1.6,
      reward: fast ? 3 : 4,
      fast,
      hit: 0,
    };
  });
}

/**
 * Shard Siege — a compact tower defense. Build Pulse and Nova towers beside the circuit,
 * start each wave, upgrade between waves and hold all ten. Canvas 2D, no libraries.
 */
export function ShardSiege() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [selected, setSelected] = useState<TowerKind>("pulse");
  const [hud, setHud] = useState({ bits: START_BITS, lives: START_LIVES, wave: 0 });
  const [best, setBest] = useState(0);
  const [hint, setHint] = useState("");
  const selectedRef = useRef<TowerKind>("pulse");
  const game = useRef({
    phase: "ready" as Phase,
    bits: START_BITS,
    lives: START_LIVES,
    wave: 0,
    towers: [] as Tower[],
    enemies: [] as Enemy[],
    rings: [] as Ring[],
    hover: null as [number, number] | null,
    tile: 40,
    ox: 0,
    oy: 0,
    shake: 0,
  });

  useEffect(() => {
    setBest(readBest(BEST_KEY));
  }, []);

  const sync = () => {
    const g = game.current;
    setHud({ bits: g.bits, lives: g.lives, wave: g.wave });
  };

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

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = wrap.clientWidth;
      height = wrap.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const g = game.current;
      g.tile = Math.min(width / COLS, height / ROWS);
      g.ox = (width - g.tile * COLS) / 2;
      g.oy = (height - g.tile * ROWS) / 2;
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

    function endGame(won: boolean) {
      const g = game.current;
      g.phase = won ? "won" : "lost";
      setPhase(g.phase);
      playCue(won ? "chime" : "error");
      const reached = won ? WAVES : g.wave - 1;
      const record = Math.max(reached, readBest(BEST_KEY));
      writeBest(BEST_KEY, record);
      setBest(record);
    }

    function update(dt: number) {
      const g = game.current;
      g.shake = Math.max(0, g.shake - dt * 30);
      for (const ring of g.rings) ring.life -= dt * 2.5;
      g.rings = g.rings.filter((ring) => ring.life > 0);
      for (const tower of g.towers) tower.flash = Math.max(0, tower.flash - dt * 6);
      if (g.phase !== "wave") return;

      for (const enemy of g.enemies) {
        enemy.dist += enemy.speed * dt;
        enemy.hit = Math.max(0, enemy.hit - dt * 8);
      }
      const leaked = g.enemies.filter((enemy) => enemy.dist >= PATH_LENGTH);
      if (leaked.length) {
        g.lives -= leaked.length;
        g.shake = 10;
        playCue("error");
        g.enemies = g.enemies.filter((enemy) => enemy.dist < PATH_LENGTH);
        sync();
        if (g.lives <= 0) return endGame(false);
      }

      for (const tower of g.towers) {
        tower.cooldown -= dt;
        if (tower.cooldown > 0) continue;
        const spec = TOWERS[tower.kind];
        const range = spec.range + (tower.level - 1) * 0.3;
        let target: Enemy | undefined;
        for (const enemy of g.enemies) {
          if (enemy.dist < 0) continue;
          const [ex, ey] = pointAt(enemy.dist);
          if (
            Math.hypot(ex - tower.col, ey - tower.row) <= range &&
            (!target || enemy.dist > target.dist)
          ) {
            target = enemy;
          }
        }
        if (!target) continue;
        tower.cooldown = spec.rate;
        tower.flash = 1;
        const damage = spec.damage * (1 + (tower.level - 1) * 0.6);
        const [tx, ty] = pointAt(target.dist);
        tower.tx = tx;
        tower.ty = ty;
        if (tower.kind === "nova") {
          g.rings.push({ x: tx, y: ty, r: 1, life: 1 });
          for (const enemy of g.enemies) {
            const [ex, ey] = pointAt(enemy.dist);
            if (enemy.dist >= 0 && Math.hypot(ex - tx, ey - ty) <= 1) {
              enemy.hp -= damage;
              enemy.hit = 1;
            }
          }
        } else {
          target.hp -= damage;
          target.hit = 1;
        }
      }

      const before = g.enemies.length;
      for (const enemy of g.enemies) if (enemy.hp <= 0) g.bits += enemy.reward;
      g.enemies = g.enemies.filter((enemy) => enemy.hp > 0);
      if (g.enemies.length !== before) {
        playCue("pop");
        sync();
      }

      if (!g.enemies.length) {
        if (g.wave >= WAVES) return endGame(true);
        g.bits += 15 + g.wave * 3;
        g.phase = "build";
        setPhase("build");
        sync();
        playCue("chime");
      }
    }

    function draw() {
      const g = game.current;
      const t = g.tile;
      const sx = g.shake ? (Math.random() - 0.5) * g.shake : 0;
      context.fillStyle = "#0b1020";
      context.fillRect(0, 0, width, height);
      context.save();
      context.translate(g.ox + sx, g.oy);
      const centre = (value: number) => value * t + t / 2;

      for (let col = 0; col < COLS; col += 1) {
        for (let row = 0; row < ROWS; row += 1) {
          const onPath = PATH_TILES.has(`${col},${row}`);
          context.fillStyle = onPath ? "#121a36" : (col + row) % 2 ? "#0d1428" : "#0f172e";
          context.fillRect(col * t + 1, row * t + 1, t - 2, t - 2);
        }
      }

      // circuit path
      context.strokeStyle = "rgba(6,182,212,0.55)";
      context.lineWidth = Math.max(2, t * 0.08);
      context.shadowColor = "#06b6d4";
      context.shadowBlur = 12;
      context.beginPath();
      WAYPOINTS.forEach(([col, row], index) => {
        if (index === 0) context.moveTo(centre(col), centre(row));
        else context.lineTo(centre(col), centre(row));
      });
      context.stroke();
      context.shadowBlur = 0;

      // hover preview while building
      if (g.hover && (g.phase === "build" || g.phase === "wave")) {
        const [col, row] = g.hover;
        const free =
          !PATH_TILES.has(`${col},${row}`) &&
          !g.towers.some((tw) => tw.col === col && tw.row === row);
        const spec = TOWERS[selectedRef.current];
        context.strokeStyle = free ? "rgba(248,250,255,0.5)" : "rgba(245,158,11,0.6)";
        context.lineWidth = 2;
        context.strokeRect(col * t + 2, row * t + 2, t - 4, t - 4);
        if (free) {
          context.beginPath();
          context.arc(centre(col), centre(row), spec.range * t, 0, Math.PI * 2);
          context.fillStyle = "rgba(37,99,255,0.08)";
          context.fill();
        }
      }

      for (const tower of g.towers) {
        const spec = TOWERS[tower.kind];
        const x = centre(tower.col);
        const y = centre(tower.row);
        if (tower.flash > 0.5) {
          context.strokeStyle = spec.color;
          context.globalAlpha = tower.flash;
          context.lineWidth = tower.kind === "pulse" ? 3 : 2;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(centre(tower.tx), centre(tower.ty));
          context.stroke();
          context.globalAlpha = 1;
        }
        context.fillStyle = "#1c2647";
        context.fillRect(x - t * 0.36, y - t * 0.36, t * 0.72, t * 0.72);
        context.fillStyle = spec.color;
        context.shadowColor = spec.color;
        context.shadowBlur = 10 + tower.flash * 14;
        context.beginPath();
        if (tower.kind === "pulse") context.arc(x, y, t * 0.18, 0, Math.PI * 2);
        else {
          context.moveTo(x, y - t * 0.24);
          context.lineTo(x + t * 0.24, y);
          context.lineTo(x, y + t * 0.24);
          context.lineTo(x - t * 0.24, y);
          context.closePath();
        }
        context.fill();
        context.shadowBlur = 0;
        for (let pip = 0; pip < tower.level; pip += 1) {
          context.fillStyle = "#f8faff";
          context.fillRect(x - t * 0.3 + pip * t * 0.14, y + t * 0.26, t * 0.1, t * 0.06);
        }
      }

      for (const ring of g.rings) {
        context.strokeStyle = `rgba(248,250,255,${ring.life})`;
        context.lineWidth = 2;
        context.beginPath();
        context.arc(
          centre(ring.x),
          centre(ring.y),
          ring.r * t * (1.2 - ring.life * 0.4),
          0,
          Math.PI * 2,
        );
        context.stroke();
      }

      for (const enemy of g.enemies) {
        if (enemy.dist < 0) continue;
        const [col, row] = pointAt(enemy.dist);
        const x = centre(col);
        const y = centre(row);
        const size = t * (enemy.fast ? 0.2 : 0.26);
        context.save();
        context.translate(x, y);
        context.rotate(enemy.dist * 2);
        context.fillStyle = enemy.hit > 0.5 ? "#f8faff" : enemy.fast ? "#fbbf24" : "#f59e0b";
        context.shadowColor = "#f59e0b";
        context.shadowBlur = 12;
        context.fillRect(-size, -size, size * 2, size * 2);
        context.restore();
        context.shadowBlur = 0;
        context.fillStyle = "#1c2647";
        context.fillRect(x - t * 0.3, y - t * 0.45, t * 0.6, 3);
        context.fillStyle = "#06b6d4";
        context.fillRect(
          x - t * 0.3,
          y - t * 0.45,
          t * 0.6 * Math.max(0, enemy.hp / enemy.maxHp),
          3,
        );
      }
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

  function flashHint(message: string) {
    setHint(message);
    window.setTimeout(() => setHint((current) => (current === message ? "" : current)), 1600);
  }

  function choose(kind: TowerKind) {
    selectedRef.current = kind;
    setSelected(kind);
  }

  function start() {
    Object.assign(game.current, {
      phase: "build",
      bits: START_BITS,
      lives: START_LIVES,
      wave: 0,
      towers: [],
      enemies: [],
      rings: [],
    });
    setPhase("build");
    sync();
    wrapRef.current?.focus();
  }

  function startWave() {
    const g = game.current;
    if (g.phase !== "build") return;
    g.wave += 1;
    g.enemies = waveEnemies(g.wave);
    g.phase = "wave";
    setPhase("wave");
    sync();
    playCue("whoosh");
  }

  function tileFrom(clientX: number, clientY: number): [number, number] | null {
    const g = game.current;
    const rect = wrapRef.current!.getBoundingClientRect();
    const col = Math.floor((clientX - rect.left - g.ox) / g.tile);
    const row = Math.floor((clientY - rect.top - g.oy) / g.tile);
    return col >= 0 && col < COLS && row >= 0 && row < ROWS ? [col, row] : null;
  }

  function place(col: number, row: number) {
    const g = game.current;
    if (g.phase !== "build" && g.phase !== "wave") return;
    const existing = g.towers.find((tower) => tower.col === col && tower.row === row);
    if (existing) {
      if (existing.level >= MAX_LEVEL) return flashHint("That tower is fully upgraded");
      if (g.bits < UPGRADE_COST) return flashHint(`Upgrades cost ${UPGRADE_COST} Bits`);
      g.bits -= UPGRADE_COST;
      existing.level += 1;
      playCue("chime");
      return sync();
    }
    if (PATH_TILES.has(`${col},${row}`)) return flashHint("Build beside the circuit, not on it");
    const spec = TOWERS[selectedRef.current];
    if (g.bits < spec.cost) return flashHint(`${spec.name} costs ${spec.cost} Bits`);
    g.bits -= spec.cost;
    g.towers.push({
      col,
      row,
      kind: selectedRef.current,
      level: 1,
      cooldown: 0,
      flash: 0,
      tx: col,
      ty: row,
    });
    playCue("pop");
    sync();
  }

  const overlay = phase === "ready" || phase === "won" || phase === "lost";

  return (
    <div className="grid gap-4">
      <div
        ref={wrapRef}
        tabIndex={0}
        role="application"
        aria-label="Shard Siege tower defense. Choose Pulse or Nova with keys 1 and 2, click a tile beside the circuit to build, click a tower to upgrade it, and press space to start the next wave."
        onPointerDown={(event) => {
          event.preventDefault();
          if (overlay) return start();
          const tile = tileFrom(event.clientX, event.clientY);
          if (tile) place(tile[0], tile[1]);
        }}
        onPointerMove={(event) => {
          game.current.hover = tileFrom(event.clientX, event.clientY);
        }}
        onPointerLeave={() => {
          game.current.hover = null;
        }}
        onKeyDown={(event) => {
          if (event.key === "1") choose("pulse");
          else if (event.key === "2") choose("nova");
          else if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            if (overlay) start();
            else startWave();
          }
        }}
        data-cursor-label="Build"
        className="relative aspect-[8/5] w-full cursor-pointer touch-none overflow-hidden rounded-2xl border border-ink-border bg-ink outline-none select-none focus-visible:ring-2 focus-visible:ring-chrome"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />
        {hint ? (
          <p className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-ink/80 px-4 py-1.5 text-xs text-ink-foreground">
            {hint}
          </p>
        ) : null}
        {overlay ? (
          <div className="absolute inset-0 grid place-items-center bg-ink/55 backdrop-blur-[2px]">
            <div className="px-6 text-center text-ink-foreground">
              <p className="font-brand text-4xl uppercase md:text-6xl">
                {phase === "won"
                  ? "Circuit held."
                  : phase === "lost"
                    ? "Core breached."
                    : "Shard Siege"}
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm text-ink-muted">
                {phase === "won"
                  ? `All ${WAVES} waves held with ${hud.lives} lives to spare.`
                  : phase === "lost"
                    ? `You held ${Math.max(0, hud.wave - 1)} of ${WAVES} waves. Best: ${best}.`
                    : "Build towers beside the circuit, start a wave, upgrade between waves. Hold all ten."}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold">
                {phase === "ready" ? (
                  <Play aria-hidden className="size-4" />
                ) : (
                  <RotateCcw aria-hidden className="size-4" />
                )}
                {phase === "ready" ? "Start" : "Play again"}
              </span>
            </div>
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center gap-2">
          {(Object.keys(TOWERS) as TowerKind[]).map((kind, index) => (
            <button
              key={kind}
              type="button"
              aria-pressed={selected === kind}
              onClick={() => choose(kind)}
              className={`chip min-h-9 px-4 transition-colors ${
                selected === kind
                  ? "border-ink bg-ink text-ink-foreground"
                  : "hover:border-primary hover:text-foreground"
              }`}
            >
              {index + 1} · {TOWERS[kind].name} · {TOWERS[kind].cost}
            </button>
          ))}
          <button
            type="button"
            onClick={startWave}
            disabled={phase !== "build"}
            className="inline-flex min-h-9 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-40"
          >
            <Play aria-hidden className="size-3.5" />
            {hud.wave >= WAVES ? "Final wave" : `Start wave ${hud.wave + 1}`}
          </button>
        </div>
        <p aria-live="polite">
          Bits <strong className="text-foreground tabular-nums">{hud.bits}</strong> · Lives{" "}
          <strong className="text-foreground tabular-nums">{hud.lives}</strong> · Wave{" "}
          <strong className="text-foreground tabular-nums">
            {hud.wave}/{WAVES}
          </strong>
        </p>
      </div>
    </div>
  );
}
