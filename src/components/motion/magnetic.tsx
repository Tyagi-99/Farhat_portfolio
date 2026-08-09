import { useEffect, useRef, type ReactNode } from "react";

import { loadGsap, prefersReducedMotion } from "./gsap-core";

/**
 * Wraps an interactive element so it pulls gently toward the pointer.
 * Pointer-only: disabled on coarse-pointer devices and reduced motion.
 */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const target = (node.firstElementChild as HTMLElement | null) ?? node;
    let disposed = false;
    let setX: ((v: number) => void) | undefined;
    let setY: ((v: number) => void) | undefined;
    let quickTo: ((x: number, y: number) => void) | undefined;

    void loadGsap().then(({ gsap }) => {
      if (disposed) return;
      const xTo = gsap.quickTo(target, "x", { duration: 0.5, ease: "power3.out" });
      const yTo = gsap.quickTo(target, "y", { duration: 0.5, ease: "power3.out" });
      setX = xTo;
      setY = yTo;
      quickTo = (x, y) => {
        xTo(x);
        yTo(y);
      };
    });

    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (event.clientY - (rect.top + rect.height / 2)) * strength;
      quickTo?.(x, y);
    };
    const onLeave = () => quickTo?.(0, 0);

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);

    return () => {
      disposed = true;
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
      setX?.(0);
      setY?.(0);
    };
  }, [strength]);

  return (
    <span ref={ref} className={className} style={{ display: "inline-block" }}>
      {children}
    </span>
  );
}
