import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Kontrollera e-postadressen och försök igen.' }, { status: 400 });
  }

  if (typeof payload.websiteConfirm === 'string' && payload.websiteConfirm.trim()) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  if (!emailPattern.test(email) || email.length > 254 || payload.consent !== true) {
    return NextResponse.json({ error: 'Ange en giltig e-postadress och godkänn prenumerationen.' }, { status: 400 });
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from('newsletter_subscribers').insert({
      email,
      consent: true,
      status: 'active',
      source: 'website',
    });

    if (error && error.code !== '23505') {
      console.error('Newsletter subscription failed:', error.code);
      return NextResponse.json({ error: 'Anmälan kunde inte sparas just nu. Försök igen.' }, { status: 503 });
    }
  } catch {
    return NextResponse.json({ error: 'Prenumerationstjänsten är inte tillgänglig just nu.' }, { status: 503 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
