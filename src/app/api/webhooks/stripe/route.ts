import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { received: false, message: 'Configure signature verification before enabling webhooks.' },
    { status: 501 },
  );
}
