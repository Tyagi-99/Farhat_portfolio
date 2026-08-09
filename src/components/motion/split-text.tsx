import { createElement, useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { loadGsap, prefersReducedMotion } from "./gsap-core";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

/**
 * Word-masked heading reveal. The text is rendered normally on the server, so
 * crawlers and no-JS visitors always see it; masking is applied on the client.
 */
export function SplitText({
  text,
  as = "h2",
  className,
  delay = 0,
  children,
}: {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let disposed = false;

    void loadGsap().then(({ gsap }) => {
      if (disposed || !ref.current) return;
      ctx = gsap.context(() => {
        gsap.from(node.querySelectorAll("[data-word]"), {
          yPercent: 110,
          duration: 0.9,
          delay: delay / 1000,
          ease: "power3.out",
          stagger: 0.045,
          scrollTrigger: { trigger: node, start: "top 88%", once: true },
        });
      }, ref);
    });

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [delay, text]);

  return createElement(
    as,
    { ref, className: cn("[text-wrap:balance]", className) },
    text.split(" ").map((word, i) => (
      <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.12em]">
        <span data-word className="inline-block">
          {word}
          {i < text.split(" ").length - 1 ? "\u00A0" : ""}
        </span>
      </span>
    )),
    children,
  );
}
