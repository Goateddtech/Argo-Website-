import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ArgoLogo } from "@/components/logo";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <ArgoLogo />
            <p className="mt-5 font-lora text-sm leading-relaxed text-muted-foreground">
              We turn your expertise into authority — in person, at scale.
              One shoot becomes months of content across every platform that
              matters.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Navigate
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-foreground/80 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={siteConfig.ctaHref}
                    className="text-foreground/80 transition-colors hover:text-primary"
                  >
                    {siteConfig.cta}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Connect
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-foreground/80 transition-colors hover:text-primary"
                  >
                    Instagram <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@argogrowth.com"
                    className="text-foreground/80 transition-colors hover:text-primary"
                  >
                    hello@argogrowth.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {2026} Argo Growth. Built to compound.</p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-primary" />
            Documenting the journey, in public.
          </p>
        </div>
      </div>
    </footer>
  );
}
