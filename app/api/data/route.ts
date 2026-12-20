import { NextResponse } from 'next/server';
import { getStore } from '@/lib/db';
import { COLLECTIONS } from '@/lib/vocab';

export const dynamic = 'force-dynamic';

const LIMITS: Record<string, number> = { opps: 2000, noms: 5000, members: 5000, verifs: 5000, clicks: 5000, opens: 5000, flags: 5000, visits: 5000 };

// Everything the app needs in one read. All of it is anonymous.
export async function GET() {
  try {
    const store = getStore();
    const out: Record<string, any[]> = {};
    await Promise.all(COLLECTIONS.map(async col => {
      const rows = await store.list(col, LIMITS[col]);
      out[col] = rows.filter(r => !r.data?.hidden).map(r => ({ id: r.id, ...r.data }));
    }));
    return NextResponse.json(out, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e: any) {
    return NextResponse.json({ error: 'Could not load data.' }, { status: 500 });
  }
}
