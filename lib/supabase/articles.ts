import type { Article } from '@/lib/types';
import { getSupabaseConfig } from './config';
import { createClient as createServerClient } from './server';
import { articleFromRow } from './article-mapping';

export async function getPublishedArticlesServer(): Promise<Article[]> {
  try {
    getSupabaseConfig();
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('is_published', true)
      .order('published_at', { ascending: false });
    if (error || !data) return [];
    return data.map((row) => articleFromRow(row as Record<string, unknown>));
  } catch {
    return [];
  }
}
