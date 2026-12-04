'use client';

import { useState } from 'react';
import { ArrowRight, LockKeyhole, Mail } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export function NewsletterSignupForm() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim();
    if (!address) return;
    const subject = encodeURIComponent('Prenumeration på Bolagsrummets nyhetsbrev');
    const body = encodeURIComponent(`Jag vill prenumerera på Bolagsrummets nyhetsbrev.\n\nMin e-postadress: ${address}`);
    setNotice('Din e-postapp öppnas med anmälan. Skicka mejlet för att slutföra prenumerationen.');
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <label htmlFor="newsletter-email" className="sr-only">E-postadress</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input id="newsletter-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Din e-postadress" className="w-full rounded-md border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-[#202A32] outline-none transition placeholder:text-slate-400 focus:border-[#173D58] focus:ring-4 focus:ring-[#173D58]/10" />
        </div>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]">Anmäl mig <ArrowRight className="h-4 w-4" /></button>
      </div>
      <p className="text-xs leading-5 text-slate-500">Kostnadsfritt. Du kan avsluta när du vill. I den här förhandsversionen skickas anmälan via e-post.</p>
      {notice && <p role="status" className="rounded-md border border-[#D8E4ED] bg-[#F1F6F9] p-3 text-sm text-[#315F7F]">{notice}</p>}
    </form>
  );
}

export function LoginForm() {
  const [notice, setNotice] = useState('');

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('Inloggningen är inte aktiverad än. Dina uppgifter har inte skickats eller sparats.');
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block space-y-2 text-sm font-medium text-slate-700">E-postadress
        <input type="email" autoComplete="username" required placeholder="namn@foretag.se" className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#173D58] focus:ring-4 focus:ring-[#173D58]/10" />
      </label>
      <label className="block space-y-2 text-sm font-medium text-slate-700">Lösenord
        <input type="password" autoComplete="current-password" required placeholder="Ditt lösenord" className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#173D58] focus:ring-4 focus:ring-[#173D58]/10" />
      </label>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#102B3F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#183C54]">Logga in <LockKeyhole className="h-4 w-4" /></button>
      {notice && <p role="status" className="rounded-md border border-amber-200 bg-amber-50 p-3 text-sm leading-5 text-amber-900">{notice}</p>}
      <p className="text-xs leading-5 text-slate-500">Konton och säker inloggning kopplas in när redaktionens databas ansluts.</p>
    </form>
  );
}
