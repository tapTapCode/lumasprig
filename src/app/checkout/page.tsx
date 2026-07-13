'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import AppHeader from '@/components/AppHeader';
import { getOffer, offers, type OfferId } from '@/config/offers';
import { checkoutCopy } from '@/content/checkout';
import { CUSTOMER_SESSION_KEY, parseCustomer, type Customer } from '@/lib/customer';
import { localeFrom } from '@/lib/i18n';

function Checkout() {
  const params = useSearchParams();
  const locale = localeFrom(params.get('l'));
  const copy = checkoutCopy[locale];
  const [selectedOfferId, setSelectedOfferId] = useState<OfferId>(getOffer(params.get('offer')).id);
  const [customer, setCustomer] = useState<Customer>({
    firstName: copy.guest,
    email: copy.missing,
  });

  useEffect(() => {
    const storedCustomer = parseCustomer(sessionStorage.getItem(CUSTOMER_SESSION_KEY));
    if (storedCustomer) setCustomer(storedCustomer);
  }, []);

  const selectedOffer = getOffer(selectedOfferId);
  const selectedOfferCopy = copy.offers[selectedOffer.id];

  return (
    <div className="shell">
      <AppHeader locale={locale} />
      <main className="checkout">
        <section className="panel">
          <span className="eyebrow">{copy.choose}</span>
          <h1>{copy.title}</h1>
          <p className="lede">{copy.lede}</p>

          <div className="offer-grid">
            {offers.map((offer) => {
              const localizedOffer = copy.offers[offer.id];
              const isSelected = offer.id === selectedOfferId;
              return (
                <button
                  type="button"
                  className={`offer ${isSelected ? 'selected' : ''}`}
                  key={offer.id}
                  onClick={() => setSelectedOfferId(offer.id)}
                  aria-pressed={isSelected}
                >
                  <strong>{localizedOffer.name}</strong>
                  <p>
                    {offer.months} {copy.month(offer.months)}
                  </p>
                  <span className="strike">${offer.compareAt}</span>
                  <div className="price">${offer.price}</div>
                </button>
              );
            })}
          </div>

          <div className="demo-pay">
            <strong>{copy.demoTitle}</strong>
            <p>{copy.demo}</p>
          </div>
          <button type="button" className="primary" onClick={() => window.alert(copy.alert)}>
            {copy.pay}
          </button>
          <p className="error">{copy.charge}</p>
        </section>

        <aside className="panel">
          <h2>{copy.summary}</h2>
          <div className="summary-row">
            <span>{copy.product}</span>
            <strong>{copy.productName}</strong>
          </div>
          <div className="summary-row">
            <span>{copy.plan}</span>
            <strong>
              {selectedOfferCopy.name} · {selectedOffer.months} {copy.month(selectedOffer.months)}
            </strong>
          </div>
          <div className="summary-row">
            <span>{copy.billing}</span>
            <strong>{selectedOfferCopy.billing}</strong>
          </div>
          <div className="summary-row">
            <span>{copy.customer}</span>
            <strong>
              {customer.firstName || copy.guest}
              <br />
              {customer.email || copy.missing}
            </strong>
          </div>
          <div className="summary-row">
            <span>{copy.discount}</span>
            <strong>−${selectedOffer.compareAt - selectedOffer.price}</strong>
          </div>
          <div className="summary-row">
            <span>{copy.total}</span>
            <strong className="price">${selectedOffer.price}</strong>
          </div>
          <p>{copy.renewal}</p>
          <p>
            <a href={`/terms?l=${locale}`}>{copy.terms}</a> ·{' '}
            <a href={`/privacy?l=${locale}`}>{copy.privacy}</a>
          </p>
          <small>{copy.disclaimer}</small>
        </aside>
      </main>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<main>Loading…</main>}>
      <Checkout />
    </Suspense>
  );
}
