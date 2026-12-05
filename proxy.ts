import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/update-session';

export async function proxy(request: NextRequest) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    return NextResponse.next({ request });
  }

  return updateSession(request);
}

export const config = {
  matcher: ['/admin/:path*', '/skriv/:path*', '/logga-in', '/konto/:path*', '/auth/:path*'],
};
