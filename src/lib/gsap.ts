import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * One place that loads GSAP and its plugins. Registration only happens in the browser; on the
 * server these imports are inert, and every animation runs inside useGSAP (client only).
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, Flip, ScrollTrigger);
}

export { gsap, Flip, ScrollTrigger, useGSAP };

const decodeGlyphs = "01<>/_#*+=";

/**
 * Types `text` into a single text node through a short "decode": settled letters from the left,
 * random glyphs to the right. It writes to the same text node React rendered, so React keeps
 * ownership of it. Returns the tween so a caller can kill it.
 */
export function decodeText(node: Text, text: string, duration = 0.7) {
  const state = { progress: 0 };
  let written = node.nodeValue;
  const settle = () => {
    if (node.nodeValue === written) node.nodeValue = text;
  };
  const tween = gsap.to(state, {
    progress: 1,
    duration,
    ease: "power1.out",
    onUpdate() {
      // React (or another script) changed the text mid-decode: let theirs win.
      if (node.nodeValue !== written) {
        tween.kill();
        return;
      }
      const settled = Math.floor(state.progress * text.length);
      let next = text.slice(0, settled);
      for (let index = settled; index < text.length; index++) {
        const char = text[index]!;
        next += char === " " ? " " : decodeGlyphs[Math.floor(Math.random() * decodeGlyphs.length)];
      }
      node.nodeValue = next;
      written = next;
    },
    onComplete: settle,
    onInterrupt: settle,
  });
  return tween;
}

/**
 * Every non-blank text node inside the element, children's included (a label like
 * `<span>02</span> Rescue lab` yields two). Decoding writes to these nodes in place.
 */
export function textNodesWithin(element: Element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.nodeValue?.trim()) nodes.push(node as Text);
  }
  return nodes;
}

/** The element's only child, when that child is a plain text node (safe to decode). */
export function soleTextNode(element: Element) {
  const node = element.firstChild;
  return element.childNodes.length === 1 && node?.nodeType === Node.TEXT_NODE
    ? (node as Text)
    : null;
}
