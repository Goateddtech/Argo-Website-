import { Compass, Clapperboard, Scissors, Send } from "lucide-react";

import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/utils";

const platforms = ["LinkedIn", "Instagram", "YouTube", "X"];

const steps = [
  {
    icon: Compass,
    n: "01",
    word: "Strategy",
    body: "Positioning, narrative and a content engine mapped to your goals.",
    node: "from-emerald-400 to-emerald-600",
    tint: "text-emerald-300",
    glow: "bg-emerald-500/15",
  },
  {
    icon: Clapperboard,
    n: "02",
    word: "Production",
    body: "A full in-person shoot. Multi-format, broadcast-grade, done in a day.",
    node: "from-sky-400 to-blue-600",
    tint: "text-sky-300",
    glow: "bg-sky-500/15",
  },
  {
    icon: Scissors,
    n: "03",
    word: "Editing",
    body: "Long-form, clips, carousels and hooks cut for each platform.",
    node: "from-violet-400 to-fuchsia-600",
    tint: "text-violet-300",
    glow: "bg-violet-500/15",
  },
  {
    icon: Send,
    n: "04",
    word: "Distribution",
    body: "Packaged, scheduled and shipped so it actually reaches people.",
    node: "from-amber-400 to-orange-600",
    tint: "text-amber-300",
    glow: "bg-amber-500/15",
  },
];

export function WhatWeDo() {
  return (
    <Section className="border-t border-border">
      <Reveal>
        <SectionHeading label="What we do">
          We turn your expertise into{" "}
          <span className="accent-serif text-gradient-primary">authority.</span>
        </SectionHeading>
      </Reveal>

      <Reveal delay={0.08}>
        <div className="mt-6 flex flex-wrap gap-2">
          {platforms.map((p) => (
            <span
              key={p}
              className="rounded-full border border-border bg-card px-4 py-2 font-lora text-sm font-medium text-foreground/90"
            >
              {p}
            </span>
          ))}
        </div>
      </Reveal>

      {/* vertical roadmap */}
      <div className="relative mt-14 max-w-3xl">
        {/* spine */}
        <div className="absolute bottom-6 left-[1.65rem] top-6 w-px bg-gradient-to-b from-primary/60 via-primary/25 to-transparent" />

        <div className="space-y-5">
          {steps.map((step, i) => (
            <Reveal key={step.word} delay={i * 0.08}>
              <div className="relative flex items-stretch gap-5 sm:gap-6">
                {/* node */}
                <div className="relative z-10 shrink-0">
                  <div
                    className={cn(
                      "pointer-events-none absolute -inset-2 rounded-full blur-lg",
                      step.glow,
                    )}
                  />
                  <div
                    className={cn(
                      "relative flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br font-display text-xl font-semibold text-white shadow-lg",
                      step.node,
                    )}
                  >
                    {step.n}
                  </div>
                </div>

                {/* content */}
                <SpotlightCard className="group flex flex-1 items-center gap-5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/15 sm:p-6">
                  <div className="flex-1">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                      {step.word}
                    </h3>
                    <p className="mt-1.5 font-lora text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "hidden shrink-0 transition-transform duration-300 group-hover:scale-110 sm:block",
                      step.tint,
                    )}
                  >
                    <step.icon className="size-7" />
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
