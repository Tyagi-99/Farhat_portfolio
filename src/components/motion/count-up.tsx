import { useEffect, useRef } from "react";

import { loadGsap, prefersReducedMotion } from "./gsap-core";

/**
 * Counts a numeric value up when it scrolls into view. Values that are not
 * numeric (e.g. "Lead", "MBA") render unchanged.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    const match = /^(\d+)(.*)$/.exec(value);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2] ?? "";

    let ctx: { revert: () => void } | undefined;
    let disposed = false;

    void loadGsap().then(({ gsap }) => {
      if (disposed || !ref.current) return;
      ctx = gsap.context(() => {
        const counter = { n: 0 };
        gsap.to(counter, {
          n: target,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: node, start: "top 92%", once: true },
          onUpdate: () => {
            node.textContent = `${Math.round(counter.n)}${suffix}`;
          },
          onComplete: () => {
            node.textContent = value;
          },
        });
      }, ref);
    });

    return () => {
      disposed = true;
      ctx?.revert();
      if (node) node.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
