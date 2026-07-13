# LumaSprig Quiz Funnel

An original, production-oriented bilingual Hungarian/English personalized-wellness quiz and checkout demonstration built with Next.js App Router, React, strict TypeScript, Zod, CSS design tokens, Vitest, and Playwright.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Production and verification commands:

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
npm start
```

## Structure

- `src/config`: centralized brand and typed offer configuration
- `src/content`: localized checkout and legal-page content
- `src/hooks/useQuizSession.ts`: versioned session restoration and persistence
- `src/lib`: typed quiz, customer, lead-validation, and localization utilities
- `src/components`: shared page chrome, legal layout, locale switch, and quiz UI
- `src/lib/payment.ts`: provider-neutral payment boundary
- `src/app/api`: validated lead adapter, checkout boundary, and Stripe webhook location
- `src/app/checkout`: structured three-offer checkout
- `tests` / `e2e`: unit and end-to-end coverage

Pull requests run type-checking, linting, unit/API tests, the production build, and desktop/mobile Chromium journeys in GitHub Actions.

The lead endpoint validates input and returns `stored: false`; it does not persist personal data. Unfinished quiz state lives in versioned session storage and “Start over” clears it.

## Stripe integration boundary

Set every Stripe value in `.env.example`, install the Stripe server/client SDKs, implement `PaymentProvider` in `src/lib/payment.ts`, replace the placeholder body in `src/app/api/checkout/route.ts`, mount Stripe Elements in the checkout payment area, and verify signed events in `src/app/api/webhooks/stripe/route.ts`. Use one idempotency key per checkout attempt and persist processed webhook event IDs. Configure success/cancel URLs from `NEXT_PUBLIC_APP_URL`. The current interface deliberately remains non-transactional.

## Deployment

The Hungarian production project is deployed at `https://lumasprig-wellness.vercel.app` under `taptapcodes-projects/lumasprig-wellness`. Future releases can be sent with `vercel deploy --prod`; configure production environment variables in Vercel before enabling Stripe.
