import { Play } from "lucide-react";

import { cn } from "@/lib/utils";

type Reel = {
  tag: string;
  caption: string;
  gradient: string;
  duration: string;
};

const reels: Reel[] = [
  {
    tag: "YouTube",
    caption: "The founder's keynote",
    gradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
    duration: "14:22",
  },
  {
    tag: "Reels",
    caption: "Hook · 0–3s retention",
    gradient: "from-violet-500/25 via-fuchsia-500/10 to-transparent",
    duration: "0:38",
  },
  {
    tag: "LinkedIn",
    caption: "Carousel · 9 slides",
    gradient: "from-sky-500/25 via-blue-500/10 to-transparent",
    duration: "—",
  },
  {
    tag: "Shorts",
    caption: "Contrarian take",
    gradient: "from-amber-500/25 via-orange-500/10 to-transparent",
    duration: "0:51",
  },
  {
    tag: "X / Twitter",
    caption: "Thread teardown",
    gradient: "from-primary/25 via-emerald-500/10 to-transparent",
    duration: "—",
  },
];

export function ContentShowcase({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="mask-fade-x flex gap-4 overflow-hidden pb-2">
        {reels.map((reel, i) => (
          <div
            key={reel.caption}
            className={cn(
              "group relative aspect-[9/16] w-40 shrink-0 overflow-hidden rounded-2xl border border-border bg-card sm:w-44",
              i % 2 === 1 && "mt-6",
            )}
          >
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-b opacity-90",
                reel.gradient,
              )}
            />
            <div className="absolute inset-0 bg-dotgrid opacity-40" />

            <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-white/80 backdrop-blur">
              {reel.tag}
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                <Play className="size-4 translate-x-px fill-white text-white" />
              </div>
            </div>

            <div className="absolute inset-x-3 bottom-3">
              <p className="text-[13px] font-medium leading-tight text-white">
                {reel.caption}
              </p>
              <p className="mt-1 text-[11px] text-white/60">{reel.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
