type LogoProps = {
  className?: string;
};

/**
 * Yathar Test logomark — a clearly readable butterfly silhouette.
 * Two rounded wing pairs (upper + lower) in navy, a gold central body,
 * and antennae. The upper-right wing tapers into an arrow tip to hint at
 * QA velocity without breaking the butterfly read.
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
        <linearGradient id="yt-wing-l" x1="4" y1="14" x2="32" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.45 0.13 255)" />
          <stop offset="100%" stopColor="oklch(0.26 0.11 260)" />
        </linearGradient>
        <linearGradient id="yt-wing-r" x1="32" y1="14" x2="60" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.45 0.13 255)" />
          <stop offset="100%" stopColor="oklch(0.26 0.11 260)" />
        </linearGradient>
        <linearGradient id="yt-body" x1="32" y1="12" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="oklch(0.85 0.14 88)" />
          <stop offset="100%" stopColor="oklch(0.6 0.13 70)" />
        </linearGradient>
      </defs>

      {/* LEFT WINGS — upper lobe + lower lobe */}
      <path
        d="M30 22
           C 22 10, 8 10, 5 20
           C 3 28, 10 32, 18 30
           C 12 34, 8 40, 10 48
           C 14 56, 26 54, 30 44
           Z"
        fill="url(#yt-wing-l)"
      />

      {/* RIGHT WINGS — upper lobe ends in an arrow tip */}
      <path
        d="M34 22
           C 40 12, 50 10, 56 14
           L 50 16
           L 60 22
           L 52 26
           C 50 30, 44 32, 38 30
           C 50 32, 56 40, 54 48
           C 50 56, 38 54, 34 44
           Z"
        fill="url(#yt-wing-r)"
      />

      {/* BODY — gold tapered oval */}
      <ellipse cx="32" cy="34" rx="3" ry="14" fill="url(#yt-body)" />
      <circle cx="32" cy="20" r="3" fill="url(#yt-body)" />

      {/* ANTENNAE */}
      <path
        d="M32 19 C 30 14, 28 12, 25 11"
        stroke="oklch(0.6 0.13 70)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 19 C 34 14, 36 12, 39 11"
        stroke="oklch(0.6 0.13 70)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ className }: LogoProps) {
  return (
    <span className={`inline-flex flex-col leading-none ${className ?? ""}`}>
      <span className="font-display font-semibold tracking-tight">Yathar Test</span>
      <span className="font-sans text-[0.55em] tracking-[0.18em] uppercase text-muted-foreground mt-1">
        Smart Testing Solutions
      </span>
    </span>
  );
}
