import { Rocket, Briefcase, Trophy, LineChart, X, Check } from "lucide-react";

import { Section } from "@/components/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const personas = [
  {
    icon: Rocket,
    title: "Founders",
    body: "Building a category and tired of watching louder, lesser operators own the narrative.",
  },
  {
    icon: Briefcase,
    title: "Operators & Owners",
    body: "Running a real business who want inbound, talent and trust to come to them.",
  },
  {
    icon: Trophy,
    title: "Executives & High-Performers",
    body: "Senior leaders whose reputation offline hasn't caught up online — yet.",
  },
  {
    icon: LineChart,
    title: "Investors",
    body: "Building deal flow and a thesis in public, where the best founders find you.",
  },
];

export function WhoItsFor() {
  return (
    <Section className="border-t border-border">
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow>Who it&apos;s for</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            We work with a{" "}
            <span className="accent-serif font-normal text-foreground">
              specific kind
            </span>{" "}
            of person.
          </h2>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {personas.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.07}>
            <SpotlightCard className="group h-full rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/30">
              <div className="flex size-11 items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <p.icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-6">
            <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-destructive/15 text-destructive">
              <X className="size-4" />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">
                Chasing vanity metrics?
              </span>{" "}
              Followers for the sake of followers isn&apos;t what we do. Not us.
            </p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/[0.05] p-6">
            <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Check className="size-4" />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">
                Want leverage?
              </span>{" "}
              Authority that compounds into pipeline, talent and trust. Read on.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
