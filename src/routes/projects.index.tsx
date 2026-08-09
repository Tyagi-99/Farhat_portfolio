import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { caseStudies } from "@/data/profile";

const title = "Infrastructure Project Experience — Farhat Tyagi";
const description =
  "Case studies from rail, highway, power and township infrastructure projects planned and controlled by Farhat Tyagi across India and West Africa.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-[86rem] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="index-label">Project experience</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.02] font-semibold text-balance sm:text-5xl lg:text-6xl">
            Complex infrastructure, planned and controlled.
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
            Five projects spanning heavy-haul rail, national highways, power and township
            infrastructure — each planned, measured and reported within EPC or BOQ-based
            contract environments.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12">
        <ul className="grid gap-px bg-border lg:grid-cols-2">
          {caseStudies.map((project) => (
            <Reveal as="li" key={project.slug} className="bg-background">
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="group block h-full p-6 transition-colors hover:bg-surface sm:p-8"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  width={1408}
                  height={912}
                  className="aspect-[16/9] w-full object-cover"
                />
                <p className="index-label mt-6">{project.type}</p>
                <h2 className="mt-3 text-2xl leading-tight font-semibold text-balance">
                  {project.name}
                </h2>
                <p className="mt-2 text-sm text-steel">{project.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  View case study
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </>
  );
}
