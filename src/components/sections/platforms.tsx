import { Reveal } from "@/components/ui/reveal";
import {
  InstagramTile,
  LinkedInTile,
  YouTubeTile,
  XTile,
} from "@/components/brand-icons";

export function Platforms() {
  return (
    <section className="relative overflow-hidden bg-[#050506] py-24 sm:py-32">
      {/* darker backdrop with a faint green undertone */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_30%,rgba(47,208,114,0.06),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl px-5 text-center sm:px-6">
        <Reveal>
          <h2 className="font-sans text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            We drive growth{" "}
            <span className="accent-serif font-normal text-accent-green">
              across platforms
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-14 w-fit">
            {/* soft blurred green glow */}
            <div className="pointer-events-none absolute -inset-10 rounded-[2.5rem] bg-[radial-gradient(circle,rgba(47,208,114,0.14),transparent_65%)] blur-2xl" />
            {/* glass pill */}
            <div className="glass refract relative flex items-center gap-3 rounded-[1.75rem] p-4 sm:gap-5 sm:p-5">
              <InstagramTile />
              <LinkedInTile />
              <YouTubeTile />
              <XTile />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mx-auto mt-14 max-w-2xl text-xl font-medium leading-relaxed text-pretty text-foreground/70 sm:text-2xl">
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
