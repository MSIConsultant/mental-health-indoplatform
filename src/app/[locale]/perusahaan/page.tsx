import { notFound } from 'next/navigation';
import { Card, H1, H2, Lead, Section } from '@/components/ui';
import { brand } from '@/lib/brand';
import { getDictionary, isLocale } from '@/lib/i18n';

export default async function BusinessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Section tone="canvas">
        <H1>{dict.business.title}</H1>
        <Lead>{dict.business.subtitle}</Lead>
      </Section>

      <Section tone="surface">
        <H2>{dict.business.pointsTitle}</H2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {dict.business.points.map((point) => (
            <Card key={point.title}>
              <h3 className="font-semibold">{point.title}</h3>
              <p className="mt-2 text-ink-muted">{point.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="canvas">
        <H2>{dict.business.packagesTitle}</H2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {dict.business.packages.map((pkg) => (
            <Card key={pkg.name}>
              <h3 className="font-semibold">{pkg.name}</h3>
              <p className="mt-2 text-ink-muted">{pkg.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="primary">
        <div className="max-w-2xl">
          <H2>{dict.business.ctaTitle}</H2>
          <p className="mt-4 text-ink-muted">{dict.business.ctaBody}</p>
          <a
            href={`mailto:${brand.email.general}`}
            className="mt-8 inline-flex min-h-11 items-center rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            {dict.business.ctaButton}
          </a>
        </div>
      </Section>
    </>
  );
}
