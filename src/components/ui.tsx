import Link from 'next/link';
import type { ReactNode } from 'react';

export function Section({
  children,
  className = '',
  tone = 'canvas',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'canvas' | 'surface' | 'sunk' | 'primary';
}) {
  const tones = {
    canvas: 'bg-canvas',
    surface: 'bg-surface',
    sunk: 'bg-surface-sunk',
    primary: 'bg-primary-soft',
  };
  return (
    <section className={`${tones[tone]} ${className}`}>
      <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-6 sm:py-20">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
      {children}
    </p>
  );
}

export function H1({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
      {children}
    </h1>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-balance text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
      {children}
    </h2>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-2xl text-lg text-ink-muted">{children}</p>;
}

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors min-h-11';

const buttonVariants = {
  primary: 'bg-primary text-white hover:bg-primary-hover',
  secondary: 'border border-border-strong bg-surface text-ink hover:bg-surface-sunk',
  /* `danger` is reserved for crisis surfaces only — see globals.css */
  danger: 'bg-danger text-white hover:bg-danger-hover',
};

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonVariants;
  className?: string;
}) {
  return (
    <Link href={href} className={`${buttonBase} ${buttonVariants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-(--radius-card) border border-border bg-surface p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-surface-sunk px-3 py-1 text-sm text-ink-muted">
      {children}
    </span>
  );
}

export function VerifiedBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-primary-ink">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-4 w-4 shrink-0"
        fill="currentColor"
      >
        <path d="M10 1.5 3 4.3v4.4c0 4.1 2.8 7.9 7 9.8 4.2-1.9 7-5.7 7-9.8V4.3L10 1.5Zm3.6 6.2-4.3 4.3a.9.9 0 0 1-1.3 0L6 9.9a.9.9 0 1 1 1.3-1.3l1.4 1.4 3.6-3.6a.9.9 0 1 1 1.3 1.3Z" />
      </svg>
      {label}
    </span>
  );
}
