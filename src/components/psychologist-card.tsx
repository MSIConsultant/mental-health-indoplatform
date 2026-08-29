import Link from 'next/link';
import { VerifiedBadge } from '@/components/ui';
import { formatIdr, type Psychologist } from '@/lib/data/psychologists';
import { localePath, routes, type Dictionary, type Locale } from '@/lib/i18n';

/** Initials stand in for a photo until we have real practitioner media. */
function Avatar({ name }: { name: string }) {
  const initials = name
    .replace(/,.*$/, '')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
  return (
    <div
      aria-hidden="true"
      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-soft text-lg font-semibold text-primary-ink"
    >
      {initials}
    </div>
  );
}

export function PsychologistCard({
  psychologist,
  locale,
  dict,
}: {
  psychologist: Psychologist;
  locale: Locale;
  dict: Dictionary;
}) {
  const p = psychologist;
  const nextAvailable = new Date(p.nextAvailable).toLocaleDateString(
    locale === 'id' ? 'id-ID' : 'en-GB',
    { day: 'numeric', month: 'short' },
  );

  return (
    <article className="flex flex-col rounded-(--radius-card) border border-border bg-surface p-5">
      <div className="flex items-start gap-4">
        <Avatar name={p.name} />
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug">{p.name}</h3>
          <p className="text-sm text-ink-muted">
            {p.city} · {p.timezone} · {p.yearsPractising} {dict.common.years}
          </p>
          <div className="mt-2">
            <VerifiedBadge label={dict.common.verified} />
          </div>
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.concerns.slice(0, 3).map((concern) => (
          <li
            key={concern}
            className="rounded-full bg-surface-sunk px-2.5 py-1 text-xs text-ink-muted"
          >
            {dict.concerns[concern]}
          </li>
        ))}
      </ul>

      <p className="mt-4 line-clamp-3 text-sm text-ink-muted">{p.bio[locale]}</p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted">
        <span>{p.formats.map((f) => dict.formats[f]).join(' · ')}</span>
        <span>{p.languages.join(', ')}</span>
      </div>

      <div className="mt-5 flex items-end justify-between gap-4 border-t border-border pt-4">
        <div>
          {/* Price is on the card, never revealed later — docs/02 drop-off #2. */}
          <p className="text-lg font-semibold">{formatIdr(p.pricePerSession)}</p>
          <p className="text-xs text-ink-faint">{dict.common.perSession}</p>
          <p className="mt-1 text-xs text-ink-faint">
            {dict.common.nextAvailable}: {nextAvailable}
          </p>
        </div>
        <Link
          href={localePath(locale, `${routes.psychologists}/${p.slug}`)}
          className="inline-flex min-h-11 items-center rounded-full border border-border-strong px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-surface-sunk"
        >
          {dict.common.viewProfile}
        </Link>
      </div>
    </article>
  );
}
