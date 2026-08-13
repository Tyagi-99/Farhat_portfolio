import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, MapPin } from "lucide-react";

import heroRail from "@/assets/hero-rail.webp";
import { Magnetic } from "@/components/motion/magnetic";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { SplitText } from "@/components/motion/split-text";
import { Reveal } from "@/components/site/reveal";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-border"
    >
      <ParallaxImage
        src={heroRail}
        alt=""
        priority
        strength={16}
        width={1600}
        height={1104}
        className="absolute inset-0 -z-20 size-full"
        imgClassName="opacity-70"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/92 via-background/85 to-background" />
      <div className="blueprint-grid absolute inset-0 -z-10 opacity-40" />

      <div className="mx-auto w-full max-w-[86rem] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="inline-flex items-center gap-2 border border-border bg-surface/70 px-3 py-1.5 font-mono text-[0.66rem] tracking-[0.2em] uppercase">
                <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0">
                  Based in {profile.location} · {profile.availability}
                </span>
              </p>
            </Reveal>

            <SplitText
              as="h1"
              text={profile.name}
              className="mt-8 text-[2.5rem] leading-[0.98] font-semibold tracking-tight sm:text-6xl lg:text-7xl"
            />
            <Reveal delay={120}>
              <p className="mt-5 font-mono text-xs tracking-[0.18em] text-primary uppercase sm:text-sm">
                {profile.roleLine}
              </p>
            </Reveal>

            <SplitText
              as="p"
              delay={120}
              text="Project Planning & control of complex infrastructure projects with precision, visibility and control."
              className="mt-8 max-w-2xl text-xl leading-snug sm:text-2xl lg:text-3xl"
            />
            <Reveal delay={200}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Magnetic>
                  <Link
                    to="/projects"
                    className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
                  >
                    Explore project experience
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <a
                    href={profile.resume}
                    download
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm border border-border bg-surface/60 px-6 text-sm font-medium transition-colors hover:bg-surface sm:w-auto"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download CV
                  </a>
                </Magnetic>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[26rem] lg:max-w-full">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/20 blur-3xl" />
              <div className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-96">
                <div className="absolute inset-0 rounded-full bg-primary p-[3px]">
                  <div className="size-full overflow-hidden rounded-full bg-surface">
                    <img
                      src={profile.portrait}
                      alt="Farhat Tyagi, Planning Manager"
                      width={384}
                      height={384}
                      className="size-full object-cover brightness-[1.1] contrast-[1.05] saturate-[1.1]"
                      fetchPriority="high"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
