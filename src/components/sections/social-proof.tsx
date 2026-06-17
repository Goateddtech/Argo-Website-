import { TrendingUp } from "lucide-react";

type Proof = {
  handle: string;
  role: string;
  metric: string;
};

const proof: Proof[] = [
  { handle: "@founder.os", role: "B2B SaaS Founder", metric: "0 → 42k in 5 mo" },
  { handle: "@the.operator", role: "COO, Series B", metric: "3.1M views / qtr" },
  { handle: "@capital.notes", role: "Early-stage Investor", metric: "+128% reach" },
  { handle: "@build.in.public", role: "Solo Founder", metric: "12 inbound deals" },
  { handle: "@scale.daily", role: "Agency Owner", metric: "0 → 28k followers" },
  { handle: "@product.mind", role: "Head of Product", metric: "5x profile views" },
  { handle: "@growth.ledger", role: "Fintech CEO", metric: "740k impressions" },
];

function Row() {
  return (
    <>
      {proof.map((p) => (
        <div
          key={p.handle}
          className="flex shrink-0 items-center gap-4 rounded-2xl border border-border bg-card/60 px-5 py-4"
        >
          <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-foreground">
            {p.handle.replace(/[@.]/g, "").slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground">{p.handle}</p>
            <p className="text-xs text-muted-foreground">{p.role}</p>
          </div>
          <div className="ml-2 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            <TrendingUp className="size-3.5" />
            {p.metric}
          </div>
        </div>
      ))}
    </>
  );
}

export function SocialProof() {
  return (
    <section className="border-y border-border bg-background py-10">
      <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        Trusted by founders, operators &amp; investors who compound in public
      </p>
      <div className="mask-fade-x relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-stretch gap-4 pr-4">
          <Row />
        </div>
        <div
          className="flex shrink-0 animate-marquee items-stretch gap-4 pr-4"
          aria-hidden="true"
        >
          <Row />
        </div>
      </div>
    </section>
  );
}
