'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CrisisResourceList } from '@/components/crisis-resource-list';
import { fill, localePath, routes, type Dictionary, type Locale } from '@/lib/i18n';
import {
  allItems,
  gad7,
  phq9,
  responseOptions,
  scoreScreener,
  totalQuestions,
  type Severity,
} from '@/lib/instruments';

type Stage = 'intro' | 'questions' | 'risk' | 'result';

/**
 * The whole screener runs in component state. Answers are never written to
 * localStorage and never sent anywhere — docs/03: screener data stays on the
 * device until an account and a consent grant exist. The copy promises this,
 * so the implementation has to honour it.
 */
export function Screener({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [stage, setStage] = useState<Stage>('intro');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showRequired, setShowRequired] = useState(false);
  /** Ensures the crisis interstitial interrupts once, not on every back-navigation. */
  const [riskShown, setRiskShown] = useState(false);

  const result = useMemo(() => scoreScreener(answers), [answers]);
  const item = allItems[index];
  const answered = answers[item.id] !== undefined;
  const isLast = index === totalQuestions - 1;
  const instrument = index < phq9.items.length ? phq9 : gad7;

  function choose(value: number) {
    setAnswers((prev) => ({ ...prev, [item.id]: value }));
    setShowRequired(false);

    // The risk branch fires the moment the self-harm item is answered above
    // zero — not at the end, and never after a commercial screen.
    if (item.riskItem && value > 0 && !riskShown) {
      setRiskShown(true);
      setStage('risk');
    }
  }

  function next() {
    if (!answered) {
      setShowRequired(true);
      return;
    }
    if (isLast) setStage('result');
    else setIndex((i) => i + 1);
  }

  if (stage === 'intro') {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.screener.title}</h1>
        <p className="mt-4 text-lg text-ink-muted">{dict.screener.intro}</p>
        <ul className="mt-6 space-y-3">
          {dict.screener.introPoints.map((point) => (
            <li key={point} className="flex gap-3 text-ink-muted">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setStage('questions')}
          className="mt-8 inline-flex min-h-11 items-center rounded-full bg-primary px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          {dict.screener.start}
        </button>
      </div>
    );
  }

  if (stage === 'risk') {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-(--radius-card) border-2 border-danger bg-danger-soft p-6 sm:p-8">
          <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{dict.screener.riskTitle}</h1>
          <p className="mt-4 text-ink">{dict.screener.riskBody}</p>
          <p className="mt-3 text-ink">{dict.screener.riskBody2}</p>
          <div className="mt-6">
            <CrisisResourceList locale={locale} noPhoneNote={dict.help.noPhoneNote} limit={3} />
          </div>
          <Link
            href={localePath(locale, routes.help)}
            className="mt-4 inline-block font-semibold text-danger underline underline-offset-4"
          >
            {dict.screener.riskSeeHelp}
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setStage('questions')}
          className="mt-6 inline-flex min-h-11 items-center rounded-full border border-border-strong bg-surface px-6 py-3 text-base font-medium text-ink-muted transition-colors hover:text-ink"
        >
          {dict.screener.riskContinue}
        </button>
      </div>
    );
  }

  if (stage === 'result') {
    return <Result locale={locale} dict={dict} result={result} onRestart={reset} />;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <div className="mb-2 flex items-baseline justify-between text-sm text-ink-muted">
          <span>{fill(dict.screener.questionOf, { current: index + 1, total: totalQuestions })}</span>
          <span className="text-ink-faint">{instrument.name[locale]}</span>
        </div>
        <div
          role="progressbar"
          aria-label={dict.screener.progressLabel}
          aria-valuenow={index + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          className="h-1.5 w-full overflow-hidden rounded-full bg-surface-sunk"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width]"
            style={{ width: `${((index + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <fieldset>
        <legend className="mb-1 text-sm text-ink-muted">{instrument.prompt[locale]}</legend>
        <p className="mb-6 text-xl font-medium leading-snug sm:text-2xl">{item.text[locale]}</p>

        <div className="space-y-2">
          {responseOptions.map((option) => {
            const selected = answers[item.id] === option.value;
            return (
              <label
                key={option.value}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-(--radius-card) border p-4 transition-colors ${
                  selected
                    ? 'border-primary bg-primary-soft'
                    : 'border-border bg-surface hover:border-border-strong'
                }`}
              >
                <input
                  type="radio"
                  name={item.id}
                  value={option.value}
                  checked={selected}
                  onChange={() => choose(option.value)}
                  className="h-4 w-4 accent-[var(--color-primary)]"
                />
                <span className="text-ink">{option.label[locale]}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Validation uses caution, never danger — red means safety here. */}
      {showRequired && (
        <p role="alert" className="mt-4 text-sm font-medium text-caution">
          {dict.screener.answerRequired}
        </p>
      )}

      <div className="mt-8 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="min-h-11 rounded-full border border-border-strong px-5 py-2.5 text-ink-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          {dict.screener.previous}
        </button>
        <button
          type="button"
          onClick={next}
          className="min-h-11 rounded-full bg-primary px-7 py-2.5 font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          {isLast ? dict.screener.finish : dict.screener.next}
        </button>
      </div>
    </div>
  );

  function reset() {
    setAnswers({});
    setIndex(0);
    setRiskShown(false);
    setShowRequired(false);
    setStage('intro');
  }
}

