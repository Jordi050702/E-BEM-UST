import { json } from './_shared/responses.mjs';
import { ensureSeedData } from './_shared/store.mjs';

export default async function handler(req) {
  if (req.method !== 'GET') return json(405, { ok: false, error: 'Metode tidak diizinkan.' });
  const { programs } = await ensureSeedData();
  return json(200, { ok: true, data: programs });
}
