import { z } from 'zod';

export type StepId =
  | 'goal'
  | 'pace'
  | 'meals'
  | 'movement'
  | 'confidence'
  | 'age'
  | 'measurements'
  | 'ready'
  | 'calculation'
  | 'lead';

export type MeasurementAnswer = Record<'height' | 'weight', string>;
export type Answer = string | string[] | number | Partial<MeasurementAnswer>;
export type Answers = Partial<Record<StepId, Answer>>;

export type StepType =
  | 'single'
  | 'multi'
  | 'yesno'
  | 'scale'
  | 'info'
  | 'numeric'
  | 'measurement'
  | 'calculation'
  | 'lead';

export interface StepOption {
  value: string;
  label: string;
  hint?: string;
  icon?: string;
}

export interface Step {
  id: StepId;
  type: StepType;
  title: string;
  description?: string;
  options?: StepOption[];
  required?: boolean;
  autoAdvance?: boolean;
  min?: number;
  max?: number;
  nextStep?: StepId | ((answers: Answers) => StepId);
}

export const steps: Step[] = [
  {
    id: 'goal',
    type: 'single',
    title: 'Miben támogasson leginkább a programod?',
    description: 'Válaszd ki azt az irányt, amely most a leghasznosabbnak tűnik.',
    required: true,
    autoAdvance: true,
    options: [
      { value: 'energy', label: 'Kiegyensúlyozottabb energia a hétköznapokban', icon: '☀️' },
      { value: 'balance', label: 'Kiegyensúlyozottabb étkezés', icon: '🥗' },
      { value: 'routine', label: 'Egy valóban tartható rutin', icon: '🌱' },
    ],
  },
  {
    id: 'pace',
    type: 'single',
    title: 'Mennyire zsúfoltak általában a napjaid?',
    required: true,
    autoAdvance: true,
    options: [
      { value: 'calm', label: 'Többnyire van időm magamra' },
      { value: 'mixed', label: 'Napról napra változik' },
      { value: 'busy', label: 'Általában nagyon sűrűek' },
    ],
  },
  {
    id: 'meals',
    type: 'multi',
    title: 'Mi számít neked a legtöbbet étkezéskor?',
    description: 'Több választ is megjelölhetsz.',
    required: true,
    options: [
      { value: 'quick', label: 'Gyors elkészítés' },
      { value: 'budget', label: 'Pénztárcabarát ötletek' },
      { value: 'variety', label: 'Sokféle választási lehetőség' },
      { value: 'family', label: 'Könnyen megosztható a családdal' },
    ],
  },
  {
    id: 'movement',
    type: 'scale',
    title: 'Mennyire aktív egy átlagos heted?',
    required: true,
    autoAdvance: true,
    options: [
      { value: '1', label: 'Többnyire ülő életmód' },
      { value: '2', label: 'Enyhén aktív' },
      { value: '3', label: 'Rendszeresen mozgok' },
      { value: '4', label: 'Nagyon aktív' },
    ],
  },
  {
    id: 'confidence',
    type: 'yesno',
    title: 'Segítenének a rövid napi emlékeztetők a következetességben?',
    required: true,
    autoAdvance: true,
    options: [
      { value: 'yes', label: 'Igen, ez hasznos lenne' },
      { value: 'no', label: 'Nem, inkább önállóan haladok' },
    ],
  },
  {
    id: 'age',
    type: 'numeric',
    title: 'Hány éves vagy?',
    description: 'Ezt kizárólag a program bemutatásának személyre szabásához használjuk.',
    required: true,
    min: 18,
    max: 100,
  },
  {
    id: 'measurements',
    type: 'measurement',
    title: 'Még egy kis háttér a tervedhez',
    description:
      'Ezek az adatok segítenek az adagok és a tempó személyre szabásában. Ez nem orvosi felmérés.',
    required: true,
  },
  {
    id: 'ready',
    type: 'info',
    title: 'Már formálódik a programod',
    description:
      'A célodat, napirendedet, étkezési preferenciáidat és aktivitásodat egy praktikus kiindulóponttá alakítjuk.',
  },
  { id: 'calculation', type: 'calculation', title: 'Összeállítjuk a LumaSprig programodat' },
  {
    id: 'lead',
    type: 'lead',
    title: 'Elkészült a személyre szabott vázlatod',
    description: 'Add meg az adataidat a programlehetőségek megtekintéséhez.',
  },
];

