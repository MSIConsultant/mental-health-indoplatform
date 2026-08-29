import { notFound } from 'next/navigation';
import { PsychologistDirectory } from '@/components/psychologist-directory';
import { H1, Lead } from '@/components/ui';
import { getDictionary, isLocale } from '@/lib/i18n';

export default async function PsychologistsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-6 sm:py-20">
      <H1>{dict.directory.title}</H1>
      <Lead>{dict.directory.subtitle}</Lead>
      <div className="mt-10">
        <PsychologistDirectory locale={locale} dict={dict} />
      </div>
    </div>
  );
}
