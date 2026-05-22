type LogoProps = {
  className?: string;
};

export function LogoMark({ className }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="yt-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--primary-glow, var(--primary))" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#yt-logo-grad)" />
      {/* Stylized Y monogram */}
      <path
        d="M9 9.5L16 17M23 9.5L16 17M16 17V23"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-primary-foreground"
      />
      {/* Accent dot — SaaS signal */}
      <circle cx="23" cy="9.5" r="1.6" className="fill-primary-foreground" />
    </svg>
  );
}

export function Wordmark({ className }: LogoProps) {
  return (
    <span className={className}>
      <span className="font-display font-semibold tracking-tight">yathar</span>
      <span className="font-display font-light tracking-tight text-muted-foreground">/test</span>
    </span>
  );
}
