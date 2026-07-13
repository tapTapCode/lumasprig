import type { Locale } from '@/lib/i18n';

export interface LegalCopy {
  title: string;
  paragraphs: string[];
}

export const privacyCopy: Record<Locale, LegalCopy> = {
  hu: {
    title: 'Adatvédelmi tájékoztató',
    paragraphs: [
      'Ez a bemutató a megadott nevet, e-mail-címet és az általános preferencia-összesítést kizárólag az űrlap ellenőrzéséhez és a képernyőn látható folyamat folytatásához kezeli. A demó végpont nem tárolja tartósan a beküldött adatokat. Éles használat előtt jóváhagyott adatfeldolgozót, megőrzési szabályzatot, törlési folyamatot és a régiónak megfelelő hozzájárulási mechanizmust kell beállítani.',
      'Az életmóddal és preferenciákkal kapcsolatos válaszokat a böngésző munkamenet-tárolója őrzi, hogy a félbehagyott teszt folytatható legyen. Az „Újrakezdés” gombbal törölheted őket. A teszt válaszait nem küldjük hirdetési analitikai szolgáltatásoknak.',
      'Kapcsolat: hello@lumasprig.example (helykitöltő).',
    ],
  },
  en: {
    title: 'Privacy Notice',
    paragraphs: [
      'This demonstration processes the name, email, and high-level preference summary you submit only to validate and continue the on-screen flow. The mock endpoint does not permanently store your submission. A production deployment must add an approved data processor, retention policy, deletion workflow, and region-appropriate consent controls.',
      'Health and preference answers are kept in your browser session storage so an unfinished quiz can resume. Use “Start over” to clear them. We do not send quiz answers to advertising analytics.',
      'Contact: hello@lumasprig.example (placeholder).',
    ],
  },
};

export const termsCopy: Record<Locale, LegalCopy> = {
  hu: {
    title: 'Felhasználási feltételek',
    paragraphs: [
      'A LumaSprig egy fiktív bemutatótermék, amely általános, ismeretterjesztő életmódtartalmat kínál. Nem minősül orvosi tanácsnak, és nem helyettesíti képzett egészségügyi szakember tanácsát.',
      'A megjelenített csomagok és árak mintabeállítások. A fizetés addig le van tiltva, amíg a kereskedő nem kapcsolja be a fizetési szolgáltatót. Előfizetés engedélyezése esetén a vásárlás előtt egyértelműen fel kell tüntetni a számlázási gyakoriságot, a megújulás feltételeit és a lemondás módját.',
      'Vállalkozás: LumaSprig Wellness Studio LLC (helykitöltő).',
    ],
  },
  en: {
    title: 'Terms of Use',
    paragraphs: [
      'LumaSprig is a fictional demonstration product offering general educational wellness content. It is not medical advice and is not a substitute for advice from a qualified healthcare professional.',
      'Displayed plans and prices are sample configurations. Payment is disabled until a merchant connects and enables a payment provider. If subscriptions are enabled, the billing frequency, renewal terms, and cancellation method must be presented before purchase.',
      'Company: LumaSprig Wellness Studio LLC (placeholder).',
    ],
  },
};