function ScoreBar({
  label,
  score,
  max,
  severityLabel,
  outOf,
}: {
  label: string;
  score: number;
  max: number;
  severityLabel: string;
  outOf: string;
}) {
  return (
    <div className="rounded-(--radius-card) border border-border bg-surface p-5">
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="mt-1 text-3xl font-semibold">
        {score}
        <span className="ml-1 text-base font-normal text-ink-faint">
          {outOf} {max}
        </span>
      </p>
      <p className="mt-1 text-sm font-medium text-primary">{severityLabel}</p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-sunk">
        <div className="h-full rounded-full bg-primary" style={{ width: `${(score / max) * 100}%` }} />
      </div>
    </div>
  );
}

function Result({
  locale,
  dict,
  result,
  onRestart,
}: {
  locale: Locale;
  dict: Dictionary;
  result: ReturnType<typeof scoreScreener>;
  onRestart: () => void;
}) {
  const band: Severity = result.overall;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.screener.resultTitle}</h1>

      {/*
        When the risk item fired, safety leads and the commercial call to
        action is demoted — docs/03: commercial UI is suppressed for the
        session once a risk flag is raised.
      */}
      {result.riskFlag && (
        <div className="mt-6 rounded-(--radius-card) border-2 border-danger bg-danger-soft p-6">
          <h2 className="text-xl font-semibold">{dict.screener.riskTitle}</h2>
          <p className="mt-3 text-ink">{dict.screener.riskBody2}</p>
          <div className="mt-5">
            <CrisisResourceList locale={locale} noPhoneNote={dict.help.noPhoneNote} limit={3} />
          </div>
          <Link
            href={localePath(locale, routes.help)}
            className="mt-4 inline-block font-semibold text-danger underline underline-offset-4"
          >
            {dict.screener.riskSeeHelp}
          </Link>
        </div>
      )}

      <p className="mt-6 text-ink-muted">{dict.screener.resultDisclaimer}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <ScoreBar
          label={dict.screener.moodScore}
          score={result.phq9Score}
          max={27}
          severityLabel={dict.screener.severity[result.phq9Severity].label}
          outOf={dict.screener.outOf}
        />
        <ScoreBar
          label={dict.screener.anxietyScore}
          score={result.gad7Score}
          max={21}
          severityLabel={dict.screener.severity[result.gad7Severity].label}
          outOf={dict.screener.outOf}
        />
      </div>

      <div className="mt-6 rounded-(--radius-card) border border-border bg-surface p-6">
        <p className="text-ink">{dict.screener.severity[band].body}</p>
        <p className="mt-3 text-ink">{dict.screener.recommendation[band]}</p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={localePath(locale, routes.psychologists)}
          className={`inline-flex min-h-11 items-center rounded-full px-7 py-3 font-semibold transition-colors ${
            result.riskFlag
              ? 'border border-border-strong bg-surface text-ink hover:bg-surface-sunk'
              : 'bg-primary text-white hover:bg-primary-hover'
          }`}
        >
          {dict.screener.seeMatches}
        </Link>
        <button
          type="button"
          onClick={onRestart}
          className="min-h-11 rounded-full px-4 py-2.5 text-ink-muted underline underline-offset-4 hover:text-ink"
        >
          {dict.screener.restart}
        </button>
      </div>

      <p className="mt-6 text-sm text-ink-faint">{dict.screener.saveNote}</p>
    </div>
  );
}
