import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { requireEditor } from '@/lib/supabase/require-editor';

export const metadata = { title: 'Redaktionstips', robots: { index: false, follow: false } };

const labels = { tips: 'Nyhetstips', correction: 'Rättelse', source: 'Fråga om källa' } as const;

export default async function EditorialMessagesPage() {
  const supabase = await requireEditor();
  const { data: messages, error } = await supabase.from('editorial_messages').select('id, kind, message, source_url, created_at').order('created_at', { ascending: false }).limit(200);

  return (
    <main className="min-h-[70vh] bg-[#F8FAFC] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/admin" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#102B3F]"><ArrowLeft className="h-4 w-4" />Till redaktionsstudion</Link>
        <div className="mb-7"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#2563EB]">Bolagsrummet · Redaktion</p><h1 className="mt-2 font-headline text-3xl font-semibold text-[#102B3F] sm:text-4xl">Redaktionstips</h1><p className="mt-2 text-sm text-slate-600">Tips, rättelser och källfrågor som skickats in via webbplatsen.</p></div>
        {error ? <div role="alert" className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">Meddelandena kunde inte hämtas. Kontrollera att databasmigreringen är installerad.</div>
          : !messages?.length ? <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Inga meddelanden ännu.</div>
            : <div className="space-y-4">{messages.map((item) => (
              <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3"><h2 className="text-sm font-semibold text-[#225F9E]">{labels[item.kind as keyof typeof labels] ?? 'Meddelande'}</h2><time className="text-xs text-slate-500">{new Date(item.created_at).toLocaleString('sv-SE')}</time></div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item.message}</p>
                {item.source_url && <a href={item.source_url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#315F7F] hover:underline">Öppna källänk <ArrowUpRight className="h-3 w-3" /></a>}
              </article>
            ))}</div>}
      </div>
    </main>
  );
}
