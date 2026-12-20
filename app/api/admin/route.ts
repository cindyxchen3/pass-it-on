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

// Aggregate private dashboard stats. No anonymous ids or profile answers are returned.
export async function GET(req: Request) {
  if (!authorized(req)) return NextResponse.json({ error: 'Not allowed.' }, { status: 401 });
  try {
    const store = getStore();
    const collections = ['opps','noms','members','verifs','clicks','opens','flags','visits'] as const;
    const rows = await Promise.all(collections.map(async col => [col, await store.list(col, 5000)] as const));
    const data = Object.fromEntries(rows.map(([col, docs]) => [col, docs.map(doc => ({ id: doc.id, ...doc.data }))]));
    const opps = data.opps as any[];
    const noms = data.noms as any[];
    const members = data.members as any[];
    const verifs = data.verifs as any[];
    const visits = data.visits as any[];
    const clicks = data.clicks as any[];
    const flags = data.flags as any[];

    const verifiedIds = new Set(verifs.filter(v => v.status === 'open').map(v => v.oppId));
    const secondGenIds = new Set([
      ...members.filter(m => m.via === 'nom' || m.via === 'share').map(m => m.id),
      ...noms.filter(n => n.status === 'claimed' && n.claimedBy).map(n => n.claimedBy),
    ]);
    const sourceCount = (arr: any[], key: string) => arr.reduce((out: Record<string, number>, row) => {
      const source = row[key] || 'organic';
      out[source] = (out[source] || 0) + 1;
      return out;
    }, {});
    const visitsBySource = sourceCount(visits, 'via');
    const membersBySource = sourceCount(members, 'via');
    const sources = [...new Set([...Object.keys(visitsBySource), ...Object.keys(membersBySource)])].map(source => ({
      source,
      visitors: visitsBySource[source] || 0,
      joined: membersBySource[source] || 0,
      conversion: visitsBySource[source] ? Math.round(((membersBySource[source] || 0) / visitsBySource[source]) * 100) : 0,
    }));
    const variants = ['generic','personal'].map(variant => {
      const sent = noms.filter(n => n.variant === variant).length;
      const claimed = noms.filter(n => n.variant === variant && n.status === 'claimed').length;
      return { variant, sent, claimed, conversion: sent ? Math.round(claimed / sent * 100) : 0 };
    });
    const aiCounts = opps.reduce((out: Record<string, number>, opp) => {
      const mode = opp.extracted === 'ai' ? 'ai' : 'rules';
      out[mode] = (out[mode] || 0) + 1;
      return out;
    }, {});

    return NextResponse.json({
      storage: getStore().kind,
      aiConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
      metrics: {
        uniqueVisitors: visits.length,
        contributors: new Set(opps.map(opp => opp.addedBy).filter(Boolean)).size,
        verifiedOpportunities: opps.filter(opp => verifiedIds.has(opp.id)).length,
        friendNominations: noms.length,
        claimedNominations: noms.filter(n => n.status === 'claimed').length,
        secondGenerationUsers: secondGenIds.size,
        applicationClicks: clicks.length,
        notAFitFlags: flags.length,
      },
      sources,
      variants,
      ai: { ai: aiCounts.ai || 0, rules: aiCounts.rules || 0 },
      listings: opps.map(opp => ({
        id: opp.id,
        title: opp.title || '',
        organization: opp.org || '',
        source: opp.src || '',
        addedBy: opp.addedBy || '',
      })),
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Could not load dashboard data.' }, { status: 500 });
  }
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
