import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { decisionFlow } from "@/data/profile";

export function Leadership({ index = "08" }: { index?: string }) {
  return (
    <Section id="leadership">
      <SectionHeading
        index={index}
        title="From Project Data to Executive Decisions"
        intro="Planning is not reporting for its own sake. Project data becomes management intelligence — and management intelligence becomes corrective action before delay is locked in."
      />
      <ol className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-6">
        {decisionFlow.map((step, i) => (
          <Reveal as="li" key={step} delay={i * 80} className="bg-background p-6">
            <p className="tabular font-mono text-xs text-primary">
              {String(i + 1).padStart(2, "0")}
            </p>
            <p className="mt-4 font-display text-base leading-tight font-semibold">
              {step}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
