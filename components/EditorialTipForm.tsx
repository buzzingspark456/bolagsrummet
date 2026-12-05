'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function EditorialTipForm() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setErrorMessage('');
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch('/api/redaktionstips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: data.get('kind'),
          message: data.get('message'),
          sourceUrl: data.get('sourceUrl'),
          websiteConfirm: data.get('websiteConfirm'),
        }),
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || 'Meddelandet kunde inte sparas.');
      setSent(true);
      form.reset();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Försök igen om en liten stund.');
    } finally {
      setBusy(false);
    }
  }

  if (sent) return <div role="status" className="rounded-lg border border-[#CFE4DC] bg-[#F2F8F5] p-5 text-sm text-[#173D58]"><CheckCircle2 className="mb-2 h-5 w-5" /><strong>Tack, tipset är sparat.</strong><p className="mt-1">Du kan skicka det utan att lämna e-postadress.</p></div>;

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block space-y-2 text-sm font-medium text-slate-700">Typ av meddelande
        <select name="kind" required defaultValue="tips" className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-3 text-sm text-[#202A32] outline-none focus:border-[#1769D2]">
          <option value="tips">Nyhetstips</option><option value="correction">Rättelse eller sakfel</option><option value="source">Fråga om en källa</option>
        </select>
      </label>
      <label className="block space-y-2 text-sm font-medium text-slate-700">Meddelande *
        <textarea name="message" required minLength={10} maxLength={3000} className="min-h-32 w-full resize-y rounded-md border border-slate-200 bg-white px-3.5 py-3 text-sm leading-6 text-[#202A32] outline-none focus:border-[#1769D2]" placeholder="Beskriv tipset eller rättelsen. Lägg gärna till relevanta datum och namn." />
      </label>
      <label className="block space-y-2 text-sm font-medium text-slate-700">Källänk (valfritt)
        <input name="sourceUrl" type="url" maxLength={1000} className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-3 text-sm text-[#202A32] outline-none focus:border-[#1769D2]" placeholder="https://" />
      </label>
      <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">Lämna tomt<input name="websiteConfirm" tabIndex={-1} autoComplete="off" /></label>
      <p className="text-xs leading-5 text-slate-500">Skicka inte känsliga personuppgifter. Tipset kan lämnas anonymt.</p>
      {errorMessage && <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{errorMessage}</p>}
      <button type="submit" disabled={busy} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#1769D2] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1057B4] disabled:opacity-60">{busy ? 'Skickar…' : 'Skicka tipset'} <ArrowRight className="h-4 w-4" /></button>
    </form>
  );
}
