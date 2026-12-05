import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

const validKinds = new Set(['tips', 'correction', 'source']);

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Kontrollera formuläret och försök igen.' }, { status: 400 });
  }

  if (typeof payload.websiteConfirm === 'string' && payload.websiteConfirm.trim()) return NextResponse.json({ ok: true });
  const kind = typeof payload.kind === 'string' ? payload.kind : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';
  const sourceUrl = typeof payload.sourceUrl === 'string' ? payload.sourceUrl.trim() : '';
  if (!validKinds.has(kind) || message.length < 10 || message.length > 3000 || sourceUrl.length > 1000) {
    return NextResponse.json({ error: 'Fyll i ett meddelande på 10–3 000 tecken.' }, { status: 400 });
  }
  if (sourceUrl) {
    try {
      if (!['http:', 'https:'].includes(new URL(sourceUrl).protocol)) throw new Error('invalid protocol');
    } catch {
      return NextResponse.json({ error: 'Källänken måste börja med https:// eller http://.' }, { status: 400 });
    }
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from('editorial_messages').insert({ kind, message, source_url: sourceUrl });
    if (error) {
      console.error('Editorial tip insert failed:', error.code);
      return NextResponse.json({ error: 'Tipstjänsten är inte tillgänglig just nu. Försök igen senare.' }, { status: 503 });
    }
  } catch {
    return NextResponse.json({ error: 'Tipstjänsten är inte tillgänglig just nu. Försök igen senare.' }, { status: 503 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
