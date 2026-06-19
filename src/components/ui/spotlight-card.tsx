"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  const Component = Tag as React.ElementType;
  return React.createElement(
    Component,
    {
      ref,
      onMouseMove: handleMove,
      className: cn("spotlight-card", className),
    },
    children,
  );
}
