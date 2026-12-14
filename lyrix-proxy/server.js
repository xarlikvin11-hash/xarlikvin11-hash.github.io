// Lyrix: маленький прокси только для API SoundCloud (api-v2.soundcloud.com).
// Ничего, кроме API SoundCloud, через него открыть нельзя. Нужен ключ Lyrix (переменная окружения LX_KEY).
const http = require('http');
const KEY = process.env.LX_KEY || '';
const PORT = process.env.PORT || 10000;
const UPSTREAM = 'https://api-v2.soundcloud.com';
const ALLOWED_ORIGINS = /^https:\/\/(www\.|m\.)?soundcloud\.com$/;
// какие заголовки браузера НЕ передаём в SoundCloud (служебные); остальные — передаём как есть
const DROP_REQ = /^(host|connection|content-length|origin|referer|cookie|x-lx-key|x-forwarded-.*|x-real-ip|true-client-ip|cf-.*|rndr-.*|x-request-id|via|forwarded|accept-encoding|user-agent|sec-.*|transfer-encoding|keep-alive|upgrade|te|trailer|proxy-.*)$/i;
const selfBase = (req) => 'https://' + (req.headers['x-forwarded-host'] || req.headers.host);
const hits = new Map(); // простая защита от перегрузки: не больше 600 запросов в минуту с одного адреса

function cors(req, res) {
  const o = req.headers.origin || '';
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGINS.test(o) ? o : 'https://soundcloud.com');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || 'authorization, content-type, accept, x-lx-key, x-requested-with, range');
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  res.setHeader('Access-Control-Expose-Headers', 'content-length, content-range, accept-ranges');
  res.setHeader('Access-Control-Max-Age', '86400');
}

// звук заблокированных треков: плейлист .m3u8 и кусочки звука (только CDN SoundCloud)
const CDN_HOSTS = /(^|\.)(media-streaming\.soundcloud\.cloud|sndcdn\.com)$/;
const { Readable } = require('stream');
async function cdn(req, res, u) {
  const key = req.headers['x-lx-key'] || u.searchParams.get('lxk');
  if (!KEY || key !== KEY) { res.writeHead(403); return res.end('forbidden'); }
  let t; try { t = new URL(u.searchParams.get('u')); } catch { res.writeHead(400); return res.end(); }
  if (t.protocol !== 'https:' || !CDN_HOSTS.test(t.hostname)) { res.writeHead(403); return res.end('host not allowed'); }
  const headers = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36', origin: 'https://soundcloud.com', referer: 'https://soundcloud.com/' };
  if (req.headers.range) headers.range = req.headers.range;
  try {
    const r = await fetch(t, { headers, redirect: 'follow' });
    if (!r.ok) console.log('cdn upstream', r.status, t.hostname, t.pathname.slice(-40));
    const ct = r.headers.get('content-type') || '';
    if (/mpegurl/i.test(ct) || /\.m3u8$/i.test(t.pathname)) {
      // все кусочки звука из плейлиста тоже идут через этот сервер
      const txt = await r.text();
      const abs = (x) => { try { return new URL(x, t).href; } catch { return x; } };
      const out = txt.split('\n').map((line) => {
        const l = line.trim();
        if (!l) return line;
        const via = (x) => selfBase(req) + '/cdn?lxk=' + encodeURIComponent(KEY) + '&u=' + encodeURIComponent(abs(x));
        if (l.startsWith('#')) return line.replace(/URI="([^"]+)"/g, (m0, x) => 'URI="' + via(x) + '"');
        return via(l);
      }).join('\n');
      res.writeHead(r.status, { 'content-type': ct || 'application/vnd.apple.mpegurl', 'cache-control': 'no-store' });
      return res.end(out);
    }
    const h = { 'content-type': ct || 'application/octet-stream', 'cache-control': 'no-store' };
    for (const k of ['content-length', 'content-range', 'accept-ranges']) { const v = r.headers.get(k); if (v) h[k] = v; }
    res.writeHead(r.status, h);
    if (!r.body) return res.end();
    Readable.fromWeb(r.body).on('error', () => res.destroy()).pipe(res);
  } catch (e) { res.writeHead(502); res.end('upstream error'); }
}

http.createServer(async (req, res) => {
  cors(req, res);
  { const p = (req.url || '').split('?')[0]; res.on('finish', () => { if (p !== '/ping') console.log(req.method, p.slice(0, 70), res.statusCode); }); }
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/ping' || u.pathname === '/') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
  if (u.pathname === '/cdn') return cdn(req, res, u);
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
  for (const [k, v] of Object.entries(req.headers)) if (!DROP_REQ.test(k) && typeof v === 'string') headers[k] = v;
  let body;
  if (!['GET', 'HEAD'].includes(req.method)) { const chunks = []; for await (const c of req) chunks.push(c); body = Buffer.concat(chunks); if (body.length > 1e6) { res.writeHead(413); return res.end(); } }
  try {
    const r = await fetch(target, { method: req.method, headers, body, redirect: 'follow' });
    let buf = Buffer.from(await r.arrayBuffer());
    // ссылка на звук заблокированного трека → тоже через этот сервер
    if (u.pathname.startsWith('/sc/media/') && r.ok) {
      try { const j = JSON.parse(buf.toString('utf8')); if (j && j.url) { j.url = selfBase(req) + '/cdn?lxk=' + encodeURIComponent(KEY) + '&u=' + encodeURIComponent(j.url); buf = Buffer.from(JSON.stringify(j)); } } catch (e) {}
    }
    res.writeHead(r.status, { 'content-type': r.headers.get('content-type') || 'application/json', 'cache-control': 'no-store' });
    res.end(buf);
  } catch (e) { res.writeHead(502); res.end('upstream error'); }
}).listen(PORT, () => console.log('lyrix-proxy on', PORT));
setInterval(() => { const t = Date.now(); for (const [k, v] of hits) if (t - v.t > 120000) hits.delete(k); }, 60000);