export const emailSchema = z.string().trim().email('Adj meg egy érvényes e-mail-címet.');

export function validateStep(step: Step, value: Answer | undefined, locale: 'hu' | 'en' = 'hu') {
  if (!step.required) return null;

  const english = locale === 'en';
  const isEmpty = value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
  if (isEmpty) {
    return english
      ? 'Please answer before continuing.'
      : 'Kérjük, válaszolj a továbblépés előtt.';
  }

  if (step.type === 'numeric') {
    const number = Number(value);
    if (!Number.isFinite(number) || number < (step.min ?? -Infinity) || number > (step.max ?? Infinity)) {
      return english
        ? `Enter a value from ${step.min} to ${step.max}.`
        : `Adj meg egy ${step.min} és ${step.max} közötti értéket.`;
    }
  }

  if (step.type === 'measurement') {
    const measurement = value as Partial<MeasurementAnswer>;
    if (!measurement?.height || !measurement.weight) {
      return english ? 'Enter both height and weight.' : 'Add meg a magasságodat és a testsúlyodat is.';
    }
  }

  return null;
}

export function progress(index: number) {
  const lastIndex = steps.length - 1;
  const safeIndex = Math.min(Math.max(index, 0), lastIndex);
  return Math.round((safeIndex / lastIndex) * 100);
}

export function nextIndex(index: number, answers: Answers) {
  const nextStep = steps[index]?.nextStep;
  const nextId = typeof nextStep === 'function' ? nextStep(answers) : nextStep;

  if (nextId) {
    const configuredIndex = steps.findIndex((step) => step.id === nextId);
    if (configuredIndex >= 0) return configuredIndex;
  }

  return Math.min(index + 1, steps.length - 1);
}

export const SESSION_KEY = 'lumasprig_quiz_v1';
export const SESSION_VERSION = 1;

export interface QuizSession {
  version: typeof SESSION_VERSION;
  index: number;
  answers: Answers;
}

export function parseSession(raw: string | null): QuizSession | null {
  if (!raw) return null;

  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value) || value.version !== SESSION_VERSION || !Number.isInteger(value.index)) {
      return null;
    }
    if ((value.index as number) < 0 || !isAnswers(value.answers)) return null;

    return value as unknown as QuizSession;
  } catch {
    return null;
  }
}

const TRANSIENT_QUERY_PARAMS = new Set(['offer', 'success', 'canceled']);

export function preserveParams(source: URLSearchParams, target: string) {
  const url = new URL(target, 'http://local');
  source.forEach((value, key) => {
    if (!TRANSIENT_QUERY_PARAMS.has(key)) url.searchParams.set(key, value);
  });
  return `${url.pathname}${url.search}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const STEP_IDS = new Set<StepId>(steps.map((step) => step.id));

function isAnswers(value: unknown): value is Answers {
  if (!isRecord(value)) return false;
  return Object.entries(value).every(
    ([key, answer]) => STEP_IDS.has(key as StepId) && isAnswer(answer),
  );
}

function isAnswer(value: unknown): value is Answer {
  if (typeof value === 'string' || typeof value === 'number') return true;
  if (Array.isArray(value)) return value.every((item) => typeof item === 'string');
  if (!isRecord(value)) return false;

  const keys = Object.keys(value);
  return (
    keys.every((key) => key === 'height' || key === 'weight') &&
    keys.every((key) => typeof value[key] === 'string')
  );
}
