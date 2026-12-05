import { NextResponse } from 'next/server';
import type { Article } from '@/lib/types';
import { articleToRow } from '@/lib/supabase/article-mapping';
import { createClient } from '@/lib/supabase/server';
import { requireEditor } from '@/lib/supabase/require-editor';

const allowedCategories = new Set(['nyheter', 'naringsliv', 'foretagande', 'ekonomi-politik', 'tech-innovation', 'debatt-analys']);

export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('is_published', true)
      .order('published_at', { ascending: false });
    if (error) return NextResponse.json({ error: 'Artiklarna kunde inte hämtas.' }, { status: 503 });
    return NextResponse.json({ articles: data || [] });
  } catch {
    return NextResponse.json({ error: 'Artikeltjänsten är inte tillgänglig.' }, { status: 503 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await requireEditor();
    const article = await request.json() as Article;
    if (
      !article?.id || !article.title?.trim() || !article.ingress?.trim() ||
      !article.body?.trim() || !article.slug?.trim() || !allowedCategories.has(article.category)
    ) {
      return NextResponse.json({ error: 'Rubrik, ingress, text, URL och kategori krävs.' }, { status: 400 });
    }

    const { error } = await supabase.from('articles').upsert(articleToRow(article, true), { onConflict: 'id' });
    if (error) {
      console.error('Article publish failed:', error.code);
      return NextResponse.json({ error: 'Artikeln kunde inte publiceras. Kontrollera att databasmigreringen är installerad och att URL:en är ledig.' }, { status: 503 });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    const status = message.includes('NEXT_PUBLIC_SUPABASE') ? 503 : 401;
    return NextResponse.json({ error: status === 401 ? 'Logga in med ett redaktionskonto för att publicera.' : 'Databasen är inte konfigurerad.' }, { status });
  }
}
