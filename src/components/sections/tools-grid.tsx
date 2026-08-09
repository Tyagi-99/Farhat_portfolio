import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { tools } from "@/data/profile";

export function ToolsGrid({ index = "07" }: { index?: string }) {
  return (
    <Section id="tools" tone="surface">
      <SectionHeading
        index={index}
        title="Professional Tools"
        intro="Planning, controls and reporting platforms used in day-to-day project delivery."
      />
      <ul className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool, i) => (
          <Reveal as="li" key={tool.name} delay={(i % 4) * 60} className="bg-surface p-7">
            <h3 className="text-lg font-semibold">{tool.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{tool.use}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
