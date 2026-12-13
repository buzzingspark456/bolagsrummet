'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bold, Check, ChevronDown, Eye, FileText, ImagePlus, Italic, List, ListOrdered, Link2, Plus, Quote, Send, Table2, Type, X } from 'lucide-react';
import type { Article, ArticleType } from '@/lib/types';
import { siteConfig, type CategorySlug } from '@/lib/siteConfig';
import { loadArticlesClient, saveArticlesClient, slugifySwedish } from '@/lib/articles';
import ArticleRenderer from './ArticleRenderer';
import { EDITORIAL_STAFF } from '@/lib/authors';
import { createClient as createSupabaseClient } from '@/lib/supabase/client';

const imageChoices = [
  { src: '/images/desk-business.jpg', label: 'Arbetsplats', caption: 'Illustrationsbild: Andrew Neel / Unsplash.' },
  { src: '/images/finance-charts.jpg', label: 'Ekonomi', caption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash.' },
  { src: '/images/business-meeting.jpg', label: 'Möte', caption: 'Illustrationsbild: Vitaly Gariev / Unsplash.' },
  { src: '/images/office-team.jpg', label: 'Kontor', caption: 'Illustrationsbild: Rodeo Project Management Software / Unsplash.' },
  { src: '/images/small-shop.jpg', label: 'Handel', caption: 'Illustrationsbild: Zhen Yao / Unsplash.' },
  { src: '/images/paperwork-stack.jpg', label: 'Dokument', caption: 'Illustrationsbild: Camilo Rueda López / Unsplash.' },
  { src: '/images/finance-calculator.jpg', label: 'Kalkyl och ekonomi', caption: 'Illustrationsbild: Kelly Sikkema / Unsplash. Bilden visar inte svenska skatteblanketter.' },
  { src: '/images/money-documents.jpg', label: 'Pengar och underlag', caption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash.' },
  { src: '/images/shop-tablet.jpg', label: 'Butik och e-handel', caption: 'Illustrationsbild: Vitaly Gariev / Unsplash.' },
  { src: '/images/factory-line.jpg', label: 'Produktion', caption: 'Illustrationsbild: Remy Gieling / Unsplash.' },
  { src: '/images/wind-turbine-blue.jpg', label: 'Energi', caption: 'Illustrationsbild: Jesse Barker / Unsplash.' },
  { src: '/images/industrial-machinery.jpg', label: 'Industri', caption: 'Illustrationsbild: xing bowen / Unsplash.' },
  { src: '/images/office-collaboration.jpg', label: 'Samarbete', caption: 'Illustrationsbild: Vitaly Gariev / Unsplash.' },
  { src: '/images/office-team-laptop.jpg', label: 'Arbetsgrupp', caption: 'Illustrationsbild: Cherrydeck / Unsplash.' },
  { src: '/images/laboratory-engineer.jpg', label: 'Teknik och forskning', caption: 'Illustrationsbild: ThisisEngineering / Unsplash.' },
  { src: '/images/lab-research.jpg', label: 'Laboratorium', caption: 'Illustrationsbild: Nathan Rimoux / Unsplash.' },
  { src: '/images/loading-dock.jpg', label: 'Lagerarbete', caption: 'Illustrationsbild: Jerry Wei / Unsplash.' },
  { src: '/images/warehouse-stock.jpg', label: 'Lager och logistik', caption: 'Illustrationsbild: Russ Murray / Unsplash.' },
  { src: '/images/delivery-logistics.jpg', label: 'Leverans', caption: 'Illustrationsbild: Georgi Kalaydzhiev / Unsplash.' },
  { src: '/images/stockholm-old-town.jpg', label: 'Stadsmiljö', caption: 'Illustrationsbild: Keisha Østergaard / Unsplash.' },
];

const initialDraft = (): Article => ({
  id: `draft-${Date.now()}`, slug: '', title: '', ingress: '',
  body: '', category: 'nyheter', articleType: 'news',
  author: EDITORIAL_STAFF[0],
  publishedAt: new Date().toISOString(), readingTimeMinutes: 1,
  coverImage: '', coverCaption: '', tags: [], seoDescription: '',
  isLead: false, isWire: false, isSponsored: false, showBokixTip: false, keyTakeaways: [],
});

function estimateMinutes(text: string) { return Math.max(1, Math.ceil(text.trim().split(/\s+/).filter(Boolean).length / 220)); }

export default function WritingStudio() {
  const [draft, setDraft] = useState<Article>(initialDraft);
  const [loaded, setLoaded] = useState(false);
  const [status, setStatus] = useState('Alla ändringar sparas automatiskt');
  const [preview, setPreview] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(true);
  const [imagesOpen, setImagesOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [articlePickerOpen, setArticlePickerOpen] = useState(false);
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useRef<HTMLTextAreaElement>(null);
  const wordCount = useMemo(() => [draft.title, draft.ingress, draft.body].join(' ').trim().split(/\s+/).filter(Boolean).length, [draft]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem('bolagsrummet-writing-draft');
      if (saved) {
        try { setDraft({ ...initialDraft(), ...JSON.parse(saved) as Article }); } catch { /* start with a clean draft */ }
      }
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const timer = window.setTimeout(() => {
      window.localStorage.setItem('bolagsrummet-writing-draft', JSON.stringify(draft));
      setStatus('Sparat automatiskt');
    }, 450);
    return () => window.clearTimeout(timer);
  }, [draft, loaded]);

  const patch = <K extends keyof Article>(key: K, value: Article[K]) => setDraft((current) => ({ ...current, [key]: value }));
  const updateText = (before: string, selected: string, after = '') => {
    const field = editorRef.current;
    if (!field) { patch('body', `${draft.body}${before}${selected}${after}`); return; }
    const start = field.selectionStart; const end = field.selectionEnd;
    const next = `${draft.body.slice(0, start)}${before}${selected}${after}${draft.body.slice(end)}`;
    patch('body', next);
    requestAnimationFrame(() => { field.focus(); const cursor = start + before.length + selected.length; field.setSelectionRange(cursor, cursor); });
  };

  const setType = (type: ArticleType) => setDraft((current) => ({ ...current, articleType: type, isSponsored: type === 'native', keyTakeaways: type === 'guide' && !current.keyTakeaways?.length ? ['Viktigaste punkten', 'Nästa steg', 'Det här behöver du veta'] : current.keyTakeaways }));
  const startNew = () => {
    setDraft(initialDraft());
    setPreview(false);
    setStatus('Nytt utkast');
    titleRef.current?.focus();
  };
  const handleUpload = async (file?: File) => {
    if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return;
    setStatus('Laddar upp bilden…');
    try {
      const supabase = createSupabaseClient();
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) throw new Error('Logga in med ett redaktionskonto för att ladda upp bilder.');
      const extension = file.type === 'image/jpeg' ? 'jpg' : file.type.split('/')[1];
      const path = `${user.id}/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from('article-covers').upload(path, file, {
        cacheControl: '31536000',
        contentType: file.type,
        upsert: false,
      });
      if (error) throw error;
      patch('coverImage', supabase.storage.from('article-covers').getPublicUrl(path).data.publicUrl);
      setStatus('Bilden är uppladdad');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Bilden kunde inte laddas upp');
    }
  };
  const publish = async () => {
    if (!draft.title.trim() || !draft.ingress.trim() || !draft.body.trim()) { setStatus('Lägg till rubrik, ingress och brödtext först'); return; }
    const ready: Article = {
      ...draft, slug: draft.slug || slugifySwedish(draft.title), publishedAt: new Date().toISOString(),
      readingTimeMinutes: estimateMinutes(`${draft.ingress} ${draft.body}`),
      seoDescription: draft.seoDescription || draft.ingress.slice(0, 155),
      isSponsored: draft.articleType === 'native',
      author: { ...draft.author, initials: draft.author.name.split(/\s+/).map((part) => part[0] || '').join('').toUpperCase().slice(0, 2) },
    };
    setStatus('Publicerar…');
    try {
      const response = await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ready),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Artikeln kunde inte publiceras.');
      const articles = loadArticlesClient();
      saveArticlesClient([ready, ...articles.filter((item) => item.id !== ready.id)]);
      setDraft(ready); setStatus('Publicerad på Bolagsrummet'); setChecklistOpen(false);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Artikeln kunde inte publiceras.');
    }
  };

  const previewArticle: Article = { ...draft, title: draft.title || 'Din rubrik visas här', ingress: draft.ingress || 'Din ingress visas här när du börjar skriva.', body: draft.body || 'Din artikeltext visas här.', coverImage: draft.coverImage || '/images/desk-business.jpg', author: { ...draft.author, name: draft.author.name || 'Skribent', role: draft.author.role || 'Redaktör', initials: draft.author.initials || 'EK' }, readingTimeMinutes: estimateMinutes(draft.body) };

  return (
    <main className="writing-studio min-h-screen bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-7">
          <div className="flex min-w-0 items-center gap-3"><Link href="/" aria-label="Till startsidan" className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"><ArrowLeft className="h-4 w-4" /></Link><div className="min-w-0"><div className="truncate text-sm font-semibold text-slate-900">{draft.title || 'Nytt utkast'}</div><div className="text-[11px] text-slate-500">{status} · {estimateMinutes(draft.body)} min · {wordCount} ord</div></div><span className="hidden rounded-full bg-[#F1F6F9] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#173D58] md:inline">BOLAGSRUMMET · REDAKTION</span></div>
          <div className="flex shrink-0 items-center gap-1.5"><Link href="/admin/annonsforfragan" className="hidden rounded-md px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex">Annonsförfrågningar</Link><Link href="/admin/redaktionstips" className="hidden rounded-md px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex">Redaktionstips</Link><button onClick={() => { setSavedArticles(loadArticlesClient()); setArticlePickerOpen(true); }} className="hidden items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex"><FileText className="h-4 w-4" />Artiklar</button><button onClick={startNew} className="hidden items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 sm:inline-flex"><Plus className="h-4 w-4" />Nytt utkast</button><div className="hidden rounded-lg bg-slate-100 p-1 sm:flex"><button onClick={() => setPreview(false)} className={`rounded-md px-3 py-1.5 text-xs font-medium ${!preview ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>Skriv</button><button onClick={() => setPreview(true)} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${preview ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}><Eye className="h-3.5 w-3.5" /> Förhandsgranska</button></div><button onClick={() => setChecklistOpen(true)} className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] sm:px-4 sm:text-sm"><Send className="h-3.5 w-3.5" />Publicera</button></div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="min-w-0 px-5 py-8 sm:px-10 sm:py-12 lg:px-16">
          <div className="mx-auto max-w-3xl">
            <label htmlFor="cover-upload" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); handleUpload(event.dataTransfer.files[0]); }} className="group relative mb-10 flex min-h-44 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-white transition hover:border-[#D6957F]">
              {draft.coverImage ? <><img src={draft.coverImage} alt="Omslagsbild" className="absolute inset-0 h-full w-full object-cover" /><button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); setImagesOpen(true); }} className="absolute bottom-3 right-3 rounded-md bg-white/95 px-3 py-2 text-xs font-medium text-slate-700 shadow">Byt bildbibliotek</button></> : <div className="text-center"><ImagePlus className="mx-auto mb-2 h-6 w-6 text-slate-400" /><p className="text-sm font-medium text-slate-700">Dra hit en omslagsbild eller välj en</p><p className="mt-1 text-xs text-slate-500">JPG, PNG eller WebP · visas i 16:9</p><div className="mt-4 flex flex-wrap justify-center gap-2"><span className="rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-600">Ladda upp</span><button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); setImagesOpen(true); }} className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 hover:border-[#AFC2D1]">Välj redaktionell bild</button><span className="rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-600">Klistra in bildlänk nedan</span></div></div>}
              <input id="cover-upload" type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => handleUpload(event.target.files?.[0])} />
            </label>
            {<div className="mb-8 grid gap-3 sm:grid-cols-2"><input value={urlInput} onChange={(event) => setUrlInput(event.target.value)} placeholder="Klistra in bild-URL" className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C9755E]" /><button onClick={() => { if (urlInput.startsWith('https://') || urlInput.startsWith('/')) patch('coverImage', urlInput); }} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 hover:border-[#D6957F]">Använd bildlänk</button><input value={draft.coverCaption || ''} onChange={(event) => patch('coverCaption', event.target.value)} placeholder="Bildtext och fotograf" className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#C9755E] sm:col-span-2" /></div>}
            {preview ? <article className="mx-auto max-w-2xl rounded-xl bg-white px-6 py-8 sm:px-12 sm:py-12"><div className="mb-4 text-xs font-bold uppercase tracking-wider text-[#173D58]">{getCategoryName(draft.category)}</div><h1 className="mb-5 font-headline text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">{previewArticle.title}</h1><p className="mb-7 text-xl leading-8 text-slate-600">{previewArticle.ingress}</p>{draft.coverImage && <img src={draft.coverImage} alt={draft.coverCaption || ''} className="mb-8 aspect-video w-full rounded-lg object-cover" />}<ArticleRenderer article={previewArticle} /></article> : <>
              <textarea ref={titleRef} rows={1} value={draft.title} onChange={(event) => { patch('title', event.target.value); if (titleRef.current) { titleRef.current.style.height = 'auto'; titleRef.current.style.height = `${titleRef.current.scrollHeight}px`; } }} placeholder="Skriv en träffsäker rubrik..." className="mb-5 block w-full resize-none overflow-hidden border-0 bg-transparent p-0 font-headline text-4xl font-semibold leading-[1.12] tracking-tight text-slate-950 outline-none placeholder:text-slate-300 sm:text-5xl" />
              <textarea rows={2} value={draft.ingress} onChange={(event) => patch('ingress', event.target.value)} placeholder="Skriv en kort, fångande ingress på 2–3 meningar..." className="mb-8 block w-full resize-y border-0 bg-transparent p-0 text-lg leading-8 text-slate-600 outline-none placeholder:text-slate-300" />
              <div className="sticky top-[72px] z-20 mb-4 flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white/95 p-1.5 shadow-sm backdrop-blur"><ToolbarButton label="Rubrik H2" onClick={() => updateText('\n\n## ', 'Mellanrubrik\n\n', '')}><Type className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Underrubrik H3" onClick={() => updateText('\n\n### ', 'Underrubrik\n\n', '')}>H3</ToolbarButton><ToolbarButton label="Fetstil" onClick={() => updateText('**', 'markerad text', '**')}><Bold className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Kursiv" onClick={() => updateText('*', 'kursiv text', '*')}><Italic className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Punktlista" onClick={() => updateText('\n\n- ', 'Första punkten\n- Andra punkten\n\n', '')}><List className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Numrerad lista" onClick={() => updateText('\n\n1. ', 'Första steget\n2. Andra steget\n\n', '')}><ListOrdered className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Citat" onClick={() => updateText('\n\n> ', 'Skriv ett citat här.\n\n', '')}><Quote className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Faktaruta" onClick={() => updateText('\n\n:::fakta\n**Kortfattat**\n- Punkt ett\n- Punkt två\n:::\n\n', '', '')}><Check className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Jämförelsetabell" onClick={() => updateText('\n\n| Alternativ | Fördel | Att tänka på |\n| --- | --- | --- |\n| Alternativ 1 | Fördel | Nackdel |\n\n', '', '')}><Table2 className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Länk" onClick={() => updateText('[', 'länktext](https://exempel.se)', '')}><Link2 className="h-4 w-4" /></ToolbarButton><ToolbarButton label="Infoga bild" onClick={() => setImagesOpen(true)}><ImagePlus className="h-4 w-4" /></ToolbarButton></div>
              <textarea ref={editorRef} rows={18} value={draft.body} onChange={(event) => patch('body', event.target.value)} placeholder="Börja skriva din artikel här…\n\nHåll styckena korta och använd mellanrubriker för att göra texten lätt att skumma." className="block min-h-[55vh] w-full resize-y border-0 bg-transparent p-0 font-editorial-body text-lg leading-[1.85] text-slate-700 outline-none placeholder:text-slate-300" />
            </>}
          </div>
        </section>
        {!preview && <aside className="border-t border-slate-200 bg-white px-5 py-6 sm:px-8 lg:min-h-[calc(100vh-64px)] lg:border-l lg:border-t-0"><button onClick={() => setSettingsOpen((open) => !open)} className="flex w-full items-center justify-between pb-5 text-left"><span className="text-sm font-semibold text-slate-900">Artikelinställningar</span><ChevronDown className={`h-4 w-4 text-slate-400 transition ${settingsOpen ? '' : '-rotate-90'}`} /></button>{settingsOpen && <div className="space-y-6">
          <div><p className="mb-2 text-xs font-medium text-slate-500">Artikeltyp</p><div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">{([['news','Nyhet'],['guide','Guide'],['native','Partner']] as const).map(([type,label]) => <button key={type} onClick={() => setType(type)} className={`rounded-md px-1 py-2 text-[11px] font-medium ${draft.articleType === type ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}>{label}</button>)}</div></div>
          <Field label="Kategori"><select value={draft.category} onChange={(event) => patch('category', event.target.value as CategorySlug)} className="studio-input">{[['nyheter','Nyheter'],['foretagande','Starta & Driva'],['ekonomi-politik','Ekonomi & Skatt'],['debatt-analys','Tester & Guider']].map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></Field>
          {draft.articleType === 'native' && <div className="rounded-lg border border-[#E7F0F6] bg-[#F1F6F9]/60 p-3"><p className="text-[10px] font-semibold uppercase tracking-wide text-[#173D58]">Partnerartikel</p><p className="mt-1 text-sm font-medium text-slate-800">ANNONS · I samarbete med {siteConfig.partnerBrand.name}</p></div>}
          <Field label="Skribent"><select value={draft.author.name} onChange={(event) => { const author = EDITORIAL_STAFF.find((person) => person.name === event.target.value); if (author) patch('author', author); }} className="studio-input">{EDITORIAL_STAFF.map((person) => <option key={person.name} value={person.name}>{person.name}</option>)}</select></Field>
          <label className="flex items-center justify-between gap-3 text-xs text-slate-700"><span>Visa Bokix-tipslåda</span><input type="checkbox" checked={Boolean(draft.showBokixTip)} onChange={(event) => patch('showBokixTip', event.target.checked)} className="h-4 w-4 accent-[#173D58]" /></label>
          {draft.articleType === 'guide' && <Field label="Kortfattat · en punkt per rad"><textarea rows={3} value={(draft.keyTakeaways || []).join('\n')} onChange={(event) => patch('keyTakeaways', event.target.value.split('\n').filter(Boolean))} placeholder="Viktigaste punkten\nNästa punkt" className="studio-input resize-y" /></Field>}
          <Field label="URL / Slug"><div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5"><p className="mb-1 text-[10px] text-slate-400">{siteConfig.url.replace(/^https?:\/\//, '')}/{draft.category}/</p><input value={draft.slug || slugifySwedish(draft.title)} onChange={(event) => patch('slug', slugifySwedish(event.target.value))} placeholder="artikelnamn" className="w-full bg-transparent text-xs text-slate-700 outline-none" /></div></Field>
          <Field label="Beskrivning för Google"><textarea rows={3} value={draft.seoDescription} onChange={(event) => patch('seoDescription', event.target.value)} placeholder={draft.ingress || 'Skriv en kort sökbeskrivning'} className="studio-input resize-y" /></Field>
          <div className="rounded-lg border border-slate-200 p-3"><p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">Google-förhandsvisning</p><p className="text-sm font-medium text-[#102B3F]">{draft.title || 'Artikelns rubrik'}</p><p className="mt-1 text-[11px] text-[#173D58]">{siteConfig.url.replace(/^https?:\/\//, '')}/{draft.category}/{draft.slug || slugifySwedish(draft.title) || 'artikelnamn'}</p><p className="mt-1 line-clamp-2 text-xs text-slate-500">{draft.seoDescription || draft.ingress || 'Beskrivningen visas i sökresultat.'}</p></div>
        </div>}</aside>}
      </div>
      {imagesOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" onClick={() => setImagesOpen(false)}><section role="dialog" aria-modal="true" aria-label="Välj redaktionell bild" onClick={(event) => event.stopPropagation()} className="max-h-[85vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-headline text-2xl font-semibold">Välj en bild</h2><p className="mt-1 text-sm text-slate-500">Unsplash-bilder med fotografkredit. De är illustrativa och visar inte automatiskt artikelns företag eller händelse.</p></div><button onClick={() => setImagesOpen(false)} aria-label="Stäng" className="rounded-full p-2 hover:bg-slate-100"><X className="h-5 w-5" /></button></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{imageChoices.map((image) => <button key={image.src} onClick={() => { patch('coverImage', image.src); patch('coverCaption', image.caption); setImagesOpen(false); }} className="group overflow-hidden rounded-lg border border-slate-200 text-left hover:border-[#C9755E]"><img src={image.src} alt={image.label} className="aspect-[16/10] w-full object-cover transition group-hover:scale-[1.02]" /><span className="block px-3 py-2 text-xs font-medium text-slate-700">{image.label}</span></button>)}</div></section></div>}
      {articlePickerOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" onClick={() => setArticlePickerOpen(false)}><section role="dialog" aria-modal="true" aria-label="Öppna artikel" onClick={(event) => event.stopPropagation()} className="max-h-[80vh] w-full max-w-xl overflow-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-5 flex items-center justify-between"><div><h2 className="font-headline text-2xl font-semibold">Dina artiklar</h2><p className="mt-1 text-sm text-slate-500">Öppna en artikel för att fortsätta redigera.</p></div><button onClick={() => setArticlePickerOpen(false)} aria-label="Stäng" className="rounded-full p-2 hover:bg-slate-100"><X className="h-5 w-5" /></button></div><div className="divide-y divide-slate-100">{savedArticles.map((article) => <button key={article.id} onClick={() => { setDraft(article); setPreview(false); setArticlePickerOpen(false); }} className="block w-full py-3 text-left hover:bg-slate-50"><span className="block text-sm font-medium text-slate-900">{article.title}</span><span className="mt-1 block text-xs text-slate-500">{getCategoryName(article.category)} · {article.author.name}</span></button>)}</div>{savedArticles.length === 0 && <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">Inga artiklar har sparats i den här webbläsaren ännu.</p>}</section></div>}
      {checklistOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"><section role="dialog" aria-modal="true" aria-label="Publicera artikel" className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"><h2 className="font-headline text-2xl font-semibold">Redo att publicera?</h2><p className="mt-2 text-sm leading-6 text-slate-600">Artikeln sparas i det lokala redaktionsbiblioteket och blir synlig i denna webbläsare.</p><div className="mt-5 space-y-2 rounded-lg bg-slate-50 p-4 text-sm"><CheckRow label="Rubrik" done={Boolean(draft.title.trim())} /><CheckRow label="Ingress" done={Boolean(draft.ingress.trim())} /><CheckRow label="Brödtext" done={Boolean(draft.body.trim())} /><CheckRow label="Kategori" done={Boolean(draft.category)} /></div><div className="mt-5 flex justify-end gap-2"><button onClick={() => setChecklistOpen(false)} className="rounded-md px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-100">Fortsätt skriva</button><button onClick={publish} className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"><Send className="h-4 w-4" />Publicera</button></div></section></div>}
    </main>
  );
}

function getCategoryName(slug: string) { return siteConfig.categories.find((category) => category.slug === slug)?.name ?? 'Nyheter'; }
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="block space-y-2"><span className="text-xs font-medium text-slate-500">{label}</span>{children}</label>; }
function ToolbarButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) { return <button type="button" title={label} aria-label={label} onClick={onClick} className="flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-slate-600 hover:bg-[#F1F6F9] hover:text-[#173D58]">{children}</button>; }
function CheckRow({ label, done }: { label: string; done: boolean }) { return <div className="flex items-center gap-2 text-slate-700"><span className={`flex h-4 w-4 items-center justify-center rounded-full ${done ? 'bg-[#E7F0F6] text-[#173D58]' : 'border border-slate-300 text-transparent'}`}><Check className="h-3 w-3" /></span>{label}</div>; }
