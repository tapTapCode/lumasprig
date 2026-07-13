import { Suspense } from 'react';
import LegalPage from '@/components/LegalPage';
import { termsCopy } from '@/content/legal';

export default function TermsPage() {
  return (
    <Suspense>
      <LegalPage copy={termsCopy} />
    </Suspense>
  );
}
