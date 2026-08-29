import Link from 'next/link';
import { notFound } from 'next/navigation';
import { VerifiedBadge } from '@/components/ui';
import { findPsychologist, formatIdr, psychologists } from '@/lib/data/psychologists';
import { getDictionary, isLocale, localePath, locales, routes } from '@/lib/i18n';

export function generateStaticParams() {
  return locales.flatMap((locale) => psychologists.map((p) => ({ locale, slug: p.slug })));
}

export default async function PsychologistProfilePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const p = findPsychologist(slug);
  if (!p) notFound();
  const dict = getDictionary(locale);

  const dateFmt = (value: string) =>
    new Date(value).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-6 sm:py-20">
      <Link
        href={localePath(locale, routes.psychologists)}
        className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink"
      >
        ← {dict.directory.title}
      </Link>

      <header className="mt-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.name}</h1>
        <p className="mt-2 text-ink-muted">
          {p.city}, {p.province} · {p.timezone} · {p.yearsPractising} {dict.common.years}
        </p>
        <div className="mt-4">
          <VerifiedBadge label={dict.common.verified} />
        </div>
      </header>

      <p className="mt-8 text-lg text-ink">{p.bio[locale]}</p>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">
          {dict.directory.approachTitle}
        </h2>
        <p className="mt-2 text-ink-muted">{p.approach[locale]}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">
          {dict.directory.concernsTitle}
        </h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.concerns.map((concern) => (
            <li
              key={concern}
              className="rounded-full bg-surface-sunk px-3 py-1 text-sm text-ink-muted"
            >
              {dict.concerns[concern]}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">
            {dict.directory.formatsTitle}
          </h2>
          <p className="mt-2 text-ink-muted">
            {p.formats.map((f) => dict.formats[f]).join(' · ')}
          </p>
        </section>
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-faint">
            {dict.directory.languagesTitle}
          </h2>
          <p className="mt-2 text-ink-muted">{p.languages.join(', ')}</p>
        </section>
      </div>

      {(p.faithSensitive || p.acceptsAdolescents) && (
        <ul className="mt-8 space-y-2 text-sm text-ink-muted">
          {p.faithSensitive && <li>· {dict.directory.faithSensitive}</li>}
          {p.acceptsAdolescents && <li>· {dict.directory.acceptsAdolescents}</li>}
        </ul>
      )}

      {/*
        Licence details are shown openly. Being able to check a practitioner is
        the product's central claim — hiding it would defeat the point.
      */}
      <section className="mt-10 rounded-(--radius-card) border border-border bg-surface p-6">
        <h2 className="font-semibold">{dict.directory.licenceTitle}</h2>
        <dl className="mt-4 space-y-4">
          {p.credentials.map((credential) => (
            <div key={credential.type} className="text-sm">
              <dt className="font-semibold text-ink">
                {credential.type} · {credential.issuingRegion}
              </dt>
              <dd className="text-ink-muted">
                <span className="font-mono">{credential.number}</span>
                <br />
                {dict.directory.licenceVerifiedOn}: {dateFmt(credential.verifiedOn)} ·{' '}
                {dict.directory.licenceExpires}: {dateFmt(credential.expiresOn)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-8">
        <div>
          <p className="text-2xl font-semibold">{formatIdr(p.pricePerSession)}</p>
          <p className="text-sm text-ink-faint">{dict.common.perSession}</p>
        </div>
        <div>
          <button
            type="button"
            disabled
            className="min-h-11 cursor-not-allowed rounded-full bg-primary px-7 py-3 font-semibold text-white opacity-50"
          >
            {dict.directory.bookCta}
          </button>
          <p className="mt-2 max-w-xs text-right text-xs text-caution">
            {dict.directory.bookNote}
          </p>
        </div>
      </section>
    </div>
  );
}
