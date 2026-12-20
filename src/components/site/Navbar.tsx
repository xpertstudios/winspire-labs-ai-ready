import { useEffect, useState, type PointerEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useMotionAllowed } from "@/components/home/motion";
import { decodeText, soleTextNode } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { BrandLockup } from "./BrandLockup";
import { SoundToggle } from "./SoundToggle";

const links = [
  { index: "01", label: "Work", href: "/#work" },
  { index: "02", label: "Portfolio", href: "/portfolio" },
  { index: "03", label: "Lab", href: "/lab" },
  { index: "04", label: "Services", href: "/services" },
  { index: "05", label: "Vibe Rescue", href: "/vibe-code-rescue", featured: true },
  { index: "06", label: "Insights", href: "/insights" },

  { index: "07", label: "Studio", href: "/#about", wide: true },
];

/** Links mid-decode, so a quick re-hover doesn't stack a second decode on top. */
const decoding = new WeakSet<Element>();

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const motion = useMotionAllowed();
  /** Hovering a link with a mouse re-types its label with a quick decode (GSAP). */
  const decodeOnHover = (event: PointerEvent<HTMLAnchorElement>, label: string) => {
    const link = event.currentTarget;
    if (!motion || event.pointerType !== "mouse" || decoding.has(link)) return;
    const node = soleTextNode(link);
    if (!node) return;
    decoding.add(link);
    const done = () => {
      node.nodeValue = label;
      decoding.delete(link);
    };
    decodeText(node, label, 0.42)
      .eventCallback("onComplete", done)
      .eventCallback("onInterrupt", done);
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 text-ink-foreground shadow-[0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-xl"
    >
      <nav
        aria-label="Main navigation"
        className="site-header-nav container-x flex h-16 items-center justify-between gap-4"
      >
        <a href="/" className="flex min-w-0 items-center gap-3" aria-label="Winspire Labs home">
          <BrandLockup compact />
        </a>

        <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
          {links.map((link) => (
            <li key={link.href} className={"wide" in link ? "hidden xl:list-item" : undefined}>
              <a
                href={link.href}
                onPointerEnter={(event) => decodeOnHover(event, link.label)}
                className={cn(
                  "mono-label whitespace-nowrap transition-colors",
                  link.featured
                    ? "rounded-full border border-cyan/40 bg-cyan/10 px-3 py-2 text-cyan hover:border-cyan hover:text-ink-foreground"
                    : "text-ink-muted hover:text-ink-foreground",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <SoundToggle />
          <a href="/#contact" className="btn-base btn-primary hidden lg:inline-flex">
            Start a Project
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="grid min-h-11 min-w-11 place-items-center rounded-full border border-white/20 text-ink-foreground transition-colors hover:border-chrome hover:text-chrome focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome lg:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={cn(
          "fixed inset-x-0 top-[4rem] h-[calc(100dvh-4rem)] overflow-y-auto bg-ink transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="container-x flex min-h-full flex-col py-10">
          <p className="mono-label text-chrome">Navigation / WL-001</p>
          <ul className="mt-8 divide-y divide-ink-border border-y border-ink-border">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="group flex min-h-20 items-center gap-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-chrome"
                >
                  <span className="font-mono text-xs text-chrome">{link.index}</span>
                  <span
                    className={cn(
                      "font-display text-[clamp(2rem,11vw,4rem)] font-semibold uppercase leading-none tracking-[-0.045em] transition-transform group-hover:translate-x-2",
                      link.featured ? "text-cyan" : "text-ink-foreground",
                    )}
                  >
                    {link.label}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="ml-auto size-5 text-ink-muted transition-colors group-hover:text-chrome"
                  />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/#contact"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="btn-base btn-primary mt-auto w-full py-4"
          >
            Start a Project
          </a>
        </div>
      </div>
    </header>
  );
}
