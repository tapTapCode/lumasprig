# LumaSprig — Short Project Write-up

## Brand name meaning

**LumaSprig** combines “Luma,” suggesting light, clarity, energy, and guidance, with “Sprig,” meaning a small fresh branch or new plant growth. Together, the name conveys **fresh growth guided by light**—a natural fit for sustainable wellness habits and personalized guidance.

## What I did

I built and deployed an original bilingual English/Hungarian personalized-wellness quiz funnel. It includes a reusable typed quiz engine, automatic and explicit step progression, validation, back/reset controls, session restoration, campaign-parameter preservation, deterministic non-medical personalization, calculation feedback, validated demo lead capture, and a structured three-plan checkout. I also created the LumaSprig identity, responsive editorial interface, green visual system, language switch, legal pages, metadata, favicon, automated tests, and Vercel frontend/API deployment.

I later refactored the implementation into clearer content, configuration, state, validation, and presentation modules. The cleanup added stronger session and API input guards, consent enforcement, reusable page chrome, ID-keyed localized offer data, portable browser tests, and CI validation while preserving the existing visual design and funnel behavior.

## Decisions we made

- Kept Next.js because the funnel needs substantial client state, API routes, and a future Stripe backend; Astro would add islands and integration complexity without a useful advantage here.
- Separated quiz content/logic, localized copy, brand settings, offer configuration, payment adapters, and CSS skin layers so future rebranding does not require rewriting the engine.
- Used original copy and CSS-generated visuals rather than reference code or proprietary assets.
- Made Hungarian the default for the original `l=hu` campaign while supporting a parameter-preserving English/Hungarian switch.
- Kept lead capture explicitly non-persistent and payments clearly in demo mode until real Stripe credentials, prices, and webhook fulfillment are configured.

## What I noticed and would improve

The full live path is stable on desktop and mobile, and the checkout is structured rather than a dead end. The primary remaining work is commercial integration: connect Stripe, add persistent consent-aware lead storage, replace placeholder company/legal details, and implement verified webhook fulfillment. For a broader production launch, I would also add formal Lighthouse/Axe reports, automated Firefox/WebKit coverage, localized currency formatting, and business-approved legal copy.

## Production QA

On July 13, 2026, I completed the live English quiz from the first question through checkout using browser controls on desktop and at 390×844. Both paths preserved campaign parameters, rendered the selected plan and customer/order details, had no browser-console warnings or errors, and showed no mobile horizontal overflow. A repository and production-build search found no occurrence of the original reference brand or domain.
