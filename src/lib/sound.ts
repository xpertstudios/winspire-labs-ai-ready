/**
 * Motion sound effects, synthesised with the Web Audio API (no audio files).
 * Sound is OFF by default; the visitor turns it on with the header toggle and the
 * choice is remembered. Browsers only start audio after a user gesture.
 */

export type SoundCue = "hover" | "click" | "tick" | "whoosh" | "chime" | "pop" | "error";

const STORAGE_KEY = "winspire-sound";
let enabled = false;
let initialised = false;
let context: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
const listeners = new Set<() => void>();

function ensureContext() {
  if (typeof window === "undefined") return null;
  if (!context) {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
    master = context.createGain();
    master.gain.value = 0.18;
    master.connect(context.destination);
  }
  if (context.state === "suspended") void context.resume().catch(() => undefined);
  return context;
}

export function initSound() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  try {
    enabled = window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    enabled = false;
  }
  listeners.forEach((listener) => listener());
}

export function isSoundOn() {
  return enabled;
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setSound(on: boolean) {
  enabled = on;
  try {
    window.localStorage.setItem(STORAGE_KEY, on ? "1" : "0");
  } catch {
    // Preference simply won't persist.
  }
  if (on) {
    ensureContext();
    playCue("chime");
  }
  listeners.forEach((listener) => listener());
}

function envelope(gain: GainNode, start: number, peak: number, attack: number, release: number) {
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + attack + release);
}

function tone(
  ctx: AudioContext,
  type: OscillatorType,
  from: number,
  to: number,
  start: number,
  duration: number,
  peak: number,
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + duration);
  envelope(gain, start, peak, Math.min(0.012, duration / 4), duration);
  osc.connect(gain).connect(master!);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

function noise(ctx: AudioContext) {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

/** Plays a short cue if sound is on. Safe to call from anywhere, including the server. */
export function playCue(cue: SoundCue) {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx || !master || ctx.state !== "running") return;
  const now = ctx.currentTime + 0.005;

  switch (cue) {
    case "hover":
      tone(ctx, "sine", 2100, 2600, now, 0.045, 0.035);
      break;
    case "tick":
      tone(ctx, "sine", 3200, 2800, now, 0.02, 0.025);
      break;
    case "click":
      tone(ctx, "triangle", 720, 420, now, 0.09, 0.12);
      break;
    case "pop":
      tone(ctx, "sine", 300, 820, now, 0.08, 0.12);
      break;
    case "error":
      tone(ctx, "square", 240, 150, now, 0.16, 0.04);
      break;
    case "chime":
      [659.25, 830.61, 987.77].forEach((frequency, index) =>
        tone(ctx, "sine", frequency, frequency * 1.001, now + index * 0.07, 0.55, 0.07),
      );
      break;
    case "whoosh": {
      const source = ctx.createBufferSource();
      source.buffer = noise(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 0.9;
      filter.frequency.setValueAtTime(320, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.32);
      const gain = ctx.createGain();
      envelope(gain, now, 0.16, 0.12, 0.3);
      source.connect(filter).connect(gain).connect(master);
      source.start(now);
      source.stop(now + 0.5);
      break;
    }
  }
}
