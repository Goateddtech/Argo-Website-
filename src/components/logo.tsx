import { cn } from "@/lib/utils";

/**
 * Argo mark — a sharp-apex peak/arch with the brand green square resting
 * inside it. Drawn as a filled shape so the apex stays a true point.
 * Traced from the official avatar.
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
      className={cn("h-9 w-9", className)}
    >
      <path
        d="M50 13 L12 88 L27 88 L50 40 L73 88 L88 88 Z"
        fill="currentColor"
      />
      {withDot && (
        <rect x="43.5" y="60" width="13" height="13" rx="1.5" fill="#2fd072" />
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
        "inline-flex items-center gap-2.5 font-sans text-[1.35rem] font-semibold tracking-tight text-foreground",
        className,
      )}
    >
      <ArgoMark className={cn("h-8 w-8 text-foreground", markClassName)} />
      <span className="leading-none">
        Argo<span className="font-medium text-muted-foreground"> Growth</span>
      </span>
    </span>
  );
}
