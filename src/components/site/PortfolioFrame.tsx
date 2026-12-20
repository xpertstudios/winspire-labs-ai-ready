import { Check, PackageCheck, Server, ShoppingBag } from "lucide-react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import type { PortfolioProject } from "@/data/portfolio";
import { AiReceptionistDemo } from "./AiReceptionistDemo";
import { FixoraPhones } from "./FixoraVisual";
import { ProjectScreens } from "./ProjectScreens";
import { ProjectVideo } from "./ProjectVideo";

function FrameShell({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    frameRef.current?.style.setProperty("--spotlight-x", `${x}%`);
    frameRef.current?.style.setProperty("--spotlight-y", `${y}%`);
    frameRef.current?.style.setProperty("--frame-x", `${(x - 50) * 0.035}px`);
    frameRef.current?.style.setProperty("--frame-y", `${(y - 50) * 0.035}px`);
  }

  function resetPointer() {
    frameRef.current?.style.setProperty("--spotlight-x", "50%");
    frameRef.current?.style.setProperty("--spotlight-y", "50%");
    frameRef.current?.style.setProperty("--frame-x", "0px");
    frameRef.current?.style.setProperty("--frame-y", "0px");
  }

  return (
    <div
      ref={frameRef}
      className="portfolio-frame-interactive relative flex h-full min-h-72 items-center justify-center overflow-hidden bg-ink p-5 md:p-8"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <span aria-hidden className="grid-faint absolute inset-0 text-ink-foreground opacity-30" />
      <span
        aria-hidden
        className="absolute -top-24 -right-20 size-56 rounded-full bg-primary/15 blur-3xl"
      />
      <span aria-hidden className="portfolio-spotlight pointer-events-none absolute inset-0" />
      <div className="portfolio-frame-content relative w-full transition-transform duration-500 ease-out">
        {children}
      </div>
    </div>
  );
}

function SaasRescueVisual() {
  return (
    <FrameShell>
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-lg border border-ink-border bg-black/35 shadow-2xl">
        <div className="flex items-center justify-between border-b border-ink-border px-4 py-3">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-chrome/80" />
            <span className="size-2 rounded-full bg-primary/80" />
            <span className="size-2 rounded-full bg-ink-muted/50" />
          </div>
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-chrome">
            Production stable
          </span>
        </div>
        <div className="grid grid-cols-[4.5rem_1fr] gap-3 p-4">
          <div className="space-y-2 border-r border-ink-border pr-3">
            {Array.from({ length: 5 }, (_, index) => (
              <span key={index} className="block h-2 rounded-full bg-white/[0.08]" />
            ))}
          </div>
          <div>
            <div className="grid grid-cols-3 gap-2">
              {["Auth", "Data", "API"].map((item) => (
                <span
                  key={item}
                  className="rounded border border-ink-border bg-white/[0.04] p-2 text-center font-mono text-[0.52rem] uppercase tracking-[0.1em] text-ink-muted"
                >
                  {item}
                  <Check aria-hidden className="mx-auto mt-2 size-3 text-chrome" />
                </span>
              ))}
            </div>
            <div className="mt-3 h-20 rounded border border-primary/25 bg-gradient-to-br from-primary/25 via-primary/5 to-chrome/15 p-3">
              <span className="block h-2 w-24 rounded-full bg-ink-foreground/45" />
              <span className="mt-3 block h-2 w-2/3 rounded-full bg-ink-foreground/15" />
            </div>
          </div>
        </div>
      </div>
    </FrameShell>
  );
}

function MobileVisual() {
  return (
    <FrameShell>
      <div className="mx-auto flex max-w-md items-end justify-center gap-3 pt-7">
        {["Analytics", "Home", "Subscription"].map((label, index) => (
          <div
            key={label}
            className={`w-[31%] max-w-32 rounded-[1.35rem] border border-ink-border bg-black/55 p-2 shadow-2xl ${index === 1 ? "z-10 -translate-y-6 scale-110" : "opacity-75"}`}
          >
            <span className="mx-auto block h-1 w-8 rounded-full bg-ink-muted/50" />
            <div className="mt-3 rounded-xl border border-ink-border bg-white/[0.04] p-2.5">
              <p className="font-mono text-[0.48rem] uppercase tracking-[0.08em] text-chrome">
                {label}
              </p>
              <span className="mt-3 block h-16 rounded-lg bg-gradient-to-br from-primary/35 to-chrome/15" />
              <span className="mt-3 block h-1.5 w-2/3 rounded-full bg-white/25" />
              <span className="mt-2 block h-1.5 rounded-full bg-white/10" />
              <span className="mt-4 block h-6 rounded-full bg-primary/55" />
            </div>
          </div>
        ))}
      </div>
    </FrameShell>
  );
}

