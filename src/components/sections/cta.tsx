import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ArgoMark } from "@/components/logo";
import { siteConfig } from "@/lib/site";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* ease the white -> dark handoff coming out of "The Gap" */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/90 to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="glass refract relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 sm:py-24">
            <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000,transparent)]" />
            <div className="glow-primary pointer-events-none absolute inset-x-0 top-0 h-full" />

            <div className="relative mx-auto max-w-2xl">
              <ArgoMark className="mx-auto h-12 w-12 text-foreground" />
              <h2 className="mt-8 font-sans text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
                Your authority should already be{" "}
                <span className="accent-serif font-normal text-accent-green">
                  working.
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-lg font-medium leading-relaxed text-foreground/75 text-pretty">
                One call. We&apos;ll map the engine, pick a shoot date, and start
                turning your expertise into a brand that compounds.
              </p>
              <div className="mt-9 flex justify-center">
                <Button asChild size="lg">
                  <Link href={siteConfig.ctaHref}>
                    {siteConfig.cta}
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                No pressure. 30 minutes. You&apos;ll leave with a plan either
                way.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
