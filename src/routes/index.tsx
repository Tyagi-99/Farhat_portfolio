import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/site/section";
import { Timeline } from "@/components/site/timeline";


import { Credibility } from "@/components/sections/credibility";
import { ContactCta } from "@/components/sections/contact-cta";
import { ExpertiseGrid } from "@/components/sections/expertise-grid";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Hero } from "@/components/sections/hero";
import { Leadership } from "@/components/sections/leadership";
import { Philosophy } from "@/components/sections/international";
import { education } from "@/data/profile";
import { getRequestOrigin } from "@/lib/origin.functions";
import { socialImageMeta } from "@/lib/site";

const title =
  "Farhat Tyagi — Lead Project Planner | Project Controls & Infrastructure Planning";
const description =
  "Farhat Tyagi is a project planning and project controls professional with 10+ years across railways, highways, tunnels, bridges and power projects in India and West Africa. Primavera P6, EPC scheduling, PMO reporting.";

export const Route = createFileRoute("/")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      ...socialImageMeta(loaderData?.origin ?? ""),
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: "Farhat Tyagi",
            jobTitle: "Lead Project Planner",
            worksFor: {
              "@type": "Organization",
              name: "China Railway Construction Co., Ltd.",
            },
            address: {
              "@type": "PostalAddress",
              addressRegion: "Conakry Region",
              addressCountry: "GN",
            },
            knowsAbout: [
              "Project Planning",
              "Project Controls",
              "Primavera P6",
              "EPC Scheduling",
              "PMO Reporting",
              "Infrastructure Project Management",
            ],
            alumniOf: education.map((e) => ({
              "@type": "EducationalOrganization",
              name: e.institution,
            })),
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Credibility />
      <ExpertiseGrid />
      <FeaturedProjects />
      <Section tone="surface">
        <SectionHeading
          index="04"
          title="Career Timeline"
          intro="A decade of planning and project controls across international rail, national highways, power and township infrastructure."
        />
        <div className="mt-14">
          <Timeline />
        </div>
        <div className="mt-10">
          <Link
            to="/experience"
            className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
          >
            View full career experience
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Section>
      <Leadership index="05" />
      <Philosophy index="06" />
      <ContactCta index="07" />
    </>
  );
}

