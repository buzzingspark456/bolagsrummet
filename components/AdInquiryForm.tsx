'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const fields = 'w-full rounded-md border border-slate-200 bg-white px-3.5 py-3 text-sm text-[#202A32] outline-none transition placeholder:text-slate-400 focus:border-[#173D58] focus:ring-4 focus:ring-[#173D58]/10';

export default function AdInquiryForm() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      companyName: data.get('companyName'),
      contactName: data.get('contactName'),
      email: data.get('email'),
      phone: data.get('phone'),
      website: data.get('website'),
      advertisingGoal: data.get('advertisingGoal'),
      preferredFormat: data.get('preferredFormat'),
      budget: data.get('budget'),
      consent: data.get('consent') === 'on',
      companyWebsiteConfirm: data.get('companyWebsiteConfirm'),
    };

    try {
      const response = await fetch('/api/ad-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || 'Förfrågan kunde inte skickas.');
      setSent(true);
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Något gick fel. Försök igen.');
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div role="status" className="rounded-lg border border-[#CFE4DC] bg-[#F2F8F5] p-6 text-[#173D58]">
        <CheckCircle2 className="mb-3 h-6 w-6" />
        <h3 className="font-semibold">Tack för din förfrågan</h3>
        <p className="mt-1 text-sm leading-6">Annonsredaktionen har fått dina uppgifter och återkommer med förslag.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Företag *"><input className={fields} name="companyName" required minLength={2} maxLength={120} autoComplete="organization" placeholder="Företagets namn" /></Field>
        <Field label="Kontaktperson *"><input className={fields} name="contactName" required minLength={2} maxLength={120} autoComplete="name" placeholder="För- och efternamn" /></Field>
        <Field label="Jobbmejl *"><input className={fields} name="email" type="email" required maxLength={254} autoComplete="email" placeholder="namn@foretag.se" /></Field>
        <Field label="Telefon"><input className={fields} name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Valfritt" /></Field>
        <Field label="Företagets webbplats"><input className={fields} name="website" type="url" maxLength={255} placeholder="https://" /></Field>
        <Field label="Vad är du intresserad av? *">
          <select className={fields} name="preferredFormat" required defaultValue="">
            <option value="" disabled>Välj annonsformat</option>
            <option value="partnerartikel">Partnerartikel</option>
            <option value="annonsplats">Annonsplats</option>
            <option value="nyhetsbrev">Nyhetsbrevssponsring</option>
            <option value="radgivning">Vill diskutera upplägg</option>
          </select>
        </Field>
        <Field label="Ungefärlig budget"><select className={fields} name="budget" defaultValue=""><option value="">Vill prata om det</option><option>Under 10 000 kr</option><option>10 000–25 000 kr</option><option>25 000–50 000 kr</option><option>Över 50 000 kr</option></select></Field>
      </div>
      <Field label="Vad vill ni uppnå? *"><textarea className={`${fields} min-h-28 resize-y`} name="advertisingGoal" required minLength={10} maxLength={2000} placeholder="Berätta kort om målgruppen, kampanjen eller vad ni vill marknadsföra." /></Field>

      <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">Lämna tomt<input name="companyWebsiteConfirm" tabIndex={-1} autoComplete="off" /></label>
      <label className="flex items-start gap-3 text-xs leading-5 text-slate-600">
        <input className="mt-0.5 h-4 w-4 shrink-0 accent-[#173D58]" type="checkbox" name="consent" required />
        <span>Jag godkänner att Bolagsrummet använder uppgifterna för att svara på min annonsförfrågan. *</span>
      </label>
      {message && <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{message}</p>}
      <button disabled={busy} type="submit" className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-wait disabled:opacity-60">{busy ? 'Skickar…' : 'Skicka förfrågan'} <ArrowRight className="h-4 w-4" /></button>
      <p className="text-xs leading-5 text-slate-500">Vi använder bara uppgifterna för att hantera din förfrågan.</p>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block space-y-2 text-sm font-medium text-slate-700"><span>{label}</span>{children}</label>;
}
