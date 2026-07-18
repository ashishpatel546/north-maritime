import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'admin_auth';
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error('ADMIN_SESSION_SECRET env var is not set');
  return secret;
}

function toBase64Url(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmacSign(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return toBase64Url(signature);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Creates a signed session token: "<expiryEpochSeconds>.<hmacSignature>" */
export async function createSessionToken(): Promise<string> {
  const secret = getSecret();
  const expires = Math.floor(Date.now() / 1000) + ADMIN_COOKIE_MAX_AGE;
  const payload = String(expires);
  const signature = await hmacSign(payload, secret);
  return `${payload}.${signature}`;
}

/** Verifies a session token's HMAC signature and expiry */
export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;

  const expires = Number(payload);
  if (!Number.isFinite(expires) || Date.now() / 1000 > expires) return false;

  const expected = await hmacSign(payload, getSecret());
  return timingSafeEqual(expected, signature);
}

/** Returns true if the current request has a valid, correctly signed admin session cookie */
export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
}
