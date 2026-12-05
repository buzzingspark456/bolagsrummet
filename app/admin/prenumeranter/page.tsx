import Link from 'next/link';
import { ArrowLeft, Mail } from 'lucide-react';
import { requireEditor } from '@/lib/supabase/require-editor';

export const metadata = { title: 'Nyhetsbrevsprenumeranter', robots: { index: false, follow: false } };

export default async function SubscribersPage() {
  const supabase = await requireEditor();
  const { data: subscribers, error } = await supabase
    .from('newsletter_subscribers')
    .select('email, status, created_at')
    .order('created_at', { ascending: false })
    .limit(1000);

  return (
    <main className="min-h-[70vh] bg-[#F8FAFC] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <Link href="/admin" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#102B3F]"><ArrowLeft className="h-4 w-4" />Till redaktionsstudion</Link>
        <div className="mb-7"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#2563EB]">Bolagsrummet · Publik</p><h1 className="mt-2 font-headline text-3xl font-semibold text-[#102B3F] sm:text-4xl">Nyhetsbrevsprenumeranter</h1><p className="mt-2 text-sm text-slate-600">E-postadresser som anmält sig via Bolagsrummets webbplats.</p></div>
        {error ? <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">Listan kunde inte hämtas. Kontrollera att databasmigreringen är installerad.</div>
          : <div className="overflow-hidden rounded-lg border border-slate-200 bg-white"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><h2 className="text-sm font-semibold text-slate-800">Aktiva prenumerationer</h2><span className="text-xs text-slate-500">{subscribers?.filter((item) => item.status === 'active').length || 0} aktiva</span></div>
            {!subscribers?.length ? <p className="p-8 text-center text-sm text-slate-500">Inga har anmält sig ännu.</p> : <ul className="divide-y divide-slate-100">{subscribers.map((item) => <li key={item.email} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"><a href={`mailto:${item.email}`} className="inline-flex items-center gap-2 text-sm font-medium text-[#315F7F] hover:underline"><Mail className="h-4 w-4" />{item.email}</a><span className="text-xs text-slate-500">{item.status === 'active' ? 'Aktiv' : 'Avslutad'} · {new Date(item.created_at).toLocaleDateString('sv-SE')}</span></li>)}</ul>}
          </div>}
      </div>
    </main>
  );
}
