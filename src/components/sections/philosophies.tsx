import { Section } from "@/components/section";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const philosophies = [
  {
    n: "#1",
    title: "First Principles",
    body: [
      "We don't believe personal branding is about chasing algorithms — it's about audiences.",
      "Replace the word algorithm with the word audience. Algorithms are just a consequence of how people behave, and first-principles thinking is how we decode that.",
    ],
  },
  {
    n: "#2",
    title: "The Medium is the Proof",
    body: [
      "Anyone can hand you a content calendar. Almost no one will fly to your city and actually produce.",
      "We show up in person and shoot, because broadcast-grade production is the clearest signal of authority you can send — it looks like the calibre of your work.",
    ],
  },
  {
    n: "#3",
    title: "Compounding over Viral",
    body: [
      "One viral post is a lottery ticket. A body of work is an asset.",
      "We turn a single shoot into months of content across every platform, so trust, reputation and inbound compound — long after the camera is packed away.",
    ],
  },
];

export function Philosophies() {
  return (
    <Section className="relative overflow-hidden border-t border-border">
      <div className="raycast-aurora pointer-events-none absolute inset-x-0 top-0 h-64 opacity-50" />

      <div className="relative text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Our Core{" "}
            <span className="accent-serif font-normal text-foreground">
              Philosophies
            </span>
          </h2>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-16 max-w-3xl space-y-6 sm:mt-24 sm:space-y-10">
        {philosophies.map((p, i) => (
          <Reveal key={p.n} delay={(i % 2) * 0.05}>
            <SpotlightCard
              className={`rounded-3xl border border-white/5 bg-white/[0.015] p-7 sm:p-10 ${
                i % 2 === 1 ? "md:ml-auto md:max-w-2xl" : "md:max-w-2xl"
              }`}
            >
              <span className="accent-serif block bg-gradient-to-b from-[#6cf3a3] to-primary bg-clip-text text-6xl leading-none text-transparent sm:text-8xl">
                {p.n}
              </span>
              <h3 className="accent-serif mt-4 text-2xl text-foreground sm:text-3xl">
                {p.title}
              </h3>
              <div className="mt-4 space-y-3">
                {p.body.map((line, j) => (
                  <p
                    key={j}
                    className="text-[15px] leading-relaxed text-muted-foreground sm:text-base"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
