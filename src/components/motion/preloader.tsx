import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

import { loadGsap, prefersReducedMotion } from "./gsap-core";

/**
 * Branded intro panel: the wordmark alone, centred, held for roughly two
 * seconds before the panel wipes upward.
 *
 * The panel is part of the server-rendered HTML so there is no flash of the
 * hero before it mounts. It is removed immediately for reduced-motion users,
 * and a <noscript> rule hides it when JavaScript is unavailable.
 */
export function Preloader() {
  const isHome = useRouterState({ select: (s) => s.location.pathname === "/" });
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHome || done) return;
    const node = root.current;
    if (!node) return;

    if (prefersReducedMotion()) {
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";
    let ctx: { revert: () => void } | undefined;
    let disposed = false;

    // Safety net: never trap the page if the animation engine fails to load.
    const failsafe = window.setTimeout(() => setDone(true), 5000);

    void loadGsap().then(({ gsap }) => {
      if (disposed || !root.current) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => setDone(true),
        });
        tl.from("[data-intro-word]", { yPercent: 110, duration: 0.5 })
          .from("[data-intro-dot]", { scale: 0, opacity: 0, duration: 0.3 }, "-=0.15")
          .to(node, { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, 1);
      }, root);
    });

    return () => {
      disposed = true;
      window.clearTimeout(failsafe);
      ctx?.revert();
      document.body.style.overflow = "";
    };
  }, [isHome, done]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  if (!isHome || done) return null;

  return (
    <>
      <noscript>
        <style>{`[data-intro-panel]{display:none!important}`}</style>
      </noscript>
      <div
        ref={root}
        data-intro-panel
        aria-hidden="true"
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      >
        <div className="blueprint-grid absolute inset-0 opacity-20" />
        <div className="relative overflow-hidden px-8">
          <span
            data-intro-word
            className="block font-display text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            Farhat Tyagi
            <span data-intro-dot className="inline-block text-primary">
              .
            </span>
          </span>
        </div>
      </div>
    </>
  );
}
