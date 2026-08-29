import { notFound } from 'next/navigation';
import { H1, H2, Lead, Section } from '@/components/ui';
import { brand } from '@/lib/brand';
import { getDictionary, isLocale } from '@/lib/i18n';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Section tone="canvas">
        <H1>{dict.about.title}</H1>
        <Lead>{dict.about.lead}</Lead>
      </Section>

      <Section tone="surface">
        <div className="max-w-2xl">
          <H2>{dict.about.bodyTitle}</H2>
          <div className="mt-6 space-y-4 text-ink-muted">
            {dict.about.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="primary">
        <div className="max-w-2xl">
          <H2>{dict.about.parentTitle}</H2>
          <p className="mt-4 text-ink-muted">{dict.about.parentBody}</p>
          <p className="mt-4 text-sm text-ink-faint">
            {brand.company} · {brand.email.general}
          </p>
        </div>
      </Section>

      <Section tone="canvas">
        <div className="max-w-2xl">
          <H2>{dict.about.principlesTitle}</H2>
          <ul className="mt-6 space-y-3">
            {dict.about.principles.map((principle) => (
              <li key={principle.slice(0, 40)} className="flex gap-3 text-ink-muted">
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{principle}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-(--radius-card) border border-caution/40 bg-caution-soft p-5">
            <h3 className="font-semibold text-ink">{dict.about.statusTitle}</h3>
            <p className="mt-2 text-sm text-ink-muted">{dict.about.statusBody}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
