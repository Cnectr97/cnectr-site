import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const contentType = req.headers.get('content-type') || '';

  let data: Record<string, unknown> = {};

  try {
    if (contentType.includes('application/json')) {
      data = await req.json();
    } else if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      data = Object.fromEntries(form.entries());
    } else {
      // best-effort
      const text = await req.text();
      data = { raw: text };
    }
  } catch (err) {
    console.error('Failed to parse contact request', err);
    data = { error: 'parse_failed' };
  }

  console.log('New contact request:', {
    receivedAt: new Date().toISOString(),
    data,
  });

  return NextResponse.json({ ok: true });
}
