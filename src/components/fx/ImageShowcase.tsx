import type { Shot } from "@/lib/serviceShots";
import { cn } from "@/lib/utils";

/**
 * Real work shown as a layered 3D deck: the main screenshot sits in a glass browser frame,
 * with up to two related screenshots stacked behind it in depth. The deck leans towards the
 * pointer (global [data-tilt]) and turns with `--turn`, which a parent may drive from scroll.
 */
export function ImageShowcase({
  shots,
  caption,
  className,
}: {
  shots: Shot[];
  /** Text in the frame's address pill. */
  caption?: string | undefined;
  className?: string | undefined;
}) {
  const [front, ...back] = shots;
  if (!front) return null;

  return (
    <div className={cn("showcase relative", className)}>
      <span aria-hidden className="showcase-glow absolute inset-[12%] rounded-full" />
      <div data-tilt className="showcase-tilt absolute inset-0">
        <div className="showcase-deck absolute inset-0">
          {back.slice(0, 2).map((shot, index) => (
            <figure
              key={shot.src}
              aria-hidden
              className={cn("showcase-card showcase-back", `showcase-back-${index + 1}`)}
            >
              <img src={shot.src} alt="" loading="lazy" decoding="async" />
            </figure>
          ))}
          <figure className="showcase-card showcase-front">
            <div aria-hidden className="showcase-bar">
              <span className="showcase-dots">
                <i />
                <i />
                <i />
              </span>
              {caption ? <span className="showcase-url">{caption}</span> : null}
            </div>
            <img src={front.src} alt={front.alt} loading="lazy" decoding="async" />
            <span aria-hidden className="showcase-sheen" />
          </figure>
        </div>
      </div>
    </div>
  );
}