function CrmVisual() {
  return (
    <FrameShell>
      <div className="mx-auto w-full max-w-lg">
        <p className="mb-5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-chrome">
          Lead routing / live
        </p>
        <div className="grid grid-cols-5 items-center gap-1.5">
          {["Lead", "Qualify", "CRM", "Follow-up", "Booked"].map((label, index) => (
            <div key={label} className="relative">
              <span
                className={`grid min-h-20 place-items-center rounded-md border px-1 text-center font-mono text-[0.48rem] uppercase tracking-[0.07em] ${index === 4 ? "border-chrome/50 bg-chrome/10 text-chrome" : "border-ink-border bg-white/[0.04] text-ink-muted"}`}
              >
                {label}
              </span>
              {index < 4 ? (
                <span
                  aria-hidden
                  className="signal-dot absolute top-1/2 -right-2 z-10 size-1.5 rounded-full bg-chrome"
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </FrameShell>
  );
}

function EcommerceVisual() {
  return (
    <FrameShell>
      <div className="mx-auto grid w-full max-w-lg grid-cols-[1fr_0.8fr] gap-3">
        <div className="rounded-lg border border-ink-border bg-black/35 p-4">
          <div className="flex items-center justify-between">
            <ShoppingBag aria-hidden className="size-4 text-chrome" />
            <span className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-muted">
              Storefront
            </span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <span
                key={index}
                className="block aspect-square rounded border border-ink-border bg-gradient-to-br from-primary/20 to-white/[0.03]"
              />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-ink-border bg-white/[0.04] p-4">
          <PackageCheck aria-hidden className="size-4 text-chrome" />
          <p className="mt-4 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-ink-foreground">
            Order #2048
          </p>
          <div className="mt-4 space-y-3">
            {["Paid", "Inventory", "Fulfilment"].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between border-b border-ink-border pb-2 font-mono text-[0.48rem] uppercase tracking-[0.08em] text-ink-muted"
              >
                {item}
                <Check aria-hidden className="size-3 text-chrome" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </FrameShell>
  );
}

function ServerVisual() {
  return (
    <FrameShell>
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-lg border border-ink-border bg-black/55 font-mono shadow-2xl">
        <div className="flex items-center justify-between border-b border-ink-border px-4 py-3">
          <span className="flex items-center gap-2 text-[0.55rem] uppercase tracking-[0.12em] text-ink-muted">
            <Server aria-hidden className="size-3.5 text-chrome" /> Server control
          </span>
          <span className="text-[0.5rem] uppercase tracking-[0.12em] text-chrome">
            12 / 12 online
          </span>
        </div>
        <div className="space-y-2 p-4 text-[0.58rem] leading-5 text-ink-muted">
          <p>
            <span className="text-chrome">$</span> deploy --cluster eu-west
          </p>
          <p>✓ containers healthy</p>
          <p>✓ mods synchronized</p>
          <p>✓ player services ready</p>
          <p className="text-chrome">system ready / 42ms</p>
        </div>
      </div>
    </FrameShell>
  );
}

export function PortfolioFrame({ project }: { project: PortfolioProject }) {
  if (project.video) return <ProjectVideo video={project.video} />;
  if (project.screenshots?.length) return <ProjectScreens project={project} />;
  if (project.image) {
    return (
      <div className="relative h-full overflow-hidden bg-ink">
        <img
          src={project.image.src}
          alt={project.image.alt}
          width={1280}
          height={900}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
        />
      </div>
    );
  }

  switch (project.slug) {
    case "fixora":
      return (
        <FrameShell>
          <FixoraPhones />
        </FrameShell>
      );
    case "ai-receptionist":
      return <AiReceptionistDemo compact />;
    case "saas-app-rescue":
      return <SaasRescueVisual />;
    case "mobile-subscription-app":
      return <MobileVisual />;
    case "crm-automation":
      return <CrmVisual />;
    case "shopify-integration":
      return <EcommerceVisual />;
    case "game-server-system":
      return <ServerVisual />;
    default:
      return (
        <FrameShell>
          <span className="mx-auto block h-px w-2/3 bg-chrome" />
        </FrameShell>
      );
  }
}
