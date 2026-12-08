import { getStore } from '@netlify/blobs';
import fs from 'node:fs';
import path from 'node:path';

const STORE_NAME = 'ebem-ft-ust-data';
const LOCAL_FALLBACK_FILE = path.resolve(process.cwd(), '.netlify', 'local-blobs.json');

const DEFAULT_STUDY_PROGRAMS = [
  { id: 'sp-ti', code: 'TI', name: 'Teknik Industri', is_active: true, sort_order: 1 },
  { id: 'sp-tif', code: 'TIF', name: 'Teknik Informatika', is_active: true, sort_order: 2 },
  { id: 'sp-ts', code: 'TS', name: 'Teknik Sipil', is_active: true, sort_order: 3 },
  { id: 'sp-tm', code: 'TM', name: 'Teknik Mesin', is_active: true, sort_order: 4 }
];

const DEFAULT_SETTINGS = {
  site_name: 'E-BEM FT UST',
  organization_name: 'BEM Fakultas Teknik Universitas Sarjanawiyata Tamansiswa',
  cabinet_name: 'Kabinet Swakarsa',
  portal_ust_url: 'https://portal.ustjogja.ac.id/',
  sipedar_url: 'https://sipedar.ustjogja.ac.id/',
  ust_web_url: 'https://www.ustjogja.ac.id/',
  enabled_modules: {
    beranda: true,
    layanan_mahasiswa: true,
    internal_hub: true,
    pusat_karir: true,
    apresiasi: true,
    etalase_teknik: true,
    event_center: true,
    student_center: true,
    pusat_informasi: true,
    portal_kampus: true,
    asisten_digital: true
  },
  updated_at: new Date().toISOString()
};

function readLocalFile() {
  try {
    if (!fs.existsSync(LOCAL_FALLBACK_FILE)) return {};
    return JSON.parse(fs.readFileSync(LOCAL_FALLBACK_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function writeLocalFile(data) {
  fs.mkdirSync(path.dirname(LOCAL_FALLBACK_FILE), { recursive: true });
  fs.writeFileSync(LOCAL_FALLBACK_FILE, JSON.stringify(data, null, 2));
}

function getBlobClient() {
  try {
    if (process.env.NETLIFY || process.env.NETLIFY_BLOBS_CONTEXT) {
      return getStore({ name: STORE_NAME, consistency: 'strong' });
    }
  } catch {
    // Fallback ke penyimpanan lokal untuk development non-Netlify
  }
  return null;
}

export async function getCollection(key, defaultValue = []) {
  const client = getBlobClient();
  if (client) {
    const val = await client.get(key, { type: 'json' });
    return val ?? defaultValue;
  }
  const all = readLocalFile();
  return all[key] ?? defaultValue;
}

export async function setCollection(key, value) {
  const client = getBlobClient();
  if (client) {
    await client.setJSON(key, value);
    return;
  }
  const all = readLocalFile();
  all[key] = value;
  writeLocalFile(all);
}

export async function ensureSeedData() {
  let programs = await getCollection('study_programs', null);
  if (!programs || programs.length === 0) {
    await setCollection('study_programs', DEFAULT_STUDY_PROGRAMS);
    programs = DEFAULT_STUDY_PROGRAMS;
  }
  let settings = await getCollection('site_settings', null);
  if (!settings) {
    await setCollection('site_settings', DEFAULT_SETTINGS);
    settings = DEFAULT_SETTINGS;
  }
  return { programs, settings, storageMode: getBlobClient() ? 'netlify-blobs' : 'local-fallback' };
}
