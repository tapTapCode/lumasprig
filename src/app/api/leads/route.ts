import { NextResponse } from 'next/server';
import { leadSubmissionSchema } from '@/lib/lead';

export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  const submission = leadSubmissionSchema.safeParse(payload);

  if (!submission.success) {
    return NextResponse.json({ error: 'Invalid submission' }, { status: 400 });
  }

  return NextResponse.json({
    accepted: true,
    stored: false,
    receipt: `demo-${submission.data.firstName.length}`,
  });
}
