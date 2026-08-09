import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/site/reveal";
import { credibility } from "@/data/profile";

export function Credibility() {
  return (
    <section aria-label="Professional credentials" className="bg-surface">
      <div className="mx-auto grid w-full max-w-[86rem] grid-cols-2 gap-px bg-border px-0 sm:grid-cols-3 lg:grid-cols-5">
        {credibility.map((item, i) => (
          <Reveal key={item.label} delay={i * 60} className="bg-surface px-5 py-8 sm:px-8">
            <p className="tabular font-display text-3xl font-semibold sm:text-4xl">
              <CountUp value={item.value} />
              <span className="ml-2 text-sm font-normal text-primary">{item.unit}</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">{item.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
