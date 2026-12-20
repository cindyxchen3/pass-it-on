import { NextResponse } from 'next/server';
import { getStore } from '@/lib/db';
import { readUid, clientIp } from '@/lib/session';
import { allow } from '@/lib/ratelimit';
import { handlers, ID_OK } from '@/lib/validate';

export const dynamic = 'force-dynamic';
const fail = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const uid = readUid(req);
  if (!uid) return fail(401, 'Reload the page and try again.');
  if (!allow('w:' + uid, 120, 10 * 60_000) || !allow('wi:' + clientIp(req), 400, 10 * 60_000)) return fail(429, 'Slow down a little and try again.');

  let body: any;
  try {
    const text = await req.text();
    if (text.length > 20_000) return fail(413, 'That’s too big.');
    body = JSON.parse(text);
  } catch { return fail(400, 'Bad request.'); }

  const col = String(body?.col || ''), id = String(body?.id || '');
  const op = body?.op === 'update' ? 'update' : 'set';
  const handler = handlers[col];
  if (!handler || !ID_OK.test(id)) return fail(400, 'Bad request.');

  try {
    const store = getStore();
    const existing = await store.get(col, id);
    const r = await handler({ uid, id, op, data: body?.data ?? {}, existing, store });
    if ('error' in r) return fail(r.status, r.error);
    if (!r.skip) await store.put({ col, id, owner: r.owner, data: r.data });
    return NextResponse.json({ ok: true, doc: { id, ...r.data } });
  } catch (e: any) {
    return fail(500, 'Couldn’t save that. Try again.');
  }
}
