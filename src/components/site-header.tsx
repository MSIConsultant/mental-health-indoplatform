'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { brand } from '@/lib/brand';
import { localePath, routes, type Dictionary, type Locale } from '@/lib/i18n';

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const nav = [
    { href: routes.screening, label: dict.nav.screening },
    { href: routes.psychologists, label: dict.nav.psychologists },
    { href: routes.pricing, label: dict.nav.pricing },
    { href: routes.business, label: dict.nav.business },
    { href: routes.about, label: dict.nav.about },
  ];

  /** Swap the locale segment while keeping the reader where they are. */
  const otherLocale: Locale = locale === 'id' ? 'en' : 'id';
  const swapped = pathname.replace(/^\/(id|en)/, `/${otherLocale}`);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/95 backdrop-blur">
      {/*
        Crisis link sits above everything and is never styled as a promotion.
        docs/04: the crisis path must never compete with a commercial path.
      */}
      <div className="bg-danger-soft">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-2 gap-y-1 px-5 py-2 text-sm sm:px-6">
          <span className="text-ink">{dict.crisisBar.text}</span>
          <Link
            href={localePath(locale, routes.help)}
            className="font-semibold text-danger underline underline-offset-2"
          >
            {dict.crisisBar.link}
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <Link href={localePath(locale, routes.home)} className="group shrink-0">
          <span className="block text-lg font-semibold tracking-tight">{brand.product}</span>
          <span className="block text-[0.68rem] leading-tight text-ink-faint">
            {brand.endorsement[locale]}
          </span>
        </Link>

        <nav aria-label="Utama" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={swapped}
            hrefLang={otherLocale}
            className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted transition-colors hover:text-ink"
            aria-label={`${dict.common.languageLabel}: ${otherLocale === 'id' ? 'Bahasa Indonesia' : 'English'}`}
          >
            {otherLocale.toUpperCase()}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
          >
            <span className="sr-only">{open ? dict.nav.close : dict.nav.menu}</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Utama" className="border-t border-border lg:hidden">
          <ul className="mx-auto w-full max-w-5xl px-5 py-2 sm:px-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(locale, item.href)}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-3 text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
