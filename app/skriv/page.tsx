import WritingStudio from '@/components/WritingStudio';
import { requireEditor } from '@/lib/supabase/require-editor';

export const metadata = {
  title: 'Skriv & publicera',
  robots: { index: false, follow: false },
};

export default async function WritePage() {
  await requireEditor();
  return <WritingStudio />;
}
