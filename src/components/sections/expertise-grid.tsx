import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { expertise } from "@/data/profile";

export function ExpertiseGrid({
  index = "02",
  tone = "base",
}: {
  index?: string;
  tone?: "base" | "surface";
}) {
  return (
    <Section id="expertise" tone={tone}>
      <SectionHeading
        index={index}
        title="Project Management Expertise"
        intro="Planning discipline, controls rigour and management reporting applied across EPC and BOQ-based infrastructure projects."
      />
      <ul className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {expertise.map((item, i) => (
          <Reveal
            as="li"
            key={item.id}
            delay={(i % 4) * 60}
            className="bg-background p-7 transition-colors hover:bg-surface"
          >
            <p className="index-label">{item.id}</p>
            <h3 className="mt-4 text-lg leading-tight font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {item.body}
            </p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
