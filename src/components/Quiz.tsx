'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CUSTOMER_SESSION_KEY } from '@/lib/customer';
import { localeFrom, localizedSteps, ui } from '@/lib/i18n';
import {
  emailSchema,
  nextIndex,
  preserveParams,
  progress,
  steps as baseSteps,
  validateStep,
  type Answer,
  type Answers,
  type MeasurementAnswer,
} from '@/lib/quiz';
import { useQuizSession } from '@/hooks/useQuizSession';
import AppHeader from './AppHeader';

interface QuizSummary {
  focus: string;
  style: string;
}

const AUTO_ADVANCE_DELAY_MS = 180;
const CALCULATION_DELAYS_MS = [650, 1450, 2250] as const;
const CALCULATION_COMPLETE_MS = 3000;

export default function Quiz() {
  const router = useRouter();
  const params = useSearchParams();
  const locale = localeFrom(params.get('l'));
  const copy = ui[locale];
  const steps = useMemo(() => localizedSteps(baseSteps, locale), [locale]);
  const { index, setIndex, answers, setAnswers, restart } = useQuizSession(steps.length);
  const [error, setError] = useState('');
  const [calculationStatus, setCalculationStatus] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const autoAdvanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const step = steps[index];
  const value = answers[step.id];
  const summary = useMemo<QuizSummary>(
    () => ({
      focus:
        answers.goal === 'energy'
          ? copy.focus.energy
          : answers.goal === 'balance'
            ? copy.focus.balance
            : copy.focus.routine,
      style: answers.pace === 'busy' ? copy.style.busy : copy.style.other,
    }),
    [answers.goal, answers.pace, copy],
  );

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current) clearTimeout(autoAdvanceTimer.current);
    };
  }, []);

  useEffect(() => {
    if (step.type !== 'calculation') return;

    setCalculationStatus(0);
    const statusTimers = CALCULATION_DELAYS_MS.map((delay, statusIndex) =>
      setTimeout(() => setCalculationStatus(statusIndex + 1), delay),
    );
    const completionTimer = setTimeout(
      () => setIndex((current) => Math.min(current + 1, steps.length - 1)),
      CALCULATION_COMPLETE_MS,
    );

    return () => {
      statusTimers.forEach(clearTimeout);
      clearTimeout(completionTimer);
    };
  }, [setIndex, step.type, steps.length]);

  function updateAnswer(nextValue: Answer) {
    setError('');
    setAnswers((current) => ({ ...current, [step.id]: nextValue }));
  }

  function chooseOption(optionValue: string) {
    const selectedValues = Array.isArray(value) ? value : [];
    const nextValue =
      step.type === 'multi'
        ? selectedValues.includes(optionValue)
          ? selectedValues.filter((selected) => selected !== optionValue)
          : [...selectedValues, optionValue]
        : optionValue;
    const nextAnswers: Answers = { ...answers, [step.id]: nextValue };

    setError('');
    setAnswers(nextAnswers);

    if (step.autoAdvance) {
      if (autoAdvanceTimer.current) clearTimeout(autoAdvanceTimer.current);
      autoAdvanceTimer.current = setTimeout(
        () => setIndex((current) => nextIndex(current, nextAnswers)),
        AUTO_ADVANCE_DELAY_MS,
      );
    }
  }

  function proceed() {
    const validationError = validateStep(step, value, locale);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIndex((current) => nextIndex(current, answers));
    setError('');
  }

  function handleRestart() {
    if (autoAdvanceTimer.current) clearTimeout(autoAdvanceTimer.current);
    setError('');
    restart();
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') proceed();
  }

  async function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get('firstName') ?? '').trim();
    const email = emailSchema.safeParse(String(formData.get('email') ?? ''));
    const consent = formData.get('consent') === 'on';

    if (!firstName) {
      setError(copy.nameError);
      return;
    }
    if (!email.success) {
      setError(copy.emailError);
      return;
    }
    if (!consent) {
      setError(copy.consentError);
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ firstName, email: email.data, consent, quizSummary: summary }),
      });
      if (!response.ok) throw new Error('Lead submission was rejected');

      sessionStorage.setItem(CUSTOMER_SESSION_KEY, JSON.stringify({ firstName, email: email.data }));
      router.push(preserveParams(params, '/checkout?offer=steady'));
    } catch {
      setError(copy.serverError);
      setIsSubmitting(false);
    }
  }

  const isChoiceStep = ['single', 'multi', 'yesno', 'scale'].includes(step.type);
  const measurement = value as Partial<MeasurementAnswer> | undefined;

  return (
    <div className="shell">
      <AppHeader locale={locale} homeLabel={copy.home} />
      <div className="progress-wrap" aria-hidden="true">
        <div className="progress" style={{ width: `${progress(index)}%` }} />
      </div>

      <main className="main">
        <div className="topline">
          <button
            type="button"
            className="back"
            onClick={() => setIndex((current) => Math.max(0, current - 1))}
            disabled={index === 0}
            aria-label={copy.back}
          >
            ← {copy.back}
          </button>
          <span className="eyebrow">{copy.step(index + 1, steps.length)}</span>
          <button type="button" className="reset" onClick={handleRestart}>
            {copy.restart}
          </button>
        </div>

        <section className="card" key={`${step.id}-${locale}`} aria-labelledby="question">
          <h1 id="question">{step.title}</h1>
          {step.description && <p className="lede">{step.description}</p>}

          {isChoiceStep && (
            <div className="choices">
              {step.options?.map((option) => {
                const isSelected = Array.isArray(value)
                  ? value.includes(option.value)
                  : value === option.value;
                return (
                  <button
                    type="button"
                    key={option.value}
                    className={`choice ${isSelected ? 'selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => chooseOption(option.value)}
                  >
                    {option.icon && (
                      <span className="icon" aria-hidden="true">
                        {option.icon}
                      </span>
                    )}
                    <span>
                      {option.label}
                      {option.hint && <small>{option.hint}</small>}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {step.type === 'numeric' && (
            <div className="field">
              <label htmlFor="number">{copy.age}</label>
              <input
                id="number"
                inputMode="numeric"
                type="number"
                min={step.min}
                max={step.max}
                value={String(value ?? '')}
                onChange={(event) => updateAnswer(Number(event.target.value))}
                onKeyDown={handleInputKeyDown}
              />
            </div>
          )}

          {step.type === 'measurement' && (
            <div className="field-row">
              <div className="field">
                <label htmlFor="height">{copy.height}</label>
                <input
                  id="height"
                  inputMode="decimal"
                  type="number"
                  value={measurement?.height ?? ''}
                  onChange={(event) => updateAnswer({ ...measurement, height: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="weight">{copy.weight}</label>
                <input
                  id="weight"
                  inputMode="decimal"
                  type="number"
                  value={measurement?.weight ?? ''}
                  onChange={(event) => updateAnswer({ ...measurement, weight: event.target.value })}
                />
              </div>
            </div>
          )}

          {step.type === 'info' && (
            <div className="notice">
              {copy.infoPrefix} <strong>{summary.focus}</strong> {copy.infoMiddle}{' '}
              <strong>{summary.style}</strong> {copy.infoSuffix}
            </div>
          )}

          {step.type === 'calculation' && (
            <div className="loading" role="status">
              <div className="orb" aria-hidden="true" />
              <strong>{copy.statuses[Math.min(calculationStatus, copy.statuses.length - 1)]}</strong>
              <p className="status">{copy.loadingHint}</p>
            </div>
          )}

          {step.type === 'lead' && (
            <form className="lead-form" onSubmit={submitLead} noValidate>
              <div className="field">
                <label htmlFor="firstName">{copy.firstName}</label>
                <input id="firstName" name="firstName" autoComplete="given-name" />
              </div>
              <div className="field">
                <label htmlFor="email">{copy.email}</label>
                <input id="email" name="email" type="email" autoComplete="email" />
              </div>
              <label className="consent-label">
                <input name="consent" type="checkbox" aria-required="true" />
                <span>
                  {copy.consent} <a href={`/privacy?l=${locale}`}>{copy.privacy}</a>.
                </span>
              </label>
              <button className="primary" disabled={isSubmitting}>
                {isSubmitting ? copy.preparing : copy.viewPlans}
              </button>
            </form>
          )}

          <p className="error" role="alert">
            {error}
          </p>
          {!step.autoAdvance && !['calculation', 'lead'].includes(step.type) && (
            <div className="actions">
              <button type="button" className="primary" onClick={proceed}>
                {copy.continue}
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        {copy.footer} <a href={`/terms?l=${locale}`}>{copy.terms}</a>
        <a href={`/privacy?l=${locale}`}>{copy.privacyShort}</a>
      </footer>
    </div>
  );
}
