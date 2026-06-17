import { cn } from "@/lib/utils";

/**
 * Argo mark — a peak/arch built from two flaring strokes with the brand
 * green dot resting at the base. Recreated as vector from the brand avatar.
 */
export function ArgoMark({
  className,
  withDot = true,
}: {
  className?: string;
  withDot?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7", className)}
    >
      {/* left leg */}
      <path
        d="M50 16 C 39 40, 30 62, 14 86"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* right leg */}
      <path
        d="M50 16 C 61 40, 70 62, 86 86"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {withDot && (
        <rect x="44" y="72" width="12" height="12" rx="2.5" fill="#2fd072" />
      )}
    </svg>
  );
}

export function ArgoLogo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-foreground",
        className,
      )}
    >
      <ArgoMark className={cn("h-7 w-7 text-foreground", markClassName)} />
      <span className="leading-none">
        Argo<span className="text-muted-foreground"> Growth</span>
      </span>
    </span>
  );
}
