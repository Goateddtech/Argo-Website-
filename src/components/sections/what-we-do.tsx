import { Compass, Clapperboard, Scissors, Send } from "lucide-react";

import { Section } from "@/components/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const platforms = ["LinkedIn", "Instagram", "YouTube", "X"];

const capabilities = [
  {
    icon: Compass,
    word: "Strategy",
    body: "Positioning, narrative and a content engine mapped to your goals.",
  },
  {
    icon: Clapperboard,
    word: "Production",
    body: "A full in-person shoot — multi-format, broadcast-grade, done in a day.",
  },
  {
    icon: Scissors,
    word: "Editing",
    body: "Long-form, clips, carousels and hooks cut for each platform.",
  },
  {
    icon: Send,
    word: "Distribution",
    body: "Packaged, scheduled and shipped so it actually reaches people.",
  },
];

export function WhatWeDo() {
  return (
    <Section className="border-t border-border">
      <div className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal>
            <Eyebrow>What we do</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              We turn your expertise
              <br className="hidden sm:block" /> into{" "}
              <span className="accent-serif text-gradient-primary">
                authority.
              </span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {platforms.map((p) => (
              <span
                key={p}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground/90"
              >
                {p}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((cap, i) => (
          <Reveal key={cap.word} delay={i * 0.07}>
            <SpotlightCard className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-white/15">
              <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-secondary text-primary">
                <cap.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-foreground">
                {cap.word}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {cap.body}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
