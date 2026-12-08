import { json } from './_shared/responses.mjs';
import { ensureSeedData } from './_shared/store.mjs';

export default async function handler() {
  try {
    const { programs, storageMode } = await ensureSeedData();
    return json(200, {
      ok: true,
      service: 'ebem-ft-ust-api',
      storage: storageMode,
      study_programs_count: programs.length,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return json(500, { ok: false, error: 'Gagal memeriksa status sistem.' });
  }
}
