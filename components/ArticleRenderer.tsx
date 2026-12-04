'use client';

import React, { useState } from 'react';
import { ChevronDown, Info, List } from 'lucide-react';
import type { Article } from '@/lib/types';
import { extractHeadings, slugifySwedish } from '@/lib/articles';
import { BokixInlineCallout } from './BokixCallout';
import ComparisonTable from './ComparisonTable';

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#111111]">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {tok.slice(1, -1)}
        </em>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.9em] bg-[#EFECE5] px-1.5 py-0.5 text-[#111111]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    const link = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={idx} href={link[2]} className="font-medium text-[#173D58] underline decoration-[#D8E4ED] underline-offset-2">{link[1]}</a>;
    return <React.Fragment key={idx}>{tok}</React.Fragment>;
  });
}

export default function ArticleRenderer({ article }: { article: Article }) {
  const headings = extractHeadings(article.body);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const blocks: { type: 'fakta' | 'text'; content: string }[] = [];
  const rawLines = article.body.split('\n');
  let i = 0;
  let currentBuffer: string[] = [];

  while (i < rawLines.length) {
    const line = rawLines[i];
    if (line.trim() === ':::fakta') {
      if (currentBuffer.length > 0) {
        blocks.push({ type: 'text', content: currentBuffer.join('\n') });
        currentBuffer = [];
      }
      i++;
      const factLines: string[] = [];
      while (i < rawLines.length && rawLines[i].trim() !== ':::') {
        factLines.push(rawLines[i]);
        i++;
      }
      blocks.push({ type: 'fakta', content: factLines.join('\n') });
    } else {
      currentBuffer.push(line);
    }
    i++;
  }
  if (currentBuffer.length > 0) {
    blocks.push({ type: 'text', content: currentBuffer.join('\n') });
  }

  let hasInjectedCallout = false;

  return (
    <div className="space-y-6">
      {article.keyTakeaways && article.keyTakeaways.length > 0 && (
        <section className="bg-[#EFECE5] border border-[#DCD8D0] p-5 sm:p-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-3">
            Kortfattat — det viktigaste i artikeln
          </h2>
          <ul className="space-y-2 text-sm text-[#262626] leading-relaxed">
            {article.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#173D58] flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(article.articleType === 'guide' || article.articleType === 'comparison') &&
        headings.length >= 2 && (
          <nav
            aria-label="Innehåll i artikeln"
            className="bg-white border border-[#DCD8D0] p-4 sm:p-5"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#57534E] mb-2.5">
              <List className="w-3.5 h-3.5" />
              Innehåll i artikeln
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="text-[#173D58] hover:underline font-medium"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

      {article.comparisonRows && article.comparisonRows.length > 0 && (
        <ComparisonTable rows={article.comparisonRows} />
      )}

      <div className="font-editorial-body max-w-[70ch] space-y-7 text-[17px] leading-[1.8] text-slate-700 sm:text-[18px]">
        {blocks.map((block, bIdx) => {
          if (block.type === 'fakta') {
            const factLines = block.content
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean);
            return (
              <div
                key={bIdx}
                className="font-sans my-7 bg-[#EFECE5] border border-[#DCD8D0] p-5 sm:p-6 text-sm leading-relaxed text-[#262626]"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173D58] mb-3">
                  <Info className="w-4 h-4" />
                  Faktaruta
                </div>
                <div className="space-y-2">
                  {factLines.map((fl, fIdx) => (
                    <p key={fIdx}>{renderInlineFormatting(fl)}</p>
                  ))}
                </div>
              </div>
            );
          }

          const paragraphs = block.content.split(/\n\n+/);
          return (
            <React.Fragment key={bIdx}>
              {paragraphs.map((para, pIdx) => {
                const trimmed = para.trim();
                if (!trimmed) return null;

                if (trimmed.startsWith('## ')) {
                  const title = trimmed.replace(/^##\s+/, '');
                  const id = slugifySwedish(title);
                  const shouldShowTip =
                    article.showBokixTip && !hasInjectedCallout && pIdx >= 2;
                  if (shouldShowTip) hasInjectedCallout = true;

                  return (
                    <React.Fragment key={pIdx}>
                      {shouldShowTip && <BokixInlineCallout />}
                      <h2
                        id={id}
                        className="scroll-mt-24 pt-6 pb-1 font-headline text-2xl font-semibold leading-tight text-slate-900 sm:text-[28px]"
                      >
                        {title}
                      </h2>
                    </React.Fragment>
                  );
                }

                if (trimmed.startsWith('> ')) {
                  const quoteText = trimmed.replace(/^>\s*/gm, '');
                  return (
                    <blockquote
                      key={pIdx}
                      className="my-7 pl-5 border-l-4 border-[#173D58] font-headline italic text-xl sm:text-2xl text-[#111111] leading-snug"
                    >
                      {renderInlineFormatting(quoteText)}
                    </blockquote>
                  );
                }

                if (trimmed.startsWith('### ')) {
                  const title = trimmed.replace(/^###\s+/, '');
                  return <h3 key={pIdx} id={slugifySwedish(title)} className="scroll-mt-24 pt-3 font-semibold text-slate-900">{title}</h3>;
                }

                const image = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
                if (image) return <figure key={pIdx} className="my-8"><img src={image[2]} alt={image[1]} className="w-full rounded-lg" />{image[1] && <figcaption className="mt-2 text-xs text-slate-500">{image[1]}</figcaption>}</figure>;

                if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
                  const rows = trimmed.split('\n').filter((row) => row.trim() && !/^\|?\s*:?-{3,}/.test(row.trim())).map((row) => row.split('|').slice(1, -1).map((cell) => cell.trim()));
                  if (rows.length) return <div key={pIdx} className="my-8 overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr>{rows[0].map((cell, index) => <th key={index} className="border-b-2 border-slate-300 px-3 py-2 font-semibold text-slate-900">{cell}</th>)}</tr></thead><tbody>{rows.slice(1).map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, index) => <td key={index} className="border-b border-slate-200 px-3 py-2 text-slate-700">{cell}</td>)}</tr>)}</tbody></table></div>;
                }

                const listLines = trimmed.split('\n');
                if (
                  listLines.every(
                    (l) => l.trim().startsWith('- ') || /^\d+\.\s/.test(l.trim())
                  )
                ) {
                  const isOrdered = /^\d+\.\s/.test(listLines[0].trim());
                  const ListTag = isOrdered ? 'ol' : 'ul';
                  return (
                    <ListTag
                      key={pIdx}
                      className={`pl-6 space-y-2 ${
                        isOrdered ? 'list-decimal' : 'list-disc'
                      }`}
                    >
                      {listLines.map((l, lIdx) => (
                        <li key={lIdx}>
                          {renderInlineFormatting(
                            l.trim().replace(/^(-\s+|\d+\.\s+)/, '')
                          )}
                        </li>
                      ))}
                    </ListTag>
                  );
                }

                return <p key={pIdx}>{renderInlineFormatting(trimmed)}</p>;
              })}
            </React.Fragment>
          );
        })}

        {article.showBokixTip && !hasInjectedCallout && <BokixInlineCallout />}
      </div>

      {article.sources && article.sources.length > 0 && (
        <section className="mt-10 border-t border-slate-200 pt-6" aria-label="Källor">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-800">
            Källor och vidare läsning
          </h2>
          <ul className="space-y-2 text-sm leading-relaxed">
            {article.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#173D58] underline underline-offset-2 hover:text-[#2563EB]"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {article.faqs && article.faqs.length > 0 && (
        <section className="mt-10 pt-8 border-t border-[#DCD8D0]">
          <h2 className="font-headline text-2xl font-bold text-[#111111] mb-4">
            Vanliga frågor och svar
          </h2>
          <div className="border border-[#DCD8D0] divide-y divide-[#DCD8D0] bg-white">
            {article.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F7F5F0] transition-colors"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#111111]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#57534E] flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#262626] leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
