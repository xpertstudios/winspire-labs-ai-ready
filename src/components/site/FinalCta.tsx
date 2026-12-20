import { Section, Statement } from "./primitives";
import { brand } from "./brand";

export function FinalCta() {
  return (
    <Section tone="dark" className="overflow-hidden">
      <img
        data-parallax="40"
        src={brand.markGhost}
        alt=""
        aria-hidden
        width={1150}
        height={770}
        loading="lazy"
        className="pointer-events-none absolute -bottom-16 -left-16 w-[38rem] opacity-[0.10] select-none"
      />
      <div className="relative max-w-4xl">
        <p className="mono-label text-chrome">Let's talk</p>
        <Statement dark className="mt-6">
          Have an idea?
          <br />
          Let's make it <span className="text-chrome">work.</span>
        </Statement>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
          Tell us what you're building, what isn't working, or what you want to automate.
        </p>
        <a href="/#contact" className="btn-base btn-ink mt-9">
          Start a Project
        </a>
      </div>
    </Section>
  );
}
