import { cn } from "@/lib/utils";

/**
 * Prominent, left-anchored section header: a bold Lora label with a green
 * accent bar, above the serif heading. Keeps focus on the section topic.
 */
export function SectionHeading({
  label,
  children,
  align = "left",
  className,
}: {
  label: string;
  children: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <div
        className={cn(
          "flex items-center gap-3",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-7 w-1.5 rounded-full bg-gradient-to-b from-[#6cf3a3] to-primary" />
        <span className="font-lora text-base font-bold uppercase tracking-[0.28em] text-foreground sm:text-lg">
          {label}
        </span>
      </div>
      <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]">
        {children}
      </h2>
    </div>
  );
}
