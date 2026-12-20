import { NextResponse } from 'next/server';
import { readUid, newUid, cookieValue, COOKIE, cookieOptions } from '@/lib/session';
import { getStore } from '@/lib/db';

export const dynamic = 'force-dynamic';

// Gives the browser an anonymous id (no log in) and says which features are on.
export async function GET(req: Request) {
  let uid = readUid(req);
  const fresh = !uid;
  if (!uid) uid = newUid();
  const res = NextResponse.json({ uid, ai: !!process.env.ANTHROPIC_API_KEY, storage: getStore().kind }, { headers: { 'Cache-Control': 'no-store' } });
  if (fresh) res.cookies.set(COOKIE, cookieValue(uid), cookieOptions);
  return res;
}
