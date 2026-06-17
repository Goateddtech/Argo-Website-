import { Section } from "@/components/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const beats = [
  {
    step: "01",
    title: "You built something real.",
    body: "Years of operating experience. A track record people would kill for. The substance is not in question.",
  },
  {
    step: "02",
    title: "But online, you're invisible.",
    body: "No feed presence. No body of work. When people search your name, there's nothing that does you justice.",
  },
  {
    step: "03",
    title: "So someone lesser wins the room.",
    body: "Less experienced, louder online — they get the inbound, the speaking slots, the trust that should be yours.",
  },
];

export function Problem() {
  return (
    <Section>
      <div className="max-w-2xl">
        <Reveal>
          <Eyebrow>The gap</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            The gap is{" "}
            <span className="accent-serif font-normal text-foreground">
              costing you.
            </span>
          </h2>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {beats.map((beat, i) => (
          <Reveal key={beat.step} delay={i * 0.08}>
            <SpotlightCard className="relative h-full rounded-2xl border border-border bg-card p-7">
              <span className="accent-serif text-2xl text-gradient-primary">
                {beat.step}
              </span>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                {beat.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {beat.body}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/[0.04] p-7 sm:p-9">
          <p className="text-lg font-medium leading-relaxed text-foreground text-pretty sm:text-2xl">
            It&apos;s not a credibility problem. It&apos;s a{" "}
            <span className="text-primary">positioning problem</span> — and
            positioning is exactly what we fix.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
