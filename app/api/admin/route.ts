import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getStore } from '@/lib/db';
import { COLLECTIONS } from '@/lib/vocab';
import { allow } from '@/lib/ratelimit';
import { clientIp } from '@/lib/session';

export const dynamic = 'force-dynamic';

function authorized(req: Request) {
  const want = process.env.ADMIN_KEY;
  const got = req.headers.get('x-admin-key') || '';
  if (!want || !got) return false;
  const a = Buffer.from(want), b = Buffer.from(got);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Remove spam: POST { "col": "opps", "id": "o-abc123" } with header x-admin-key.
export async function POST(req: Request) {
  if (!allow('a:' + clientIp(req), 30, 10 * 60_000)) return NextResponse.json({ error: 'Slow down.' }, { status: 429 });
  if (!authorized(req)) return NextResponse.json({ error: 'Not allowed.' }, { status: 401 });
  const body = await req.json().catch(() => null);
  const col = String(body?.col || ''), id = String(body?.id || '');
  if (!(COLLECTIONS as readonly string[]).includes(col) || !id) return NextResponse.json({ error: 'Bad request.' }, { status: 400 });
  await getStore().del(col, id);
  return NextResponse.json({ ok: true });
}
