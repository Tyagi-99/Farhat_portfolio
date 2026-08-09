import { useEffect, useRef, type ReactNode } from "react";

import { loadGsap, prefersReducedMotion } from "@/components/motion/gsap-core";
import { cn } from "@/lib/utils";

/**
 * Scroll-triggered entrance. Content is rendered visible on the server and
 * only masked once GSAP is live on the client, so nothing is ever hidden from
 * crawlers or users without JavaScript.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let disposed = false;

    void loadGsap().then(({ gsap }) => {
      if (disposed || !ref.current) return;
      ctx = gsap.context(() => {
        gsap.from(node, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          delay: delay / 1000,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 90%", once: true },
        });
      }, ref);
    });

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [delay]);

  return (
    <Tag ref={ref as never} className={cn(className)}>
      {children}
    </Tag>
  );
}
