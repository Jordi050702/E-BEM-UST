export async function apiRequest(path, options = {}) {
  const res = await fetch(path, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });
  const data = await res.json().catch(() => ({ ok: false, error: { message: 'Respons server tidak valid.' } }));
  if (!res.ok || data.ok === false) {
    const msg = data?.error?.message || data?.error || `Terjadi kesalahan (${res.status})`;
    throw new Error(msg);
  }
  return data;
}
