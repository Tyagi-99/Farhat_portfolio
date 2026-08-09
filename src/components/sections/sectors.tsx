import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { sectors } from "@/data/profile";

export function Sectors({ index = "06" }: { index?: string }) {
  return (
    <Section id="sectors">
      <SectionHeading
        index={index}
        title="Infrastructure Experience"
        intro="Sectors and asset types covered across Indian and West African projects."
      />
      <ul className="mt-14 flex flex-wrap gap-px bg-border">
        {sectors.map((sector, i) => (
          <Reveal
            as="li"
            key={sector}
            delay={(i % 6) * 40}
            className="flex-1 bg-background px-6 py-8 text-center whitespace-nowrap"
          >
            <span className="font-display text-lg font-semibold">{sector}</span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
