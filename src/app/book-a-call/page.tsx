import type { Metadata } from "next";
import { Clock, MapPin, Sparkles } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/section";
import { Reveal } from "@/components/ui/reveal";
import { BookingForm } from "@/components/booking-form";

export const metadata: Metadata = {
  title: "Book a Call",
  description:
    "Book a 30-minute call with Argo Growth. We'll map your content engine, pick a shoot date, and start turning your expertise into authority.",
};

const expect = [
  {
    icon: Clock,
    title: "30 focused minutes",
    body: "No pitch theatre. We diagnose where your positioning is leaking and what to fix first.",
  },
  {
    icon: MapPin,
    title: "A shoot plan for your city",
    body: "If it's a fit, we'll outline how an in-person shoot would work around your calendar.",
  },
  {
    icon: Sparkles,
    title: "A plan either way",
    body: "Whether or not we work together, you'll leave with a clear next step for your brand.",
  },
];

export default function BookACallPage() {
  return (
    <>
      <PageHero
        eyebrow="Book a call"
        title={
          <>
            Let&apos;s build the engine.{" "}
            <span className="accent-serif font-normal text-gradient-primary">
              Starting with one call.
            </span>
          </>
        }
        subtitle="Tell us where you are now. We'll map the content engine, talk shoot dates, and show you exactly how authority gets built."
      />

      <Section>
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
          <Reveal>
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                What to expect
              </h2>
              <div className="mt-8 space-y-6">
                {expect.map((e) => (
                  <div key={e.title} className="flex gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-foreground">
                      <e.icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {e.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {e.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-border bg-card p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Prefer DMs?{" "}
                  <a
                    href="https://instagram.com/argogrowth"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-primary hover:underline"
                  >
                    DM &ldquo;Argo&rdquo; on Instagram
                  </a>{" "}
                  and we&apos;ll take it from there.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <BookingForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
