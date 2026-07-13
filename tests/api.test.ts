import { afterEach, describe, expect, it } from 'vitest';
import { POST as checkout } from '../src/app/api/checkout/route';
import { POST as submitLead } from '../src/app/api/leads/route';

const originalStripeSecret = process.env.STRIPE_SECRET_KEY;

afterEach(() => {
  process.env.STRIPE_SECRET_KEY = originalStripeSecret;
});

describe('lead API', () => {
  const validLead = {
    firstName: 'Ada',
    email: 'ada@example.com',
    consent: true,
    quizSummary: { focus: 'steady energy', style: 'quick and flexible' },
  };

  it('accepts a valid, consented lead without storing it', async () => {
    const response = await submitLead(jsonRequest('/api/leads', validLead));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ accepted: true, stored: false });
  });

  it('rejects missing consent and malformed JSON', async () => {
    const noConsent = await submitLead(jsonRequest('/api/leads', { ...validLead, consent: false }));
    expect(noConsent.status).toBe(400);

    const malformed = await submitLead(
      new Request('http://local/api/leads', { method: 'POST', body: '{' }),
    );
    expect(malformed.status).toBe(400);
  });
});

describe('checkout API', () => {
  it('rejects offer IDs outside the configured allow-list', async () => {
    const response = await checkout(jsonRequest('/api/checkout', { offerId: 'unknown' }));
    expect(response.status).toBe(400);
  });

  it('keeps checkout disabled when Stripe has placeholder configuration', async () => {
    process.env.STRIPE_SECRET_KEY = 'sk_test_replace_me';
    const response = await checkout(jsonRequest('/api/checkout', { offerId: 'steady' }));
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ configured: false, offer: { id: 'steady' } });
  });
});

function jsonRequest(path: string, body: unknown) {
  return new Request(`http://local${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}
