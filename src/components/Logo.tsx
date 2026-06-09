import type { SVGProps } from "react";

/**
 * Beeldmerk geïnspireerd op de huisstijl van Platform CO₂ Neutraal:
 * een landschap met zon, een groene bodem en een waterstroom, met een
 * zachte koraalkleurige horizonlijn.
 */
export function Emblem({ className = "h-9 w-9", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      role="img"
      aria-label="Platform CO₂ Neutraal"
      {...props}
    >
      <defs>
        <clipPath id="emblem-clip">
          <rect width="44" height="44" rx="12" />
        </clipPath>
      </defs>
      <g clipPath="url(#emblem-clip)">
        <rect width="44" height="44" fill="#e9f4ee" />
        <circle cx="29" cy="20" r="8" fill="#f4c94a" />
        <path d="M0 27c10-4 22 3 44-2v19H0Z" fill="#137a52" />
        <path
          d="M0 27c10-4 22 3 44-2"
          fill="none"
          stroke="#ef9d88"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M20.5 27c1.2 5.5-2.5 10-1 17h5c-1.3-6.5 2.2-11 1-17Z"
          fill="#9bd0e6"
          opacity="0.92"
        />
      </g>
    </svg>
  );
}

/** Beeldmerk + woordmerk, gebruikt in de navigatie. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Emblem className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-soft">
          Voorstel
        </span>
        <span className="text-[0.95rem] font-semibold tracking-tight text-ink">
          Platform CO<sub className="text-[0.7em]">2</sub> Neutraal
        </span>
      </span>
    </span>
  );
}
