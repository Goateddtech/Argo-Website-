"use client";

import * as React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { ArgoMark } from "@/components/logo";

const ArgoLogo3D = dynamic(() => import("@/components/three/argo-logo-3d"), {
  ssr: false,
  loading: () => (
    <ArgoMark className="h-40 w-40 animate-pulse text-foreground/30" withDot={false} />
  ),
});

export function Hero() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const [mount3d, setMount3d] = React.useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // mount the heavy 3D canvas only once the user nears its phase
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (p > 0.28 && !mount3d) setMount3d(true);
  });

  // ---- Phase A: "become the obvious choice" ----
  // Visible immediately on load (mount blur-in handled on the inner h1);
  // these only drive the blur-OUT as the user scrolls away.
  const aOpacity = useTransform(scrollYProgress, [0.12, 0.22], [1, 0]);
  const aBlurN = useTransform(scrollYProgress, [0.12, 0.22], [0, 16]);
  const aY = useTransform(scrollYProgress, [0.12, 0.22], [0, -34]);
  const aBlur = useMotionTemplate`blur(${aBlurN}px)`;

  // ---- Phase B: "in your industry" ----
  const bOpacity = useTransform(scrollYProgress, [0.24, 0.3, 0.4, 0.46], [0, 1, 1, 0]);
  const bBlurN = useTransform(scrollYProgress, [0.24, 0.3, 0.4, 0.46], [16, 0, 0, 16]);
  const bY = useTransform(scrollYProgress, [0.24, 0.3, 0.4, 0.46], [34, 0, 0, -34]);
  const bBlur = useMotionTemplate`blur(${bBlurN}px)`;

  // ---- Phase C: 3D logo fades in, holds centred, then glides left ----
  // Spring-smooth the scroll signal so the reveal is buttery, not jumpy.
  // NOTE: no CSS scale on the canvas's box — scaling its parent corrupts
  // R3F's getBoundingClientRect sizing and makes the canvas pop small->big.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    mass: 0.4,
  });

  const logoOpacity = useTransform(smooth, [0.46, 0.56], [0, 1]);
  // % is relative to the 420px logo box (not the viewport) — keeps it on-screen
  const logoX = useTransform(smooth, [0.7, 1], ["0%", "-60%"]);

  const copyOpacity = useTransform(smooth, [0.78, 0.92], [0, 1]);
  const copyX = useTransform(smooth, [0.78, 0.92], [40, 0]);

  const cueOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Reduced motion / no-JS friendly static hero
  if (reduce) {
    return (
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-5 pt-24 text-center">
        <div className="raycast-aurora pointer-events-none absolute inset-x-0 top-0 h-[680px] opacity-60" />
        <h1 className="font-sans text-5xl font-semibold leading-[1.03] tracking-tight text-balance sm:text-7xl">
          Become the obvious choice
          <br /> in your{" "}
          <span className="accent-serif text-accent-green">industry</span>.
        </h1>
        <p className="mt-8 max-w-lg text-lg text-foreground/70">
          We turn your expertise into authority. Produced in person, distributed
          everywhere.
        </p>
        <div className="mt-10">
          <Button asChild size="lg">
            <Link href={siteConfig.ctaHref}>
              {siteConfig.cta}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* ambient backdrop */}
        <div className="raycast-aurora pointer-events-none absolute inset-x-0 top-0 h-[720px] opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(60%_50%_at_50%_40%,#000_10%,transparent_100%)]" />
        {/* blurred green accent glow behind the logo */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(47,208,114,0.16),transparent_62%)] blur-2xl" />

        {/* Phase A — appears immediately on load, blurs out on scroll */}
        <div className="absolute inset-0 flex items-center justify-center px-5">
          <motion.div
            style={{ opacity: aOpacity, filter: aBlur, y: aY }}
            className="max-w-4xl"
          >
            <motion.h1
              initial={{ opacity: 0, filter: "blur(16px)", y: 26 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="pb-[0.12em] text-center font-sans text-5xl font-semibold leading-[1.08] tracking-tight text-balance text-foreground sm:text-7xl lg:text-[5.5rem]"
            >
              Become the <span className="text-gradient-primary">obvious</span>{" "}
              choice
            </motion.h1>
          </motion.div>
        </div>

        {/* Phase B */}
        <div className="absolute inset-0 flex items-center justify-center px-5">
          <motion.h2
            style={{ opacity: bOpacity, filter: bBlur, y: bY }}
            className="max-w-4xl pb-[0.22em] text-center font-sans text-5xl font-semibold leading-[1.12] tracking-tight text-balance text-foreground sm:text-7xl lg:text-[5.5rem]"
          >
            in your{" "}
            <span className="accent-serif font-normal text-accent-green">
              industry
            </span>
          </motion.h2>
        </div>

        {/* Phase C — 3D logo: holds centred, then translates left. Only
            opacity + translateX on the box (translate doesn't corrupt R3F's
            getBoundingClientRect sizing, scale does) → stable 420px, no
            small/big popping. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.div
            style={{ opacity: logoOpacity, x: logoX }}
            className="h-[420px] w-[420px] max-w-[78vw]"
          >
            {mount3d ? (
              <ArgoLogo3D spinSpeed={0.6} />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <ArgoMark
                  className="h-40 w-40 text-foreground/40"
                  withDot={false}
                />
              </div>
            )}
          </motion.div>
        </div>

        {/* Phase C — final copy, reveals on the right */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 lg:justify-end lg:pr-[6vw] max-lg:items-end max-lg:pb-24">
          <motion.div
            style={{ opacity: copyOpacity, x: copyX }}
            className="pointer-events-auto max-w-sm text-left max-lg:text-center"
          >
            <p className="font-sans text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              We make you the{" "}
              <span className="accent-serif font-normal text-accent-green">
                obvious
              </span>{" "}
              choice.
            </p>
            <p className="mt-4 text-base text-foreground/65">
              Expertise into authority — produced in person, distributed
              everywhere.
            </p>
            <div className="mt-7 flex gap-3 max-lg:justify-center">
              <Button asChild size="lg">
                <Link href={siteConfig.ctaHref}>
                  {siteConfig.cta}
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden
        >
          <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border p-1.5">
            <motion.span
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-muted-foreground"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
