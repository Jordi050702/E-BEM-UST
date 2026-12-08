import { json } from './_shared/responses.mjs';
import { clearSessionCookie, getCurrentUser } from './_shared/auth.mjs';
import { recordAuditLog } from './_shared/audit.mjs';

export default async function handler(req) {
  if (req.method !== 'POST') return json(405, { ok: false, error: 'Metode tidak diizinkan.' });
  const user = await getCurrentUser(req);
  if (user) {
    await recordAuditLog({ actorUserId: user.id, action: 'user.logout', resourceType: 'session' });
  }
  const isHttps = (req.headers.get('x-forwarded-proto') || '').includes('https');
  return json(200, { ok: true }, { 'Set-Cookie': clearSessionCookie(isHttps) });
}
