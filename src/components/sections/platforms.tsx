import { Reveal } from "@/components/ui/reveal";
import {
  InstagramTile,
  LinkedInTile,
  YouTubeTile,
  XTile,
} from "@/components/brand-icons";

export function Platforms() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-6">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            We drive Growth{" "}
            <span className="accent-serif text-gradient-primary">
              across Platforms
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-12 w-fit">
            {/* soft green glow */}
            <div className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle,rgba(53,196,123,0.22),rgba(21,146,79,0.08)_45%,transparent_70%)] blur-xl" />
            {/* pill */}
            <div className="border-gradient relative flex items-center gap-3 rounded-[1.75rem] border border-border bg-card p-4 shadow-[0_18px_50px_-28px_rgba(16,18,22,0.4)] sm:gap-5 sm:p-5">
              <InstagramTile />
              <LinkedInTile />
              <YouTubeTile />
              <XTile />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mx-auto mt-12 max-w-2xl font-lora text-xl font-medium leading-relaxed text-pretty text-foreground/70 sm:text-2xl">
            Our one of a kind process takes{" "}
            <span className="text-foreground">
              4 hours of your monthly time,
            </span>{" "}
            and{" "}
            <span className="text-foreground">
              doesn&apos;t require you to read any scripts.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
