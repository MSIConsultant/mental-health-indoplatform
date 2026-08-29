import { notFound } from 'next/navigation';
import { Screener } from '@/components/screener/screener';
import { getDictionary, isLocale } from '@/lib/i18n';

export default async function ScreeningPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-6 sm:py-20">
      <Screener locale={locale} dict={dict} />
    </div>
  );
}
