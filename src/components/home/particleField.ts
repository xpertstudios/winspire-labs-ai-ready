/**
 * Lightweight canvas particle field that "prints" a word out of dots.
 * Each studio mode has its own entrance:
 * - build: dots assemble from the bottom up
 * - fix: dots glitch on misaligned bands, then snap into place
 * - automate: dots flow in from left to right like a pipeline
 */

export type FieldMode = {
  word: string;
  entrance: "build" | "fix" | "automate";
  accent: string;
  spark: string;
};

type Point = { x: number; y: number };

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  delay: number;
  seed: number;
  z: number;
};

type Dust = { x: number; y: number; vx: number; vy: number; z: number };

const INK = "#0b1020";
const FONT_FAMILY = '"Inter", ui-sans-serif, system-ui, sans-serif';

function sampleWord(word: string, width: number, height: number, count: number): Point[] {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return [];

  const setFont = (size: number) => {
    context.font = `800 ${size}px ${FONT_FAMILY}`;
    if ("letterSpacing" in context) {
      (context as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
        `${(-size * 0.045).toFixed(1)}px`;
    }
  };

  setFont(100);
  const probe = context.measureText(word);
  const capRatio = (probe.actualBoundingBoxAscent || 72) / 100;
  const size = Math.min((height * 0.94) / capRatio, ((width * 0.97) / probe.width) * 100);
  setFont(size);
  const metrics = context.measureText(word);
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.fillStyle = "#000";
  context.fillText(word, width / 2, height / 2 + metrics.actualBoundingBoxAscent / 2);

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const gap = Math.max(2, Math.round(Math.sqrt((width * height) / (count * 6))));
  const points: Point[] = [];
  for (let y = 0; y < canvas.height; y += gap) {
    for (let x = 0; x < canvas.width; x += gap) {
      if ((pixels[(y * canvas.width + x) * 4 + 3] ?? 0) > 140) {
        points.push({
          x: x + (Math.random() - 0.5) * gap * 0.6,
          y: y + (Math.random() - 0.5) * gap * 0.6,
        });
      }
    }
  }
  if (!points.length) return points;

  // Shuffle, then trim or repeat so every word uses exactly `count` dots.
  for (let i = points.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j]!, points[i]!];
  }
  const result: Point[] = [];
  for (let i = 0; i < count; i += 1) result.push(points[i % points.length]!);
  return result;
}

