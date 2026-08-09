import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { profile } from "@/data/profile";

export function International({ index = "11" }: { index?: string }) {
  return (
    <Section id="international">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
        <Reveal>
          <p className="index-label">{index} — International Profile</p>
          <h2 className="mt-4 text-3xl leading-[1.05] font-semibold text-balance sm:text-4xl lg:text-5xl">
            Indian engineering foundation. Global project experience.
          </h2>
        </Reveal>
        <Reveal delay={100} className="text-muted-foreground">
          <p className="leading-relaxed">
            Twelve years of Indian infrastructure delivery — highways, power, township and
            structural works — now applied to an international EPC rail programme in
            Guinea, coordinating multidisciplinary teams across contractor, client and
            project organisations.
          </p>
          <p className="mt-6 font-mono text-xs tracking-[0.18em] text-foreground uppercase">
            India · Guinea / West Africa
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

export function Philosophy({ index = "12" }: { index?: string }) {
  return (
    <Section tone="surface">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="index-label">{index} — Professional Philosophy</p>
        <blockquote className="mt-6 font-display text-2xl leading-tight text-balance sm:text-4xl lg:text-5xl">
          “{profile.philosophy}”
        </blockquote>
      </Reveal>
    </Section>
  );
}
