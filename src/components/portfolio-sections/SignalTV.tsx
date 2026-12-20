import { useEffect, useRef, useState, type RefObject } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import { pickWork } from "@/lib/portfolioView";
import { playCue } from "@/lib/sound";
import { cn } from "@/lib/utils";
import { KindBadge } from "./shared";
import { PreviewVideo } from "./VideoWork";

const channels = pickWork([
  "glitchbreak-arena",
  "roblox-combat-vfx-2",
  "medieval-3d-chess",
  "lab-pulse-dash",
  "lab-shard-siege",
  "roblox-combat-vfx-3",
  "lab-gravity-well",
  "lab-orbit-patch",
  "lab-voxel-builder",
]).filter((work) => Boolean(work.preview));

const STATIC_MS = 380;

/** Fills the canvas with grey static for a moment, the way an old set changes channel. */
function useStatic(canvas: RefObject<HTMLCanvasElement | null>, on: boolean) {
  useEffect(() => {
    const node = canvas.current;
    const context = node?.getContext("2d");
    if (!on || !node || !context) return;
    const image = context.createImageData(node.width, node.height);
    let frame = 0;
    const draw = () => {
      for (let i = 0; i < image.data.length; i += 4) {
        const v = Math.random() * 255;
        image.data[i] = v;
        image.data[i + 1] = v;
        image.data[i + 2] = v;
        image.data[i + 3] = 255;
      }
      context.putImageData(image, 0, 0);
      frame = window.requestAnimationFrame(draw);
    };
    draw();
    return () => window.cancelAnimationFrame(frame);
  }, [canvas, on]);
}

/**
 * The games, on an old CRT set. Each channel is a real gameplay clip; changing channel throws
 * a burst of static and a jolt, then the next game comes on. Scanlines, a curved glass edge and
 * a faint colour fringe sell the set. Reduced motion changes channel without the static.
 */
export function SignalTV() {
  const motion = useMotionAllowed();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [channel, setChannel] = useState(0);
  const [switching, setSwitching] = useState(false);
  const timer = useRef(0);
  const item = channels[channel] ?? channels[0]!;
  useStatic(canvasRef, switching);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tune = (next: number) => {
    const target = (next + channels.length) % channels.length;
    if (target === channel) return;
    playCue("tick");
    if (!motion) return setChannel(target);
    window.clearTimeout(timer.current);
    setSwitching(true);
    timer.current = window.setTimeout(() => {
      setChannel(target);
      timer.current = window.setTimeout(() => setSwitching(false), 160);
    }, STATIC_MS);
  };

  return (
    <section aria-labelledby="tv-title" className="bg-[#07080d] text-ink-foreground">
      <div className="container-x section-y grid items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div className="ps-tv relative">
          <div className="ps-tv-screen relative overflow-hidden" data-switching={switching}>
            <div className="ps-tv-picture aspect-[16/11]">
              <PreviewVideo key={item.slug} src={item.preview!.src} poster={item.preview!.poster} />
            </div>
            <canvas
              ref={canvasRef}
              width={160}
              height={110}
              aria-hidden
              data-on={switching}
              className="ps-tv-noise absolute inset-0 h-full w-full"
            />
            <span aria-hidden className="ps-tv-scan absolute inset-0" />
            <span aria-hidden className="ps-tv-glass absolute inset-0" />
            <span aria-hidden className="ps-tv-osd">
              CH {String(channel + 1).padStart(2, "0")}
            </span>
          </div>
          <div aria-hidden className="mt-4 flex items-center justify-between px-2">
            <span className="flex gap-1.5">
              {Array.from({ length: 6 }, (_, index) => (
                <span key={index} className="h-1 w-6 rounded-full bg-white/10" />
              ))}
            </span>
            <span className="ps-tv-led" data-on={!switching} />
          </div>
          <span aria-hidden className="ps-tv-sticker">
            Now playing
          </span>
        </div>

        <div>
          <p className="mono-label text-cyan">Games & 3D · Signal</p>
          <h2 id="tv-title" className="display-lg mt-4">
            Every channel is <span className="text-cyan">real gameplay.</span>
          </h2>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="flex flex-wrap items-center gap-3">
              <KindBadge kind={item.kind} />
              <span className="font-mono text-[0.62rem] tracking-[0.14em] text-ink-muted uppercase">
                Channel {String(channel + 1).padStart(2, "0")} of{" "}
                {String(channels.length).padStart(2, "0")}
              </span>
            </p>
            <p aria-live="polite" className="mt-3 text-xl leading-snug font-semibold">
              {item.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => tune(channel - 1)}
                aria-label="Previous channel"
                className="grid size-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
              >
                <ChevronLeft aria-hidden className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => tune(channel + 1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cyan px-4 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Next channel <ChevronRight aria-hidden className="size-4" />
              </button>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="ml-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-foreground hover:text-cyan"
                >
                  {item.action} <ArrowUpRight aria-hidden className="size-4" />
                </a>
              ) : null}
            </div>
          </div>

          <ol aria-label="Channels" className="mt-5 grid grid-cols-3 gap-2">
            {channels.map((work, index) => (
              <li key={work.slug}>
                <button
                  type="button"
                  onClick={() => tune(index)}
                  aria-pressed={index === channel}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs transition-colors",
                    index === channel
                      ? "border-cyan/60 bg-cyan/10 text-ink-foreground"
                      : "border-white/10 text-ink-muted hover:border-white/25 hover:text-ink-foreground",
                  )}
                >
                  <span className="font-mono text-[0.62rem] text-cyan tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{work.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
