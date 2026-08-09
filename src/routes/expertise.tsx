import { createFileRoute } from "@tanstack/react-router";

import { ContactCta } from "@/components/sections/contact-cta";
import { ExpertiseGrid } from "@/components/sections/expertise-grid";
import { Leadership } from "@/components/sections/leadership";
import { ToolsGrid } from "@/components/sections/tools-grid";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { getRequestOrigin } from "@/lib/origin.functions";
import { socialImageMeta } from "@/lib/site";

const title = "Expertise — Project Controls, Primavera P6 Scheduling & PMO Reporting";
const description =
  "Eight core capability areas: EPC scheduling, progress measurement, delay analysis, resource and cost control, PMO reporting, and management dashboards for infrastructure projects.";

export const Route = createFileRoute("/expertise")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/expertise" },
      { name: "twitter:card", content: "summary_large_image" },
      ...socialImageMeta(loaderData?.origin ?? ""),
    ],
    links: [{ rel: "canonical", href: "/expertise" }],
  }),
  component: ExpertisePage,
});

function ExpertisePage() {
  return (
    <>
      <Section tone="surface">
        <Reveal className="max-w-3xl">
          <p className="index-label">01 — Expertise</p>
          <h1 className="mt-4 text-4xl leading-[1.02] font-semibold text-balance sm:text-5xl lg:text-6xl">
            Project Controls & Planning Capability
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Planning discipline, controls rigour and management reporting applied across
            EPC and BOQ-based infrastructure projects.
          </p>
        </Reveal>
      </Section>

      <ExpertiseGrid index="02" />
      <ToolsGrid index="03" />
      <Leadership index="04" />
      <ContactCta index="05" />
    </>
  );
}
