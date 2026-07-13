'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import type { Locale } from '@/lib/i18n';

export default function LocaleSwitch() {
  const pathname = usePathname();
  const params = useSearchParams();
  const current: Locale = params.get('l') === 'en' ? 'en' : 'hu';

  useEffect(() => {
    document.documentElement.lang = current;
  }, [current]);

  function localeHref(locale: Locale) {
    const nextParams = new URLSearchParams(params.toString());
    nextParams.set('l', locale);
    return `${pathname}?${nextParams.toString()}`;
  }

  return (
    <nav className="locale-switch" aria-label={current === 'hu' ? 'Nyelvválasztó' : 'Language selector'}>
      <a href={localeHref('en')} aria-current={current === 'en' ? 'page' : undefined}>
        <span className="locale-flag" aria-hidden="true">
          🇬🇧
        </span>
        <span>EN</span>
      </a>
      <span className="locale-divider" aria-hidden="true">
        |
      </span>
      <a href={localeHref('hu')} aria-current={current === 'hu' ? 'page' : undefined}>
        <span className="locale-flag" aria-hidden="true">
          🇭🇺
        </span>
        <span>HU</span>
      </a>
    </nav>
  );
}
