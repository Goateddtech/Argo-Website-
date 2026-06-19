import { cn } from "@/lib/utils";

/** Glossy 3D app-icon tiles with a continuous specular shine sweep. */
function Tile({
  children,
  className,
  label,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
  delay?: number;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex size-[52px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl shadow-[0_10px_26px_-8px_rgba(0,0,0,0.85),inset_0_-2px_6px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.12] hover:shadow-[0_20px_42px_-10px_rgba(0,0,0,0.95)] sm:size-16",
        className,
      )}
    >
      {/* glossy top highlight */}
      <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/30 via-white/5 to-transparent opacity-70" />
      {/* moving specular shine */}
      <span
        aria-hidden
        style={{ animationDelay: `${delay}s` }}
        className="pointer-events-none absolute -inset-y-2 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent [animation:shine-sweep_5s_ease-in-out_infinite]"
      />
      <span className="relative">{children}</span>
    </div>
  );
}

export function InstagramTile() {
  return (
    <Tile
      label="Instagram"
      delay={0}
      className="bg-[linear-gradient(135deg,#feda75_0%,#fa7e1e_28%,#d62976_56%,#962fbf_78%,#4f5bd5_100%)]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="relative size-7 text-white sm:size-9"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5.2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4.2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" />
      </svg>
    </Tile>
  );
}

export function LinkedInTile() {
  return (
    <Tile label="LinkedIn" delay={1.2} className="bg-[#0a66c2]">
      <svg
        viewBox="0 0 448 512"
        fill="currentColor"
        className="relative size-6 text-white sm:size-8"
      >
        <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z" />
      </svg>
    </Tile>
  );
}

export function YouTubeTile() {
  return (
    <Tile label="YouTube" delay={2.4} className="bg-[#ff0000]">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="relative size-9 text-white sm:size-11"
      >
        <path d="M9.5 8.4v7.2L15.8 12 9.5 8.4z" fill="#fff" />
      </svg>
    </Tile>
  );
}

export function XTile() {
  return (
    <Tile
      label="X"
      delay={3.6}
      className="bg-[#0a0a0a] ring-1 ring-inset ring-white/15"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="relative size-6 text-white sm:size-7"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </Tile>
  );
}
