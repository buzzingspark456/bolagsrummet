'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, LockKeyhole, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export function NewsletterSignupForm() {
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('');
    setErrorMessage('');
    setBusy(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          consent: data.get('newsletter-consent') === 'on',
          websiteConfirm: data.get('websiteConfirm'),
        }),
      });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || 'Anmälan kunde inte sparas.');
      setNotice('Du är anmäld till Bolagsrummets nyhetsbrev.');
      setEmail('');
      form.reset();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Något gick fel. Försök igen.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <label htmlFor="newsletter-email" className="sr-only">E-postadress</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input id="newsletter-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Din e-postadress" className="w-full rounded-md border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-[#202A32] outline-none transition placeholder:text-slate-400 focus:border-[#173D58] focus:ring-4 focus:ring-[#173D58]/10" />
        </div>
        <button type="submit" disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-wait disabled:opacity-60">{busy ? 'Sparar…' : 'Anmäl mig'} <ArrowRight className="h-4 w-4" /></button>
      </div>
      <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">Lämna tomt<input name="websiteConfirm" tabIndex={-1} autoComplete="off" /></label>
      <label className="flex items-start gap-2.5 text-xs leading-5 text-slate-600"><input type="checkbox" name="newsletter-consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#2563EB]" /><span>Jag vill få Bolagsrummets nyhetsbrev och godkänner att min e-postadress sparas för utskicken.</span></label>
      <p className="text-xs leading-5 text-slate-500">Kostnadsfritt. Du kan när som helst be oss avsluta prenumerationen.</p>
      {notice && <p role="status" className="rounded-md border border-[#D8E4ED] bg-[#F1F6F9] p-3 text-sm text-[#315F7F]">{notice}</p>}
      {errorMessage && <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{errorMessage}</p>}
    </form>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get('recovery') === '1') setMode('reset');
      if (params.get('mode') === 'signup') setMode('signup');
      if (params.get('access') === 'denied') {
        setErrorMessage('Kontot är inloggat men saknar redaktionsbehörighet. Be en administratör lägga till det.');
      }
      if (params.get('auth') === 'error') setErrorMessage('Länken har gått ut eller kunde inte verifieras. Begär en ny länk.');
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice('');
    setErrorMessage('');
    setBusy(true);

    try {
      const supabase = createClient();
      if (mode === 'forgot') {
        const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent('/logga-in?recovery=1')}`;
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) throw error;
        setNotice('Om adressen har ett konto skickar vi en länk för att välja ett nytt lösenord.');
      } else if (mode === 'reset') {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setNotice('Lösenordet är uppdaterat. Du skickas vidare till redaktionen.');
        window.setTimeout(() => router.replace('/admin'), 700);
      } else if (mode === 'signup') {
        const emailRedirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent('/admin')}`;
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo } });
        if (error) throw error;
        if (data.session) {
          router.replace('/admin');
          router.refresh();
        } else {
          setNotice('Kontot är skapat. Kontrollera inkorgen och bekräfta e-postadressen innan du loggar in.');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace('/admin');
        router.refresh();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Försök igen om en liten stund.';
      setErrorMessage(message.includes('Supabase is not configured')
        ? 'Inloggningen är inte konfigurerad på den här miljön ännu.'
        : message.includes('Invalid login credentials')
          ? 'E-postadressen eller lösenordet stämmer inte.'
          : message.includes('Password should be at least')
            ? 'Lösenordet behöver innehålla minst 8 tecken.'
            : message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block space-y-2 text-sm font-medium text-slate-700">E-postadress
        <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="namn@foretag.se" className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#173D58] focus:ring-4 focus:ring-[#173D58]/10" />
      </label>
      {mode !== 'forgot' && <label className="block space-y-2 text-sm font-medium text-slate-700">{mode === 'reset' ? 'Nytt lösenord' : 'Lösenord'}
        <input type="password" autoComplete={mode === 'reset' || mode === 'signup' ? 'new-password' : 'current-password'} required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === 'reset' || mode === 'signup' ? 'Minst 8 tecken' : 'Ditt lösenord'} className="w-full rounded-md border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#173D58] focus:ring-4 focus:ring-[#173D58]/10" />
      </label>}
      <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#102B3F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#183C54] disabled:cursor-wait disabled:opacity-60">
        {busy ? 'Vänta…' : mode === 'forgot' ? 'Skicka återställningslänk' : mode === 'reset' ? 'Spara nytt lösenord' : mode === 'signup' ? 'Skapa konto' : 'Logga in'}
        {mode === 'login' ? <LockKeyhole className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
      </button>
      {mode === 'login' && <button type="button" onClick={() => { setErrorMessage(''); setNotice(''); setMode('forgot'); }} className="w-full text-center text-sm font-medium text-[#315F7F] hover:underline">Glömt lösenordet?</button>}
      {(mode === 'forgot' || mode === 'signup') && <button type="button" onClick={() => { setErrorMessage(''); setNotice(''); setMode('login'); }} className="w-full text-center text-sm font-medium text-[#315F7F] hover:underline">Tillbaka till inloggning</button>}
      {mode === 'login' && <button type="button" onClick={() => { setErrorMessage(''); setNotice(''); setMode('signup'); }} className="w-full text-center text-sm font-medium text-[#315F7F] hover:underline">Skapa konto</button>}
      {notice && <p role="status" className="rounded-md border border-[#D8E4ED] bg-[#F1F6F9] p-3 text-sm leading-5 text-[#315F7F]">{notice}</p>}
      {errorMessage && <p role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm leading-5 text-red-800">{errorMessage}</p>}
      <p className="text-xs leading-5 text-slate-500">Redaktionella konton hanteras av Bolagsrummets administratör.</p>
    </form>
  );
}
