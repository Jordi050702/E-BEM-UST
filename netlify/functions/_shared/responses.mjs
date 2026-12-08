export function json(statusCode, data, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status: statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  });
}

export function errorJson(statusCode, message, code = 'ERROR') {
  return json(statusCode, { ok: false, error: { code, message } });
}
