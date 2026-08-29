import { notFound } from 'next/navigation';
import { CrisisResourceList } from '@/components/crisis-resource-list';
import { brand } from '@/lib/brand';
import { CRISIS_RESOURCES_VERIFIED } from '@/lib/data/crisis-resources';
import { getDictionary, isLocale } from '@/lib/i18n';

/**
 * The crisis page carries no commercial elements at all — no pricing, no
 * booking call to action, no upsell. docs/04#crisis-protocol.
 */
export default async function HelpPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-12 sm:px-6 sm:py-16">
      {/*
        Shown until every hotline in the data file is verified. This is a
        forcing function, not decoration — flip CRISIS_RESOURCES_VERIFIED in
        lib/data/crisis-resources.ts once docs/99 rows X1-X6 are closed.
      */}
      {!CRISIS_RESOURCES_VERIFIED && (
        <div className="mb-10 rounded-(--radius-card) border-2 border-caution bg-caution-soft p-5">
          <p className="font-semibold text-ink">{dict.help.devNoticeTitle}</p>
          <p className="mt-2 text-sm text-ink-muted">{dict.help.devNoticeBody}</p>
        </div>
      )}

      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.help.title}</h1>
      <p className="mt-4 text-lg text-ink">{dict.help.lead}</p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">{dict.help.resourcesTitle}</h2>
        <div className="mt-4">
          <CrisisResourceList locale={locale} noPhoneNote={dict.help.noPhoneNote} />
        </div>
      </section>

      <section className="mt-12 rounded-(--radius-card) border border-border bg-surface p-6">
        <h2 className="font-semibold">{dict.help.stayTitle}</h2>
        <ul className="mt-4 space-y-3">
          {dict.help.stayBody.map((line) => (
            <li key={line.slice(0, 40)} className="flex gap-3 text-ink-muted">
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-faint" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-semibold">{dict.help.notCrisisTitle}</h2>
        <p className="mt-2 text-ink-muted">{dict.help.notCrisisBody}</p>
        <p className="mt-4 text-sm text-ink-faint">
          {brand.product} — {brand.endorsement[locale]}
        </p>
      </section>
    </div>
  );
}
