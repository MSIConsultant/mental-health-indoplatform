import { notFound } from 'next/navigation';
import { ButtonLink, Card, H1, H2, Lead, Section } from '@/components/ui';
import { getDictionary, isLocale, localePath, routes } from '@/lib/i18n';

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <Section tone="canvas">
        <H1>{dict.pricing.title}</H1>
        <Lead>{dict.pricing.subtitle}</Lead>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {dict.pricing.tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col rounded-(--radius-card) border bg-surface p-6 ${
                tier.featured ? 'border-primary ring-1 ring-primary' : 'border-border'
              }`}
            >
              <h2 className="font-semibold">{tier.name}</h2>
              <p className="mt-3 text-3xl font-semibold tracking-tight">{tier.price}</p>
              <p className="text-sm text-ink-faint">{tier.unit}</p>
              <p className="mt-4 grow text-ink-muted">{tier.body}</p>
              <p className="mt-4 text-sm text-ink-faint">{tier.note}</p>
            </div>
          ))}
        </div>

        <Card className="mt-6">
          <h2 className="font-semibold">{dict.pricing.packageTitle}</h2>
          <p className="mt-2 text-ink-muted">{dict.pricing.packageBody}</p>
        </Card>
      </Section>

      <Section tone="surface">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <H2>{dict.pricing.guaranteeTitle}</H2>
            <p className="mt-4 text-ink-muted">{dict.pricing.guaranteeBody}</p>
          </div>
          <div>
            <H2>{dict.pricing.subsidyTitle}</H2>
            <p className="mt-4 text-ink-muted">{dict.pricing.subsidyBody}</p>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-8">
          <h3 className="font-semibold">{dict.pricing.cancelTitle}</h3>
          <p className="mt-2 text-ink-muted">{dict.pricing.cancelBody}</p>
        </div>
        <ButtonLink href={localePath(locale, routes.screening)} className="mt-10">
          {dict.common.startScreening}
        </ButtonLink>
      </Section>
    </>
  );
}
