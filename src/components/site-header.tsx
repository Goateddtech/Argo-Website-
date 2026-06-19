"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { navLinks, siteConfig } from "@/lib/site";
import { ArgoLogo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock body scroll when the mobile drawer is open
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4">
      <div
        className={cn(
          "animate-header-in glass-nav relative flex w-full items-center justify-between rounded-full transition-all duration-700 ease-out",
          scrolled
            ? "h-14 max-w-5xl pl-5 pr-3 shadow-[0_22px_50px_-22px_rgba(0,0,0,0.85)]"
            : "h-[4.75rem] max-w-6xl pl-7 pr-4",
        )}
      >
        {/* top specular edge */}
        <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        <Link
          href="/"
          aria-label="Argo Growth — home"
          className={cn(
            "shrink-0 origin-left transition-transform duration-700 ease-out",
            scrolled ? "scale-100" : "scale-110",
          )}
        >
          <ArgoLogo />
        </Link>

        {/* desktop nav */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative text-[14px] font-medium tracking-wide transition-colors",
                  active
                    ? "text-foreground"
                    : "text-foreground/70 hover:text-foreground",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px bg-white/70 transition-all duration-300 ease-out",
                    active ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm" variant="light" className="rounded-full">
            <Link href={siteConfig.ctaHref}>
              {siteConfig.cta}
              <ArrowRight />
            </Link>
          </Button>
        </div>

        {/* mobile trigger */}
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 text-foreground md:hidden"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {/* mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-background/70 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "glass absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col transition-transform duration-300",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex h-16 items-center justify-between px-5">
            <ArgoLogo />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/15"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3.5 text-lg text-foreground/90 transition-colors hover:bg-foreground/[0.04]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-border p-5">
            <Button asChild size="lg" variant="light" className="w-full">
              <Link href={siteConfig.ctaHref} onClick={() => setOpen(false)}>
                {siteConfig.cta}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
