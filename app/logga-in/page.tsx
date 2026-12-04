import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { LoginForm } from '@/components/AccountForms';

export const metadata: Metadata = {
  title: 'Logga in',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="min-h-[65vh] bg-[#F7F6F2] px-4 py-12 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-md">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#102B3F]"><ArrowLeft className="h-4 w-4" />Till startsidan</Link>
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#102B3F]">Bolagsrummet</p>
          <h1 className="font-headline text-3xl font-semibold tracking-tight text-[#102B3F]">Välkommen tillbaka</h1>
          <p className="mb-7 mt-2 text-sm leading-6 text-slate-600">Logga in på ditt konto.</p>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}
