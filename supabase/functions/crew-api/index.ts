// Crew Site API – Supabase Edge Function.
// Runs backend/crew-backend.js against Postgres (schema crewdb). Sign-in and join codes are
// emailed and checked by Supabase Auth (your project's Authentication email settings).
//
// Deploy with JWT verification OFF (the site has its own sign-in tokens):
//   supabase functions deploy crew-api --no-verify-jwt
import postgres from 'npm:postgres@3.4.5';
import { handleRequest, checkSetup } from './core.js';
import { sendCode, checkCode } from './supabase-auth.js';

const sql = postgres(Deno.env.get('SUPABASE_DB_URL')!, { prepare: false, max: 4, idle_timeout: 20, onnotice: () => {} });
const ORIGIN = Deno.env.get('ALLOWED_ORIGIN') || '*';   // e.g. https://yourname.github.io
const opts = {
  sendCode, checkCode,
  mailLimit: Number(Deno.env.get('MAIL_DAILY_LIMIT') || 400)
};

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': ORIGIN,
      'access-control-allow-methods': 'GET, POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff'
    }
  });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return reply({}, 204);
  try {
    if (req.method === 'GET') {
      const problems = await checkSetup(sql);
      return reply({ ok: true, data: { status: problems.length ? 'setup problems' : 'running', problems } });
    }
    if (req.method !== 'POST') return reply({ ok: false, error: 'Bad request', code: 'BAD' }, 405);
    const text = await req.text();
    if (text.length > 500_000) return reply({ ok: false, error: 'Request too large.', code: 'BAD' }, 413);
    let body;
    try { body = JSON.parse(text || '{}'); } catch { return reply({ ok: false, error: 'Bad request', code: 'BAD' }); }
    return reply(await handleRequest(sql, body, opts));
  } catch (e) {
    console.error(e);
    return reply({ ok: false, error: 'Server error – please try again.', code: 'SERVER' }, 500);
  }
});