export class ParticleField {
  private context: CanvasRenderingContext2D;
  private width = 0;
  private height = 0;
  private ratio = 1;
  private particles: Particle[] = [];
  private dust: Dust[] = [];
  private targets: Point[][] = [];
  private modeIndex = 0;
  private frame = 0;
  private modeFrame = 0;
  private raf = 0;
  private animated = false;
  private visible = true;
  private ready = false;
  private pointer = { x: -9999, y: -9999 };
  /** 3D tilt of the word, eased towards the pointer. */
  private tilt = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };
  private glitchBands: number[] = [];
  private count = 0;
  private toneSplit = [0, 0];
  private introPlayed = false;

  constructor(
    private canvas: HTMLCanvasElement,
    private modes: FieldMode[],
  ) {
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas 2D is unavailable");
    this.context = context;
  }

  /** Measures the canvas and (re)samples every word. Safe to call on resize. */
  resize() {
    const bounds = this.canvas.getBoundingClientRect();
    if (bounds.width < 10 || bounds.height < 10) return;
    this.width = bounds.width;
    this.height = bounds.height;
    this.ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.ratio);
    this.canvas.height = Math.round(this.height * this.ratio);
    this.context.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

    if (!this.count) {
      const density = this.width < 640 ? 55 : 90;
      this.count = Math.round(Math.min(4200, Math.max(1000, (this.width * this.height) / density)));
      this.toneSplit = [Math.round(this.count * 0.8), Math.round(this.count * 0.95)];
    }
    this.targets = this.modes.map((mode) =>
      sampleWord(mode.word, this.width, this.height, this.count),
    );

    if (!this.particles.length) {
      this.particles = Array.from({ length: this.count }, () => ({
        x: Math.random() * this.width,
        y: this.height + Math.random() * this.height * 0.6,
        vx: 0,
        vy: 0,
        tx: 0,
        ty: 0,
        delay: 0,
        seed: Math.random() * Math.PI * 2,
        z: Math.random() * 2 - 1,
      }));
      this.dust = Array.from({ length: Math.round(this.count / 24) }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        z: Math.random() * 6 - 3,
      }));
    }
    this.ready = true;
    if (this.animated && !this.introPlayed) {
      this.introPlayed = true;
      this.assign(this.modeIndex, false, true);
    } else {
      this.assign(this.modeIndex, !this.animated, false);
    }
    if (!this.animated) this.draw();
    this.ensureLoop();
  }

  setMode(index: number) {
    if (index === this.modeIndex && this.frame > 0) return;
    this.modeIndex = index;
    if (!this.ready) return;
    this.assign(index, !this.animated);
    if (!this.animated) this.draw();
    this.ensureLoop();
  }

  setAnimated(animated: boolean) {
    this.animated = animated;
    if (!animated) {
      window.cancelAnimationFrame(this.raf);
      this.raf = 0;
      if (this.ready) {
        this.assign(this.modeIndex, true);
        this.draw();
      }
    } else {
      if (this.ready && !this.introPlayed) {
        this.introPlayed = true;
        for (const particle of this.particles) {
          particle.x = Math.random() * this.width;
          particle.y = this.height + Math.random() * this.height * 0.6;
        }
        this.assign(this.modeIndex, false, true);
      }
      this.ensureLoop();
    }
  }

  setVisible(visible: boolean) {
    this.visible = visible;
    this.ensureLoop();
  }

  pointerMove(clientX: number, clientY: number) {
    const bounds = this.canvas.getBoundingClientRect();
    this.pointer.x = clientX - bounds.left;
    this.pointer.y = clientY - bounds.top;
    const nx = Math.max(-1, Math.min(1, (this.pointer.x / Math.max(1, bounds.width)) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, (this.pointer.y / Math.max(1, bounds.height)) * 2 - 1));
    this.tilt.targetY = nx * 0.42;
    this.tilt.targetX = -ny * 0.22;
    this.tilt.active = true;
  }

  pointerLeave() {
    this.pointer.x = -9999;
    this.pointer.y = -9999;
    this.tilt.active = false;
  }

  /** Radial push from a point, e.g. on click. */
  burst(clientX: number, clientY: number) {
    if (!this.animated) return;
    const bounds = this.canvas.getBoundingClientRect();
    const x = clientX - bounds.left;
    const y = clientY - bounds.top;
    for (const particle of this.particles) {
      const dx = particle.x - x;
      const dy = particle.y - y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance < 240) {
        const force = (1 - distance / 240) * 14;
        particle.vx += (dx / distance) * force;
        particle.vy += (dy / distance) * force;
      }
    }
  }

  destroy() {
    window.cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private assign(index: number, snap: boolean, entrance = true) {
    const mode = this.modes[index];
    const targets = this.targets[index];
    if (!mode || !targets?.length) return;
    const order = this.particles.map((_, i) => i);

    if (mode.entrance !== "fix") {
      // Pair dots and targets by horizontal position so the word re-flows instead of exploding.
      order.sort((a, b) => this.particles[a]!.x - this.particles[b]!.x);
      const sortedTargets = [...targets].sort((a, b) => a.x - b.x);
      order.forEach((particleIndex, i) => {
        const particle = this.particles[particleIndex]!;
        const target = sortedTargets[i]!;
        particle.tx = target.x;
        particle.ty = target.y;
      });
    } else {
      this.particles.forEach((particle, i) => {
        const target = targets[i]!;
        particle.tx = target.x;
        particle.ty = target.y;
      });
    }

    for (const particle of this.particles) {
      if (snap) {
        particle.x = particle.tx;
        particle.y = particle.ty;
        particle.vx = 0;
        particle.vy = 0;
        particle.delay = 0;
        continue;
      }
      if (!entrance) {
        particle.delay = 0;
        continue;
      }
      if (mode.entrance === "build") {
        particle.delay = (1 - particle.ty / this.height) * 34 + Math.random() * 8;
        particle.vy += 2 + Math.random() * 3;
      } else if (mode.entrance === "automate") {
        particle.delay = (particle.tx / this.width) * 42 + Math.random() * 6;
        particle.vx -= Math.random() * 4;
      } else {
        particle.delay = Math.random() * 6;
      }
    }
    if (entrance) this.modeFrame = this.frame;
    this.glitchBands = [];
  }

  private ensureLoop() {
    if (this.animated && this.visible && this.ready && !this.raf) {
      this.raf = window.requestAnimationFrame(this.tick);
    }
  }

  private tick = () => {
    this.raf = 0;
    if (!this.animated || !this.visible) return;
    this.frame += 1;
    this.step();
    this.draw();
    this.raf = window.requestAnimationFrame(this.tick);
  };

  private step() {
    const mode = this.modes[this.modeIndex];
    const elapsed = this.frame - this.modeFrame;
    const glitching = mode?.entrance === "fix" && elapsed < 52;
    const bandHeight = this.height / 9;
    if (glitching && (elapsed % 6 === 0 || !this.glitchBands.length)) {
      this.glitchBands = Array.from({ length: 10 }, () =>
        Math.random() < 0.55 ? (Math.random() - 0.5) * this.width * 0.09 : 0,
      );
    }
    const radius = Math.min(150, Math.max(90, this.width * 0.09));
    const radiusSquared = radius * radius;
    const { x: pointerX, y: pointerY } = this.pointer;
    const time = this.frame * 0.03;

    for (const particle of this.particles) {
      if (elapsed >= particle.delay) {
        let targetX = particle.tx;
        const targetY = particle.ty + Math.sin(time + particle.seed) * 0.55;
        if (glitching) targetX += this.glitchBands[Math.floor(particle.ty / bandHeight)] ?? 0;
        particle.vx += (targetX - particle.x) * 0.055;
        particle.vy += (targetY - particle.y) * 0.055;
      }
      const dx = particle.x - pointerX;
      const dy = particle.y - pointerY;
      const distanceSquared = dx * dx + dy * dy;
      if (distanceSquared < radiusSquared) {
        const distance = Math.sqrt(distanceSquared) || 1;
        const force = (1 - distance / radius) * 5.2;
        particle.vx += (dx / distance) * force;
        particle.vy += (dy / distance) * force;
      }
      particle.vx *= 0.82;
      particle.vy *= 0.82;
      particle.x += particle.vx;
      particle.y += particle.vy;
    }

    for (const speck of this.dust) {
      speck.x += speck.vx;
      speck.y += speck.vy;
      if (speck.x < 0) speck.x += this.width;
      if (speck.x > this.width) speck.x -= this.width;
      if (speck.y < 0) speck.y += this.height;
      if (speck.y > this.height) speck.y -= this.height;
    }
  }

  private draw() {
    const context = this.context;
    const mode = this.modes[this.modeIndex];
    if (!mode) return;
    context.clearRect(0, 0, this.width, this.height);
    const size = this.width < 640 ? 2.1 : 2.6;
    const elapsed = this.frame - this.modeFrame;
    const glitching = this.animated && mode.entrance === "fix" && elapsed < 52;

    // Ease the 3D tilt towards the pointer, or sway gently when idle.
    const tilt = this.tilt;
    if (this.animated) {
      if (!tilt.active) {
        tilt.targetY = Math.sin(this.frame * 0.008) * 0.16;
        tilt.targetX = Math.cos(this.frame * 0.006) * 0.05;
      }
      tilt.x += (tilt.targetX - tilt.x) * 0.06;
      tilt.y += (tilt.targetY - tilt.y) * 0.06;
    } else {
      tilt.x = 0;
      tilt.y = 0;
    }
    const cx = this.width / 2;
    const cy = this.height / 2;
    const depth = Math.min(this.width, this.height) * 0.16;
    const focal = this.width * 1.1;
    const sinY = Math.sin(tilt.y);
    const cosY = Math.cos(tilt.y);
    const sinX = Math.sin(tilt.x);
    const cosX = Math.cos(tilt.x);
    const project = (x: number, y: number, z: number, dotSize: number, offset = 0) => {
      const dx = x - cx;
      const dy = y - cy;
      const dz = z * depth;
      const x1 = dx * cosY + dz * sinY;
      const z1 = -dx * sinY + dz * cosY;
      const y1 = dy * cosX - z1 * sinX;
      const z2 = dy * sinX + z1 * cosX;
      const scale = focal / (focal + z2);
      const s2 = dotSize * scale;
      context.fillRect(cx + x1 * scale + offset, cy + y1 * scale, s2, s2);
    };

    context.globalAlpha = 0.28;
    context.fillStyle = INK;
    for (const speck of this.dust) project(speck.x, speck.y, speck.z, 1.4);
    context.globalAlpha = 1;

    if (glitching) {
      context.globalAlpha = 0.55;
      context.fillStyle = "#ff3d5a";
      for (const particle of this.particles) project(particle.x, particle.y, particle.z, size, 3);
      context.fillStyle = "#06b6d4";
      for (const particle of this.particles) project(particle.x, particle.y, particle.z, size, -3);
      context.globalAlpha = 1;
    }

    const [inkEnd, accentEnd] = this.toneSplit;
    const tones: [string, number, number][] = [
      [INK, 0, inkEnd!],
      [mode.accent, inkEnd!, accentEnd!],
      [mode.spark, accentEnd!, this.particles.length],
    ];
    for (const [color, start, end] of tones) {
      context.fillStyle = color;
      for (let i = start; i < end; i += 1) {
        const particle = this.particles[i]!;
        project(particle.x, particle.y, particle.z, size);
      }
    }
  }
}
