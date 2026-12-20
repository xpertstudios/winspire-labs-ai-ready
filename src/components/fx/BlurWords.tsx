import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

/**
 * Blur-to-sharp word reveal for headings (inspired by editorial award sites).
 * Words are split at render time (SSR-safe), stay fully visible without JavaScript,
 * and only animate once the page has hydrated and the heading scrolls into view.
 * Reduced motion and the site's "Motion off" show the text immediately.
 */
export function BlurWords({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const show = () => (element.dataset["shown"] = "true");
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset["motion"] === "paused"
    ) {
      show();
      return;
    }
    element.dataset["shown"] = "false";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        show();
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  let index = 0;
  const split = (node: ReactNode): ReactNode => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((part) => {
        if (!part || /^\s+$/.test(part)) return part;
        const word = index++;
        return (
          <span key={word} className="blur-word" style={{ "--w": word } as CSSProperties}>
            {part}
          </span>
        );
      });
    }
    if (isValidElement(node)) {
      const element = node as ReactElement<{ children?: ReactNode }>;
      if (element.type === "br" || element.props.children === undefined) return element;
      return cloneElement(element, undefined, Children.map(element.props.children, split));
    }
    return node;
  };

  return (
    <span ref={ref} className="blur-words">
      {Children.map(children, split)}
    </span>
  );
}
