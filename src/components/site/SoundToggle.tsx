import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { isSoundOn, setSound, subscribeSound } from "@/lib/sound";

/** Header switch for the site's motion sound effects (off by default, remembered). */
export function SoundToggle({ className }: { className?: string }) {
  const on = useSyncExternalStore(subscribeSound, isSoundOn, () => false);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? "Turn sound effects off" : "Turn sound effects on"}
      onClick={() => setSound(!on)}
      className={cn(
        "sound-toggle inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/20 px-2.5 text-ink-muted transition-colors hover:border-chrome hover:text-ink-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome",
        on && "text-ink-foreground",
        className,
      )}
      data-on={on ? "true" : "false"}
    >
      {on ? <Volume2 aria-hidden className="size-4" /> : <VolumeX aria-hidden className="size-4" />}
      <span aria-hidden className="sound-bars hidden items-end gap-[2px] xl:flex">
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
