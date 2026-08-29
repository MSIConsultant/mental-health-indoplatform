import { crisisResources } from '@/lib/data/crisis-resources';
import type { Locale } from '@/lib/i18n';

/**
 * Rendered on /bantuan and inside the screener's risk branch.
 *
 * A resource with no confirmed number shows its name and what it is, but no
 * dialable link — we would rather show nothing than a number that might not
 * answer. See docs/99 rows X1-X6.
 */
export function CrisisResourceList({
  locale,
  noPhoneNote,
  limit,
}: {
  locale: Locale;
  noPhoneNote: string;
  limit?: number;
}) {
  const items = limit ? crisisResources.slice(0, limit) : crisisResources;

  return (
    <ul className="space-y-3">
      {items.map((resource) => (
        <li
          key={resource.id}
          className="rounded-(--radius-card) border border-danger/30 bg-surface p-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="font-semibold text-ink">{resource.name}</p>
            {resource.phone ? (
              <a
                href={`tel:${resource.phone}`}
                className="text-xl font-bold text-danger underline underline-offset-4"
              >
                {resource.phone}
              </a>
            ) : (
              <span className="text-sm text-ink-faint">{noPhoneNote}</span>
            )}
          </div>
          <p className="mt-1 text-sm text-ink-muted">{resource.description[locale]}</p>
        </li>
      ))}
    </ul>
  );
}
