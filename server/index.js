import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { archive, archiveFor, digest } from './access.js';

const root = new URL('../', import.meta.url);
const directory = resolve(process.env.ARCHIVE_PRIVATE_DIR || '.archive-private');
const local = process.env.ARCHIVE_LOCAL_HTTP === '1';
const accounts = JSON.parse(await readFile(resolve(directory, 'accounts.json'), 'utf8'));
const ids = new Set(['gm', ...archive.characters.map(character => character.id)]);
if (Object.entries(accounts).some(([id, hash]) => !ids.has(id) || !/^[a-f0-9]{64}$/.test(hash))) {
  throw new Error('Invalid account registry');
}
const byDigest = new Map(Object.entries(accounts).map(([id, hash]) => [hash, id]));
const cookie = local ? 'sanzen_session' : '__Host-sanzen_session';
const sessions = new Map();
const attempts = new Map();
const lifetime = 30 * 24 * 60 * 60;
const windowMs = 60_000;
const loginLimit = 20;
const globalLoginLimit = 300;
let globalWindow = { count: 0, expires: 0 };
const avatars = new Set(archive.characters.filter(c => c.avatar).map(c => '/' + c.avatar));

const assets = new Map([['/assets/img/favicon.svg', 'image/svg+xml']]);
for (const [dir, extension, mime] of [
  ['assets/css', '.css', 'text/css; charset=utf-8'],
  ['assets/js', '.js', 'text/javascript; charset=utf-8'],
  ['assets/js/views', '.js', 'text/javascript; charset=utf-8']
]) {
  const files = await readdir(new URL(dir + '/', root), { withFileTypes: true });
  for (const file of files) {
    if (file.isFile() && file.name.endsWith(extension)) assets.set('/' + dir + '/' + file.name, mime);
  }
}

function send(res, status, body = '', type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type });
  res.end(body);
}

function redirect(res) {
  res.writeHead(303, { Location: '/' });
  res.end();
}

function setSessionCookie(res, token, maxAge) {
  res.setHeader('Set-Cookie', cookie + '=' + token + '; Path=/; Max-Age=' + maxAge +
    '; HttpOnly; SameSite=Lax' + (local ? '' : '; Secure'));
}

function loginPage(res, status = 200, error = '') {
  send(res, status, `<!doctype html>
<html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>삼천세계 아카이브 로그인</title>
<link rel="stylesheet" href="/assets/css/base.css">
<link rel="stylesheet" href="/assets/css/components.css">
<link rel="stylesheet" href="/assets/css/archive-login.css">
<main class="archive-login">
  <h1>삼천세계 아카이브</h1>
  <form action="/login" method="post">
    <label for="code">개인 로그인 코드</label>
    <input id="code" name="code" type="password" autocomplete="current-password" required maxlength="64">
    <button class="btn" type="submit">입장</button>
    ${error ? `<p role="alert">${error}</p>` : ''}
  </form>
</main></html>`, 'text/html; charset=utf-8');
}

function takeAttempt(ip, now) {
  if (globalWindow.expires <= now) globalWindow = { count: 0, expires: now + windowMs };
  if (globalWindow.count >= globalLoginLimit) return false;
  globalWindow.count++;
  let entry = attempts.get(ip);
  if (!entry || entry.expires <= now) {
    entry = { count: 0, expires: now + windowMs };
    attempts.set(ip, entry);
  }
  entry.count++;
  return entry.count <= loginLimit;
}

async function login(req, res, now, previousToken, ip) {
  if (!takeAttempt(ip, now)) {
    res.setHeader('Retry-After', '60');
    return loginPage(res, 429, '잠시 뒤 다시 시도해 주세요.');
  }
  if (!req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) {
    return send(res, 415);
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 1024) return send(res, 413);
    chunks.push(chunk);
  }
  const code = new URLSearchParams(Buffer.concat(chunks).toString()).get('code')?.trim() || '';
  const id = /^[A-Za-z0-9_-]{24}$/.test(code) ? byDigest.get(digest(code)) : undefined;
  if (!id) return loginPage(res, 401, '로그인 코드를 확인해 주세요.');
  if (sessions.size >= 4096) return loginPage(res, 503, '현재 접속이 많습니다. 잠시 뒤 다시 시도해 주세요.');
  const token = randomBytes(32).toString('base64url');
  sessions.delete(previousToken);
  sessions.set(token, { id, expires: now + lifetime * 1000 });
  setSessionCookie(res, token, lifetime);
  return redirect(res);
}

const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  const now = Date.now();
  const token = (req.headers.cookie || '').split(';').map(value => value.trim())
    .find(value => value.startsWith(cookie + '='))?.slice(cookie.length + 1);
  const session = sessions.get(token);
  const id = session?.expires > now ? session.id : undefined;
  try {
    const path = new URL(req.url, 'http://archive.invalid').pathname;
    if (req.method === 'POST' && (path === '/login' || path === '/logout')) {
      if (req.headers['sec-fetch-site'] === 'cross-site') return send(res, 403);
      if (path === '/login') return await login(req, res, now, token, req.socket.remoteAddress);
      sessions.delete(token);
      setSessionCookie(res, '', 0);
      return redirect(res);
    }
    if (req.method !== 'GET') return send(res, 405);
    if (path === '/api/archive') {
      if (!id) return send(res, 401);
      return send(res, 200, JSON.stringify(archiveFor(id)), 'application/json; charset=utf-8');
    }
    if (path === '/') {
      if (!id) return loginPage(res);
      return send(res, 200, await readFile(new URL('index.html', root)), 'text/html; charset=utf-8');
    }
    if (assets.has(path)) {
      return send(res, 200, await readFile(new URL(path.slice(1), root)), assets.get(path));
    }
    if (avatars.has(path) && id && (id === 'gm' || archiveFor(id).characters[0].avatar === path.slice(1))) {
      const mime = path.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
      return send(res, 200, await readFile(new URL(path.slice(1), root)), mime);
    }
    return send(res, 404);
  } catch (error) {
    if (!res.headersSent && !res.destroyed) send(res, error.code === 'ENOENT' ? 404 : 500);
  }
});

setInterval(() => {
  const now = Date.now();
  for (const records of [attempts, sessions]) {
    for (const [key, record] of records) if (record.expires <= now) records.delete(key);
  }
}, 60_000).unref();

server.listen(Number(process.env.PORT || 3000), process.env.HOST || '127.0.0.1');
