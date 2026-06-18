import { Plane, Video, Repeat } from "lucide-react";

import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: Plane,
    n: "01",
    title: "We come to your city.",
    body: "No travel for you, no studio rental, no production headache. A full Argo crew lands wherever you are and sets up around your calendar.",
    aside: "On location · zero logistics",
    gradient: "from-emerald-500/35 via-teal-500/15 to-transparent",
  },
  {
    icon: Video,
    n: "02",
    title: "One full-day, in-person shoot.",
    body: "3 to 4 focused hours of multi-format capture: long-form interviews, talking-head, b-roll and vertical clips, all in a single session.",
    aside: "3-4 hrs · multi-format",
    gradient: "from-sky-500/35 via-cyan-500/15 to-transparent",
  },
  {
    icon: Repeat,
    n: "03",
    title: "We edit, package & distribute.",
    body: "That one session becomes months of content: long-form videos, short clips, carousels and hooks, cut, scheduled and shipped for you.",
    aside: "1 session → months live",
    gradient: "from-violet-500/35 via-fuchsia-500/15 to-transparent",
  },
];

export function ArgoDifference() {
  return (
    <Section className="relative overflow-hidden border-t border-border">
      <div className="glow-primary pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70" />

      <div className="relative">
        <Reveal>
          <SectionHeading label="The Argo difference">
            We fly to you and{" "}
            <span className="accent-serif text-gradient-primary">produce.</span>
          </SectionHeading>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-6 max-w-2xl font-lora text-lg font-medium leading-relaxed text-foreground/85 text-pretty">
            Everyone else sends you a content calendar and asks you to film
            yourself. We don&apos;t. We physically show up, run the shoot, and
            turn one day into a content engine. Nobody else in the space does
            this.
          </p>
        </Reveal>
      </div>

      <div className="relative mt-16 space-y-14 sm:mt-20 sm:space-y-20">
        {steps.map((step, i) => {
          const flipped = i % 2 === 1;
          return (
            <Reveal key={step.n} delay={0.05}>
              <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                {/* visual panel */}
                <div className={cn("relative", flipped && "md:order-2")}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border">
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br",
                        step.gradient,
                      )}
                    />
                    <div className="absolute inset-0 bg-dotgrid opacity-30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex size-24 items-center justify-center rounded-3xl border border-white/15 bg-background/25 backdrop-blur">
                        <step.icon className="size-10 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-5 left-5 rounded-full border border-white/15 bg-background/40 px-3.5 py-1.5 font-lora text-xs font-semibold text-white backdrop-blur">
                      {step.aside}
                    </div>
                  </div>
                </div>

                {/* text */}
                <div className={cn(flipped && "md:order-1")}>
                  <span className="accent-serif block text-6xl leading-none text-gradient-primary sm:text-7xl">
                    {step.n}
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-md font-lora text-base font-medium leading-relaxed text-foreground/80 text-pretty">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
