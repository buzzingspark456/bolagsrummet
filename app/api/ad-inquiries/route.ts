import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const formats = new Set(['partnerartikel', 'annonsplats', 'nyhetsbrev', 'radgivning']);

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json() as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Kontrollera formuläret och försök igen.' }, { status: 400 });
  }

  // Quietly accept bot submissions without storing them.
  if (typeof payload.companyWebsiteConfirm === 'string' && payload.companyWebsiteConfirm.trim()) {
    return NextResponse.json({ ok: true });
  }

  const companyName = typeof payload.companyName === 'string' ? payload.companyName.trim() : '';
  const contactName = typeof payload.contactName === 'string' ? payload.contactName.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
  const website = typeof payload.website === 'string' ? payload.website.trim() : '';
  const advertisingGoal = typeof payload.advertisingGoal === 'string' ? payload.advertisingGoal.trim() : '';
  const preferredFormat = typeof payload.preferredFormat === 'string' ? payload.preferredFormat : '';
  const budget = typeof payload.budget === 'string' ? payload.budget.trim() : '';

  if (
    companyName.length < 2 || companyName.length > 120 ||
    contactName.length < 2 || contactName.length > 120 ||
    !emailPattern.test(email) || email.length > 254 ||
    phone.length > 40 || website.length > 255 ||
    advertisingGoal.length < 10 || advertisingGoal.length > 2000 ||
    !formats.has(preferredFormat) || budget.length > 120 ||
    payload.consent !== true
  ) {
    return NextResponse.json({ error: 'Fyll i de obligatoriska fälten och godkänn hur uppgifterna används.' }, { status: 400 });
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from('ad_inquiries').insert({
      company_name: companyName,
      contact_name: contactName,
      email,
      phone,
      website,
      advertising_goal: advertisingGoal,
      preferred_format: preferredFormat,
      budget,
      consent: true,
    });

    if (error) {
      console.error('Ad inquiry insert failed:', error.code);
      return NextResponse.json({ error: 'Förfrågan kunde inte skickas just nu. Försök igen eller mejla annonsavdelningen.' }, { status: 503 });
    }
  } catch (error) {
    console.error('Ad inquiry service unavailable:', error instanceof Error ? error.message : 'unknown error');
    return NextResponse.json({ error: 'Formuläret är inte tillgängligt just nu. Försök igen eller mejla annonsavdelningen.' }, { status: 503 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
