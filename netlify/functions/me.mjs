import { json } from './_shared/responses.mjs';
import { getCurrentUser } from './_shared/auth.mjs';
import { ROLE_PERMISSIONS } from './_shared/permissions.mjs';

export default async function handler(req) {
  if (req.method !== 'GET') return json(405, { ok: false, error: 'Metode tidak diizinkan.' });
  const user = await getCurrentUser(req);
  if (!user) return json(200, { ok: true, user: null, permissions: ROLE_PERMISSIONS.pengunjung });
  return json(200, { ok: true, user, permissions: ROLE_PERMISSIONS[user.role] || [] });
}
