import { TAGS, KINDS, PAYS, WHERE, LEVELS, CITS } from './vocab';
import type { Doc, Store } from './db';

export const sid = (s: string) => s.replace(/[^A-Za-z0-9_\-.~:@+]/g, '-');
export const ID_OK = /^[A-Za-z0-9_\-.~:@+]{1,200}$/;
const OPP_REF = /^[A-Za-z0-9_-]{1,60}$/;
const VIA = /^(organic|nom|share|ref:[a-z0-9-]{1,24})$/;
const UID = /^u-[a-f0-9]{18}$/;

const str = (v: any, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const arr = (v: any): any[] => (Array.isArray(v) ? v : []);
const pick = <T extends string>(v: any, list: readonly T[], d: T): T => (list.includes(v) ? v : d);
const https = (v: any) => {
  try { const u = new URL(String(v || '').trim()); return u.protocol === 'https:' ? u.href.slice(0, 300) : ''; } catch { return ''; }
};

export function cleanOpp(x: any) {
  const title = str(x?.title, 120);
  if (!title) return null;
  const lv = arr(x.levels).filter(v => (LEVELS as readonly string[]).includes(v));
  const closes = str(x.closes, 10);
  return {
    title,
    org: str(x.org, 80),
    kind: pick(x.kind, KINDS, 'program'),
    summary: str(x.summary, 240),
    levels: lv.length ? (lv.includes('all') ? ['all'] : [...new Set(lv)]) : ['all'],
    citizen: pick(x.citizen, CITS, 'any'),
    tags: [...new Set(arr(x.tags).filter(t => (TAGS as readonly string[]).includes(t)))].slice(0, 5),
    pay: pick(x.pay, PAYS, 'varies'),
    timing: str(x.timing, 80),
    link: https(x.link),
    where: pick(x.where, WHERE, 'flex'),
    stanfordOnly: x.stanfordOnly === true,
    closes: /^\d{4}-\d{2}-\d{2}$/.test(closes) ? closes : '',
    reqs: arr(x.reqs).map(s => str(s, 140)).filter(Boolean).slice(0, 4)
  };
}

export type Ctx = { uid: string; id: string; op: 'set' | 'update'; data: any; existing: Doc | null; store: Store };
export type Result =
  | { error: string; status: number }
  | { data: any; owner: string | null; skip?: boolean };

const err = (status: number, error: string): Result => ({ status, error });
const ok = (data: any, owner: string | null, skip = false): Result => ({ data, owner, skip });
const PER_USER_CAP = 2000;

// One handler per collection. The server never trusts ids or owners from the client:
// it stamps the anonymous uid from the signed cookie onto everything.
export const handlers: Record<string, (c: Ctx) => Promise<Result>> = {
  async opps(c) {
    if (c.existing) return err(409, 'That listing already exists.');
    if (!/^o-[a-z0-9]{6,24}$/.test(c.id)) return err(400, 'Bad listing id.');
    const o = cleanOpp(c.data);
    if (!o) return err(400, 'A listing needs a title.');
    if ((await c.store.count('opps', c.uid)) >= 40) return err(429, 'You’ve reached the limit of 40 listings.');
    return ok({ ...o, addedBy: c.uid, handle: str(c.data.handle, 60), extracted: c.data.extracted === 'ai' ? 'ai' : 'rules', edits: 0, createdAt: Date.now() }, c.uid);
  },

  async verifs(c) {
    const oppId = str(c.data?.oppId, 60);
    if (!OPP_REF.test(oppId) || c.id !== sid(oppId + '_' + c.uid)) return err(400, 'Bad vote.');
    const status = c.data?.status === 'closed' ? 'closed' : c.data?.status === 'open' ? 'open' : '';
    if (!status) return err(400, 'Bad vote.');
    if (!c.existing && (await c.store.count('verifs', c.uid)) >= 500) return err(429, 'Too many votes.');
    return ok({ oppId, by: c.uid, status, at: Date.now() }, c.uid);
  },

  async noms(c) {
    if (c.existing) {
      // Anyone but the sender can claim an unclaimed invite. Nothing else can change.
      if (c.existing.owner === c.uid) return err(403, 'That’s your own invite.');
      if (c.existing.data?.status === 'claimed') return err(409, 'Already claimed.');
      return ok({ ...c.existing.data, status: 'claimed', claimedBy: c.uid, claimedAt: Date.now() }, c.existing.owner);
    }
    if (!/^n-[a-z0-9]{6,24}$/.test(c.id)) return err(400, 'Bad invite id.');
    const oppId = str(c.data?.oppId, 60);
    if (!OPP_REF.test(oppId)) return err(400, 'Bad invite.');
    if ((await c.store.count('noms', c.uid)) >= 100) return err(429, 'You’ve sent too many invites.');
    return ok({
      oppId, oppTitle: str(c.data.oppTitle, 120), oppOrg: str(c.data.oppOrg, 80), oppLink: https(c.data.oppLink),
      from: c.uid, fromHandle: str(c.data.fromHandle, 60), friend: str(c.data.friend, 40), note: str(c.data.note, 160),
      variant: c.data.variant === 'personal' ? 'personal' : 'generic', status: 'sent', createdAt: Date.now()
    }, c.uid);
  },

  async members(c) {
    if (c.id !== c.uid) return err(403, 'Not allowed.');
    if (c.existing) return ok({ ...c.existing.data, handle: str(c.data?.handle, 60) || c.existing.data.handle }, c.uid);
    const via = VIA.test(c.data?.via) ? c.data.via : 'organic';
    const viaId = OPP_REF.test(str(c.data?.viaId, 60)) ? str(c.data.viaId, 60) : '';
    const viaUser = UID.test(c.data?.viaUser) ? c.data.viaUser : '';
    return ok({ handle: str(c.data?.handle, 60), via, viaId, viaUser, joinedAt: Date.now() }, c.uid);
  },

  async visits(c) {
    if (c.id !== c.uid) return err(403, 'Not allowed.');
    if (c.existing) return ok(c.existing.data, c.uid, true);
    return ok({ at: Date.now(), via: VIA.test(c.data?.via) ? c.data.via : 'organic' }, c.uid);
  }
};

// clicks, opens and flags share one shape: one record per person per listing.
for (const col of ['clicks', 'opens', 'flags']) {
  handlers[col] = async c => {
    const oppId = str(c.data?.oppId, 60);
    if (!OPP_REF.test(oppId) || c.id !== sid(oppId + '_' + c.uid)) return err(400, 'Bad request.');
    if (c.existing) return ok(c.existing.data, c.uid, true);
    if ((await c.store.count(col, c.uid)) >= PER_USER_CAP) return err(429, 'Too many requests.');
    return ok({ oppId, by: c.uid, at: Date.now() }, c.uid);
  };
}
