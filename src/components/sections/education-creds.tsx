import { Reveal } from "@/components/site/reveal";
import { Section, SectionHeading } from "@/components/site/section";
import { certifications, education, recognition } from "@/data/profile";

export function EducationCreds({
  indexEducation = "09",
  indexCerts = "10",
}: {
  indexEducation?: string;
  indexCerts?: string;
}) {
  return (
    <Section id="education" tone="surface">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading index={indexEducation} title="Education" />
          <ul className="mt-10 space-y-px bg-border">
            {education.map((item) => (
              <Reveal as="li" key={item.degree} className="bg-surface p-6">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                  <h3 className="text-lg font-semibold">
                    {item.degree} — {item.field}
                  </h3>
                  <span className="tabular shrink-0 font-mono text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.institution}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading index={indexCerts} title="Certifications & Recognition" />
          <ul className="mt-10 space-y-px bg-border">
            {certifications.map((cert) => (
              <Reveal as="li" key={cert} className="bg-surface px-6 py-5 text-sm">
                {cert}
              </Reveal>
            ))}
          </ul>
          <ul className="mt-px space-y-px bg-border">
            {recognition.map((item) => (
              <Reveal as="li" key={item} className="bg-surface px-6 py-5">
                <p className="index-label">Recognition</p>
                <p className="mt-2 text-sm">{item}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
