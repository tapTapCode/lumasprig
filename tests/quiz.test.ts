import { describe, expect, it } from 'vitest';
import { DEFAULT_OFFER, getOffer, isOfferId } from '../src/config/offers';
import { checkoutCopy } from '../src/content/checkout';
import { parseCustomer } from '../src/lib/customer';
import { localeFrom, localizedSteps } from '../src/lib/i18n';
import {
  emailSchema,
  nextIndex,
  parseSession,
  preserveParams,
  progress,
  SESSION_VERSION,
  steps,
  validateStep,
} from '../src/lib/quiz';

describe('quiz engine', () => {
  it('calculates and bounds progress', () => {
    expect(progress(0)).toBe(0);
    expect(progress(steps.length - 1)).toBe(100);
    expect(progress(-5)).toBe(0);
    expect(progress(steps.length + 5)).toBe(100);
  });

  it('validates required and numeric answers', () => {
    const ageStep = steps.find((step) => step.id === 'age')!;
    expect(validateStep(steps[0], undefined)).toBeTruthy();
    expect(validateStep(ageStep, 17)).toBeTruthy();
    expect(validateStep(ageStep, 32)).toBeNull();
  });

  it('supports multi-select answers', () => {
    const mealStep = steps.find((step) => step.id === 'meals')!;
    expect(validateStep(mealStep, [])).toBeTruthy();
    expect(validateStep(mealStep, ['quick'])).toBeNull();
  });

  it('validates emails', () => {
    expect(emailSchema.safeParse('bad').success).toBe(false);
    expect(emailSchema.safeParse('fake@example.com').success).toBe(true);
  });

  it('navigates to the next step', () => {
    expect(nextIndex(0, {})).toBe(1);
  });

  it('preserves campaign parameters without replacing the selected offer', () => {
    const result = preserveParams(
      new URLSearchParams('utm=x&offer=starter&success=true'),
      '/checkout?offer=steady',
    );
    expect(result).toBe('/checkout?offer=steady&utm=x');
  });

  it('restores only well-formed, current sessions', () => {
    expect(
      parseSession(JSON.stringify({ version: SESSION_VERSION, index: 2, answers: {} }))?.index,
    ).toBe(2);
    expect(parseSession(JSON.stringify({ version: 99, index: 2, answers: {} }))).toBeNull();
    expect(parseSession(JSON.stringify({ version: SESSION_VERSION, index: -1, answers: {} }))).toBeNull();
    expect(parseSession(JSON.stringify({ version: SESSION_VERSION, index: 1, answers: [] }))).toBeNull();
    expect(parseSession('{')).toBeNull();
  });
});

describe('localized configuration', () => {
  it('uses Hungarian as the safe locale fallback', () => {
    expect(localeFrom('en')).toBe('en');
    expect(localeFrom('de')).toBe('hu');
    expect(localeFrom(null)).toBe('hu');
  });

  it('localizes every quiz step without changing its identity', () => {
    const englishSteps = localizedSteps(steps, 'en');
    expect(englishSteps).toHaveLength(steps.length);
    expect(englishSteps.map((step) => step.id)).toEqual(steps.map((step) => step.id));
    expect(englishSteps[0].title).toBe('What would you like your routine to support?');
  });

  it('selects offers safely and supports localized plural labels', () => {
    expect(getOffer('starter').id).toBe('starter');
    expect(getOffer('invalid').id).toBe(DEFAULT_OFFER);
    expect(isOfferId('season')).toBe(true);
    expect(isOfferId('invalid')).toBe(false);
    expect(checkoutCopy.en.month(1)).toBe('month');
    expect(checkoutCopy.en.month(3)).toBe('months');
  });
});

describe('customer session parsing', () => {
  it('accepts complete customer data and rejects malformed data', () => {
    expect(parseCustomer('{"firstName":"Ada","email":"ada@example.com"}')).toEqual({
      firstName: 'Ada',
      email: 'ada@example.com',
    });
    expect(parseCustomer('{"firstName":"Ada"}')).toBeNull();
    expect(parseCustomer('[]')).toBeNull();
    expect(parseCustomer('{')).toBeNull();
  });
});
