import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import { NewsletterSignupForm } from '@/components/AccountForms';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Prenumerera på nyhetsbrevet',
  description: `Få de viktigaste nyheterna från ${siteConfig.displayName} direkt i inkorgen.`,
  alternates: { canonical: '/anmalan' },
};

export default function SignupPage() {
  return (
    <main className="min-h-[65vh] bg-[#F7F6F2] px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#102B3F]"><ArrowLeft className="h-4 w-4" />Till startsidan</Link>
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="h-1.5 bg-[#2563EB]" />
          <div className="px-6 py-8 sm:px-12 sm:py-12">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.18em] text-[#102B3F]">Bolagsrummets nyhetsbrev</p>
            <h1 className="max-w-2xl font-headline text-4xl font-semibold leading-tight tracking-tight text-[#102B3F] sm:text-5xl">Viktig koll, utan bruset.</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">En tydlig sammanfattning av veckans viktigaste nyheter om näringsliv, ekonomi, teknik och företagande.</p>
            <ul className="my-7 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
              {['Veckans viktigaste nyheter', 'Guider och analyser', 'Kostnadsfritt och enkelt att avsluta'].map((item) => <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#173D58]" />{item}</li>)}
            </ul>
            <NewsletterSignupForm />
            <p className="mt-5 border-t border-[#E6EBF0] pt-4 text-xs leading-5 text-slate-500">Nyhetsbrevet behöver inget lösenord. Redaktionella konton skapas separat via <Link href="/logga-in" className="font-semibold text-[#225F9E] underline underline-offset-2">inloggningssidan</Link>. Välj “Skapa konto” där för att ange ett lösenord; redaktionsbehörighet måste godkännas av administratör.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
