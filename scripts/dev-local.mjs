// dev-local.mjs — run the whole site on this computer WITHOUT Supabase.
//
//   npm run dev:local
//
// Sign up, log in and saved learning paths normally need a Supabase project. This script
// starts the normal server (server.mjs, unchanged) plus a small stand-in for Supabase that
// lives in memory, so accounts work on localhost for testing and demos.
//
// How it works: the stand-in answers the same web addresses Supabase does (/auth/v1/signup,
// /auth/v1/token, /auth/v1/user, /rest/v1/learning_profiles), mounted under /_local-accounts
// on the same port. SUPABASE_URL is pointed at that address before server.mjs loads, so the
// server and the browser both talk to the stand-in without knowing the difference.
//
// It is for local use only: accounts vanish when the script stops, it only listens on this
// computer (127.0.0.1), and it refuses to start on a hosting platform. The real site never
// loads this file.
import http from 'node:http';
import { randomUUID, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

if (process.env.VERCEL || process.env.NODE_ENV === 'production') {
  console.error('dev-local.mjs is for local testing only. Use `npm start` with a real Supabase project.');
  process.exit(1);
}

const port = Number(process.env.PORT) || 3000;
const PREFIX = '/_local-accounts';
process.env.SUPABASE_URL = `http://localhost:${port}${PREFIX}`;
process.env.SUPABASE_ANON_KEY = 'local-preview-key';
const { handleRequest } = await import('../server.mjs');

// In-memory "database": accounts by email, sessions by token, one profile row per user id.
const users = new Map();
const accessTokens = new Map();
const refreshTokens = new Map();
const profiles = new Map();

const hash = (password, salt) => scryptSync(password, salt, 32);
const publicUser = user => ({ id: user.id, email: user.email, user_metadata: { name: user.name }, identities: [{ id: user.id }] });
function startSession(user) {
  const access_token = randomBytes(24).toString('hex');
  const refresh_token = randomBytes(24).toString('hex');
  accessTokens.set(access_token, user);
  refreshTokens.set(refresh_token, user);
  return { access_token, refresh_token, token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, user: publicUser(user) };
}
const userFor = req => accessTokens.get((req.headers.authorization || '').replace(/^Bearer /, '')) || null;

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, prefer', 'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS' };
const reply = (res, status, data) => { res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors }); res.end(data === undefined ? '' : JSON.stringify(data)); };
async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return {}; }
}

async function accounts(req, res) {
  const url = new URL(req.url.slice(PREFIX.length), 'http://localhost');
  const route = `${req.method} ${url.pathname}`;
  if (req.method === 'OPTIONS') return reply(res, 204);

  if (route === 'POST /auth/v1/signup') {
    const { email = '', password = '', data = {} } = await readBody(req);
    const key = String(email).trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(key)) return reply(res, 422, { error_code: 'email_address_invalid' });
    if (String(password).length < 8) return reply(res, 422, { error_code: 'weak_password' });
    if (users.has(key)) return reply(res, 422, { error_code: 'user_already_exists' });
    const salt = randomBytes(16);
    const user = { id: randomUUID(), email: key, name: String(data.name || '').slice(0, 80), salt, hash: hash(String(password), salt) };
    users.set(key, user);
    return reply(res, 200, startSession(user));
  }

  if (route === 'POST /auth/v1/token') {
    const body = await readBody(req);
    if (url.searchParams.get('grant_type') === 'refresh_token') {
      const user = refreshTokens.get(body.refresh_token);
      if (!user) return reply(res, 400, { error_code: 'refresh_token_not_found' });
      refreshTokens.delete(body.refresh_token); // Each refresh token works once, like Supabase.
      return reply(res, 200, startSession(user));
    }
    const user = users.get(String(body.email || '').trim().toLowerCase());
    if (!user || !timingSafeEqual(user.hash, hash(String(body.password || ''), user.salt))) return reply(res, 400, { error_code: 'invalid_credentials' });
    return reply(res, 200, startSession(user));
  }

  if (route === 'GET /auth/v1/user') {
    const user = userFor(req);
    return user ? reply(res, 200, publicUser(user)) : reply(res, 401, { error_code: 'bad_jwt' });
  }

  if (route === 'POST /auth/v1/logout') {
    accessTokens.delete((req.headers.authorization || '').replace(/^Bearer /, ''));
    return reply(res, 204);
  }

  // The one table. Like row-level security, a learner only ever sees or changes their own row.
  if (url.pathname === '/rest/v1/learning_profiles') {
    const user = userFor(req);
    if (req.method === 'GET') return reply(res, 200, user && profiles.has(user.id) ? [profiles.get(user.id)] : []);
    if (!user) return reply(res, 401, { message: 'Not logged in.' });
    const body = await readBody(req);
    if (req.method === 'POST') {
      if (body.user_id !== user.id) return reply(res, 403, { message: 'Row-level security.' });
      profiles.set(user.id, { ...profiles.get(user.id), ...body });
      return reply(res, 201);
    }
    if (req.method === 'PATCH') {
      const row = profiles.get(user.id);
      const expected = (url.searchParams.get('updated_at') || '').replace(/^eq\./, '');
      if (!row || (expected && row.updated_at !== expected)) return reply(res, 200, []);
      profiles.set(user.id, { ...row, ...body });
      return reply(res, 200, [profiles.get(user.id)]);
    }
  }
  return reply(res, 404, { message: 'Not part of the local stand-in.' });
}

const server = http.createServer((req, res) => (req.url.startsWith(`${PREFIX}/`) ? accounts(req, res).catch(() => reply(res, 500, { message: 'Local accounts error.' })) : handleRequest(req, res)));
server.listen(port, '127.0.0.1', () => {
  console.log(`Fairylearn AI (local accounts) is ready at http://localhost:${port}`);
  console.log('Accounts are stored in memory only and disappear when this stops.');
  if (!process.env.OPENAI_API_KEY) console.log('No OPENAI_API_KEY set: paths use the standard plan and AI-written lessons are off.');
});
