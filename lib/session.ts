import crypto from 'crypto';

// No log in. Each browser gets a random anonymous id in a signed, httpOnly cookie.
// The server trusts only this cookie (never an id sent in a request body).
export const COOKIE = 'pio';

function secret() {
  return process.env.SESSION_SECRET ||
    crypto.createHash('sha256').update('pio:' + (process.env.SUPABASE_SERVICE_ROLE_KEY || 'dev-secret-change-me')).digest('hex');
}
const sign = (uid: string) => crypto.createHmac('sha256', secret()).update(uid).digest('base64url').slice(0, 22);

export const newUid = () => 'u-' + crypto.randomBytes(9).toString('hex');
export const cookieValue = (uid: string) => `${uid}.${sign(uid)}`;

export function readUid(req: Request): string | null {
  const raw = req.headers.get('cookie') || '';
  const m = raw.split(/;\s*/).find(p => p.startsWith(COOKIE + '='));
  if (!m) return null;
  const v = decodeURIComponent(m.slice(COOKIE.length + 1));
  const i = v.lastIndexOf('.');
  if (i < 1) return null;
  const uid = v.slice(0, i), sig = v.slice(i + 1);
  if (!/^u-[a-f0-9]{18}$/.test(uid)) return null;
  const want = sign(uid);
  if (sig.length !== want.length) return null;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want)) ? uid : null;
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 60 * 60 * 24 * 365
};

export function clientIp(req: Request) {
  return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';
}
