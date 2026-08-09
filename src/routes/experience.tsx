import { createFileRoute } from "@tanstack/react-router";

import { ContactCta } from "@/components/sections/contact-cta";
import { CurrentRole } from "@/components/sections/current-role";
import { Sectors } from "@/components/sections/sectors";
import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { Timeline } from "@/components/site/timeline";
import { getRequestOrigin } from "@/lib/origin.functions";
import { socialImageMeta } from "@/lib/site";

const title = "Career Experience — Farhat Tyagi | Rail, Highway & Power Projects";
const description =
  "Career timeline of Farhat Tyagi: Lead Project Planner on the Simandou rail programme, Assistant Manager at G R Infraprojects and Planning Engineer at Montecarlo Limited.";

export const Route = createFileRoute("/experience")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/experience" },
      { name: "twitter:card", content: "summary_large_image" },
      ...socialImageMeta(loaderData?.origin ?? ""),
    ],
    links: [{ rel: "canonical", href: "/experience" }],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <>
      <Section tone="surface">
        <Reveal className="max-w-3xl">
          <p className="index-label">01 — Experience</p>
          <h1 className="mt-4 text-4xl leading-[1.02] font-semibold text-balance sm:text-5xl lg:text-6xl">
            Career Timeline
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A decade of planning and project controls across international rail, national
            highways, power and township infrastructure.
          </p>
        </Reveal>
      </Section>

      <CurrentRole index="02" />

      <Section tone="surface">
        <SectionHeading index="03" title="Professional History" />
        <div className="mt-14">
          <Timeline />
        </div>
      </Section>

      <Sectors index="04" />
      <ContactCta index="05" />
    </>
  );
}
