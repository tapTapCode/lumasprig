import type { Offer } from '@/config/offers';

export interface PaymentProvider {
  getSelectedOffer(id?: string | null): Offer;
  createCheckoutSession(offer: Offer, customer: { email: string }): Promise<{ clientSecret: string }>;
  mountPaymentElement(target: HTMLElement, clientSecret: string): Promise<void>;
  confirmPayment(): Promise<{ status: 'succeeded' | 'failed' }>;
}

export class DemoPaymentProvider implements PaymentProvider {
  constructor(private readonly offerResolver: (id?: string | null) => Offer) {}

  getSelectedOffer(id?: string | null) {
    return this.offerResolver(id);
  }

  async createCheckoutSession(): Promise<{ clientSecret: string }> {
    throw new Error('Payment is disabled in demo mode.');
  }

  async mountPaymentElement() {
    // The demo provider intentionally has no payment UI to mount.
  }

  async confirmPayment(): Promise<{ status: 'failed' }> {
    return { status: 'failed' };
  }
}

// A production adapter should implement this interface with @stripe/stripe-js,
// create sessions through /api/checkout, and verify webhook signatures server-side.
