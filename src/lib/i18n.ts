import { dictionaryId } from './dictionaries/id';
import { dictionaryEn } from './dictionaries/en';
import type { Dictionary } from './dictionaries/types';

export type { Dictionary } from './dictionaries/types';

export const locales = ['id', 'en'] as const;
export type Locale = (typeof locales)[number];

/**
 * Bahasa Indonesia is the DEFAULT and the source of truth. Copy is authored in
 * Bahasa and English is the translation, never the other way round — see
 * docs/08-design-and-localisation.md#language--tone.
 */
export const defaultLocale: Locale = 'id';

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'en' ? dictionaryEn : dictionaryId;
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Prefix a path with the active locale. Always use this for internal links. */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${clean === '/' ? '' : clean}`;
}

/**
 * Route slugs stay in Bahasa across both locales. One route tree, and the
 * primary market gets URLs in its own language. English speakers see the same
 * paths with translated content.
 */
export const routes = {
  home: '/',
  screening: '/skrining',
  psychologists: '/psikolog',
  pricing: '/harga',
  business: '/perusahaan',
  about: '/tentang',
  help: '/bantuan',
} as const;

export const localeNames: Record<Locale, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
};

/** Replace {token} placeholders in a copy string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
