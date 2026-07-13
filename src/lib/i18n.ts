import type { Step, StepId } from './quiz';

export type Locale = 'hu' | 'en';

export function localeFrom(value: string | null): Locale {
  return value === 'en' ? 'en' : 'hu';
}

export const ui = {
  hu: {
    back: 'Vissza',
    restart: 'Újrakezdés',
    step: (number: number, total: number) => `${number}. lépés / ${total}`,
    age: 'Életkor',
    height: 'Magasság (cm)',
    weight: 'Testsúly (kg)',
    continue: 'Tovább',
    home: 'LumaSprig kezdőlap',
    infoPrefix: 'A terved középpontjában a',
    infoMiddle: 'áll,',
    infoSuffix: 'formában. Később mindent módosíthatsz.',
    loadingHint: 'Ez általában csak néhány másodpercet vesz igénybe.',
    firstName: 'Keresztnév',
    email: 'E-mail-cím',
    consent:
      'Hozzájárulok a kért program megküldéséhez, és tudomásul veszem, hogy ez a demó nem tárolja tartósan az adataimat.',
    privacy: 'adatvédelmi tájékoztatót',
    preparing: 'Lehetőségek előkészítése…',
    viewPlans: 'Programlehetőségek megtekintése',
    footer: 'Ismeretterjesztő életmód-információ, nem orvosi tanács.',
    terms: 'Feltételek',
    privacyShort: 'Adatvédelem',
    nameError: 'Add meg a keresztnevedet.',
    emailError: 'Adj meg egy érvényes e-mail-címet.',
    consentError: 'A folytatáshoz fogadd el a hozzájárulási nyilatkozatot.',
    serverError: 'Nem sikerült továbblépni. Kérjük, próbáld újra.',
    statuses: [
      'Áttekintjük a preferenciáidat…',
      'Egyensúlyba hozzuk a kényelmet és a változatosságot…',
      'Véglegesítjük a szokásaid vázlatát…',
      'Elkészült',
    ],
    focus: {
      energy: 'kiegyensúlyozott energia',
      balance: 'étkezési egyensúly',
      routine: 'tartós következetesség',
    },
    style: { busy: 'gyors és rugalmas', other: 'nyugodt és alakítható' },
  },
  en: {
    back: 'Back',
    restart: 'Start over',
    step: (number: number, total: number) => `Step ${number} of ${total}`,
    age: 'Age',
    height: 'Height (cm)',
    weight: 'Weight (kg)',
    continue: 'Continue',
    home: 'LumaSprig home',
    infoPrefix: 'Your plan will emphasize',
    infoMiddle: 'in a',
    infoSuffix: 'format. You can adjust everything later.',
    loadingHint: 'This usually takes only a few seconds.',
    firstName: 'First name',
    email: 'Email address',
    consent:
      'I agree to receive my requested routine and understand this demo does not permanently store my submission.',
    privacy: 'privacy notice',
    preparing: 'Preparing your options…',
    viewPlans: 'View my plan options',
    footer: 'Educational wellness information—not medical advice.',
    terms: 'Terms',
    privacyShort: 'Privacy',
    nameError: 'Enter your first name.',
    emailError: 'Enter a valid email address.',
    consentError: 'Accept the consent statement to continue.',
    serverError: 'We could not continue. Please try again.',
    statuses: [
      'Reviewing your preferences…',
      'Balancing convenience and variety…',
      'Finishing your habit outline…',
      'Ready',
    ],
    focus: {
      energy: 'steady energy',
      balance: 'meal balance',
      routine: 'lasting consistency',
    },
    style: { busy: 'quick and flexible', other: 'calm and adaptable' },
  },
} as const;

interface StepTranslation {
  title: string;
  description?: string;
  options?: Record<string, string>;
}

const englishSteps: Record<StepId, StepTranslation> = {
  goal: {
    title: 'What would you like your routine to support?',
    description: 'Choose the direction that feels most useful right now.',
    options: {
      energy: 'More steady everyday energy',
      balance: 'A more balanced way of eating',
      routine: 'A routine I can actually maintain',
    },
  },
  pace: {
    title: 'How full do your days usually feel?',
    options: { calm: 'I have breathing room', mixed: 'It changes day to day', busy: 'Usually packed' },
  },
  meals: {
    title: 'What matters most at mealtime?',
    description: 'Select all that apply.',
    options: {
      quick: 'Quick preparation',
      budget: 'Budget-friendly ideas',
      variety: 'Plenty of variety',
      family: 'Easy to share',
    },
  },
  movement: {
    title: 'How active does your current week feel?',
    options: {
      '1': 'Mostly seated',
      '2': 'Lightly active',
      '3': 'Regular movement',
      '4': 'Very active',
    },
  },
  confidence: {
    title: 'Would short daily prompts help you stay consistent?',
    options: { yes: 'Yes, that sounds helpful', no: 'No, I prefer self-guided' },
  },
  age: {
    title: 'What is your age?',
    description: 'We use this only to tailor the presentation of your routine.',
  },
  measurements: {
    title: 'A little context for your plan',
    description:
      'These values help personalize portions and pacing. This is not a medical assessment.',
  },
  ready: {
    title: 'Your routine is taking shape',
    description:
      'We’ll combine your goal, schedule, meal preferences, and movement level into one practical starting point.',
  },
  calculation: { title: 'Building your LumaSprig routine' },
  lead: {
    title: 'Your personalized outline is ready',
    description: 'Enter your details to view your plan options.',
  },
};

export function localizedSteps(steps: Step[], locale: Locale): Step[] {
  if (locale === 'hu') return steps;

  return steps.map((step) => {
    const translation = englishSteps[step.id];
    return {
      ...step,
      title: translation.title,
      description: translation.description,
      options: step.options?.map((option) => ({
        ...option,
        label: translation.options?.[option.value] ?? option.label,
      })),
    };
  });
}
