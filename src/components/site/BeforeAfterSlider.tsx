import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

type ComparisonImage = {
  src: string;
  alt: string;
  label: string;
};

type BeforeAfterSliderProps = {
  before: ComparisonImage;
  after: ComparisonImage;
};

export function BeforeAfterSlider({ before, after }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-ink shadow-2xl">
        <img
          src={after.src}
          alt={after.alt}
          width={1600}
          height={1200}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={before.src}
            alt={before.alt}
            width={1600}
            height={1200}
            loading="lazy"
            className="absolute inset-0 h-full w-full max-w-none object-cover object-top"
          />
        </div>

        <span className="mono-label absolute top-4 left-4 rounded-full bg-black/75 px-3 py-2 text-white backdrop-blur-sm">
          Before
        </span>
        <span className="mono-label absolute top-4 right-4 rounded-full bg-white/90 px-3 py-2 text-black backdrop-blur-sm">
          After
        </span>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_0_1px_rgba(0,0,0,.35)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-ink text-white shadow-xl">
            <MoveHorizontal className="size-5" />
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Compare the original and redesigned PandGroup homepages"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 text-xs text-muted-foreground">
        <span>{before.label}</span>
        <span className="text-right">{after.label}</span>
      </div>
    </div>
  );
}
