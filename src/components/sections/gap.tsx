"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export function Gap() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // black -> white: a white disc grows out of the vortex and floods the frame
  const whiteScale = useTransform(scrollYProgress, [0.18, 0.78], [0, 22]);
  // the literal gap between the two lines closes as Argo "closes the gap"
  const gapH = useTransform(scrollYProgress, [0.15, 0.72], [190, 6]);
  // text stays readable by crossfading light -> dark as the bg flips
  const inkColor = useTransform(
    scrollYProgress,
    [0.46, 0.64],
    ["#f4f5f7", "#0a0b0d"],
  );
  const vortexOpacity = useTransform(
    scrollYProgress,
    [0.08, 0.32, 0.74],
    [0, 1, 0],
  );
  const resolveOpacity = useTransform(scrollYProgress, [0.74, 0.9], [0, 1]);

  if (reduce) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-white px-5 text-center text-[#0a0b0d]">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#1a8f4f]">
          The Gap
        </p>
        <h2 className="mt-6 font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
          Quietly excellent.
        </h2>
        <h2 className="mt-3 font-sans text-4xl font-semibold tracking-tight sm:text-6xl">
          Impossible to ignore.
        </h2>
        <p className="mt-8 max-w-md text-lg text-[#0a0b0d]/70">
          Being great isn&apos;t enough if the right people never see it. Argo
          closes the distance between what you know and how known you are.
        </p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-black">
        {/* growing white flood */}
        <motion.div
          style={{ scale: whiteScale }}
          className="absolute left-1/2 top-1/2 h-[36vmax] w-[36vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        />

        {/* swirling vortex sitting in the seam */}
        <motion.div
          style={{ opacity: vortexOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2"
          aria-hidden
        >
          <div className="absolute inset-0 rounded-full opacity-80 blur-2xl [animation:vortex-spin_8s_linear_infinite] [background:conic-gradient(from_0deg,transparent_0%,rgba(47,208,114,0.55)_12%,transparent_30%,rgba(255,255,255,0.45)_52%,transparent_66%,rgba(47,208,114,0.4)_84%,transparent_100%)]" />
          <div className="absolute inset-[18%] rounded-full opacity-70 blur-xl [animation:vortex-spin_5s_linear_infinite_reverse] [background:conic-gradient(from_120deg,transparent,rgba(255,255,255,0.5),transparent_40%,rgba(47,208,114,0.5),transparent_80%)]" />
        </motion.div>

        {/* content */}
        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-5 text-center">
          <motion.span
            style={{ color: inkColor }}
            className="text-sm font-semibold uppercase tracking-[0.34em]"
          >
            The Gap
          </motion.span>

          <motion.h2
            style={{ color: inkColor }}
            className="mt-6 font-sans text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl"
          >
            Quietly{" "}
            <span className="accent-serif font-normal">excellent.</span>
          </motion.h2>

          {/* the literal, closing gap */}
          <motion.div
            style={{ height: gapH }}
            className="relative my-1 w-full max-w-md"
            aria-hidden
          >
            <div className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#2fd072]/70 to-transparent shadow-[0_0_24px_2px_rgba(47,208,114,0.45)]" />
          </motion.div>

          <motion.h2
            style={{ color: inkColor }}
            className="font-sans text-4xl font-semibold leading-[1.02] tracking-tight sm:text-6xl"
          >
            Impossible to{" "}
            <span className="accent-serif font-normal">ignore.</span>
          </motion.h2>

          <motion.p
            style={{ opacity: resolveOpacity }}
            className="mt-10 max-w-md text-lg leading-relaxed text-[#0a0b0d]/70 text-pretty"
          >
            Being great isn&apos;t enough if the right people never see it. Argo
            closes the distance between what you know and how known you are.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
