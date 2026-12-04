import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export function BokixInlineCallout() {
  return (
    <aside className="my-8 bg-[#F1F6F9] border-l-4 border-[#173D58] p-5 sm:p-6">
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#173D58] mb-1.5 flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5" />
        Företagstips — spara tid i bokföringen
      </div>
      <p className="text-sm sm:text-[15px] text-[#111111] leading-relaxed mb-3">
        Med <strong>{siteConfig.partnerBrand.name}</strong> sköter du bokföring,
        kvittohantering och fakturering automatiskt — byggt specifikt för småföretag,
        enskilda firmor och e-handlare utan krångliga menyer.
      </p>
      <a
        href={siteConfig.partnerBrand.utmUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#173D58] hover:underline"
      >
        Testa Bokix gratis
        <ArrowRight className="w-4 h-4" />
      </a>
    </aside>
  );
}

export function BokixSidebarPromo() {
  return (
    <div className="bg-white border border-[#DCD8D0] p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="bg-[#FEF3C7] text-[#78350F] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
          ANNONS • PARTNER
        </span>
        <span className="text-[11px] font-semibold text-[#57534E]">bokix.se</span>
      </div>
      <h4 className="font-headline text-lg font-bold text-[#111111] leading-snug mb-2">
        Bokföring som sköter sig själv — anpassat för småföretag
      </h4>
      <p className="text-xs text-[#262626] leading-relaxed mb-4">
        Fota kvittot, skicka fakturan och få färdig momsrapport utan krångel. Slipp dyra
        tilläggsmoduler.
      </p>
      <a
        href={siteConfig.partnerBrand.utmUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors"
      >
        Läs mer på Bokix.se
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}
