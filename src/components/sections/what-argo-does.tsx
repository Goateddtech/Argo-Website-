import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Drop real reel media into /public/reels/ as reel-1.jpg … reel-3.jpg
 * (or .png). If a file is missing the gradient frame shows through cleanly.
 */
const reels = [
  {
    src: "/reels/reel-1.jpg",
    caption: "Within 20 days, fully booked.",
    gradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
  },
  {
    src: "/reels/reel-2.jpg",
    caption: "Watch us blur out confidential info for a client.",
    gradient: "from-sky-500/25 via-indigo-500/10 to-transparent",
  },
  {
    src: "/reels/reel-3.jpg",
    caption: "24 y/o legacy owner on why he makes content.",
    gradient: "from-violet-500/25 via-fuchsia-500/10 to-transparent",
  },
];

const pointers = [
  {
    n: "01",
    title: "We come to you and produce in person",
    body: "Broadcast-grade shoots, no scripts to memorise. About four hours of your month — we handle the rest.",
  },
  {
    n: "02",
    title: "One shoot becomes months of content",
    body: "Edited and distributed across Instagram, LinkedIn, YouTube and X — built to keep working long after we leave.",
  },
  {
    n: "03",
    title: "You become the obvious choice",
    body: "Positioning rooted in first principles, not algorithms — so trust and inbound compound over time.",
  },
];

function ReelCard({
  src,
  caption,
  gradient,
  className,
}: {
  src: string;
  caption: string;
  gradient: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-white/10 glass",
        className,
      )}
    >
      {/* colour wash (shows through if no media present) */}
      <div className={cn("absolute inset-0 bg-gradient-to-b", gradient)} />
      <div className="absolute inset-0 bg-dotgrid opacity-20" />
      {/* media via background-image — if the file is absent the wash shows */}
      <div
        role="img"
        aria-label={caption}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${src})` }}
      />
      {/* play affordance */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex size-14 items-center justify-center rounded-full border border-white/30 bg-black/25 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-0.5 size-6 fill-white/90">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
        <p className="text-sm font-medium text-white/90">{caption}</p>
      </div>
    </div>
  );
}

export function WhatArgoDoes() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-20">
        {/* left — pointers */}
        <div>
          <Reveal>
            <h2 className="font-sans text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              What Argo{" "}
              <span className="accent-serif font-normal text-accent-green">
                actually
              </span>{" "}
              does
            </h2>
          </Reveal>

          <div className="mt-10 flex flex-col gap-8">
            {pointers.map((p, i) => (
              <Reveal key={p.n} delay={0.06 * i}>
                <div className="flex gap-5">
                  <span className="font-sans text-sm font-semibold text-accent-green/90">
                    {p.n}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground text-pretty">
                      {p.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* right — reel stack */}
        <Reveal delay={0.1}>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <ReelCard {...reels[0]} className="translate-y-6" />
            <ReelCard {...reels[1]} className="-translate-y-2" />
            <ReelCard {...reels[2]} className="translate-y-6" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
