import { z } from 'zod';

export const leadSubmissionSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  email: z.string().trim().email(),
  consent: z.literal(true),
  quizSummary: z.object({
    focus: z.string().min(1),
    style: z.string().min(1),
  }),
});

export type LeadSubmission = z.infer<typeof leadSubmissionSchema>;
