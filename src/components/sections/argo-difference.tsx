import { Plane, Video, Repeat } from "lucide-react";

import { Section } from "@/components/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const steps = [
  {
    icon: Plane,
    kicker: "Step 01",
    title: "We come to your city.",
    body: "No travel for you, no studio rental, no production headache. A full Argo crew lands wherever you are and sets up around your calendar.",
    aside: "On location · zero logistics",
  },
  {
    icon: Video,
    kicker: "Step 02",
    title: "One full-day, in-person shoot.",
    body: "3–4 focused hours of multi-format capture — long-form interviews, talking-head, b-roll and vertical clips, all in a single session.",
    aside: "3–4 hrs · multi-format",
  },
  {
    icon: Repeat,
    kicker: "Step 03",
    title: "We edit, package & distribute.",
    body: "That one session becomes months of content: long-form videos, short clips, carousels and hooks — cut, scheduled and shipped for you.",
    aside: "1 session → months live",
  },
];

export function ArgoDifference() {
  return (
    <Section className="relative overflow-hidden border-t border-border">
      <div className="glow-primary pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70" />

      <div className="relative mx-auto max-w-2xl text-center">
        <Reveal>
          <Eyebrow className="mx-auto">The Argo difference</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            We fly to you and{" "}
            <span className="accent-serif font-normal text-gradient-primary">
              produce.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">
            Everyone else sends you a content calendar and asks you to film
            yourself. We don&apos;t. We physically show up, run the shoot, and
            turn one day into a content engine. Nobody else in the space does
            this.
          </p>
        </Reveal>
      </div>

      <div className="relative mt-16">
        {/* connecting line on desktop */}
        <div className="absolute left-0 right-0 top-[2.75rem] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.kicker} delay={i * 0.1}>
              <SpotlightCard className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_8px_30px_-10px_rgba(47,208,114,0.7)]">
                    <step.icon className="size-5" />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {step.kicker}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
                <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1.5 text-xs font-medium text-primary">
                  {step.aside}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
