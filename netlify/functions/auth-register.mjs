import crypto from 'node:crypto';
import { json, errorJson } from './_shared/responses.mjs';
import { parseJsonBody, sanitizeText, isValidEmail } from './_shared/validation.mjs';
import { ensureSeedData, getCollection, setCollection } from './_shared/store.mjs';
import { hashPassword, signSessionToken, buildSessionCookie } from './_shared/auth.mjs';
import { checkRateLimit } from './_shared/rate-limit.mjs';
import { recordAuditLog } from './_shared/audit.mjs';

export default async function handler(req) {
  if (req.method !== 'POST') return errorJson(405, 'Metode tidak diizinkan.', 'METHOD_NOT_ALLOWED');
  const ip = req.headers.get('x-nf-client-connection-ip') || 'local';
  if (!checkRateLimit(`register:${ip}`, 10, 60_000)) {
    return errorJson(429, 'Terlalu banyak percobaan. Coba lagi sebentar.', 'RATE_LIMITED');
  }

  const body = await parseJsonBody(req);
  if (!body) return errorJson(400, 'Format data tidak valid.', 'INVALID_BODY');

  const fullName = sanitizeText(body.full_name, 120);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  const studentNumber = sanitizeText(body.student_number, 30);
  const studyProgramCode = sanitizeText(body.study_program_code, 10).toUpperCase();
  const bootstrapKey = typeof body.bootstrap_key === 'string' ? body.bootstrap_key : '';

  if (fullName.length < 3) return errorJson(400, 'Nama lengkap minimal 3 karakter.');
  if (!isValidEmail(email)) return errorJson(400, 'Format email tidak valid.');
  if (password.length < 8) return errorJson(400, 'Password minimal 8 karakter.');

  const { programs } = await ensureSeedData();
  const validProgram = programs.find(p => p.code === studyProgramCode);
  if (!validProgram) return errorJson(400, 'Pilih salah satu dari 4 program studi yang tersedia.');

  const users = await getCollection('users', []);
  if (users.some(u => u.email === email)) {
    return errorJson(409, 'Email sudah terdaftar.', 'EMAIL_EXISTS');
  }

  let assignedRole = 'mahasiswa';
  const hasSuperAdmin = users.some(u => u.role === 'super_admin');
  if (!hasSuperAdmin && process.env.ADMIN_BOOTSTRAP_KEY && bootstrapKey === process.env.ADMIN_BOOTSTRAP_KEY) {
    assignedRole = 'super_admin';
  }

  const now = new Date().toISOString();
  const newUser = {
    id: crypto.randomUUID(),
    full_name: fullName,
    email,
    student_number: studentNumber || null,
    study_program_code: validProgram.code,
    study_program_name: validProgram.name,
    role: assignedRole,
    status: 'active',
    password_hash: hashPassword(password),
    created_at: now,
    updated_at: now
  };

  await setCollection('users', [...users, newUser]);
  await recordAuditLog({
    actorUserId: newUser.id,
    action: 'user.register',
    resourceType: 'user',
    resourceId: newUser.id,
    metadata: { role: assignedRole, study_program_code: validProgram.code }
  });

  const token = signSessionToken({ uid: newUser.id, role: newUser.role, exp: Date.now() + 604800_000 });
  const isHttps = (req.headers.get('x-forwarded-proto') || '').includes('https');
  const { password_hash, ...safeUser } = newUser;

  return json(201, { ok: true, user: safeUser }, { 'Set-Cookie': buildSessionCookie(token, isHttps) });
}
