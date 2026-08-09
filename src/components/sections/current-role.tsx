import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/site/section";
import { currentRole } from "@/data/profile";

export function CurrentRole({ index = "04" }: { index?: string }) {
  return (
    <Section id="current-role">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Reveal>
          <p className="index-label">{index} — Current Role</p>
          <h2 className="mt-4 text-3xl leading-[1.05] font-semibold text-balance sm:text-4xl lg:text-5xl">
            {currentRole.company}
          </h2>
          <p className="mt-6 font-mono text-xs tracking-[0.18em] text-primary uppercase">
            {currentRole.title}
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            {currentRole.period} · {currentRole.location}
          </p>
          <p className="mt-8 max-w-lg leading-relaxed text-muted-foreground">
            Lead planning on the Simandou / Simfer rail spur programme — owning the EPC
            master schedule and giving management a controlled, measured view of progress
            across every discipline.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <ul className="grid gap-px bg-border sm:grid-cols-2">
            {currentRole.points.map((point) => (
              <li key={point} className="bg-background px-5 py-4 text-sm">
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
