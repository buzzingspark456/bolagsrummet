'use client';

import type { Article } from '@/lib/types';
import { loadArticlesClient } from '@/lib/articles';
import { getSupabaseConfig } from './config';
import { createClient } from './client';
import { articleFromRow, mergeArticles } from './article-mapping';

export async function getPublishedArticlesClient(): Promise<Article[]> {
  try {
    getSupabaseConfig();
    const supabase = createClient();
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

export async function getAllClientArticles(): Promise<Article[]> {
  return mergeArticles(loadArticlesClient(), await getPublishedArticlesClient());
}
