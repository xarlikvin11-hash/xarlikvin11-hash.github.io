// Lyrix: маленький прокси только для API SoundCloud (api-v2.soundcloud.com).
// Ничего, кроме API SoundCloud, через него открыть нельзя. Нужен ключ Lyrix (переменная окружения LX_KEY).
const http = require('http');
const KEY = process.env.LX_KEY || '';
const PORT = process.env.PORT || 10000;
const UPSTREAM = 'https://api-v2.soundcloud.com';
const ALLOWED_ORIGINS = /^https:\/\/(www\.|m\.)?soundcloud\.com$/;
const PASS_REQ = ['authorization', 'accept', 'content-type', 'accept-language'];
const hits = new Map(); // простая защита от перегрузки: не больше 600 запросов в минуту с одного адреса

function cors(req, res) {
  const o = req.headers.origin || '';
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGINS.test(o) ? o : 'https://soundcloud.com');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'authorization, content-type, accept, x-lx-key, x-requested-with');
  res.setHeader('Access-Control-Max-Age', '86400');
}

http.createServer(async (req, res) => {
  cors(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/ping' || u.pathname === '/') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
  if (!u.pathname.startsWith('/sc/')) { res.writeHead(404); return res.end(); }
  const key = req.headers['x-lx-key'] || u.searchParams.get('lxk');
  if (!KEY || key !== KEY) { res.writeHead(403); return res.end('forbidden'); }
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket.remoteAddress;
  const now = Date.now(), h = hits.get(ip) || { t: now, n: 0 };
  if (now - h.t > 60000) { h.t = now; h.n = 0; }
  if (++h.n > 600) { res.writeHead(429); return res.end('slow down'); }
  hits.set(ip, h);
  u.searchParams.delete('lxk');
  const target = UPSTREAM + u.pathname.slice(3) + (u.searchParams.toString() ? '?' + u.searchParams : '');
  const headers = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36', origin: 'https://soundcloud.com', referer: 'https://soundcloud.com/' };
  for (const k of PASS_REQ) if (req.headers[k]) headers[k] = req.headers[k];
  let body;
  if (!['GET', 'HEAD'].includes(req.method)) { const chunks = []; for await (const c of req) chunks.push(c); body = Buffer.concat(chunks); if (body.length > 1e6) { res.writeHead(413); return res.end(); } }
  try {
    const r = await fetch(target, { method: req.method, headers, body, redirect: 'follow' });
    const buf = Buffer.from(await r.arrayBuffer());
    res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json', 'cache-control': 'no-store' });
    res.end(buf);
  } catch (e) { res.writeHead(502); res.end('upstream error'); }
}).listen(PORT, () => console.log('lyrix-proxy on', PORT));
setInterval(() => { const t = Date.now(); for (const [k, v] of hits) if (t - v.t > 120000) hits.delete(k); }, 60000);
