import { TrendingUp, Quote } from "lucide-react";

import { cn } from "@/lib/utils";

type Proof = {
  handle: string;
  role: string;
  metric: string;
  gradient: string;
};

const rowA: Proof[] = [
  { handle: "@founder.os", role: "B2B SaaS Founder", metric: "0 → 42k in 5 mo", gradient: "from-emerald-500/40 via-teal-500/15 to-transparent" },
  { handle: "@the.operator", role: "COO, Series B", metric: "3.1M views / qtr", gradient: "from-violet-500/40 via-fuchsia-500/15 to-transparent" },
  { handle: "@capital.notes", role: "Early-stage Investor", metric: "+128% reach", gradient: "from-sky-500/40 via-blue-500/15 to-transparent" },
  { handle: "@growth.ledger", role: "Fintech CEO", metric: "740k impressions", gradient: "from-amber-500/40 via-orange-500/15 to-transparent" },
  { handle: "@product.mind", role: "Head of Product", metric: "5x profile views", gradient: "from-rose-500/40 via-pink-500/15 to-transparent" },
];

const rowB: Proof[] = [
  { handle: "@build.in.public", role: "Solo Founder", metric: "12 inbound deals", gradient: "from-primary/40 via-emerald-500/15 to-transparent" },
  { handle: "@scale.daily", role: "Agency Owner", metric: "0 → 28k followers", gradient: "from-cyan-500/40 via-sky-500/15 to-transparent" },
  { handle: "@deeptech.dispatch", role: "Hardware Founder", metric: "2.4M reach / mo", gradient: "from-indigo-500/40 via-violet-500/15 to-transparent" },
  { handle: "@the.quiet.cfo", role: "CFO, Scale-up", metric: "9 podcast invites", gradient: "from-teal-500/40 via-emerald-500/15 to-transparent" },
  { handle: "@operator.notes", role: "VP Operations", metric: "+212% engagement", gradient: "from-fuchsia-500/40 via-purple-500/15 to-transparent" },
];

function ProofCard({ p }: { p: Proof }) {
  return (
    <article className="relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl border border-border bg-card sm:h-48 sm:w-80">
      <div className={cn("absolute inset-0 bg-gradient-to-br", p.gradient)} />
      <div className="absolute inset-0 bg-dotgrid opacity-30" />
      <Quote className="absolute right-4 top-4 size-7 text-foreground/15" />

      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-full border border-border bg-background/60 text-sm font-semibold text-foreground backdrop-blur">
            {p.handle.replace(/[@.]/g, "").slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="font-lora text-sm font-semibold text-foreground">
              {p.handle}
            </p>
            <p className="text-xs text-muted-foreground">{p.role}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
          <TrendingUp className="size-4" />
          {p.metric}
        </div>
      </div>
    </article>
  );
}

function Row({
  items,
  reverse,
}: {
  items: Proof[];
  reverse?: boolean;
}) {
  return (
    <div className="mask-fade-x flex overflow-hidden">
      <div
        className={cn(
          "flex shrink-0 animate-marquee gap-4 pr-4",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {items.map((p) => (
          <ProofCard key={p.handle} p={p} />
        ))}
      </div>
      <div
        className={cn(
          "flex shrink-0 animate-marquee gap-4 pr-4",
          reverse && "[animation-direction:reverse]",
        )}
        aria-hidden="true"
      >
        {items.map((p) => (
          <ProofCard key={p.handle} p={p} />
        ))}
      </div>
    </div>
  );
}

export function SocialProof() {
  return (
    <section className="border-y border-border py-20 sm:py-24">
      <div className="mx-auto mb-12 max-w-3xl px-5 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Trusted by people who{" "}
          <span className="accent-serif text-gradient-primary">
            compound in public
          </span>
        </h2>
        <p className="mt-4 font-lora text-lg font-medium text-foreground/85 text-pretty">
          Founders, operators and investors who turned a single shoot into a
          brand that keeps earning attention.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </div>
    </section>
  );
}
