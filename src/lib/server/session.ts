import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'ebt_admin';
export const SESSION_HOURS = 8;
export type Session = { sub: string; email: string; name: string; role: 'admin' | 'editor' };

/**
 * Signing key: AUTH_SECRET when provided (32+ chars); otherwise derived with SHA-256 from the server-only
 * database URL, which already contains a strong random password. This means no extra secret has to be
 * created by hand when deploying. Works in both the Node and Edge runtimes.
 */
let cached: Uint8Array | null = null;
async function key(): Promise<Uint8Array> {
  if (cached) return cached;
  const explicit = process.env.AUTH_SECRET;
  if (explicit && explicit.length >= 32) return (cached = new TextEncoder().encode(explicit));
  const db = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!db) throw new Error('Set AUTH_SECRET (32+ characters) or DATABASE_URL');
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`ebt-admin-session|${db}`));
  return (cached = new Uint8Array(digest));
}

export async function signSession(s: Session) {
  return new SignJWT({ email: s.email, name: s.name, role: s.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(s.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_HOURS}h`)
    .sign(await key());
}

export async function verifySession(token: string | undefined): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, await key(), { algorithms: ['HS256'] });
    return { sub: String(payload.sub), email: String(payload.email), name: String(payload.name), role: payload.role === 'admin' ? 'admin' : 'editor' };
  } catch {
    return null;
  }
}
