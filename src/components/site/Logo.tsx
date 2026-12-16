import { brand } from "@/lib/brand";

export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--pink)" />
          <stop offset=".5" stopColor="var(--lavender)" />
          <stop offset="1" stopColor="var(--cyan)" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#logo-g)"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M12 10 25 22 32 19 39 22 52 10 50 34 32 55 14 34Z" />
        <path d="M25 22 32 44 39 22" />
        <path d="M20 31 27 34M44 31 37 34" />
      </g>
      <circle cx="32" cy="48" r="2.4" fill="url(#logo-g)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-wide text-foreground">
          {brand.name}
        </span>
        <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.32em] text-muted-foreground">
          Creative Studio
        </span>
      </span>
    </span>
  );
}
