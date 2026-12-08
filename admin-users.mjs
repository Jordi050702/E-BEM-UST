import { json, errorJson } from './_shared/responses.mjs';
import { requireAuth } from './_shared/auth.mjs';
import { getCollection, setCollection } from './_shared/store.mjs';
import { parseJsonBody, sanitizeText } from './_shared/validation.mjs';
import { ROLES } from './_shared/permissions.mjs';
import { recordAuditLog } from './_shared/audit.mjs';

export default async function handler(req) {
  const auth = await requireAuth(req, 'admin:overview');
  if (!auth.ok) return errorJson(auth.status, auth.message);

  if (req.method === 'GET') {
    const users = await getCollection('users', []);
    const safeUsers = users.map(({ password_hash, ...rest }) => rest);
    return json(200, { ok: true, data: safeUsers, available_roles: ROLES });
  }

  if (req.method === 'PATCH') {
    if (auth.user.role !== 'super_admin') {
      return errorJson(403, 'Hanya Super Admin yang dapat mengubah peran pengguna.');
    }
    const body = await parseJsonBody(req);
    if (!body) return errorJson(400, 'Format permintaan tidak valid.');

    const targetId = sanitizeText(body.user_id, 80);
    const nextRole = sanitizeText(body.role, 30);
    const nextStatus = sanitizeText(body.status, 20);

    const users = await getCollection('users', []);
    const idx = users.findIndex(u => u.id === targetId);
    if (idx === -1) return errorJson(404, 'Pengguna tidak ditemukan.');

    if (nextRole && ROLES.includes(nextRole)) users[idx].role = nextRole;
    if (nextStatus && ['active', 'suspended'].includes(nextStatus)) users[idx].status = nextStatus;
    users[idx].updated_at = new Date().toISOString();

    await setCollection('users', users);
    await recordAuditLog({
      actorUserId: auth.user.id,
      action: 'admin.user_update',
      resourceType: 'user',
      resourceId: targetId,
      metadata: { role: users[idx].role, status: users[idx].status }
    });

    const { password_hash, ...safeUser } = users[idx];
    return json(200, { ok: true, data: safeUser });
  }

  return errorJson(405, 'Metode tidak diizinkan.');
}
