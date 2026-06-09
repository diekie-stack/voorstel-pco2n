import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-brand">
      <span className="h-px w-7 bg-brand/40" aria-hidden />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start"
      } ${className}`}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-ink sm:text-[2.5rem] sm:leading-[1.1]">
        {title}
      </h2>
      {intro ? (
        <p className="text-pretty text-lg leading-relaxed text-ink-soft">{intro}</p>
      ) : null}
    </div>
  );
}

type BadgeTone = "brand" | "neutral" | "coral" | "sun" | "water" | "outline";

const badgeTones: Record<BadgeTone, string> = {
  brand: "bg-brand-50 text-brand-dark ring-1 ring-inset ring-brand/15",
  neutral: "bg-bg text-ink-soft ring-1 ring-inset ring-line",
  coral: "bg-coral/15 text-[#b4512f] ring-1 ring-inset ring-coral/30",
  sun: "bg-sun/20 text-[#8a6a06] ring-1 ring-inset ring-sun/40",
  water: "bg-water/20 text-[#1f6885] ring-1 ring-inset ring-water/40",
  outline: "bg-transparent text-ink-soft ring-1 ring-inset ring-line",
};

export function Badge({
  tone = "brand",
  children,
  className = "",
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeTones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

type CTAVariant = "primary" | "secondary" | "ghost" | "light";

const ctaVariants: Record<CTAVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark shadow-sm",
  secondary:
    "bg-surface text-ink ring-1 ring-inset ring-line hover:ring-brand/60 hover:text-brand",
  ghost: "text-brand hover:text-brand-dark",
  light: "bg-white text-brand hover:bg-brand-50 shadow-sm",
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: CTAVariant;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${ctaVariants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(15,36,29,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

type PillTone = "brand" | "sun" | "coral" | "water" | "neutral";

const pillDots: Record<PillTone, string> = {
  brand: "bg-brand",
  sun: "bg-sun",
  coral: "bg-coral",
  water: "bg-water",
  neutral: "bg-ink-soft/40",
};

export function StatusPill({
  children,
  tone = "brand",
}: {
  children: ReactNode;
  tone?: PillTone;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink">
      <span className={`h-2 w-2 rounded-full ${pillDots[tone]}`} aria-hidden />
      {children}
    </span>
  );
}

/* Klein icoon in een afgeronde tegel — gebruikt op kaarten. */
export function IconTile({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand ${className}`}
    >
      {children}
    </span>
  );
}
