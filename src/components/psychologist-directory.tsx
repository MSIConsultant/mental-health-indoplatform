'use client';

import { useMemo, useState } from 'react';
import { PsychologistCard } from '@/components/psychologist-card';
import {
  concernAreas,
  psychologists,
  type ConcernArea,
  type SessionFormat,
} from '@/lib/data/psychologists';
import { fill, type Dictionary, type Locale } from '@/lib/i18n';

const formats: SessionFormat[] = ['video', 'audio', 'chat'];

function FilterGroup<T extends string>({
  label,
  options,
  active,
  onChange,
  allLabel,
  render,
}: {
  label: string;
  options: T[];
  active: T | 'all';
  onChange: (value: T | 'all') => void;
  allLabel: string;
  render: (value: T) => string;
}) {
  return (
    <div>
      <h2 className="mb-2 text-sm font-semibold text-ink-muted">{label}</h2>
      <div className="flex flex-wrap gap-2">
        {(['all', ...options] as (T | 'all')[]).map((option) => {
          const selected = active === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              aria-pressed={selected}
              className={`min-h-9 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                selected
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-surface text-ink-muted hover:border-border-strong'
              }`}
            >
              {option === 'all' ? allLabel : render(option as T)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PsychologistDirectory({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [concern, setConcern] = useState<ConcernArea | 'all'>('all');
  const [format, setFormat] = useState<SessionFormat | 'all'>('all');
  const [language, setLanguage] = useState<string | 'all'>('all');

  const languages = useMemo(
    () => Array.from(new Set(psychologists.flatMap((p) => p.languages))).sort(),
    [],
  );

  const filtered = useMemo(
    () =>
      psychologists.filter(
        (p) =>
          (concern === 'all' || p.concerns.includes(concern)) &&
          (format === 'all' || p.formats.includes(format)) &&
          (language === 'all' || p.languages.includes(language)),
      ),
    [concern, format, language],
  );

  const hasFilters = concern !== 'all' || format !== 'all' || language !== 'all';

  return (
    <>
      <div className="space-y-5 rounded-(--radius-card) border border-border bg-surface p-5">
        <FilterGroup
          label={dict.directory.filterConcern}
          options={concernAreas}
          active={concern}
          onChange={setConcern}
          allLabel={dict.directory.filterAll}
          render={(value) => dict.concerns[value]}
        />
        <FilterGroup
          label={dict.directory.filterFormat}
          options={formats}
          active={format}
          onChange={setFormat}
          allLabel={dict.directory.filterAll}
          render={(value) => dict.formats[value]}
        />
        <FilterGroup
          label={dict.directory.filterLanguage}
          options={languages}
          active={language}
          onChange={setLanguage}
          allLabel={dict.directory.filterAll}
          render={(value) => value}
        />
      </div>

      <div className="mt-8 flex items-baseline justify-between gap-4">
        <p aria-live="polite" className="text-sm text-ink-muted">
          {fill(dict.directory.resultCount, { count: filtered.length })}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setConcern('all');
              setFormat('all');
              setLanguage('all');
            }}
            className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink"
          >
            {dict.directory.clearFilters}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-(--radius-card) border border-border bg-surface p-8 text-center text-ink-muted">
          {dict.directory.noResults}
        </p>
      ) : (
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {filtered.map((p) => (
            <PsychologistCard key={p.slug} psychologist={p} locale={locale} dict={dict} />
          ))}
        </div>
      )}
    </>
  );
}
