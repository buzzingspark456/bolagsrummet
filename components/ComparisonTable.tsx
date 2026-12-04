import React from 'react';
import type { ComparisonRow } from '@/lib/types';

interface ComparisonTableProps {
  rows: ComparisonRow[];
}

export default function ComparisonTable({ rows }: ComparisonTableProps) {
  if (!rows || rows.length === 0) return null;

  return (
    <div className="my-8 border border-[#DCD8D0] bg-white overflow-hidden">
      <div className="px-4 py-3 bg-[#F7F5F0] border-b border-[#DCD8D0] flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B3F]">
          Jämförelse: Bokföringsprogram 2026
        </h3>
          <span className="text-[11px] text-[#68757E]">Bolagsrummets testlabb</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[#DCD8D0] bg-[#F7F5F0] text-[#111111]">
              <th className="py-3 px-4 font-bold">Kriterium</th>
              <th className="py-3 px-4 font-bold bg-[#F1F6F9] text-[#173D58]">Bokix</th>
              <th className="py-3 px-4 font-semibold">Bokio</th>
              <th className="py-3 px-4 font-semibold">Spiris</th>
              <th className="py-3 px-4 font-semibold">Fortnox</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCD8D0]">
            {rows.map((row) => (
              <tr key={row.feature} className="hover:bg-[#F7F5F0]/60">
                <td className="py-3 px-4 font-semibold text-[#111111]">{row.feature}</td>
                <td className="py-3 px-4 font-medium text-[#173D58] bg-[#F1F6F9]/40">
                  {row.bokix}
                </td>
                <td className="py-3 px-4 text-[#262626]">{row.bokio}</td>
                <td className="py-3 px-4 text-[#262626]">{row.spiris}</td>
                <td className="py-3 px-4 text-[#262626]">{row.fortnox}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
