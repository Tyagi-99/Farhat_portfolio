import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { caseStudies } from "@/data/profile";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = caseStudies.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const t = `${loaderData.project.name} — Project Controls Case Study | Farhat Tyagi`;
    const d = loaderData.project.summary;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
    };
  },
  component: ProjectPage,
});

function Block({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <Reveal className="border-t border-border py-8">
      <h2 className="index-label">{title}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed">
            <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();

  return (
    <article>
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-[86rem] px-5 py-14 sm:px-8 lg:px-12">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>
          <p className="index-label mt-10">{project.type}</p>
          <h1 className="mt-4 max-w-4xl text-4xl leading-[1.02] font-semibold text-balance sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>
          <dl className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-3">
            <div className="bg-background p-5">
              <dt className="index-label">Location</dt>
              <dd className="mt-2 text-sm">{project.location}</dd>
            </div>
            <div className="bg-background p-5">
              <dt className="index-label">Role</dt>
              <dd className="mt-2 text-sm">{project.role}</dd>
            </div>
            <div className="bg-background p-5">
              <dt className="index-label">Organisation</dt>
              <dd className="mt-2 text-sm">{project.organisation ?? "—"}</dd>
            </div>
          </dl>
        </div>
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          width={1408}
          height={912}
          className="aspect-[21/9] w-full object-cover"
        />
      </section>

      <div className="mx-auto w-full max-w-[86rem] px-5 py-16 sm:px-8 lg:px-12">
        <Reveal className="max-w-3xl">
          <h2 className="index-label">Project overview</h2>
          <p className="mt-5 text-lg leading-relaxed text-balance">{project.overview}</p>
        </Reveal>

        {project.environment ? (
          <Reveal className="mt-10 max-w-3xl border-t border-border pt-8">
            <h2 className="index-label">Environment</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              {project.environment}
            </p>
          </Reveal>
        ) : null}

        <div className="mt-10">
          <Block title="Planning approach" items={project.planningApproach} />
          <Block title="Project controls" items={project.projectControls} />
          <Block title="Key responsibilities" items={project.responsibilities} />
          <Block title="Infrastructure scope" items={project.scope} />
          <Block title="Tools used" items={project.tools} />
        </div>

        <Reveal className="mt-4 border-t border-border pt-8">
          <h2 className="index-label">Professional contribution</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-balance">
            {project.contribution}
          </p>
          <p className="mt-6 max-w-3xl text-xs text-muted-foreground">
            Only verified profile information is presented. Measurable project outcomes
            are not published where they cannot be confirmed.
          </p>
        </Reveal>

        <Reveal className="mt-14 border-t border-border pt-10">
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Discuss a similar project
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
