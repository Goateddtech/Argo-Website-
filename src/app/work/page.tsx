import type { Metadata } from "next";
import { Play, ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { CTASection } from "@/components/sections/cta";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected personal-brand engines we've produced for founders, operators and investors.",
};

const stats = [
  { value: "60+", label: "Shoot days on location" },
  { value: "4.2M", label: "Avg. monthly views generated" },
  { value: "1 day", label: "Of filming → months of content" },
  { value: "100%", label: "Done-for-you, end to end" },
];

const cases = [
  {
    client: "B2B SaaS Founder",
    handle: "@founder.os",
    summary:
      "Launched from a standing start to a 42k-strong LinkedIn audience in five months — and a pipeline of inbound demos.",
    result: "0 → 42k followers",
    deliverables: ["1 shoot day", "8 long-form", "60+ clips", "12 carousels"],
    gradient: "from-emerald-500/30 via-teal-500/10 to-transparent",
  },
  {
    client: "Series B COO",
    handle: "@the.operator",
    summary:
      "Turned an operator with zero presence into a recognised voice on scaling — now booked for podcasts and panels monthly.",
    result: "3.1M views / quarter",
    deliverables: ["Quarterly shoots", "Talking-head series", "Shorts", "Threads"],
    gradient: "from-violet-500/30 via-fuchsia-500/10 to-transparent",
  },
  {
    client: "Early-stage Investor",
    handle: "@capital.notes",
    summary:
      "Built a thesis-in-public engine that founders now reference before the first meeting — better deal flow, warmer rooms.",
    result: "+128% reach",
    deliverables: ["Founder interviews", "Memo carousels", "Reels", "Newsletter"],
    gradient: "from-sky-500/30 via-blue-500/10 to-transparent",
  },
  {
    client: "Fintech CEO",
    handle: "@growth.ledger",
    summary:
      "Repositioned a quiet expert as the category's clearest explainer — 740k impressions and a waitlist of partnership inbound.",
    result: "740k impressions",
    deliverables: ["Keynote capture", "Explainer clips", "Carousels", "X threads"],
    gradient: "from-amber-500/30 via-orange-500/10 to-transparent",
  },
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="The work"
        title={
          <>
            Authority,{" "}
            <span className="accent-serif font-normal text-gradient-primary">
              produced.
            </span>
          </>
        }
        subtitle="A look at the content engines we've built for founders, operators and investors. One shoot, distributed everywhere, measured in outcomes."
      />

      {/* stat band */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-border sm:grid-cols-4 sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-5 py-8 sm:px-6 sm:py-10">
              <p className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-2 font-lora text-xs font-medium leading-relaxed text-muted-foreground sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((c, i) => (
            <Reveal key={c.handle} delay={(i % 2) * 0.08}>
              <SpotlightCard
                as="article"
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[0_1px_3px_rgba(16,18,22,0.05)] transition-colors hover:border-foreground/15"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br",
                      c.gradient,
                    )}
                  />
                  <div className="absolute inset-0 bg-dotgrid opacity-40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex size-14 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                      <Play className="size-5 translate-x-px fill-white text-white" />
                    </div>
                  </div>
                  <div className="absolute left-4 top-4 rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary backdrop-blur">
                    {c.result}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {c.client}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {c.handle}
                    </span>
                  </div>
                  <p className="mt-3 font-lora text-sm leading-relaxed text-muted-foreground">
                    {c.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground/80"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
            New case studies shipped as our clients compound.
            <a
              href="https://instagram.com/argogrowth"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline"
            >
              Follow along <ArrowUpRight className="size-3.5" />
            </a>
          </p>
        </Reveal>
      </Section>

      <CTASection />
    </>
  );
}
