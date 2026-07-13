'use client';

import { useEffect, useState } from 'react';
import {
  parseSession,
  SESSION_KEY,
  SESSION_VERSION,
  type Answers,
} from '@/lib/quiz';

export function useQuizSession(totalSteps: number) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [isRestored, setIsRestored] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem(SESSION_KEY);
    const session = parseSession(raw);

    if (session) {
      setIndex(Math.min(session.index, totalSteps - 1));
      setAnswers(session.answers);
    } else if (raw) {
      sessionStorage.removeItem(SESSION_KEY);
    }

    setIsRestored(true);
  }, [totalSteps]);

  useEffect(() => {
    if (!isRestored) return;
    sessionStorage.setItem(
      SESSION_KEY,
      JSON.stringify({ version: SESSION_VERSION, index, answers }),
    );
  }, [answers, index, isRestored]);

  function restart() {
    sessionStorage.removeItem(SESSION_KEY);
    setAnswers({});
    setIndex(0);
  }

  return { index, setIndex, answers, setAnswers, restart };
}
