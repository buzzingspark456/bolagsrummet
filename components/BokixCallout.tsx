import AdSlot from './AdSlot';
import type { AdTheme } from '@/lib/ads';

export function BokixInlineCallout({ theme = 'bookkeeping' }: { theme?: AdTheme }) {
  return <AdSlot position="in-article" theme={theme} />;
}

export function BokixSidebarPromo({ theme = 'startup' }: { theme?: AdTheme }) {
  return <AdSlot position="sidebar-sticky" theme={theme} />;
}
