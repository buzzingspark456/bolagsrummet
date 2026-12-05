import { redirect } from 'next/navigation';
import { createClient } from './server';

export async function requireEditor() {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;

  if (claimsError || !claims?.sub) {
    redirect('/logga-in?next=%2Fadmin');
  }

  const { data: editor, error } = await supabase
    .from('editorial_admins')
    .select('user_id')
    .eq('user_id', claims.sub)
    .maybeSingle();

  if (error || !editor) {
    redirect('/logga-in?access=denied');
  }

  return supabase;
}
