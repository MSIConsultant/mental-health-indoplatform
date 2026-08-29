import Link from 'next/link';
import { ButtonLink, Card, Eyebrow, H1, H2, Lead, Section } from '@/components/ui';
import { psychologists } from '@/lib/data/psychologists';
import { getDictionary, isLocale, localePath, routes } from '@/lib/i18n';
import { notFound } from 'next/navigation';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const provinces = new Set(psychologists.map((p) => p.province)).size;

  return (
    <>
      <Section tone="canvas">
        <div className="max-w-3xl">
          <Eyebrow>{dict.home.heroKicker}</Eyebrow>
          <H1>{dict.home.heroTitle}</H1>
          <Lead>{dict.home.heroBody}</Lead>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={localePath(locale, routes.screening)}>
              {dict.home.heroPrimary}
            </ButtonLink>
            <ButtonLink href={localePath(locale, routes.psychologists)} variant="secondary">
              {dict.home.heroSecondary}
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-ink-faint">{dict.home.heroNote}</p>
        </div>
      </Section>

      <Section tone="surface">
        <H2>{dict.home.trustTitle}</H2>
        <Lead>{dict.home.trustBody}</Lead>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {dict.home.trustPoints.map((point) => (
            <Card key={point.title}>
              <h3 className="font-semibold">{point.title}</h3>
              <p className="mt-2 text-ink-muted">{point.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="canvas">
        <H2>{dict.home.howTitle}</H2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {dict.home.howSteps.map((step, i) => (
            <li key={step.title}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-ink-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="primary">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <H2>{dict.home.accessTitle}</H2>
            <p className="mt-4 text-ink-muted">{dict.home.accessBody}</p>
            <p className="mt-6 text-2xl font-semibold text-primary-ink">
              {dict.home.accessStat.replace('8', String(provinces))}
            </p>
          </div>
          <div className="space-y-5">
            <Card>
              <h3 className="font-semibold">{dict.home.formatTitle}</h3>
              <p className="mt-2 text-ink-muted">{dict.home.formatBody}</p>
            </Card>
            <Card>
              <h3 className="font-semibold">{dict.home.privacyTitle}</h3>
              <p className="mt-2 text-ink-muted">{dict.home.privacyBody}</p>
              <Link
                href={localePath(locale, routes.about)}
                className="mt-3 inline-block text-sm font-semibold text-primary underline underline-offset-4"
              >
                {dict.home.privacyLink}
              </Link>
            </Card>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="max-w-2xl">
          <H2>{dict.home.ctaTitle}</H2>
          <p className="mt-4 text-ink-muted">{dict.home.ctaBody}</p>
          <ButtonLink href={localePath(locale, routes.screening)} className="mt-8">
            {dict.common.startScreening}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
