import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { loadGsap, prefersReducedMotion } from "./gsap-core";

/**
 * Image inside a mask that opens on scroll while the photo drifts slower than
 * the page. Renders as a plain image without JS or with reduced motion.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  width,
  height,
  priority = false,
  strength = 12,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  strength?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = wrap.current;
    if (!node || prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;
    let disposed = false;

    void loadGsap().then(({ gsap }) => {
      if (disposed || !wrap.current) return;
      ctx = gsap.context(() => {
        const img = node.querySelector("img");
        if (!img) return;

        gsap.fromTo(
          node,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: node, start: "top 90%", once: true },
          },
        );

        gsap.fromTo(
          img,
          { yPercent: -strength / 2 },
          {
            yPercent: strength / 2,
            ease: "none",
            scrollTrigger: {
              trigger: node,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }, wrap);
    });

    return () => {
      disposed = true;
      ctx?.revert();
    };
  }, [strength]);

  return (
    <div ref={wrap} className={cn("overflow-hidden", className)}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={cn("size-full scale-[1.12] object-cover", imgClassName)}
      />
    </div>
  );
}
