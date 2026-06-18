import { Fragment } from "react";
import { ArrowRight, Hammer, EyeOff, TrendingDown, Target } from "lucide-react";

import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const stages = [
  {
    icon: Hammer,
    step: "01",
    title: "You built something real",
    body: "Years of operating experience and a track record most would envy.",
  },
  {
    icon: EyeOff,
    step: "02",
    title: "But online, you're invisible",
    body: "No presence, no body of work. Search your name and nothing does you justice.",
  },
  {
    icon: TrendingDown,
    step: "03",
    title: "So someone lesser wins",
    body: "Louder, less-proven operators get the inbound, the stages, the trust.",
  },
];

export function Problem() {
  return (
    <Section>
      <Reveal>
        <SectionHeading label="The gap">
          The gap is{" "}
          <span className="accent-serif text-gradient-primary">costing you.</span>
        </SectionHeading>
      </Reveal>

      {/* connected stage flow */}
      <div className="mt-14 flex flex-col items-stretch gap-4 md:flex-row md:items-center">
        {stages.map((stage, i) => (
          <Fragment key={stage.step}>
            <Reveal delay={i * 0.1} className="flex-1">
              <SpotlightCard className="group h-full rounded-2xl border border-border bg-card p-7 transition-colors hover:border-foreground/15">
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-secondary text-foreground transition-colors group-hover:text-primary">
                    <stage.icon className="size-5" />
                  </div>
                  <span className="font-lora text-sm font-semibold text-muted-foreground">
                    {stage.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground">
                  {stage.title}
                </h3>
                <p className="mt-2 font-lora text-sm leading-relaxed text-muted-foreground">
                  {stage.body}
                </p>
              </SpotlightCard>
            </Reveal>

            {i < stages.length - 1 && (
              <Reveal delay={i * 0.1 + 0.05}>
                <div className="flex shrink-0 items-center justify-center text-primary">
                  <ArrowRight className="size-6 rotate-90 md:rotate-0" />
                </div>
              </Reveal>
            )}
          </Fragment>
        ))}
      </div>

      {/* standout callout */}
      <Reveal delay={0.1}>
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-primary/35 bg-card p-8 text-center shadow-[0_0_60px_-25px_rgba(47,208,114,0.6)] sm:p-12">
          <div className="glow-primary pointer-events-none absolute inset-x-0 top-0 h-full" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-lora text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Target className="size-3.5" /> The real issue
            </span>
            <p className="mx-auto mt-6 max-w-3xl font-display text-2xl font-medium leading-snug text-balance text-foreground sm:text-4xl">
              It&apos;s not a credibility problem. It&apos;s a{" "}
              <span className="accent-serif text-gradient-primary">
                positioning problem
              </span>
              , and positioning is exactly what we fix.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
