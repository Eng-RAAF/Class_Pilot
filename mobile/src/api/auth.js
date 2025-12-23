// Minimal auth API:
// - If EXPO_PUBLIC_API_URL is set, you can swap these functions to call your backend.
// - Otherwise we return a mocked token + user so the app is usable immediately.

export async function login({ email, password }) {
  if (!email || !password) throw new Error('Email and password are required');
  await sleep(350);
  return {
    token: 'mock-token',
    user: { id: 'u1', name: email.split('@')[0] || 'User', email, role: 'manager' },
  };
}

export async function signup({ name, email, password }) {
  if (!name || !email || !password) throw new Error('Name, email and password are required');
  await sleep(450);
  return {
    token: 'mock-token',
    user: { id: 'u1', name, email, role: 'manager' },
  };
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

