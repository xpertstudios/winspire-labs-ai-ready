import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
  tone = "light",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "surface" | "dark";
}) {
  return (
    <section
      id={id}
      className={cn(
        "section-y relative scroll-mt-20",
        tone === "surface" && "bg-surface",
        tone === "dark" && "bg-ink text-ink-foreground",
        className,
      )}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}

/** Oversized editorial section number + label, e.g. "01 / SERVICES". */
export function SectionIndex({
  index,
  label,
  dark = false,
}: {
  index: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-end gap-4">
      <span
        data-parallax="-12"
        className={cn("section-index", dark ? "text-ink-foreground" : "text-foreground")}
      >
        {index}
      </span>
      <span className={cn("mono-label pb-1.5", dark ? "text-ink-muted" : "text-muted-foreground")}>
        {label}
      </span>
      <span
        aria-hidden
        className={cn("rule-line mb-3 flex-1", dark ? "text-ink-muted" : "text-muted-foreground")}
      />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  index,
  label,
  title,
  copy,
  align = "left",
  dark = false,
}: {
  eyebrow?: string;
  index?: string;
  label?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div>
      {index && label ? (
        <div className="mb-8 md:mb-12">
          <SectionIndex index={index} label={label} dark={dark} />
        </div>
      ) : null}
      <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
        {eyebrow && !index ? (
          <p className={cn("eyebrow", dark && "text-chrome")}>{eyebrow}</p>
        ) : null}
        <h2 className={cn("display-lg mt-3 text-balance", dark && "text-ink-foreground")}>
          {title}
        </h2>
        {copy ? (
          <p
            className={cn(
              "mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg",
              align === "center" && "mx-auto",
              dark && "text-ink-muted",
            )}
          >
            {copy}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/** Large uppercase statement line used sparingly between sections. */
export function Statement({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p className={cn("statement text-balance", dark && "text-ink-foreground", className)}>
      {children}
    </p>
  );
}

/** Refined technical progress strip: 01 → 02 → 03 with a hairline rail. */
export function FlowSteps({ steps, dark = false }: { steps: string[]; dark?: boolean }) {
  return (
    <ol
      className={cn(
        "grid gap-x-6 gap-y-4 border-t pt-4 sm:grid-flow-col sm:auto-cols-fr",
        dark ? "border-ink-border" : "border-border",
      )}
    >
      {steps.map((step, i) => (
        <li key={step} className="flex items-baseline gap-3 sm:block">
          <span
            className={cn(
              "font-mono text-[0.625rem] tracking-[0.18em]",
              dark ? "text-chrome" : "text-accent-foreground",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span
            className={cn(
              "block text-sm font-medium tracking-tight uppercase sm:mt-2",
              dark ? "text-ink-foreground" : "text-foreground",
            )}
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}

export function Tags({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("mt-5 flex flex-wrap gap-1.5 text-muted-foreground", className)}>
      {items.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}
