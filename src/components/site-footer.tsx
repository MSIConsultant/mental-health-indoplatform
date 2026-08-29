import Link from 'next/link';
import { brand } from '@/lib/brand';
import { localePath, routes, type Dictionary, type Locale } from '@/lib/i18n';

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = [
    { href: routes.screening, label: dict.nav.screening },
    { href: routes.psychologists, label: dict.nav.psychologists },
    { href: routes.pricing, label: dict.nav.pricing },
    { href: routes.business, label: dict.nav.business },
    { href: routes.about, label: dict.nav.about },
  ];

  return (
    <footer className="border-t border-border bg-surface-sunk">
      <div className="mx-auto w-full max-w-5xl px-5 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold">{brand.product}</p>
            <p className="text-sm text-ink-faint">{brand.endorsement[locale]}</p>
            <p className="mt-3 max-w-xs text-sm text-ink-muted">{dict.footer.tagline}</p>
          </div>

          <nav aria-label={dict.footer.navTitle}>
            <h2 className="mb-3 text-sm font-semibold">{dict.footer.navTitle}</h2>
            <ul className="space-y-2 text-sm text-ink-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={localePath(locale, item.href)} className="hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-3 text-sm font-semibold">{dict.footer.legalTitle}</h2>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>{dict.footer.privacy}</li>
              <li>{dict.footer.terms}</li>
              <li>
                <a href={`mailto:${brand.email.general}`} className="hover:text-ink">
                  {dict.footer.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold text-danger">{dict.footer.crisisTitle}</h2>
            <p className="text-sm text-ink-muted">{dict.footer.crisisBody}</p>
            <Link
              href={localePath(locale, routes.help)}
              className="mt-2 inline-block text-sm font-semibold text-danger underline underline-offset-2"
            >
              {dict.nav.help}
            </Link>
          </div>
        </div>

        <div className="mt-10 space-y-2 border-t border-border pt-6 text-xs text-ink-faint">
          <p>{dict.footer.disclaimer}</p>
          <p className="font-medium text-caution">{dict.footer.preview}</p>
          <p>
            © {new Date().getFullYear()} {brand.company}. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
