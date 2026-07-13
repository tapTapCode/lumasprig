export type OfferId = 'starter' | 'steady' | 'season';

export interface Offer {
  id: OfferId;
  name: string;
  months: number;
  price: number;
  compareAt: number;
  billing: string;
  priceEnv: string;
}

export const offers = [
  {
    id: 'starter',
    name: 'Friss kezdet',
    months: 1,
    price: 19,
    compareAt: 29,
    billing: 'Egyszeri havi díj',
    priceEnv: 'STRIPE_PRICE_SHORT',
  },
  {
    id: 'steady',
    name: 'Biztos ritmus',
    months: 3,
    price: 39,
    compareAt: 69,
    billing: 'Háromhavonta számlázva',
    priceEnv: 'STRIPE_PRICE_MEDIUM',
  },
  {
    id: 'season',
    name: 'Teljes évszak',
    months: 6,
    price: 59,
    compareAt: 119,
    billing: 'Hathavonta számlázva',
    priceEnv: 'STRIPE_PRICE_LONG',
  },
] as const satisfies readonly Offer[];

export const DEFAULT_OFFER: OfferId = 'steady';

export function isOfferId(value: unknown): value is OfferId {
  return typeof value === 'string' && offers.some((offer) => offer.id === value);
}

export function getOffer(id?: string | null): Offer {
  return offers.find((offer) => offer.id === id) ?? offers.find((offer) => offer.id === DEFAULT_OFFER)!;
}
