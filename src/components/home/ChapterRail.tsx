import { useEffect, useState } from "react";

const chapters = [
  { id: "top", label: "Intro" },
  { id: "services", label: "Capabilities" },
  { id: "vibe-coding", label: "Rescue lab" },
  { id: "automation", label: "Automation" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "reviews", label: "Feedback" },
  { id: "guides", label: "Guides" },
  { id: "stack", label: "Toolbox" },
  { id: "about", label: "Studio" },
  { id: "contact", label: "Contact" },
];

/** Fixed chapter index for wide screens; blends over light and dark sections. */
export function ChapterRail() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((section): section is HTMLElement => Boolean(section));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = chapters[0]!.id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      aria-label="Page chapters"
      className="home-rail fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 2xl:block"
    >
      <ol className="flex flex-col gap-1">
        {chapters.map((chapter, index) => {
          const current = chapter.id === active;
          return (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                aria-current={current ? "true" : undefined}
                className="home-rail-link group flex min-h-7 items-center gap-3"
                data-active={current ? "true" : "false"}
              >
                <span className="home-rail-tick" aria-hidden />
                <span className="home-rail-label font-mono text-[0.6rem] tracking-[0.16em] uppercase">
                  {String(index).padStart(2, "0")} {chapter.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
