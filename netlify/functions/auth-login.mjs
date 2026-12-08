import { json, errorJson } from './_shared/responses.mjs';
import { parseJsonBody, sanitizeText, isValidEmail } from './_shared/validation.mjs';
import { getCollection, setCollection } from './_shared/store.mjs';
import { verifyPassword, signSessionToken, buildSessionCookie } from './_shared/auth.mjs';
import { checkRateLimit } from './_shared/rate-limit.mjs';
import { recordAuditLog } from './_shared/audit.mjs';

export default async function handler(req) {
  if (req.method !== 'POST') return errorJson(405, 'Metode tidak diizinkan.');
  const ip = req.headers.get('x-nf-client-connection-ip') || 'local';
  if (!checkRateLimit(`login:${ip}`, 15, 60_000)) {
    return errorJson(429, 'Terlalu banyak percobaan login. Tunggu 1 menit.');
  }

  const body = await parseJsonBody(req);
  if (!body) return errorJson(400, 'Format permintaan tidak valid.');

  const email = sanitizeText(body.email, 160).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  if (!isValidEmail(email) || !password) {
    return errorJson(400, 'Email dan password wajib diisi.');
  }

  const users = await getCollection('users', []);
  const idx = users.findIndex(u => u.email === email);
  if (idx === -1 || !verifyPassword(password, users[idx].password_hash)) {
    return errorJson(401, 'Email atau password salah.', 'INVALID_CREDENTIALS');
  }
  if (users[idx].status !== 'active') {
    return errorJson(403, 'Akun Anda sedang dinonaktifkan.', 'ACCOUNT_SUSPENDED');
  }

  users[idx].last_login_at = new Date().toISOString();
  await setCollection('users', users);
  await recordAuditLog({
    actorUserId: users[idx].id,
    action: 'user.login',
    resourceType: 'session',
    resourceId: users[idx].id
  });

  const token = signSessionToken({ uid: users[idx].id, role: users[idx].role, exp: Date.now() + 604800_000 });
  const isHttps = (req.headers.get('x-forwarded-proto') || '').includes('https');
  const { password_hash, ...safeUser } = users[idx];

  return json(200, { ok: true, user: safeUser }, { 'Set-Cookie': buildSessionCookie(token, isHttps) });
}
