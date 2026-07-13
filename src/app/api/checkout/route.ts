import { NextResponse } from 'next/server';
import { getOffer, isOfferId } from '@/config/offers';

export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  const offerId = getOfferId(payload);

  if (!offerId) {
    return NextResponse.json({ error: 'Invalid offer' }, { status: 400 });
  }

  const offer = getOffer(offerId);
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const isConfigured = secretKey?.startsWith('sk_') && !secretKey.includes('replace_me');

  if (!isConfigured) {
    return NextResponse.json({ configured: false, offer }, { status: 503 });
  }

  return NextResponse.json({
    configured: true,
    message: 'Implement Stripe SDK session creation here.',
    offer,
  });
}

function getOfferId(value: unknown) {
  if (typeof value !== 'object' || value === null || !('offerId' in value)) return null;
  return isOfferId(value.offerId) ? value.offerId : null;
}
