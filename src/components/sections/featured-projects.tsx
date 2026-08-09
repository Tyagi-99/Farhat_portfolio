import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { caseStudies } from "@/data/profile";

export function FeaturedProjects() {
  return (
    <Section id="projects" tone="surface">
      <SectionHeading
        index="03"
        title="Featured Projects"
        intro="Rail, highway, power and township infrastructure delivered within EPC and BOQ contract environments."
      />
      <div className="mt-14 space-y-px bg-border">
        {caseStudies.map((project, i) => (
          <Reveal as="article" key={project.slug} className="bg-surface">
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="group grid gap-8 p-6 transition-colors hover:bg-surface-2 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center"
            >
              <div className="order-2 lg:order-1">
                <p className="index-label">
                  {String(i + 1).padStart(2, "0")} — {project.type}
                </p>
                <h3 className="mt-4 text-2xl leading-tight font-semibold text-balance sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm text-steel">
                  {project.location}
                  {project.organisation ? ` · ${project.organisation}` : ""}
                </p>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
                <p className="mt-6 font-mono text-[0.66rem] tracking-[0.2em] uppercase">
                  Role — {project.role}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  View case study
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <div className="order-1 lg:order-2">
                <ParallaxImage
                  src={project.image}
                  alt={project.imageAlt}
                  width={1280}
                  height={829}
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.18]"
                />
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
