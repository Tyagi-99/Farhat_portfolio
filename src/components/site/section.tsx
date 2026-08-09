import type { ReactNode } from "react";

import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  title,
  intro,
  className,
}: {
  index: string;
  title: string;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Reveal>
        <p className="index-label">
          {index} — {title}
        </p>
      </Reveal>
      <SplitText
        as="h2"
        text={title}
        className="mt-4 text-3xl leading-[1.05] font-semibold sm:text-4xl lg:text-5xl"
      />
      {intro ? (
        <Reveal delay={80}>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  tone = "base",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "base" | "surface";
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 border-t border-border py-20 sm:py-28",
        tone === "surface" && "bg-surface",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[86rem] px-5 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}
