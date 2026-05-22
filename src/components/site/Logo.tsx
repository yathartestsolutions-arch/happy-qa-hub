type LogoProps = {
  className?: string;
};

/**
 * Yathar Test logomark — a stylized butterfly with an arrow tip on the
 * upper-right wing, hinting at testing/QA velocity. Deep navy wings with a
 * gold central body. Designed as inline SVG so it inherits currentColor and
 * scales crisply at any size.
 */
export function LogoMark({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="yt-wing" x1="8" y1="10" x2="56" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.42 0.13 255)" />
          <stop offset="100%" stopColor="oklch(0.28 0.11 260)" />
        </linearGradient>
        <linearGradient id="yt-body" x1="32" y1="14" x2="32" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.82 0.14 85)" />
          <stop offset="100%" stopColor="oklch(0.62 0.13 70)" />
        </linearGradient>
      </defs>

      {/* Left wing */}
      <path
        d="M30 18 C 18 12, 8 18, 8 30 C 8 42, 18 48, 28 44 C 24 38, 24 30, 30 26 Z"
        fill="url(#yt-wing)"
      />
      {/* Right wing with arrow tip */}
      <path
        d="M34 18 C 44 12, 54 16, 56 24 L 50 24 L 56 30 L 50 36 L 56 36 C 54 44, 44 48, 36 44 C 40 38, 40 30, 34 26 Z"
        fill="url(#yt-wing)"
      />
      {/* Central body — gold accent */}
      <path
        d="M32 14 C 29 22, 29 32, 32 42 C 35 32, 35 22, 32 14 Z"
        fill="url(#yt-body)"
      />
      {/* Antennae */}
      <path
        d="M32 16 C 30 12, 27 11, 25 12 M32 16 C 34 12, 37 11, 39 12"
        stroke="url(#yt-body)"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Wordmark({ className }: LogoProps) {
  return (
    <span className={`inline-flex flex-col leading-none ${className ?? ""}`}>
      <span className="font-display font-semibold tracking-tight">Yathar Test</span>
      <span className="font-sans text-[0.6em] tracking-[0.18em] uppercase text-muted-foreground mt-0.5">
        Smart Testing Solutions
      </span>
    </span>
  );
}
