import { Suspense } from 'react';
import Quiz from '@/components/Quiz';

export default function HomePage() {
  return (
    <Suspense fallback={<main className="main">Loading…</main>}>
      <Quiz />
    </Suspense>
  );
}
