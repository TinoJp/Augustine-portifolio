import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

export const runtime = 'nodejs';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(0).optional(),
});

const requests = new Map<string, { count: number; resetAt: number }>();

function sanitizeText(value: string) {
  return value
    .replace(/[<>]/g, '')
    .replace(/\r(?!\n)/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = requests.get(ip);

  if (!entry || entry.resetAt <= now) {
    requests.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }

  if (entry.count >= 5) return true;
  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please check your name, email, subject, and message.' },
      { status: 400 },
    );
  }

  const ip = request.ip || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many messages were sent recently. Please try again later.' },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      { error: 'The contact service is not configured yet.' },
      { status: 503 },
    );
  }

  const name = sanitizeText(parsed.data.name);
  const subject = sanitizeText(parsed.data.subject);
  const message = sanitizeText(parsed.data.message);
  const email = parsed.data.email;

  const res = await fetch('https://api.resend.com/email/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `Portfolio contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error('Resend rejected the contact email:', await res.text());
    return NextResponse.json(
      { error: 'Your message could not be delivered. Please try again later.' },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true }, { status: 200 });
}
