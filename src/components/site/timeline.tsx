import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Reveal } from "@/components/site/reveal";
import { timeline } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Timeline() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ol className="relative border-l border-border pl-6 sm:pl-10">
      {timeline.map((entry, i) => {
        const open = openIndex === i;
        const panelId = `timeline-panel-${i}`;
        return (
          <Reveal as="li" key={entry.period + entry.company} className="relative pb-px">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-8 -left-[1.6rem] size-2 rounded-full sm:-left-[2.6rem]",
                open ? "bg-primary" : "bg-border",
              )}
            />
            <div className="border-b border-border">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-7 text-left"
                >
                  <span className="min-w-0">
                    <span className="tabular block font-mono text-xs tracking-[0.18em] text-primary">
                      {entry.period}
                    </span>
                    <span className="mt-3 block font-display text-xl font-semibold sm:text-2xl">
                      {entry.role}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {entry.company} · {entry.location}
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "mt-1 size-5 shrink-0 text-muted-foreground transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
              </h3>
              {open ? (
                <div id={panelId} className="grid gap-8 pb-9 lg:grid-cols-[2fr_1fr]">
                  <div>
                    {entry.project ? (
                      <p className="text-sm">
                        <span className="index-label">Project</span>{" "}
                        <span className="ml-2">{entry.project}</span>
                      </p>
                    ) : null}
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {entry.responsibilities.map((r) => (
                        <li key={r} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2 h-px w-4 bg-primary" />
                          <span className="min-w-0">{r}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-sm">{entry.contribution}</p>
                  </div>
                  <div>
                    <p className="index-label">Tools</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {entry.tools.map((t) => (
                        <li
                          key={t}
                          className="border border-border px-3 py-1.5 font-mono text-[0.7rem] text-muted-foreground"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
