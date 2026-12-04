import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { adConfig, type AdPosition } from '@/lib/ads';

export default function AdSlot({ position }: { position: AdPosition }) {
  const ad = adConfig[position];
  if (!ad.enabled) return null;
  const isLeader = position === 'top-leaderboard';
  return (
    <aside aria-label="Annons" className={`mx-auto w-full ${isLeader ? 'max-w-5xl' : ''}`}>
      <div className={`relative overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] ${isLeader ? 'flex min-h-32 flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:px-9' : 'p-6'}`}>
        <span className="absolute right-0 top-0 rounded-bl-md bg-slate-100 px-2.5 py-1 text-[9px] font-semibold tracking-[.15em] text-slate-500">{ad.label}</span>
        <div className="max-w-2xl">
          <div className="mb-2 text-xs font-bold uppercase tracking-[.14em] text-[#173D58]">Bokix</div>
          <h2 className="font-headline text-xl font-semibold text-slate-900 sm:text-2xl">{ad.headline}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{ad.copy}</p>
        </div>
        <Link href={ad.href} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]">Testa Bokix gratis <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </aside>
  );
}
