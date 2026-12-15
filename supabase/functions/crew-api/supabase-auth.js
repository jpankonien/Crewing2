/*
 * Email codes through Supabase Auth.
 *
 * Supabase Auth sends the 6-digit code using the email settings of your project
 * (Authentication > Emails: SMTP + templates), and checks it. Nothing else sends email.
 *
 *   sendCode(email)          -> POST /auth/v1/otp     (Supabase emails the code)
 *   checkCode(email, code)   -> POST /auth/v1/verify  (true if the code is right)
 */
const env = (k) => (globalThis.Deno ? Deno.env.get(k) : globalThis.process?.env?.[k]) || '';

function apiKey() {
  // Newer projects: SUPABASE_PUBLISHABLE_KEYS = {"default":"sb_publishable_..."}; older: SUPABASE_ANON_KEY.
  if (env('SUPABASE_PUBLIC_KEY')) return env('SUPABASE_PUBLIC_KEY');
  try {
    const keys = JSON.parse(env('SUPABASE_PUBLISHABLE_KEYS') || '{}');
    if (keys.default) return keys.default;
    const first = Object.values(keys)[0]; if (first) return first;
  } catch { /* fall through */ }
  return env('SUPABASE_ANON_KEY');
}

async function post(path, body) {
  const r = await fetch(env('SUPABASE_URL') + '/auth/v1/' + path, {
    method: 'POST',
    headers: { apikey: apiKey(), 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  return { ok: r.ok, status: r.status, text: r.ok ? '' : (await r.text()).slice(0, 300) };
}

export async function sendCode(email) {
  const r = await post('otp', { email, create_user: true });
  if (!r.ok) throw new Error('Supabase Auth could not send the code (' + r.status + '): ' + r.text);
}

export async function checkCode(email, code) {
  if (!/^\d{4,10}$/.test(String(code || ''))) return false;
  const r = await post('verify', { type: 'email', email, token: String(code) });
  if (!r.ok && r.status >= 500) console.error('Supabase Auth verify error ' + r.status + ': ' + r.text);
  return r.ok;
}
