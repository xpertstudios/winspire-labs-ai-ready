import { useRouterState } from "@tanstack/react-router";
import { useMotionAllowed } from "@/components/home/motion";
import { decodeText, gsap, ScrollTrigger, textNodesWithin, useGSAP } from "@/lib/gsap";

/** Section eyebrows only: plain-text labels, not the ones inside cards, links or buttons. */
const selector = "main p.mono-label";
const skip = "a, button, li, article, dialog, [data-no-decode]";

/**
 * Site-wide signature: each section's small mono label "decodes" once as it scrolls into view,
 * glyphs settling into the words from left to right. Labels are fully readable before and
 * after, never animate twice, and stay still for reduced motion and "Motion off".
 */
export function LabelDecode() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const motion = useMotionAllowed();

  useGSAP(
    (_context, contextSafe) => {
      if (!motion || !contextSafe) return;
      // Let the new page render (route chunks can arrive a beat later) before looking for labels.
      const scan = contextSafe(() => {
        const labels = gsap.utils.toArray<HTMLElement>(selector).flatMap((element) => {
          if (element.dataset["decoded"] || element.closest(skip)) return [];
          const nodes = textNodesWithin(element);
          const length = (element.textContent ?? "").trim().length;
          if (!nodes.length || length < 3 || length > 48) return [];
          return [{ element, parts: nodes.map((node) => ({ node, text: node.nodeValue ?? "" })) }];
        });
        if (!labels.length) return;
        const byElement = new Map(labels.map((label) => [label.element, label]));
        ScrollTrigger.batch(
          labels.map((label) => label.element),
          {
            start: "top 92%",
            once: true,
            onEnter: (batch) =>
              batch.forEach((element, index) => {
                const label = byElement.get(element as HTMLElement);
                if (!label || label.element.dataset["decoded"]) return;
                label.element.dataset["decoded"] = "true";
                // Created outside the context on purpose: a decode always finishes on its own.
                gsap.delayedCall(index * 0.08, () =>
                  label.parts.forEach((part) => decodeText(part.node, part.text)),
                );
              }),
          },
        );
      });
      gsap.delayedCall(0.35, scan);
    },
    { dependencies: [pathname, motion], revertOnUpdate: true },
  );

  return null;
}
