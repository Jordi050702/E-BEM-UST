import crypto from 'node:crypto';
import { getCollection } from './store.mjs';
import { hasPermission } from './permissions.mjs';

const COOKIE_NAME = 'ebem_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function getSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  if (process.env.NETLIFY && process.env.CONTEXT === 'production') {
    throw new Error('SESSION_SECRET wajib diatur di Environment Variables Netlify untuk production.');
  }
  return 'dev-only-insecure-fallback-secret-change-me';
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

export function signSessionToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
  return `${data}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function buildSessionCookie(token, isHttps = true) {
  const parts = [
    `${COOKIE_NAME}=${token}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie(isHttps = true) {
  const parts = [`${COOKIE_NAME}=`, 'HttpOnly', 'Path=/', 'SameSite=Lax', 'Max-Age=0'];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

export function parseCookieToken(req) {
  const cookieHeader = req.headers.get('cookie') || '';
  const match = cookieHeader.split(';').map(s => s.trim()).find(s => s.startsWith(`${COOKIE_NAME}=`));
  return match ? match.slice(COOKIE_NAME.length + 1) : null;
}

export async function getCurrentUser(req) {
  const token = parseCookieToken(req);
  const session = verifySessionToken(token);
  if (!session) return null;
  const users = await getCollection('users', []);
  const user = users.find(u => u.id === session.uid && u.status === 'active');
  if (!user) return null;
  const { password_hash, ...safeUser } = user;
  return safeUser;
}

export async function requireAuth(req, requiredPermission = null) {
  const user = await getCurrentUser(req);
  if (!user) return { ok: false, status: 401, message: 'Silakan login terlebih dahulu.' };
  if (requiredPermission && !hasPermission(user.role, requiredPermission)) {
    return { ok: false, status: 403, message: 'Anda tidak memiliki hak akses untuk tindakan ini.' };
  }
  return { ok: true, user };
}
