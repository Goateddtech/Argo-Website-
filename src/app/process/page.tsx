import type { Metadata } from "next";
import { Compass, CalendarCheck, Video, Scissors, Send, BarChart3 } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { CTASection } from "@/components/sections/cta";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Argo turns a single in-person shoot into a content engine — strategy, production, editing and distribution, done for you.",
};

const phases = [
  {
    icon: Compass,
    phase: "Phase 01",
    title: "Strategy & positioning",
    body: "We map your narrative, audience and goals, then design a content engine and a shot list built around the way you actually think.",
    meta: "Week 1 · Remote",
  },
  {
    icon: CalendarCheck,
    phase: "Phase 02",
    title: "Pre-production",
    body: "We lock a date, scout a location in your city, script hooks and prep talking points so you walk in ready, not nervous.",
    meta: "Week 1–2 · Remote",
  },
  {
    icon: Video,
    phase: "Phase 03",
    title: "Shoot day",
    body: "Our crew flies to you for a 3–4 hour, multi-format shoot — long-form, talking-head, b-roll and vertical clips in a single session.",
    meta: "1 day · On location",
  },
  {
    icon: Scissors,
    phase: "Phase 04",
    title: "Editing & packaging",
    body: "We cut everything for each platform: long-form videos, short clips, carousels, hooks and captions — on-brand and ready to post.",
    meta: "Week 3–4 · Done for you",
  },
  {
    icon: Send,
    phase: "Phase 05",
    title: "Distribution",
    body: "We schedule and ship across LinkedIn, Instagram, YouTube and X so your content actually reaches the rooms that matter.",
    meta: "Ongoing · Done for you",
  },
  {
    icon: BarChart3,
    phase: "Phase 06",
    title: "Measure & iterate",
    body: "We track what lands, double down on the winners, and refine the engine each cycle so the brand compounds month over month.",
    meta: "Ongoing · Reporting",
  },
];

const faqs = [
  {
    q: "Do I really not have to travel?",
    a: "Correct. We come to your city and handle location, crew and equipment. You block the day in your calendar — that's the extent of your logistics.",
  },
  {
    q: "How much of my time does this take?",
    a: "Roughly 3–4 hours on shoot day, plus a couple of short strategy and prep calls beforehand. Everything after the shoot is handled by us.",
  },
  {
    q: "How long until content is live?",
    a: "First content typically goes live within a few weeks of the shoot, then rolls out continuously as we package and distribute the session.",
  },
  {
    q: "Which platforms do you cover?",
    a: "LinkedIn, Instagram, YouTube and X — formatted natively for each, from long-form video down to vertical clips and carousels.",
  },
  {
    q: "What if I'm not comfortable on camera?",
    a: "Most of our clients aren't, at first. We script, direct and coach on the day. The goal is to capture you sounding like you — just sharper.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="The process"
        title={
          <>
            One day in.{" "}
            <span className="accent-serif font-normal text-gradient-primary">
              Months of authority out.
            </span>
          </>
        }
        subtitle="A done-for-you system. You show up for one shoot; we handle strategy, production, editing and distribution end to end."
      />

      <Section>
        <div className="relative">
          {/* vertical spine */}
          <div className="absolute left-[1.45rem] top-2 bottom-2 w-px bg-gradient-to-b from-border via-border to-transparent md:left-1/2" />

          <div className="space-y-8 md:space-y-0">
            {phases.map((p, i) => (
              <Reveal key={p.phase} delay={(i % 2) * 0.05}>
                <div
                  className={`relative flex gap-6 md:grid md:grid-cols-2 md:gap-12 ${
                    i % 2 === 1 ? "md:[direction:rtl]" : ""
                  }`}
                >
                  <div
                    className={`md:[direction:ltr] ${
                      i % 2 === 1 ? "md:col-start-2" : ""
                    } md:py-8`}
                  >
                    <div className="absolute left-0 flex size-12 items-center justify-center rounded-xl border border-border bg-secondary text-foreground md:left-1/2 md:-translate-x-1/2">
                      <p.icon className="size-5" />
                    </div>
                    <div
                      className={`ml-[4.5rem] md:ml-0 ${
                        i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"
                      }`}
                    >
                      <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                        {p.phase}
                      </span>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
                        {p.title}
                      </h3>
                      <p className="mt-2 font-lora text-sm leading-relaxed text-muted-foreground">
                        {p.body}
                      </p>
                      <span className="mt-3 inline-block rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground/70">
                        {p.meta}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              The questions everyone asks.
            </h2>
            <p className="mt-4 font-lora text-sm leading-relaxed text-muted-foreground">
              Still unsure? A quick call clears it up faster than any FAQ.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
