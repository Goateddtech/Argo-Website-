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
            <span className="accent-serif font-normal text-foreground">
              across Platforms
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-12 w-fit">
            {/* glow */}
            <div className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle,rgba(56,132,255,0.28),rgba(47,208,114,0.12)_45%,transparent_70%)] blur-xl" />
            {/* glass pill */}
            <div className="border-gradient relative flex items-center gap-3 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl sm:gap-5 sm:p-5">
              <InstagramTile />
              <LinkedInTile />
              <YouTubeTile />
              <XTile />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mx-auto mt-12 max-w-2xl text-xl leading-relaxed text-pretty text-muted-foreground sm:text-2xl">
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
