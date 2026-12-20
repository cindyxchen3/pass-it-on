import { NextResponse } from 'next/server';
import { readUid, clientIp } from '@/lib/session';
import { allow } from '@/lib/ratelimit';
import { ask, parseJson, prompts } from '@/lib/ai';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;
const fail = (status: number, code: string, error: string) => NextResponse.json({ error, code }, { status });

// The prompts live here, not in the browser, so nobody can use your API key as a free chatbot.
export async function POST(req: Request) {
  const uid = readUid(req);
  if (!uid) return fail(401, 'no_session', 'Reload the page and try again.');
  if (!process.env.ANTHROPIC_API_KEY) return fail(503, 'ai_unavailable', 'AI is not set up.');
  if (!allow('ai:' + uid, 20, 60 * 60_000) || !allow('aii:' + clientIp(req), 60, 60 * 60_000)) return fail(429, 'rate_limited', 'Too many requests. Try again later.');

  const body: any = await req.json().catch(() => null);
  try {
    switch (body?.task) {
      case 'extract': {
        const raw = typeof body.raw === 'string' ? body.raw : '';
        if (raw.trim().length < 30) return fail(400, 'bad_request', 'Paste the listing first.');
        return NextResponse.json({ json: parseJson(await ask(prompts.extract(raw))) });
      }
      case 'why': {
        if (!Array.isArray(body.items) || !body.items.length) return fail(400, 'bad_request', 'Nothing to explain.');
        return NextResponse.json({ json: parseJson(await ask(prompts.why(body.student || {}, body.items), 1200)) });
      }
      case 'polish': {
        const msg = typeof body.msg === 'string' ? body.msg : '';
        if (!msg) return fail(400, 'bad_request', 'Nothing to rewrite.');
        return NextResponse.json({ text: await ask(prompts.polish(msg), 300) });
      }
      default: return fail(400, 'bad_request', 'Unknown task.');
    }
  } catch (e: any) {
    const status = e?.status === 429 ? 429 : 502;
    return fail(status, status === 429 ? 'rate_limited' : 'upstream_error', 'Claude couldn’t answer.');
  }
}
