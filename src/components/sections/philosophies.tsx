import { Section } from "@/components/section";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const philosophies = [
  {
    n: "01",
    title: "First Principles",
    body: "We chase audiences, not algorithms. Algorithms are just how people behave, and first principles decode that.",
  },
  {
    n: "02",
    title: "The Medium is the Proof",
    body: "We fly to you and produce in person. Broadcast-grade work is the clearest signal of authority you can send.",
  },
  {
    n: "03",
    title: "Compounding over Viral",
    body: "One shoot becomes months of content, so trust and inbound keep compounding long after the camera leaves.",
  },
];

export function Philosophies() {
  return (
    <Section className="relative overflow-hidden border-t border-border">
      <div className="raycast-aurora pointer-events-none absolute inset-x-0 top-0 h-56 opacity-50" />

      <div className="relative text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Our Core{" "}
            <span className="accent-serif text-gradient-primary">
              Philosophies
            </span>
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-12 grid gap-4 md:grid-cols-3">
        {philosophies.map((p, i) => (
          <Reveal key={p.n} delay={i * 0.08}>
            <SpotlightCard className="group h-full rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary/30">
              <div className="flex items-baseline gap-3">
                <span className="font-lora text-base font-bold text-primary">
                  {p.n}
                </span>
                <span className="h-px flex-1 bg-border transition-colors group-hover:bg-primary/40" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 font-lora text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
