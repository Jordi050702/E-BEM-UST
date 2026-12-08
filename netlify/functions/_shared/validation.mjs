export function sanitizeText(value, maxLen = 200) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function parseJsonBody(req) {
  try {
    const text = await req.text();
    if (!text || text.length > 64 * 1024) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}
