import { json, errorJson } from './_shared/responses.mjs';
import { ensureSeedData, getCollection, setCollection } from './_shared/store.mjs';
import { requireAuth } from './_shared/auth.mjs';
import { parseJsonBody, sanitizeText } from './_shared/validation.mjs';
import { recordAuditLog } from './_shared/audit.mjs';

export default async function handler(req) {
  if (req.method === 'GET') {
    const { settings } = await ensureSeedData();
    return json(200, { ok: true, data: settings });
  }

  if (req.method === 'PATCH') {
    const auth = await requireAuth(req, 'admin:overview');
    if (!auth.ok) return errorJson(auth.status, auth.message);
    if (auth.user.role !== 'super_admin') {
      return errorJson(403, 'Hanya Super Admin yang dapat mengubah konfigurasi sistem.');
    }

    const body = await parseJsonBody(req);
    if (!body) return errorJson(400, 'Format data tidak valid.');

    const { settings } = await ensureSeedData();
    const updated = {
      ...settings,
      site_name: sanitizeText(body.site_name, 80) || settings.site_name,
      cabinet_name: sanitizeText(body.cabinet_name, 80) || settings.cabinet_name,
      enabled_modules: typeof body.enabled_modules === 'object' && body.enabled_modules !== null
        ? { ...settings.enabled_modules, ...body.enabled_modules }
        : settings.enabled_modules,
      updated_at: new Date().toISOString()
    };

    await setCollection('site_settings', updated);
    await recordAuditLog({
      actorUserId: auth.user.id,
      action: 'admin.settings_update',
      resourceType: 'site_settings'
    });

    return json(200, { ok: true, data: updated });
  }

  return errorJson(405, 'Metode tidak diizinkan.');
}
