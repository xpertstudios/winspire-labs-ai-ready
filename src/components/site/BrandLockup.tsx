import { cn } from "@/lib/utils";
import { brand } from "./brand";

type BrandLockupProps = {
  className?: string;
  compact?: boolean;
  showTagline?: boolean;
};

export function BrandLockup({ className, compact = false, showTagline = false }: BrandLockupProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img
        src={brand.mark}
        alt=""
        aria-hidden
        width={1150}
        height={770}
        className={cn("h-auto shrink-0 object-contain", compact ? "w-12 sm:w-14" : "w-20 sm:w-24")}
      />
      <span className="min-w-0">
        <span
          className={cn(
            "block font-brand leading-none tracking-[0.025em] text-ink-foreground",
            compact ? "text-[0.95rem] sm:text-lg" : "text-2xl sm:text-3xl",
          )}
        >
          WINSPIRE <span className="text-chrome">LABS</span>
        </span>
        {showTagline ? (
          <span className="mt-2 block font-sans text-[0.58rem] font-medium tracking-[0.24em] text-ink-muted uppercase sm:text-[0.65rem]">
            Ideas × Build × Impact
          </span>
        ) : null}
      </span>
    </span>
  );
}
