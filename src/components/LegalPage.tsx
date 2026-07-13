'use client';

import { useSearchParams } from 'next/navigation';
import type { LegalCopy } from '@/content/legal';
import { localeFrom, type Locale } from '@/lib/i18n';
import AppHeader from './AppHeader';

interface LegalPageProps {
  copy: Record<Locale, LegalCopy>;
}

export default function LegalPage({ copy }: LegalPageProps) {
  const locale = localeFrom(useSearchParams().get('l'));
  const content = copy[locale];

  return (
    <>
      <AppHeader locale={locale} />
      <main className="legal">
        <h1>{content.title}</h1>
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </main>
    </>
  );
}
