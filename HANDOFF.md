# LumaSprig Handoff

- Live URL: https://lumasprig-wellness.vercel.app
- Repository: local source directory; linked Vercel project `taptapcodes-projects/lumasprig-wellness`
- Fictional brand: LumaSprig

## Completed

Original bilingual Hungarian/English responsive quiz funnel with a route- and campaign-preserving language switch; data-driven engine; auto-advance, multi-select, numeric and measurement screens; validation; back/reset/resume; deterministic non-medical personalization; timed calculation; validated mock lead adapter; configurable three-plan checkout; legal pages; metadata; and provider-neutral Stripe boundaries.

Architecture separates typed quiz content/logic, CSS-token skin, brand configuration, offer configuration, and payments. Campaign parameters are preserved without placing answers in URLs. Corrupt or version-mismatched sessions are ignored safely.

## Exact Stripe steps

1. Add publishable, secret, webhook, and three price-ID values from `.env.example`.
2. Install Stripe server and browser packages.
3. Create server sessions in `/api/checkout` using the selected allow-listed offer and a per-attempt idempotency key.
4. Mount Elements through `PaymentProvider`, confirm payment, and route to configured success/cancel URLs.
5. Verify webhook signatures in `/api/webhooks/stripe`, persist event IDs, and fulfill only verified paid events.

## Validation record

- Type check: pass
- Unit/API: 15/15 pass
- Lint: pass (provider placeholder warnings removed after initial run)
- E2E: 6/6 pass in desktop Chrome and 390×844 mobile Chrome emulation (historical live/deployment validation)
- Production build: pass; 11 routes generated; first-load shared JS approximately 102 kB
- Live browser QA: complete first-question-to-checkout journey passed on desktop and at a true 390×844 viewport
- Checkout QA: three selectable plans, selected-offer pricing, customer summary, billing/renewal/cancellation disclosures, legal links, and stable payment demo boundary rendered correctly
- Console/page errors: none in automated tests or either live browser journey
- Mobile overflow: none; document width remained within the 390px viewport
- Brand-removal audit: source, production build, and live HTML clean
- Viewport CSS reviewed for 375, 390, 768, 1366, and 1440 widths
- Lighthouse/Axe: not run; no dedicated CLI packages installed

## Limitations

- Stripe remains intentionally disabled pending merchant configuration.
- Automated WebKit/Firefox and formal Lighthouse/Axe runs were not completed; E2E targets portable Chromium desktop/mobile emulation.
- Legal/company/contact values are meaningful placeholders requiring counsel/business replacement.
