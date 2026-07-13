import { Suspense } from 'react';
import LegalPage from '@/components/LegalPage';
import { privacyCopy } from '@/content/legal';

export default function PrivacyPage() {
  return (
    <Suspense>
      <LegalPage copy={privacyCopy} />
    </Suspense>
  );
}
