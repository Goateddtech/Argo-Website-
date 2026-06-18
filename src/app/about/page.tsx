import type { Metadata } from "next";
import { Plane, Layers, Eye, HeartHandshake } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Argo Growth is a personal branding studio that flies to you and produces. We believe the most credible person in the room should also be the most visible one online.",
};

const values = [
  {
    icon: Plane,
    title: "We show up in person",
    body: "Real production beats a content calendar. We fly to you, run the shoot, and own the quality — because the medium is the proof.",
  },
  {
    icon: Layers,
    title: "We build engines, not posts",
    body: "One session becomes months of content across every platform. We optimise for compounding, not for a single viral moment.",
  },
  {
    icon: Eye,
    title: "Substance over vanity",
    body: "We turn real expertise into real authority. Followers are a byproduct of trust, pipeline and reputation — not the goal.",
  },
  {
    icon: HeartHandshake,
    title: "Done-for-you, genuinely",
    body: "Strategy, production, editing, distribution — handled. Your only job is to show up and be the expert you already are.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Argo"
        title={
          <>
            The expert in the room should be{" "}
            <span className="accent-serif font-normal text-gradient-primary">
              the name online.
            </span>
          </>
        }
        subtitle="Argo Growth is a personal branding studio for founders, operators, executives and investors. We exist to close the gap between how good you are and how known you are."
      />

      <Section>
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <Reveal>
            <div className="space-y-6 font-lora text-lg font-medium leading-relaxed text-foreground/80 text-pretty">
              <p>
                Most personal branding is a slide deck and a content calendar
                handed to a busy person who never had time to film themselves.
                It fails for the same reason every time: the hardest part
                isn&apos;t knowing what to say. It&apos;s the production.
              </p>
              <p>
                So we built Argo around the part everyone else skips. We
                physically fly to you, produce a full day of content in your
                city, then edit, package and distribute it across LinkedIn,
                Instagram, YouTube and X. One shoot. Months of authority.
              </p>
              <p>
                The result is a personal brand that looks like the calibre of
                your work — and a body of content that keeps earning attention,
                trust and inbound long after the camera is packed away.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-border bg-card p-8">
              <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-foreground text-balance">
                &ldquo;We document our clients&apos; and team&apos;s journey
                building personal brands that compound.&rdquo;
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
                <div>
                  <p className="font-display text-2xl font-semibold text-foreground">
                    In-person
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Production model
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-foreground">
                    4
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Core platforms
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-foreground">
                    1 day
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Of your time
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <Eyebrow>What we believe</Eyebrow>
          <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            The principles behind every shoot.
          </h2>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={(i % 2) * 0.07}>
              <SpotlightCard className="flex h-full gap-5 rounded-2xl border border-border bg-card p-7">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-foreground">
                  <v.icon className="size-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.body}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
