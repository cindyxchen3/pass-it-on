import { createClient, SupabaseClient } from '@supabase/supabase-js';

export type Doc = { col: string; id: string; owner: string | null; data: any; created_at: string; updated_at: string };

export interface Store {
  kind: 'supabase' | 'memory';
  list(col: string, limit: number): Promise<Doc[]>;
  get(col: string, id: string): Promise<Doc | null>;
  put(doc: { col: string; id: string; owner: string | null; data: any }): Promise<void>;
  count(col: string, owner: string): Promise<number>;
  del(col: string, id: string): Promise<void>;
}

class SupabaseStore implements Store {
  kind = 'supabase' as const;
  constructor(private db: SupabaseClient) {}
  async list(col: string, limit: number) {
    const { data, error } = await this.db.from('docs').select('*').eq('col', col).order('updated_at', { ascending: false }).limit(limit);
    if (error) throw new Error(error.message);
    return (data || []) as Doc[];
  }
  async get(col: string, id: string) {
    const { data, error } = await this.db.from('docs').select('*').eq('col', col).eq('id', id).maybeSingle();
    if (error) throw new Error(error.message);
    return (data as Doc) || null;
  }
  async put(d: { col: string; id: string; owner: string | null; data: any }) {
    const { error } = await this.db.from('docs').upsert(
      { col: d.col, id: d.id, owner: d.owner, data: d.data, updated_at: new Date().toISOString() },
      { onConflict: 'col,id' }
    );
    if (error) throw new Error(error.message);
  }
  async count(col: string, owner: string) {
    const { count, error } = await this.db.from('docs').select('id', { count: 'exact', head: true }).eq('col', col).eq('owner', owner);
    if (error) throw new Error(error.message);
    return count || 0;
  }
  async del(col: string, id: string) {
    const { error } = await this.db.from('docs').delete().eq('col', col).eq('id', id);
    if (error) throw new Error(error.message);
  }
}

// Used when no Supabase keys are set, so `npm run dev` works with zero setup.
// Data lives in memory and resets when the server restarts.
class MemoryStore implements Store {
  kind = 'memory' as const;
  private m: Map<string, Doc>;
  constructor() {
    const g = globalThis as any;
    this.m = g.__pioMem || (g.__pioMem = new Map());
  }
  private k = (c: string, i: string) => c + '\u0000' + i;
  async list(col: string, limit: number) {
    return [...this.m.values()].filter(d => d.col === col).sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1)).slice(0, limit);
  }
  async get(col: string, id: string) { return this.m.get(this.k(col, id)) || null; }
  async put(d: { col: string; id: string; owner: string | null; data: any }) {
    const now = new Date().toISOString();
    const prev = this.m.get(this.k(d.col, d.id));
    this.m.set(this.k(d.col, d.id), { ...d, created_at: prev ? prev.created_at : now, updated_at: now });
  }
  async count(col: string, owner: string) { return [...this.m.values()].filter(d => d.col === col && d.owner === owner).length; }
  async del(col: string, id: string) { this.m.delete(this.k(col, id)); }
}

let cached: Store | null = null;
export function getStore(): Store {
  if (cached) return cached;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (url && key) {
    cached = new SupabaseStore(createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } }));
  } else {
    if (process.env.NODE_ENV === 'production') console.warn('Pass It On: SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set. Using temporary in-memory storage.');
    cached = new MemoryStore();
  }
  return cached;
}
