import type { CSSProperties } from "react";
import { brand } from "./brand";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { BrandLockup } from "./BrandLockup";
import { services } from "@/data/services";

const nav = [
  { label: "Services", href: "/services" },
  { label: "Systems", href: "/#automation" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "The Lab", href: "/lab" },
  { label: "Insights", href: "/insights" },
  { label: "Process", href: "/#process" },
  { label: "Studio", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "For AI agents", href: "/llms.txt" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="container-x relative pt-16 pb-10 md:pt-24">
        <div className="mb-16 grid gap-6 border-y border-ink-border py-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-chrome/30 bg-chrome/10 text-chrome">
              <MessageCircle aria-hidden className="size-4" />
            </span>
            <div>
              <p className="mono-label text-chrome">QUICK MESSAGE / STUDIO INTAKE</p>
              <p className="mt-2 font-display text-2xl font-semibold text-ink-foreground md:text-3xl">
                Have a system to build, fix or automate?
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/#contact" className="btn-base btn-ink border border-ink-border">
              Start a project <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <a
              href={`mailto:${brand.email}`}
              className="btn-base border border-ink-border text-ink-foreground hover:border-chrome/50"
            >
              Email the studio
            </a>
            <a
              href={brand.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-base border border-ink-border text-ink-foreground hover:border-chrome/50"
            >
              {brand.whatsapp} <MessageCircle aria-hidden className="size-4" />
            </a>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
          <div>
            <BrandLockup showTagline />
            <p className="display-md mt-2 text-ink-foreground">Build. Fix. Automate.</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 md:gap-14">
            <nav aria-label="Service lines">
              <p className="mono-label text-ink-muted">Service lines</p>
              <ul className="mt-4 space-y-2.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/services/${service.slug}`}
                      className="text-sm text-ink-muted transition-colors hover:text-chrome"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Footer">
              <p className="mono-label text-ink-muted">Navigate</p>
              <ul className="mt-4 space-y-2.5">
                {nav.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-sm text-ink-muted transition-colors hover:text-chrome"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="mono-label text-ink-muted">Contact</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${brand.email}`}
                    className="break-all text-ink-foreground transition-colors hover:text-chrome"
                  >
                    {brand.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${brand.phoneHref}`}
                    className="text-ink-foreground transition-colors hover:text-chrome"
                  >
                    {brand.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={brand.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink-foreground transition-colors hover:text-chrome"
                  >
                    {brand.whatsapp}
                  </a>
                </li>
                <li>
                  <a
                    href={brand.github}
                    target="_blank"
                    rel="noreferrer me"
                    className="inline-flex items-center gap-2 text-ink-foreground transition-colors hover:text-chrome"
                  >
                    <BrandIcon name="GitHub" mono className="size-4" /> GitHub
                  </a>
                </li>
                <li className="mono-label text-ink-muted">REMOTE / GLOBAL</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-ink-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-label text-ink-muted">© {new Date().getFullYear()} Winspire Labs</p>
          <p className="mono-label text-ink-muted">AI / SOFTWARE / AUTOMATION</p>
        </div>
      </div>

      <p
        aria-hidden
        className="footer-wordmark relative overflow-hidden px-2 pt-4 pb-[0.04em] text-center select-none"
      >
        {[..."Winspire"].map((letter, index) => (
          <span
            key={index}
            className="footer-wordmark-letter"
            style={{ "--i": index } as CSSProperties}
          >
            {letter}
          </span>
        ))}
      </p>

      {/* large cropped faded logo treatment */}
      <img
        src={brand.markGhost}
        alt=""
        aria-hidden
        width={1150}
        height={770}
        loading="lazy"
        className="pointer-events-none absolute -right-20 -bottom-20 w-[34rem] opacity-[0.10] select-none"
      />
    </footer>
  );
}
