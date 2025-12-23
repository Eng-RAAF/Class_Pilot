const API_URL = process.env.EXPO_PUBLIC_API_URL || '';

export async function apiFetch(path, { token, method = 'GET', body, headers } = {}) {
  if (!API_URL) {
    throw new Error(
      'Missing EXPO_PUBLIC_API_URL. Set it in your environment to call a backend.'
    );
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : null),
      ...(headers || null),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const message = isJson ? data?.message || 'Request failed' : 'Request failed';
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

