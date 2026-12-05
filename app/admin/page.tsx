import WritingStudio from '@/components/WritingStudio';
import { requireEditor } from '@/lib/supabase/require-editor';

export const metadata = {
  title: 'Redaktionsstudio',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  await requireEditor();
  return <WritingStudio />;
}
