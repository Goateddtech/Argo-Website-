"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.14, delayChildren: 0.1 },
    },
  };

  const item: Variants = {
    hidden: {
      opacity: 0,
      y: reduce ? 0 : 24,
      filter: reduce ? "blur(0px)" : "blur(12px)",
    },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, ease: EASE },
    },
  };

  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden pt-24">
      {/* ambient backdrop — restrained for a formal feel */}
      <div className="raycast-aurora pointer-events-none absolute inset-x-0 top-0 h-[680px] opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(65%_55%_at_50%_35%,#000_10%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-4xl px-5 text-center sm:px-6"
      >
        <motion.div
          variants={item}
          className="mb-8 flex items-center justify-center gap-3.5"
        >
          <span className="h-px w-8 bg-primary/50" />
          <span className="font-lora text-sm font-bold uppercase tracking-[0.34em] text-foreground sm:text-base">
            Personal Branding Studio
          </span>
          <span className="h-px w-8 bg-primary/50" />
        </motion.div>

        <motion.h1
          variants={item}
          className="font-serif text-5xl font-medium leading-[1.04] tracking-tight text-balance text-foreground sm:text-7xl lg:text-[5.75rem]"
        >
          Become the obvious choice
          <br className="hidden sm:block" />{" "}
          in your <span className="italic text-gradient-primary">industry</span>.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-8 max-w-lg font-lora text-lg font-medium leading-relaxed text-foreground/85 text-pretty"
        >
          We turn your expertise into authority. Produced in person,
          distributed everywhere.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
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
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border p-1.5">
          <motion.span
            animate={reduce ? {} : { y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-muted-foreground"
          />
        </div>
      </motion.div>
    </section>
  );
}
