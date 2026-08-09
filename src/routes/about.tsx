import { createFileRoute } from "@tanstack/react-router";

import { ContactCta } from "@/components/sections/contact-cta";
import { CurrentRole } from "@/components/sections/current-role";
import { EducationCreds } from "@/components/sections/education-creds";
import { International, Philosophy } from "@/components/sections/international";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { profile } from "@/data/profile";
import { getRequestOrigin } from "@/lib/origin.functions";
import { socialImageMeta } from "@/lib/site";

const title = "About Farhat Tyagi — Project Planning & Controls Professional";
const description =
  "B.Tech Civil Engineering and MBA in Project Management, with 10+ years planning railway, highway, tunnel, bridge and power infrastructure across India and West Africa.";

export const Route = createFileRoute("/about")({
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
      ...socialImageMeta(loaderData?.origin ?? ""),
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <Reveal>
            <p className="index-label">01 — About</p>
            <h1 className="mt-4 text-4xl leading-[1.02] font-semibold text-balance sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-5 font-mono text-xs tracking-[0.18em] text-primary uppercase sm:text-sm">
              {profile.roleLine}
            </p>
            <p className="mt-8 max-w-2xl leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mx-auto w-56 overflow-hidden rounded-full border border-border sm:w-72">
              <img
                src={profile.portrait}
                alt="Farhat Tyagi"
                width={288}
                height={288}
                loading="lazy"
                decoding="async"
                className="aspect-square size-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <CurrentRole index="02" />
      <International index="03" />
      <EducationCreds indexEducation="04" indexCerts="05" />
      <Philosophy index="06" />
      <ContactCta index="07" />
    </>
  );
}
