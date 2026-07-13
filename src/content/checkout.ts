import type { OfferId } from '@/config/offers';
import type { Locale } from '@/lib/i18n';

export interface CheckoutCopy {
  choose: string;
  title: string;
  lede: string;
  month: (count: number) => string;
  demoTitle: string;
  demo: string;
  pay: string;
  alert: string;
  charge: string;
  summary: string;
  product: string;
  productName: string;
  plan: string;
  billing: string;
  customer: string;
  guest: string;
  missing: string;
  discount: string;
  total: string;
  renewal: string;
  terms: string;
  privacy: string;
  disclaimer: string;
  offers: Record<OfferId, { name: string; billing: string }>;
}

export const checkoutCopy: Record<Locale, CheckoutCopy> = {
  hu: {
    choose: 'Válaszd ki a ritmusodat',
    title: 'Személyre szabott programod',
    lede:
      'Praktikus útmutató, rugalmas étkezési ötletek és a válaszaidhoz igazított szokásemlékeztetők.',
    month: () => 'hónap',
    demoTitle: 'Biztonságos fizetési terület — demó mód',
    demo:
      'Nem történik valódi tranzakció. A Stripe fizetési felület bekapcsolásához add meg a környezeti változókat és engedélyezd a szolgáltatói adaptert.',
    pay: 'Tovább a biztonságos fizetéshez',
    alert: 'Demó mód: a fizetés nincs engedélyezve.',
    charge: 'Ebben a bemutatóban nem terhelünk meg semmilyen összeget.',
    summary: 'Megrendelés összesítése',
    product: 'Termék',
    productName: 'LumaSprig személyes program',
    plan: 'Csomag',
    billing: 'Számlázás',
    customer: 'Vásárló',
    guest: 'Vendég',
    missing: 'Nincs megadva',
    discount: 'Kedvezmény',
    total: 'Fizetendő összeg',
    renewal:
      'A digitális hozzáférést fizetés után biztosítjuk. A csomag a feltüntetett gyakorisággal megújul a lemondásig. A megújulás előtt a fiókbeállításokban vagy az ügyfélszolgálaton mondhatod le.',
    terms: 'Feltételek',
    privacy: 'Adatvédelem',
    disclaimer:
      'Kizárólag ismeretterjesztő tartalom. A LumaSprig nem nyújt orvosi tanácsot, diagnózist vagy kezelést.',
    offers: {
      starter: { name: 'Friss kezdet', billing: 'Egyszeri havi díj' },
      steady: { name: 'Biztos ritmus', billing: 'Háromhavonta számlázva' },
      season: { name: 'Teljes évszak', billing: 'Hathavonta számlázva' },
    },
  },
  en: {
    choose: 'Choose your rhythm',
    title: 'Your personalized routine',
    lede: 'One practical guide, flexible meal ideas, and habit prompts shaped around your answers.',
    month: (count) => (count === 1 ? 'month' : 'months'),
    demoTitle: 'Secure payment area — demo mode',
    demo:
      'No transaction will occur. Add Stripe environment variables and enable the provider adapter to mount Stripe Elements here.',
    pay: 'Continue to secure payment',
    alert: 'Demo mode: payment is not enabled.',
    charge: 'You will not be charged in this demonstration.',
    summary: 'Order summary',
    product: 'Product',
    productName: 'LumaSprig Personal Routine',
    plan: 'Plan',
    billing: 'Billing',
    customer: 'Customer',
    guest: 'Guest',
    missing: 'Not provided',
    discount: 'Discount',
    total: 'Total payable',
    renewal:
      'Digital access is delivered after payment. Plans renew at the displayed frequency until canceled. Cancel before renewal from account settings or by contacting support.',
    terms: 'Terms',
    privacy: 'Privacy',
    disclaimer:
      'Educational content only. LumaSprig does not provide medical advice, diagnosis, or treatment.',
    offers: {
      starter: { name: 'Fresh Start', billing: 'Billed once' },
      steady: { name: 'Steady Rhythm', billing: 'Billed every 3 months' },
      season: { name: 'Full Season', billing: 'Billed every 6 months' },
    },
  },
};
