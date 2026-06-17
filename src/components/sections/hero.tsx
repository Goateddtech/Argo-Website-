import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ContentShowcase } from "@/components/content-showcase";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 sm:pt-48">
      {/* deep, Raycast-style ambient backdrop */}
      <div className="raycast-aurora pointer-events-none absolute inset-x-0 top-0 h-[760px] opacity-90" />
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(75%_55%_at_50%_0%,#000_25%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-[radial-gradient(60%_50%_at_50%_-10%,transparent_40%,rgba(6,7,10,0.6))]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-7xl lg:text-[5.5rem]">
              <span className="text-gradient">Become the </span>
              <span className="text-gradient-primary">obvious choice</span>
              <br className="hidden sm:block" />{" "}
              <span className="text-gradient">in your </span>
              <span className="accent-serif text-gradient-primary">
                industry.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              You&apos;ve done the work. Now the rooms that matter should already
              know your name. Argo turns your expertise into authority —
              produced in person, distributed everywhere.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href={siteConfig.ctaHref}>
                  {siteConfig.cta}
                  <ArrowRight />
                </Link>
              </Button>
              <Link
                href="/work"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                See the work →
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.24}>
          <div className="relative mt-16 sm:mt-20">
            <ContentShowcase />
            <p className="mt-6 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground">
              One shoot · every platform · months of content
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
