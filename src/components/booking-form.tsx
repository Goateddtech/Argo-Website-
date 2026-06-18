"use client";

import * as React from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const roles = ["Founder", "Operator / Owner", "Executive", "Investor", "Other"];

const inputBase =
  "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-primary/60 focus:ring-2 focus:ring-primary/20";

export function BookingForm() {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done">(
    "idle",
  );
  const [role, setRole] = React.useState<string>("Founder");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    // No backend wired yet — simulate submission so the flow is demonstrable.
    window.setTimeout(() => setStatus("done"), 900);
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-primary/20 bg-primary/[0.04] p-10 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-7" />
        </div>
        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-foreground">
          Request received.
        </h3>
        <p className="mt-3 max-w-sm font-lora text-sm leading-relaxed text-muted-foreground">
          Thanks — we&apos;ll be in touch within one business day to lock a time
          and a shoot window. Keep an eye on your inbox.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-card p-7 sm:p-9"
    >
      <div className="grid gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="name">
            <input
              id="name"
              name="name"
              required
              placeholder="Jane Founder"
              className={inputBase}
            />
          </Field>
          <Field label="Work email" htmlFor="email">
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jane@company.com"
              className={inputBase}
            />
          </Field>
        </div>

        <Field label="Company / handle" htmlFor="company">
          <input
            id="company"
            name="company"
            placeholder="Company name or @handle"
            className={inputBase}
          />
        </Field>

        <Field label="I am a…" htmlFor="role">
          <div className="flex flex-wrap gap-2">
            {roles.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  role === r
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "border-border bg-secondary text-muted-foreground hover:text-foreground",
                )}
              >
                {r}
              </button>
            ))}
            <input type="hidden" name="role" value={role} />
          </div>
        </Field>

        <Field label="What do you want to build?" htmlFor="message">
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="A line or two on where you are now and what authority would unlock for you."
            className={cn(inputBase, "resize-none")}
          />
        </Field>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Book a Call <ArrowRight />
            </>
          )}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          No spam. We reply within one business day.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
