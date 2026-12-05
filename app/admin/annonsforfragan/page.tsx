import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { requireEditor } from '@/lib/supabase/require-editor';

export const metadata = { title: 'Annonsförfrågningar', robots: { index: false, follow: false } };

export default async function AdInquiriesPage() {
  const supabase = await requireEditor();
  const { data: inquiries, error } = await supabase
    .from('ad_inquiries')
    .select('id, company_name, contact_name, email, phone, website, advertising_goal, preferred_format, budget, status, created_at')
    .order('created_at', { ascending: false })
    .limit(200);

  return (
    <main className="min-h-[70vh] bg-[#F8FAFC] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/admin" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#102B3F]"><ArrowLeft className="h-4 w-4" />Till redaktionsstudion</Link>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#2563EB]">Bolagsrummet · Annonser</p><h1 className="mt-2 font-headline text-3xl font-semibold text-[#102B3F] sm:text-4xl">Annonsförfrågningar</h1><p className="mt-2 text-sm text-slate-600">Nya förfrågningar från företag sparas här i Bolagsrummets Supabase-projekt.</p></div>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">{inquiries?.length || 0} senaste</span>
        </div>
        {error ? <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">Förfrågningarna kunde inte hämtas. Kontrollera att databasmigreringen är installerad.</div>
          : !inquiries?.length ? <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Inga annonsförfrågningar ännu.</div>
            : <div className="space-y-4">{inquiries.map((item) => (
              <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div><p className="text-xs font-bold uppercase tracking-wider text-slate-400">{item.preferred_format.replaceAll('_', ' ')}</p><h2 className="mt-1 text-lg font-semibold text-[#102B3F]">{item.company_name}</h2><p className="mt-1 text-sm text-slate-600">{item.contact_name} · {new Date(item.created_at).toLocaleDateString('sv-SE')}</p></div>
                  <a href={`mailto:${item.email}?subject=${encodeURIComponent(`Annonsförfrågan från ${item.company_name}`)}`} className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"><Mail className="h-4 w-4" />Svara</a>
                </div>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item.advertising_goal}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <a href={`mailto:${item.email}`} className="font-medium text-[#315F7F] hover:underline">{item.email}</a>
                  {item.phone && <span>{item.phone}</span>}
                  {item.website && <a href={item.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[#315F7F] hover:underline">Webbplats <ArrowUpRight className="h-3 w-3" /></a>}
                  {item.budget && <span>Budget: {item.budget}</span>}
                  <span>Status: {item.status === 'new' ? 'Ny' : item.status === 'contacted' ? 'Kontaktad' : 'Avslutad'}</span>
                </div>
              </article>
            ))}</div>}
      </div>
    </main>
  );
}
