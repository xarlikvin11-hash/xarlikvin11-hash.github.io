{
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ================= площадки ================= */
const ICON = {
  sp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.6.6 0 0 1-.9.2c-2.4-1.5-5.4-1.8-9-1a.6.6 0 1 1-.3-1.2c3.9-.9 7.2-.5 9.9 1.1.3.2.4.6.3.9zm1.2-2.7a.8.8 0 0 1-1.1.3c-2.7-1.7-6.9-2.2-10.1-1.2a.8.8 0 1 1-.5-1.5c3.7-1.1 8.3-.6 11.4 1.3.4.2.5.7.3 1.1zm.1-2.8C14.7 9 9.4 8.8 6.3 9.7a.9.9 0 1 1-.5-1.8c3.5-1.1 9.4-.9 13.1 1.3a.9.9 0 0 1-1 1.7z"/></svg>',
  yt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zm0 1.2a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6zM10 9l5 3-5 3z"/></svg>',
  sc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11 8.5c.4-.2 1-.3 1.6-.3a4.6 4.6 0 0 1 4.5 3.7 2.6 2.6 0 1 1 .9 5.1H11zm-1.5.6h.9V17h-.9zm-1.6 1h.9V17h-.9zm-1.6.9h.9V17h-.9zm-1.6.8h.9V17h-.9zm-1.6.9h.9v3.7H3.1z"/></svg>',
  ym: '<span>Я</span>', vk: '<span style="font-size:10px">VK</span>',
  dz: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 15h3v3H3zm4.5-2h3v5h-3zm4.5-3h3v8h-3zm4.5-4h3v12h-3z"/></svg>',
  am: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5V6l11-2v11.5a2.5 2.5 0 1 1-1.5-2.3V7.3L10.5 8.8v8.7A2.5 2.5 0 1 1 9 15.2z"/></svg>'
};
const enc = encodeURIComponent;
const SVC = {
  yt: { name: 'YouTube Music', c: '#ff3355', acc: ['#ff3355', '#ff8a3d'], play: 'yt', desc: 'Играет прямо в Lyrix', search: (q) => `https://music.youtube.com/search?q=${enc(q)}` },
  sc: { name: 'SoundCloud', c: '#ff7a1a', acc: ['#ff7a1a', '#ff3d6e'], play: 'sc', desc: 'Играет прямо в Lyrix', search: (q) => `https://soundcloud.com/search/sounds?q=${enc(q)}` },
  sp: { name: 'Spotify', c: '#1ed760', acc: ['#1ed760', '#0fa3b1'], play: 'sp', desc: 'Плеер Spotify внутри, полные треки — в приложении', search: (q) => `https://open.spotify.com/search/${enc(q)}` },
  ym: { name: 'Яндекс Музыка', c: '#ffcc00', acc: ['#ffcc00', '#ff6a00'], play: 'ext', dark: true, desc: 'Откроется в приложении Яндекс Музыки', search: (q) => `https://music.yandex.ru/search?text=${enc(q)}` },
  vk: { name: 'VK Музыка', c: '#2787f5', acc: ['#2787f5', '#7a5cff'], play: 'ext', desc: 'Откроется в приложении VK', search: (q) => `https://vk.com/audio?q=${enc(q)}&section=search` },
  dz: { name: 'Deezer', c: '#a238ff', acc: ['#a238ff', '#ff4fa3'], play: 'ext', desc: 'Откроется в приложении Deezer', search: (q) => `https://www.deezer.com/search/${enc(q)}` },
  am: { name: 'Apple Music', c: '#fa2d48', acc: ['#fa2d48', '#ff7eb3'], play: 'ext', desc: 'Откроется в Apple Music', search: (q) => `https://music.apple.com/search?term=${enc(q)}` }
};
const icon = (k) => `<span class="ic" style="background:${SVC[k].c};color:${SVC[k].dark ? '#1a1400' : '#fff'}">${ICON[k]}</span>`;
const KIND = { playlist: 'Плейлист', album: 'Альбом', artist: 'Исполнитель', track: 'Трек', show: 'Подкаст', episode: 'Эпизод', collection: 'Любимые', link: 'Ссылка' };
const ACCENTS = { violet: ['#b06bff', '#ff4fa3'], neon: ['#00d4ff', '#7c4dff'], sunset: ['#ff6a3d', '#ff2e7e'], mint: ['#2de2a6', '#20a4f3'], gold: ['#ffc53d', '#ff7a45'], mono: ['#d9d9e3', '#8a8a9e'] };

/* ================= хранилище ================= */
const DEF = { items: [], services: ['yt', 'sc', 'sp'], settings: { accent: 'violet', anim: true, svcColor: true, searchSvc: 'yt' }, history: [] };
let S;
try { S = JSON.parse(localStorage.getItem('lyrix')) || null; } catch { S = null; }
if (!S || !Array.isArray(S.items)) S = structuredClone(DEF);
S.settings = { ...DEF.settings, ...(S.settings || {}) };
S.services = (S.services || DEF.services).filter((k) => SVC[k]);
S.history = S.history || [];
S.items.forEach((i, n) => { if (typeof i.order !== 'number') i.order = n; });
let saveT;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem('lyrix', JSON.stringify(S)); } catch {} }, 300); };
const sorted = () => S.items.slice().sort((a, b) => a.order - b.order);
const reindex = (a) => a.forEach((i, n) => (i.order = n));

/* ================= ссылки ================= */
function parse(raw) {
  const s = (raw || '').trim();
  const uri = s.match(/^spotify:(playlist|album|artist|track|show|episode):([A-Za-z0-9]+)/);
  if (uri) return { svc: 'sp', url: `https://open.spotify.com/${uri[1]}/${uri[2]}`, kind: uri[1] };
  let u; try { u = new URL(s.match(/https?:\/\/\S+/)?.[0] || s); } catch { return null; }
  const host = u.hostname.replace(/^www\.|^m\./, ''), p = u.pathname;
  if (host === 'open.spotify.com') {
    const m = p.match(/(playlist|album|artist|track|show|episode)\/([A-Za-z0-9]+)/);
    return m ? { svc: 'sp', url: `https://open.spotify.com/${m[1]}/${m[2]}`, kind: m[1] } : null;
  }
  if (/(^|\.)youtube\.com$|^youtu\.be$/.test(host)) {
    const list = u.searchParams.get('list');
    const v = host === 'youtu.be' ? p.slice(1) : u.searchParams.get('v') || (p.match(/^\/shorts\/([\w-]+)/) || [])[1];
    if (list && !v) return { svc: 'yt', url: `https://music.youtube.com/playlist?list=${list}`, kind: 'playlist' };
    if (v) return { svc: 'yt', url: `https://music.youtube.com/watch?v=${v}${list ? '&list=' + list : ''}`, kind: list ? 'playlist' : 'track' };
    return null;
  }
  if (host === 'on.soundcloud.com' && p.length > 1) return { svc: 'sc', url: `https://on.soundcloud.com${p}`, kind: 'track', short: true };
  if (/(^|\.)soundcloud\.com$/.test(host) && p.length > 1) {
    const kind = /\/sets\//.test(p) ? 'playlist' : p.split('/').filter(Boolean).length > 1 ? 'track' : 'artist';
    return { svc: 'sc', url: `https://${u.hostname.replace(/^m\./, '')}${p}`, kind };
  }
  if (/^music\.yandex\.(ru|com|by|kz|uz)$/.test(host) && p.length > 1) return { svc: 'ym', url: u.href, kind: /playlist/.test(p) ? 'playlist' : /track/.test(p) ? 'track' : /album/.test(p) ? 'album' : 'link' };
  if (/(^|\.)vk\.(com|ru)$/.test(host) && /music|audio/.test(p + u.search)) return { svc: 'vk', url: u.href, kind: /playlist/.test(p) ? 'playlist' : 'link' };
  if (/(^|\.)deezer\.com$/.test(host)) { const m = p.match(/(playlist|album|track|artist)\/(\d+)/); if (m) return { svc: 'dz', url: `https://www.deezer.com/${m[1]}/${m[2]}`, kind: m[1] }; }
  if (host === 'music.apple.com' && p.length > 1) return { svc: 'am', url: u.href, kind: /playlist/.test(p) ? 'playlist' : /album/.test(p) ? 'album' : 'link' };
  return null;
}
/* SoundCloud: любую ссылку (в т.ч. on.soundcloud.com) превращаем в канонический адрес для плеера */
function scJsonp(url) {
  return new Promise((res, rej) => {
    const cb = '__lxsc' + Date.now() + Math.floor(Math.random() * 1e4), s = document.createElement('script');
    const done = () => { clearTimeout(to); try { delete window[cb]; } catch {} s.remove(); };
    const to = setTimeout(() => { done(); rej(new Error('timeout')); }, 4000);
    window[cb] = (j) => { done(); res(j); };
    s.onerror = () => { done(); rej(new Error('net')); };
    s.src = 'https://soundcloud.com/oembed?format=js&callback=' + cb + '&url=' + enc(url);
    document.head.appendChild(s);
  });
}
async function scResolve(url) {
  let j = null;
  try { const r = await fetch('https://soundcloud.com/oembed?format=json&url=' + enc(url)); if (r.ok) j = await r.json(); } catch {}
  if (!j) { try { j = await scJsonp(url); } catch {} }
  if (!j) return null;
  const m = (j.html || '').match(/[?&]url=([^&"']+)/);
  const api = m ? decodeURIComponent(m[1]) : null;
  const kind = /\/playlists\//.test(api || '') ? 'playlist' : /\/users\//.test(api || '') ? 'artist' : 'track';
  return { api, kind, title: j.title || '', author: j.author_name || '', cover: j.thumbnail_url || '' };
}
async function meta(svc, url) {
  if (svc === 'sc') { const r = await scResolve(url); return r ? { title: r.title, author: r.author, cover: r.cover, scApi: r.api, kind: r.kind } : null; }
  const ep = { sp: 'https://open.spotify.com/oembed?url=', yt: 'https://www.youtube.com/oembed?format=json&url=', sc: 'https://soundcloud.com/oembed?format=json&url=' }[svc];
  if (!ep) return null;
  let u = url;
  if (svc === 'yt') { const list = new URL(url).searchParams.get('list'); u = list ? 'https://www.youtube.com/playlist?list=' + list : url.replace('music.youtube.com', 'www.youtube.com'); }
  try { const r = await fetch(ep + enc(u)); if (!r.ok) return null; const j = await r.json(); return { title: j.title || '', author: j.author_name || '', cover: j.thumbnail_url || '' }; } catch { return null; }
}
async function enrich(it) {
  const m = await meta(it.svc, it.url); if (!m) return;
  if (m.cover) it.cover = m.cover; if (!it.custom && m.title) it.title = m.title; if (m.author) it.author = m.author; if (m.scApi) { it.scApi = m.scApi; if (m.kind) it.kind = m.kind; }
  save(); renderAll();
}

/* ================= навигация ================= */
let screen = 'home';
function go(s) {
  if (!$('#' + s)) return;
  const changed = s !== screen;
  screen = s;
  $$('.scr').forEach((x) => x.classList.toggle('on', x.id === s));
  $$('#nav button').forEach((b) => b.classList.toggle('on', b.dataset.go === s));
  if (changed) { const el = $('#' + s); el.scrollTop = 0; el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
  if (s === 'search') setTimeout(() => $('#q').focus(), 350);
}
function accent() {
  const a = S.settings.svcColor && cur ? SVC[cur.svc].acc : ACCENTS[S.settings.accent] || ACCENTS.violet;
  document.documentElement.style.setProperty('--acc', a[0]); document.documentElement.style.setProperty('--acc2', a[1]);
  document.body.classList.toggle('noanim', !S.settings.anim);
}

/* ================= отрисовка ================= */
function cardHTML(i, n = 0) {
  const s = SVC[i.svc];
  return `<div class="card" data-open="${esc(i.id)}" data-item="${esc(i.id)}" style="--c:${s.c};--i:${n}">
    <div class="art">${i.cover ? `<img src="${esc(i.cover)}" alt="" loading="lazy">` : `<div class="gen" style="background:linear-gradient(135deg,${s.acc.join(',')})">${esc((i.title || '?')[0].toUpperCase())}</div>`}
      <span class="badge"><i class="dot" style="background:${s.c}"></i>${s.name}</span>
      <span class="pl"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></div>
    <h3>${esc(i.title)}</h3><p>${esc(KIND[i.kind] || 'Плейлист')}${i.author ? ' · ' + esc(i.author) : ''}</p></div>`;
}
function rowHTML(i) {
  const s = SVC[i.svc];
  return `<div class="lrow" data-open="${esc(i.id)}" data-item="${esc(i.id)}">
    ${i.cover ? `<img src="${esc(i.cover)}" alt="" loading="lazy">` : `<div class="ph"><div class="gen" style="background:linear-gradient(135deg,${s.acc.join(',')});font-size:20px">${esc((i.title || '?')[0].toUpperCase())}</div></div>`}
    <div style="min-width:0;flex:1"><div class="t">${esc(i.title)}</div><div class="s"><i class="dot" style="background:${s.c}"></i>${KIND[i.kind] || 'Плейлист'} · ${s.name}</div></div>
    <button class="more" data-more="${esc(i.id)}" aria-label="Ещё"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button></div>`;
}
let libFilter = 'all';
function renderAll() { renderHome(); renderLib(); renderSearch(); renderSettings(); }
function renderHome() {
  const h = new Date().getHours();
  $('#greet').textContent = h < 5 ? 'Доброй ночи' : h < 12 ? 'Доброе утро' : h < 18 ? 'Добрый день' : 'Добрый вечер';
  $('#today').textContent = new Date().toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^./, (c) => c.toUpperCase());
  const last = S.history[0], first = sorted()[0];
  let H = null;
  if (cur && np.title) H = { lbl: np.playing ? 'Сейчас играет' : 'На паузе', title: np.title, s: np.artist || SVC[cur.svc].name, art: np.art, svc: cur.svc, btn: 'Открыть плеер', act: 'openplayer' };
  else if (last) H = { lbl: 'Продолжить', title: last.title, s: last.artist || SVC[last.svc].name, art: last.art, svc: last.svc, btn: 'Слушать', act: 'resume' };
  else if (first) H = { lbl: 'Из библиотеки', title: first.title, s: KIND[first.kind] || 'Плейлист', art: first.cover, svc: first.svc, btn: 'Слушать', act: 'first' };
  $('#hero').innerHTML = H ? `${H.art ? `<div class="bgart" style="background-image:url('${esc(H.art).replace(/'/g, '%27')}')"></div>` : ''}
    <div class="cv">${H.art ? `<img src="${esc(H.art)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<div class="gen" style="background:linear-gradient(135deg,${SVC[H.svc].acc.join(',')})">${esc((H.title || '?')[0].toUpperCase())}</div>`}</div>
    <div style="min-width:0"><div class="lbl"><i class="dot" style="background:${SVC[H.svc].c}"></i>${H.lbl}</div><h3>${esc(H.title)}</h3><div class="s">${esc(H.s)}</div>
    <button class="go" data-act="${H.act}"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>${H.btn}</button></div>`
    : `<div><div class="lbl">С чего начать</div><h3>Добавь первый плейлист</h3><div class="s">Скопируй ссылку на плейлист в YouTube, SoundCloud или Spotify и вставь сюда.</div><button class="go" data-act="add"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Добавить</button></div>`;
  $('#recentWrap').style.display = S.history.length ? '' : 'none';
  $('#recent').innerHTML = S.history.map((t, n) => `<div class="tr" data-hist="${n}"><div class="im">${t.art ? `<img src="${esc(t.art)}" alt="" loading="lazy">` : `<div class="gen" style="background:linear-gradient(135deg,${SVC[t.svc].acc.join(',')});font-size:24px">${esc((t.title || '?')[0].toUpperCase())}</div>`}</div><div class="t">${esc(t.title)}</div><div class="a"><i class="dot" style="background:${SVC[t.svc].c}"></i>${esc(t.artist || SVC[t.svc].name)}</div></div>`).join('');
  $('#svcs').innerHTML = S.services.map((k) => `<button class="qc" data-search="${k}" style="--c:${SVC[k].c}">${icon(k)}<b>${SVC[k].name}</b><small>${S.items.filter((i) => i.svc === k).length} в библиотеке</small></button>`).join('') +
    `<button class="qc" data-act="svc" style="--c:transparent;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.15);align-items:center;justify-content:center;color:var(--mute)"><b style="font:700 13px Manrope">+ Площадка</b></button>`;
  const its = sorted().slice(0, 6);
  $('#homeGrid').innerHTML = its.length ? its.map(cardHTML).join('') : `<div class="empty"><b>Пока пусто</b>Нажми «Библиотека» → «+», чтобы добавить плейлист</div>`;
}
function renderLib() {
  const present = [...new Set(S.items.map((i) => i.svc))];
  if (libFilter !== 'all' && !present.includes(libFilter)) libFilter = 'all';
  $('#libSub').textContent = S.items.length ? `${S.items.length} шт. · удерживай для меню` : '';
  $('#libChips').innerHTML = present.length > 1 ? [['all', 'Все'], ...present.map((k) => [k, SVC[k].name])].map(([k, n]) => `<button class="chip ${libFilter === k ? 'on' : ''}" data-lf="${k}" style="padding-left:14px">${k !== 'all' ? `<i class="dot" style="background:${SVC[k].c}"></i>` : ''}${n}</button>`).join('') : '';
  const its = sorted().filter((i) => libFilter === 'all' || i.svc === libFilter);
  $('#libList').innerHTML = its.length ? its.map(rowHTML).join('') : `<div class="empty"><b>Тут пока пусто</b>Нажми «+» сверху и вставь ссылку на плейлист</div>`;
}
function qMode() { return S.services.includes(S.settings.searchSvc) ? S.settings.searchSvc : S.services[0] || 'yt'; }
function renderSearch() {
  const m = qMode();
  $('#qChips').innerHTML = S.services.map((k) => `<button class="chip ${k === m ? 'on' : ''}" data-qs="${k}">${icon(k)}${SVC[k].name}</button>`).join('');
  $('#q').placeholder = `Искать в ${SVC[m].name}`;
  $('#qHint').textContent = `Результаты откроются в ${SVC[m].name}${SVC[m].play === 'ext' ? '' : ' — понравившийся плейлист можно скопировать и добавить в Lyrix'}.`;
  const q = $('#q').value.trim().toLowerCase();
  const hits = q ? sorted().filter((i) => (i.title + ' ' + (i.author || '')).toLowerCase().includes(q)) : [];
  $('#libHits').textContent = q ? `${hits.length}` : '';
  $('#libSearch').innerHTML = q ? (hits.length ? hits.map(rowHTML).join('') : '<div class="hint" style="margin-top:0">В библиотеке ничего нет</div>') : '<div class="hint" style="margin-top:0">Начни вводить — тут появятся совпадения из твоей библиотеки</div>';
}
const APP_VER = '4';
function renderSettings() {
  const st = S.settings;
  const tg = (k) => `<button class="tg ${st[k] ? 'on' : ''}" data-tg="${k}" aria-pressed="${!!st[k]}"></button>`;
  const opt = (b, s, c) => `<div class="opt"><div class="l"><b>${b}</b>${s ? `<small>${s}</small>` : ''}</div>${c}</div>`;
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  $('#sets').innerHTML = (standalone ? '' : `<div class="sgrp"><h3>Установить на iPhone</h3><ol class="steps"><li>Открой эту страницу в Safari</li><li>Нажми «Поделиться» (квадрат со стрелкой) внизу</li><li>Выбери «На экран „Домой“» → «Добавить»</li><li>Запускай Lyrix с иконки — он откроется на весь экран, как приложение</li></ol></div>`) +
    `<div class="sgrp"><h3>Площадки</h3>${opt('Мои площадки', S.services.map((k) => SVC[k].name).join(', '), '<button class="sbtn" data-act="svc">Изменить</button>')}</div>` +
    `<div class="sgrp"><h3>Внешний вид</h3>${opt('Акцентный цвет', '', `<div class="sw">${Object.entries(ACCENTS).map(([k, [a, b]]) => `<button data-accent="${k}" class="${st.accent === k ? 'on' : ''}" style="background:linear-gradient(135deg,${a},${b})" aria-label="${k}"></button>`).join('')}</div>`)}
      ${opt('Цвет под площадку', 'Плеер подкрашивается в цвет сервиса', tg('svcColor'))}${opt('Анимации', '', tg('anim'))}</div>` +
    `<div class="sgrp"><h3>Библиотека</h3>${opt('Перенести с компьютера', 'В Lyrix на ПК: Настройки → Библиотека → Экспорт. Скинь файл на телефон и выбери его тут', '<label class="sbtn" style="display:grid;place-items:center">Импорт<input type="file" id="impFile" accept=".json,application/json" hidden></label>')}
      ${opt('Резервная копия', 'Сохранить библиотеку в файл', '<button class="sbtn" data-act="export">Экспорт</button>')}
      ${opt('История', `${S.history.length} треков`, '<button class="sbtn red" data-act="clearhist">Очистить</button>')}</div>` +
    `<div class="sgrp"><h3>Как это работает</h3><div class="hint" style="margin:0 0 14px">YouTube Music и SoundCloud играют прямо в Lyrix. Spotify показывает свой плеер: без входа там 30-секундные отрывки, полные треки — по кнопке «Открыть в Spotify». Яндекс, VK, Deezer и Apple Music открываются в своих приложениях. Если заблокировать экран, Safari может поставить YouTube на паузу — это ограничение iPhone.</div></div>`;
  $('#impFile') && ($('#impFile').onchange = importFile);
  $('#sets').insertAdjacentHTML('beforeend', `<div style="text-align:center;color:var(--mute);font-size:12px;padding:10px 0 4px">Lyrix для iPhone · версия ${APP_VER}</div>`);
}

/* ================= плеер ================= */
let cur = null;           // { svc, item }
const np = { title: '', artist: '', art: '', playing: false, pos: 0, dur: 0 };
const mode = { shuffle: false, repeat: 'off' };
let ytP = null, ytReady, scW = null, scReady, spAPI = null, spC = null, spReadyP;
let pendingShuffle = false;

function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
ytReady = new Promise((res) => {
  window.onYouTubeIframeAPIReady = () => {
    ytP = new YT.Player('ytBox', { width: '100%', height: '100%', playerVars: { playsinline: 1, rel: 0, modestbranding: 1, origin: location.origin },
      events: { onReady: () => res(), onStateChange: ytState } });
  };
});
spReadyP = new Promise((res) => { window.onSpotifyIframeApiReady = (api) => { spAPI = api; res(); }; });
loadScript('https://www.youtube.com/iframe_api').catch(() => {});
loadScript('https://open.spotify.com/embed/iframe-api/v1').catch(() => {});
scReady = loadScript('https://w.soundcloud.com/player/api.js').catch(() => {});

function ytState(e) {
  if (!cur || cur.svc !== 'yt') return;
  const s = e.data;
  np.playing = s === 1;
  if (s === 1 && pendingShuffle) { pendingShuffle = false; try { ytP.setShuffle(true); ytP.nextVideo(); } catch {} }
  if (s === 0 && mode.repeat === 'one') { ytP.seekTo(0); ytP.playVideo(); }
  tick();
}
function stopOthers(svc) {
  try { if (svc !== 'yt' && ytP && ytP.pauseVideo) ytP.pauseVideo(); } catch {}
  try { if (svc !== 'sc' && scW) scW.pause(); } catch {}
  try { if (svc !== 'sp' && spC) spC.pause(); } catch {}
}
function stageFor(svc) {
  const st = $('#stage');
  st.className = 'stage ' + svc;
  $('#ytBox') && $('#ytBox').classList.toggle('show', svc === 'yt');
  $('#scFrame').classList.toggle('show', svc === 'sc');
  $('#spBox').classList.toggle('show', svc === 'sp');
  const noCtl = svc === 'sp';
  ['#pShuf', '#pPrev', '#pNext', '#pRep'].forEach((b) => ($(b).disabled = noCtl));
  $('#pTimeline').style.display = svc === 'sp' ? 'none' : '';
}
const ytIds = (url) => { const u = new URL(url); return { list: u.searchParams.get('list'), v: u.searchParams.get('v') }; };
const spUri = (url) => { const m = url.match(/open\.spotify\.com\/(\w+)\/([A-Za-z0-9]+)/); return m ? `spotify:${m[1]}:${m[2]}` : url; };

async function playItem(it, opts = {}) {
  const s = SVC[it.svc];
  if (s.play === 'ext') { window.open(it.url, '_blank'); toast(`Открываю ${s.name}`); return; }
  stopOthers(it.svc);
  cur = { svc: it.svc, item: it };
  np.title = it.title; np.artist = it.author || s.name; np.art = it.cover || ''; np.playing = false; np.pos = 0; np.dur = 0;
  mode.shuffle = !!opts.shuffle;
  stageFor(it.svc); accent(); openPlayer(); renderNp();
  if (it.svc === 'yt') {
    await ytReady;
    const { list, v } = ytIds(it.url);
    try {
      if (list && !v) { pendingShuffle = !!opts.shuffle && opts.index == null; ytP.loadPlaylist({ list, listType: 'playlist', index: opts.index || 0 }); }
      else if (v && list) { ytP.loadPlaylist({ list, listType: 'playlist', index: opts.index || 0 }); }
      else ytP.loadVideoById(v);
      ytP.setLoop(mode.repeat === 'all');
    } catch {}
    hintTap();
  } else if (it.svc === 'sc') {
    await scReady;
    if (!window.SC) return toast('Нет связи с SoundCloud — проверь интернет');
    const short = /on\.soundcloud\.com/.test(it.url);
    const fill = (r) => { if (!r || !r.api) return false; it.scApi = r.api; if (r.title && !it.custom && /^(Трек|Плейлист|Ссылка)$/.test(it.title)) it.title = r.title; if (r.cover && !it.cover) it.cover = r.cover; save(); return true; };
    if (!it.scApi && short) {
      // короткой ссылке без настоящего адреса играть нечем — ждём (максимум ~4 с)
      if (!fill(await scResolve(it.url))) return toast('SoundCloud не открыл короткую ссылку. Открой трек в браузере и скопируй полную ссылку soundcloud.com/…', 4500);
    } else if (!it.scApi && !it.scTried) { it.scTried = 1; scResolve(it.url).then(fill).catch(() => {}); }   // обычная ссылка играет сразу, адрес уточняем в фоне
    const scUrl = it.scApi || it.url;
    const src = `https://w.soundcloud.com/player/?url=${enc(scUrl)}&auto_play=true&visual=true&hide_related=true&show_comments=false&show_teaser=false`;
    const after = () => { if (opts.index != null) { scW.skip(opts.index); return; } if (opts.shuffle) scW.getSounds((arr) => { if (arr && arr.length > 1) scW.skip(Math.floor(Math.random() * arr.length)); }); scW.play(); };
    if (!scW) {
      $('#scFrame').src = src;
      scW = SC.Widget($('#scFrame'));
      const E = SC.Widget.Events;
      scW.bind(E.READY, after);
      scW.bind(E.ERROR, () => toast('SoundCloud не может проиграть эту ссылку', 3500));
      scW.bind(E.PLAY, () => { np.playing = true; tick(); });
      scW.bind(E.PAUSE, () => { np.playing = false; tick(); });
      scW.bind(E.PLAY_PROGRESS, (e) => { np.pos = e.currentPosition / 1000; });
      scW.bind(E.FINISH, () => {
        if (mode.repeat === 'one') { scW.seekTo(0); scW.play(); return; }
        if (mode.shuffle) scW.getSounds((arr) => { if (arr && arr.length > 1) scW.skip(Math.floor(Math.random() * arr.length)); });
      });
    } else scW.load(scUrl, { auto_play: true, visual: true, hide_related: true, show_comments: false, callback: after });
  } else if (it.svc === 'sp') {
    await spReadyP;
    const uri = spUri(it.url);
    if (!spC) {
      $('#spBox').innerHTML = '<div id="spEl"></div>';
      spAPI.createController($('#spEl'), { uri, width: '100%', height: 352 }, (c) => {
        spC = c;
        c.addListener('playback_update', (e) => { np.playing = !e.data.isPaused; np.pos = e.data.position / 1000; np.dur = e.data.duration / 1000; tick(); });
        c.addListener('ready', () => { try { c.play(); } catch {} });
      });
    } else { spC.loadUri(uri); setTimeout(() => { try { spC.play(); } catch {} }, 600); }
  }
  pushHistory();
}
function hintTap() { setTimeout(() => { if (cur && cur.svc === 'yt' && !np.playing) toast('Если не заиграло — нажми на видео'); }, 2500); }

function control(what) {
  if (!cur) return;
  const k = cur.svc;
  try {
    if (k === 'yt') {
      if (what === 'play') np.playing ? ytP.pauseVideo() : ytP.playVideo();
      if (what === 'next') ytP.nextVideo();
      if (what === 'prev') { if (ytP.getCurrentTime() > 4 || !ytP.getPlaylist()) ytP.seekTo(0); else ytP.previousVideo(); }
      if (what === 'shuffle') { mode.shuffle = !mode.shuffle; ytP.setShuffle(mode.shuffle); toast(mode.shuffle ? 'Перемешивание включено' : 'Перемешивание выключено'); }
      if (what === 'repeat') { mode.repeat = { off: 'all', all: 'one', one: 'off' }[mode.repeat]; ytP.setLoop(mode.repeat === 'all'); }
    } else if (k === 'sc') {
      if (what === 'play') scW.toggle();
      if (what === 'next') { if (mode.shuffle) scW.getSounds((a) => a && a.length > 1 ? scW.skip(Math.floor(Math.random() * a.length)) : scW.next()); else scW.next(); }
      if (what === 'prev') { if (np.pos > 4) scW.seekTo(0); else scW.prev(); }
      if (what === 'shuffle') { mode.shuffle = !mode.shuffle; toast(mode.shuffle ? 'Перемешивание включено' : 'Перемешивание выключено'); }
      if (what === 'repeat') mode.repeat = { off: 'all', all: 'one', one: 'off' }[mode.repeat];
    } else if (k === 'sp') {
      if (what === 'play') spC && spC.togglePlay();
    }
  } catch {}
  renderModes();
  setTimeout(tick, 300);
}

let lastHist = '';
function pushHistory() {
  if (!cur || !np.title || np.title === lastHist) return;
  lastHist = np.title;
  S.history = [{ title: np.title, artist: np.artist, art: np.art, svc: cur.svc, id: cur.item.id }, ...S.history.filter((h) => h.title !== np.title)].slice(0, 24);
  save();
}
// опрос состояния (название, обложка, прогресс)
function tick() {
  if (!cur) return;
  try {
    if (cur.svc === 'yt' && ytP && ytP.getVideoData) {
      const d = ytP.getVideoData();
      if (d && d.title) { np.title = d.title; np.artist = d.author || 'YouTube Music'; np.art = d.video_id ? `https://i.ytimg.com/vi/${d.video_id}/hqdefault.jpg` : np.art; }
      np.pos = ytP.getCurrentTime() || 0; np.dur = ytP.getDuration() || 0;
      renderNp(); pushHistory();
    } else if (cur.svc === 'sc' && scW) {
      scW.getCurrentSound((snd) => {
        if (snd && snd.title) { np.title = snd.title; np.artist = snd.user ? snd.user.username : 'SoundCloud'; np.art = (snd.artwork_url || (snd.user && snd.user.avatar_url) || '').replace('-large', '-t500x500'); np.dur = (snd.duration || 0) / 1000; }
        renderNp(); pushHistory();
      });
    } else renderNp();
  } catch { renderNp(); }
}
setInterval(tick, 1000);
const fmt = (t) => { t = Math.max(0, Math.floor(t || 0)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
let lastArt = '';
function renderNp() {
  if (!cur) return;
  const s = SVC[cur.svc];
  $('#mini').classList.add('on');
  $('#mT').textContent = $('#pT').textContent = np.title || '—';
  const a = `<i class="dot" style="background:${s.c}"></i>${esc(np.artist || s.name)}`;
  $('#mA').innerHTML = a; $('#pA').innerHTML = a;
  $('#pSrc').innerHTML = `<i class="dot" style="background:${s.c}"></i>${s.name}`;
  if (np.art !== lastArt) {
    lastArt = np.art;
    $('#mArt').outerHTML = np.art ? `<img id="mArt" src="${esc(np.art)}" alt="">` : `<div class="ph" id="mArt"></div>`;
    const bg = np.art ? `url("${np.art.replace(/"/g, '%22')}")` : 'none';
    $('#pBg').style.backgroundImage = bg; $('#auroraCover').style.backgroundImage = bg; $('#auroraCover').classList.toggle('on', !!np.art);
  }
  const pp = np.playing ? '<path d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z"/>' : '<path d="M8 5v14l11-7z"/>';
  $('#mPP').innerHTML = pp; $('#pPP').innerHTML = pp;
  const pr = np.dur ? Math.min(100, (np.pos / np.dur) * 100) : 0;
  $('#mProg').style.width = pr + '%'; $('#pProg').style.width = pr + '%';
  $('#pCur').textContent = fmt(np.pos); $('#pDur').textContent = fmt(np.dur);
  $('#pNote').innerHTML = cur.svc === 'sp' ? `Без входа Spotify играет 30-секундные отрывки.<a class="openapp" href="${esc(cur.item.url)}" target="_blank" rel="noopener">${ICON.sp}Открыть в Spotify</a>` : '';
  renderModes();
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: np.title || 'Lyrix', artist: np.artist || '', album: 'Lyrix', artwork: np.art ? [{ src: np.art, sizes: '512x512' }] : [] });
      navigator.mediaSession.playbackState = np.playing ? 'playing' : 'paused';
    } catch {}
  }
  if (screen === 'home') { const hero = $('#hero .lbl'); if (!hero || !hero.textContent.includes(np.playing ? 'Сейчас' : 'паузе')) renderHome(); }
}
function renderModes() {
  $('#pShuf').classList.toggle('on', mode.shuffle);
  $('#pRep').classList.toggle('on', mode.repeat !== 'off');
  $('#pRep').classList.toggle('one-on', mode.repeat === 'one');
}
if ('mediaSession' in navigator) {
  try {
    navigator.mediaSession.setActionHandler('play', () => control('play'));
    navigator.mediaSession.setActionHandler('pause', () => control('play'));
    navigator.mediaSession.setActionHandler('nexttrack', () => control('next'));
    navigator.mediaSession.setActionHandler('previoustrack', () => control('prev'));
  } catch {}
}
function openPlayer() { $('#player').classList.add('on'); }
function closePlayer() { $('#player').classList.remove('on'); }
$('#mPlay').onclick = (e) => { e.stopPropagation(); control('play'); };
$('#mNext').onclick = (e) => { e.stopPropagation(); if (cur && cur.svc === 'sp') return openPlayer(); control('next'); };
$('#mini').addEventListener('click', (e) => { if (!e.target.closest('button')) openPlayer(); });
$('#pPlay').onclick = () => control('play');
$('#pNext').onclick = () => control('next');
$('#pPrev').onclick = () => control('prev');
$('#pShuf').onclick = () => control('shuffle');
$('#pRep').onclick = () => control('repeat');
// свайп вниз по плееру — свернуть
let sy = null;
$('#player').addEventListener('touchstart', (e) => { if (!e.target.closest('.stage')) sy = e.touches[0].clientY; }, { passive: true });
$('#player').addEventListener('touchend', (e) => { if (sy != null && e.changedTouches[0].clientY - sy > 90 && $('#player').scrollTop <= 0) closePlayer(); sy = null; });

/* ================= листы ================= */
function sheet(html) { $('#sheet').innerHTML = html; $('#sheet').classList.add('on'); $('#shade').classList.add('on'); }
function closeSheet() { $('#sheet').classList.remove('on'); $('#shade').classList.remove('on'); }
$('#shade').onclick = closeSheet;

function actions(id) {
  const items = sorted(), n = items.findIndex((t) => t.id === id), it = items[n];
  if (!it) return;
  const s = SVC[it.svc];
  const b = (a, label, svg, extra = '') => `<button data-ia="${a}" ${extra}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>${label}</button>`;
  sheet(`<div class="acts"><div class="hd">${it.cover ? `<img src="${esc(it.cover)}" alt="">` : `<div class="ph"><div class="gen" style="background:linear-gradient(135deg,${s.acc.join(',')});font-size:18px">${esc((it.title || '?')[0])}</div></div>`}<div style="min-width:0"><b>${esc(it.title)}</b><small>${KIND[it.kind] || 'Плейлист'} · ${s.name}</small></div></div>
    ${b('play', 'Слушать', '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>')}
    ${s.play === 'yt' || s.play === 'sc' ? b('shuf', 'Перемешать и слушать', '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>') : ''}
    ${b('up', 'Переместить выше', '<path d="M12 19V5m-6 6 6-6 6 6"/>', n === 0 ? 'disabled' : '')}
    ${b('down', 'Переместить ниже', '<path d="M12 5v14m6-6-6 6-6-6"/>', n === items.length - 1 ? 'disabled' : '')}
    ${b('top', 'В самый верх', '<path d="M5 4h14M12 20V9m-5 5 5-5 5 5"/>', n === 0 ? 'disabled' : '')}
    ${b('ren', 'Переименовать', '<path d="M4 20h4L19 9l-4-4L4 16z"/>')}
    ${b('copy', 'Скопировать ссылку', '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>')}
    ${b('web', 'Открыть в ' + s.name, '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>')}
    ${b('del', 'Удалить', '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', 'class="red"')}</div>`);
  $('#sheet').onclick = (e) => {
    const a = e.target.closest('[data-ia]')?.dataset.ia; if (!a) return;
    const arr = sorted(), i = arr.findIndex((t) => t.id === id);
    const move = (to) => { arr.splice(i, 1); arr.splice(Math.max(0, Math.min(arr.length, to)), 0, it); reindex(arr); save(); renderAll(); };
    if (a === 'ren') return renameSheet(it);
    closeSheet();
    if (a === 'play') playItem(it);
    if (a === 'shuf') playItem(it, { shuffle: true });
    if (a === 'up') move(i - 1);
    if (a === 'down') move(i + 1);
    if (a === 'top') move(0);
    if (a === 'copy') { navigator.clipboard?.writeText(it.url).then(() => toast('Ссылка скопирована'), () => toast('Не получилось скопировать')); }
    if (a === 'web') window.open(it.url, '_blank');
    if (a === 'del') { S.items = S.items.filter((t) => t.id !== id); reindex(sorted()); save(); renderAll(); toast('Удалено'); }
  };
}
function renameSheet(it) {
  sheet(`<form id="renF"><h2>Переименовать</h2><p>Название видно только тебе.</p><label class="field"><span>Название</span><input id="renI" value="${esc(it.title)}"></label><button class="bigbtn">Сохранить</button></form>`);
  $('#sheet').onclick = null;
  setTimeout(() => $('#renI').select(), 350);
  $('#renF').onsubmit = (e) => { e.preventDefault(); const v = $('#renI').value.trim(); if (v) { it.title = v; it.custom = true; save(); renderAll(); } closeSheet(); };
}
function addSheet(prefill = '') {
  sheet(`<form id="addF" autocomplete="off"><h2>Новый плейлист</h2><p>Вставь ссылку на плейлист, альбом или трек. В приложении сервиса: «Поделиться» → «Скопировать ссылку».</p>
    <label class="field"><span>Ссылка</span><input id="aUrl" type="url" inputmode="url" placeholder="https://…" value="${esc(prefill)}"></label>
    <div class="det" id="aDet"></div>
    <label class="field"><span>Название (необязательно)</span><input id="aName" placeholder="Подтянется само"></label>
    <button class="bigbtn" id="aSave" disabled>Добавить</button>
    <button type="button" class="bigbtn g" id="aPaste">Вставить из буфера</button></form>`);
  $('#sheet').onclick = null;
  let parsed = null, t;
  const det = (img, a, b, col) => { $('#aDet').innerHTML = `${img ? `<img src="${esc(img)}" alt="">` : `<div class="ph" ${col ? `style="background:linear-gradient(135deg,${col})"` : ''}></div>`}<div style="min-width:0"><div class="t">${esc(a)}</div><div class="s">${esc(b)}</div></div>`; };
  const detect = () => {
    clearTimeout(t); parsed = parse($('#aUrl').value); $('#aSave').disabled = !parsed;
    if (!$('#aUrl').value.trim()) return det('', 'Жду ссылку', 'YouTube, SoundCloud, Spotify и другие');
    if (!parsed) return det('', 'Не узнаю ссылку', 'Нужна ссылка на плейлист, альбом или трек');
    const s = SVC[parsed.svc], mine = parsed;
    det('', KIND[parsed.kind] || 'Плейлист', s.name, s.acc.join(','));
    t = setTimeout(async () => { const m = await meta(mine.svc, mine.url); if (mine !== parsed || !m) return; mine.meta = m; det(m.cover, m.title || KIND[mine.kind], s.name + (m.author ? ' · ' + m.author : ''), s.acc.join(',')); }, 350);
  };
  $('#aUrl').oninput = detect; detect();
  $('#aPaste').onclick = async () => { try { $('#aUrl').value = await navigator.clipboard.readText(); detect(); } catch { toast('Разреши доступ к буферу или вставь вручную'); } };
  $('#addF').onsubmit = (e) => {
    e.preventDefault(); if (!parsed) return;
    if (S.items.some((i) => i.url === parsed.url)) { closeSheet(); return toast('Уже в библиотеке'); }
    const name = $('#aName').value.trim(), m = parsed.meta;
    S.items.forEach((i) => i.order++);
    const it = { id: 'i' + Date.now(), svc: parsed.svc, url: parsed.url, kind: parsed.kind, title: name || m?.title || KIND[parsed.kind] || 'Плейлист', custom: !!name, author: m?.author || '', cover: m?.cover || '', scApi: m?.scApi || '', added: Date.now(), order: 0 };
    if (m?.kind && parsed.svc === 'sc') it.kind = m.kind;
    S.items.push(it); save(); renderAll(); closeSheet(); toast('Добавлено');
    if (!m) enrich(it);
  };
  if (!prefill) setTimeout(() => $('#aUrl').focus(), 400);
}
function svcSheet() {
  const draw = () => {
    sheet(`<h2>Площадки</h2><p>Выбери, какие сервисы показывать.</p><div class="pick">${Object.keys(SVC).map((k) => `<button class="pk ${S.services.includes(k) ? 'on' : ''}" data-pk="${k}" style="--c:${SVC[k].c}">${icon(k)}<div style="min-width:0"><b>${SVC[k].name}</b><small>${SVC[k].desc}</small></div><span class="st">${S.services.includes(k) ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M5 12l5 5 9-10"/></svg>' : ''}</span></button>`).join('')}</div><button class="bigbtn" data-pk="done">Готово</button>`);
  };
  draw();
  $('#sheet').onclick = (e) => {
    const k = e.target.closest('[data-pk]')?.dataset.pk; if (!k) return;
    if (k === 'done') return closeSheet();
    if (S.services.includes(k)) { if (S.services.length > 1) S.services = S.services.filter((x) => x !== k); else toast('Нужна хотя бы одна площадка'); }
    else S.services.push(k);
    save(); renderAll(); draw();
  };
}

/* ================= импорт / экспорт ================= */
async function importFile(e) {
  const f = e.target.files[0]; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!Array.isArray(d.items)) throw 0;
    let added = 0;
    const urls = new Set(S.items.map((i) => i.url));
    d.items.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).forEach((i) => {
      if (!SVC[i.svc] || urls.has(i.url)) return;
      S.items.push({ id: i.id || 'i' + Date.now() + Math.random(), svc: i.svc, url: i.url, kind: i.kind, title: i.title, custom: i.custom, author: i.author || '', cover: i.cover || '', added: i.added || Date.now(), order: S.items.length });
      added++;
    });
    if (Array.isArray(d.services)) d.services.forEach((k) => { if (SVC[k] && !S.services.includes(k)) S.services.push(k); });
    save(); renderAll(); toast(`Добавлено плейлистов: ${added}`);
  } catch { toast('Этот файл не подходит'); }
  e.target.value = '';
}
async function exportLib() {
  const data = JSON.stringify({ items: S.items, services: S.services }, null, 2);
  const file = new File([data], 'lyrix-library.json', { type: 'application/json' });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Библиотека Lyrix' }); return; } } catch (err) { if (err && err.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(data); toast('Скопировано в буфер обмена'); } catch { toast('Не получилось экспортировать'); }
}

/* ================= события ================= */
let pressT = null, pressed = false;
document.addEventListener('touchstart', (e) => {
  const el = e.target.closest('[data-item]'); if (!el) return;
  pressed = false;
  pressT = setTimeout(() => { pressed = true; navigator.vibrate && navigator.vibrate(10); actions(el.dataset.item); }, 480);
}, { passive: true });
['touchend', 'touchmove', 'touchcancel'].forEach((ev) => document.addEventListener(ev, () => clearTimeout(pressT), { passive: true }));
document.addEventListener('contextmenu', (e) => { const el = e.target.closest('[data-item]'); if (el) { e.preventDefault(); if (!pressed) actions(el.dataset.item); } });

document.addEventListener('click', (e) => {
  if (pressed) { pressed = false; e.preventDefault(); return; }
  const t = e.target;
  const more = t.closest('[data-more]'); if (more) { e.stopPropagation(); return actions(more.dataset.more); }
  const g = t.closest('[data-go]'); if (g) return go(g.dataset.go);
  const p = t.closest('[data-play]'); if (p) { const it = S.items.find((i) => i.id === p.dataset.play); return it && playItem(it); }
  const h = t.closest('[data-hist]'); if (h) { const r = S.history[+h.dataset.hist]; const it = r && S.items.find((i) => i.id === r.id); return it ? playItem(it) : toast('Этого плейлиста уже нет в библиотеке'); }
  const qs = t.closest('[data-qs]'); if (qs) { S.settings.searchSvc = qs.dataset.qs; save(); renderSearch(); return; }
  const sv = t.closest('[data-search]'); if (sv) { S.settings.searchSvc = sv.dataset.search; save(); renderSearch(); return go('search'); }
  const lf = t.closest('[data-lf]'); if (lf) { libFilter = lf.dataset.lf; return renderLib(); }
  const tg = t.closest('[data-tg]'); if (tg) { S.settings[tg.dataset.tg] = !S.settings[tg.dataset.tg]; save(); accent(); return renderSettings(); }
  const ac = t.closest('[data-accent]'); if (ac) { S.settings.accent = ac.dataset.accent; save(); accent(); return renderSettings(); }
  const a = t.closest('[data-act]')?.dataset.act; if (!a) return;
  if (a === 'add') addSheet();
  if (a === 'svc') svcSheet();
  if (a === 'openplayer') openPlayer();
  if (a === 'closeplayer') closePlayer();
  if (a === 'curmenu' && cur) actions(cur.item.id);
  if (a === 'resume') { const r = S.history[0]; const it = r && S.items.find((i) => i.id === r.id); it ? playItem(it) : toast('Этого плейлиста уже нет в библиотеке'); }
  if (a === 'first') { const it = sorted()[0]; it && playItem(it); }
  if (a === 'export') exportLib();
  if (a === 'clearhist') { S.history = []; save(); renderAll(); toast('История очищена'); }
});
$('#clearHist').onclick = (e) => { e.stopPropagation(); S.history = []; save(); renderAll(); };
$('#q').addEventListener('input', renderSearch);
$('#qForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#q').value.trim(); if (!q) return toast('Введи, что искать');
  $('#q').blur();
  window.open(SVC[qMode()].search(q), '_blank');
});
// вставка ссылки, когда приложение открыли с ссылкой в буфере: ?add=URL (через «Поделиться» → Lyrix не работает в PWA, но так можно из Быстрых команд)
const addParam = new URLSearchParams(location.search).get('add');
if (addParam && parse(addParam)) setTimeout(() => addSheet(addParam), 600);

let tt;
function toast(m, ms = 2200) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), ms); }


/* ================= «Дальше играет» ================= */
const ytTitleCache = {};
async function ytTitle(id) {
  if (ytTitleCache[id]) return ytTitleCache[id];
  try { const r = await fetch('https://www.youtube.com/oembed?format=json&url=' + enc('https://www.youtube.com/watch?v=' + id)); if (r.ok) { const j = await r.json(); return (ytTitleCache[id] = { t: j.title || '', a: j.author_name || '' }); } } catch {}
  return (ytTitleCache[id] = { t: '', a: '' });
}
function qRow(n, t, a, img, key) {
  return `<button class="qrow" data-qi="${key}"><span class="qn">${n}</span><span class="qim">${img ? `<img src="${esc(img)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span><span class="qx"><b>${esc(t || '…')}</b><small>${esc(a || '')}</small></span></button>`;
}
function queueSheet() {
  if (!cur) return toast('Сейчас ничего не играет');
  const k = cur.svc, head = `<div class="shh"><h3>Дальше играет</h3><small><i class="dot" style="background:${SVC[k].c}"></i>${SVC[k].name}</small></div>`;
  if (k === 'yt') {
    let ids = [], idx = 0; try { ids = ytP.getPlaylist() || []; idx = ytP.getPlaylistIndex() || 0; } catch {}
    const next = ids.slice(idx + 1, idx + 31);
    if (!next.length) return sheet(head + `<div class="qempty">После этого трека ничего не запланировано</div>`);
    sheet(head + `<div class="qlist">${next.map((id, n) => qRow(n + 1, '', '', `https://i.ytimg.com/vi/${id}/mqdefault.jpg`, 'yt:' + (idx + 1 + n))).join('')}</div>`);
    next.forEach(async (id, n) => { const m = await ytTitle(id); const el = document.querySelector(`[data-qi="yt:${idx + 1 + n}"]`); if (el) { el.querySelector('b').textContent = m.t || 'Видео'; el.querySelector('small').textContent = m.a; } });
  } else if (k === 'sc' && scW) {
    sheet(head + `<div class="qempty">Загружаю…</div>`);
    scW.getSounds((arr) => scW.getCurrentSoundIndex((ci) => {
      const next = (arr || []).map((x, i) => [x, i]).slice((ci || 0) + 1, (ci || 0) + 41);
      if (!next.length) return sheet(head + `<div class="qempty">После этого трека ничего не запланировано</div>`);
      sheet(head + `<div class="qlist">${next.map(([x, i], n) => qRow(n + 1, x.title, x.user && x.user.username, (x.artwork_url || (x.user && x.user.avatar_url) || '').replace('-large.', '-t200x200.'), 'sc:' + i)).join('')}</div>`);
    }));
  } else sheet(head + `<div class="qempty">${SVC[k].name} не показывает свою очередь встроенному плееру. Переключай треки кнопками ⏮ ⏭.</div>`);
}
function queuePlay(key) {
  const [k, i] = key.split(':');
  try { if (k === 'yt') ytP.playVideoAt(+i); if (k === 'sc') scW.skip(+i); } catch {}
  closeSheet();
}

/* ================= друзья (код LYRIX1: совместим с ПК) ================= */
S.friends = S.friends || [];
const b64u = (u8) => { let s = ''; u8.forEach((b) => (s += String.fromCharCode(b))); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (s) => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s); return Uint8Array.from(b, (c) => c.charCodeAt(0)); };
async function makeShareCode() {
  const data = { v: 1, app: 'lyrix', name: S.settings.myName || 'Друг', playlists: sorted().map((i) => ({ svc: i.svc, url: i.url, kind: i.kind, title: i.title, author: i.author || '', cover: i.cover || '' })) };
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  if (window.CompressionStream) { const comp = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); return 'LYRIX1:' + b64u(comp); }
  return JSON.stringify(data);
}
async function readShareCode(text) {
  const t = (text || '').trim(); if (!t) return null;
  try {
    let d; const m = t.match(/LYRIX1:([A-Za-z0-9_-]+)/);
    if (m) d = JSON.parse(await new Response(new Blob([unb64u(m[1])]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text());
    else d = JSON.parse(t);
    const list = d.playlists || d.items || []; if (!Array.isArray(list)) return null;
    const pls = list.map((p) => { const pr = p.url && parse(p.url); const svc = SVC[p.svc] ? p.svc : pr && pr.svc; if (!svc || !p.url) return null; return { svc, url: p.url, kind: p.kind || (pr && pr.kind) || 'playlist', title: p.title || 'Плейлист', author: p.author || '', cover: p.cover || '' }; }).filter(Boolean);
    return { name: d.name || (d.profile && d.profile.name) || 'Друг', avatar: d.avatar || '', playlists: pls };
  } catch { return null; }
}
function renderFriends() {
  const box = $('#frList'); if (!box) return;
  $('#frSub').textContent = S.friends.length ? `${S.friends.length} ${S.friends.length === 1 ? 'друг' : S.friends.length < 5 ? 'друга' : 'друзей'}` : 'Обменивайтесь плейлистами по коду';
  if (!S.friends.length) { box.innerHTML = `<div class="empty"><b>Пока пусто</b>Попроси друга открыть Lyrix (на ПК или iPhone) → Друзья → «Мой код» и прислать его тебе. Потом нажми «Добавить друга».</div>`; return; }
  box.innerHTML = S.friends.map((f, n) => `<button class="frc" data-fr="${n}" style="--i:${n}">
    <span class="fav">${f.avatar ? `<img src="${esc(f.avatar)}" alt="">` : esc((f.name || '?')[0].toUpperCase())}</span>
    <span class="fx"><b>${esc(f.name)}</b><small>${f.playlists.length} плейлистов · ${[...new Set(f.playlists.map((p) => SVC[p.svc] && SVC[p.svc].name))].filter(Boolean).slice(0, 3).join(', ')}</small></span>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg></button>`).join('');
}
function friendSheet(n) {
  const f = S.friends[n]; if (!f) return;
  sheet(`<div class="shh"><h3>${esc(f.name)}</h3><small>${f.playlists.length} плейлистов</small></div><div class="qlist">${f.playlists.map((p, i) => {
    const s = SVC[p.svc];
    return `<div class="lrow"><button class="frp" data-frplay="${n}:${i}">${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy">` : `<div class="ph"><div class="gen" style="background:linear-gradient(135deg,${s.acc.join(',')});font-size:20px">${esc((p.title || '?')[0].toUpperCase())}</div></div>`}
      <span style="min-width:0;flex:1;text-align:left"><span class="t" style="display:block">${esc(p.title)}</span><span class="s"><i class="dot" style="background:${s.c}"></i>${KIND[p.kind] || 'Плейлист'} · ${s.name}</span></span></button>
      <button class="more" data-fradd="${n}:${i}" aria-label="В библиотеку"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>`;
  }).join('')}</div><button class="sbtn red wide" data-frdel="${n}">Удалить друга</button>`);
}
function addFriendSheet() {
  sheet(`<div class="shh"><h3>Добавить друга</h3><small>Вставь код, который прислал друг</small></div>
    <textarea id="frCode" class="ta" placeholder="LYRIX1:…" rows="5"></textarea>
    <button class="sbtn wide" id="frPaste">Вставить из буфера</button><button class="sbtn wide prim" id="frOk">Добавить</button>`);
  $('#frPaste').onclick = async () => { try { $('#frCode').value = await navigator.clipboard.readText(); } catch { toast('Вставь вручную: долгий тап → Вставить'); } };
  $('#frOk').onclick = async () => {
    const d = await readShareCode($('#frCode').value);
    if (!d || !d.playlists.length) return toast('Код не подошёл — скопируй его целиком');
    const ex = S.friends.findIndex((f) => f.name === d.name);
    if (ex >= 0) S.friends[ex] = d; else S.friends.push(d);
    save(); renderFriends(); closeSheet(); toast(`${d.name}: ${d.playlists.length} плейлистов`);
  };
}
async function myCodeSheet() {
  if (!S.items.length) return toast('Сначала добавь плейлисты в библиотеку');
  const code = await makeShareCode();
  sheet(`<div class="shh"><h3>Мой код</h3><small>${S.items.length} плейлистов · отправь другу</small></div>
    <div class="opt" style="border:0"><div class="l"><b>Как тебя зовут</b><small>Друг увидит это имя</small></div><input id="myName" class="inp" value="${esc(S.settings.myName || '')}" placeholder="Имя"></div>
    <textarea class="ta" rows="4" readonly id="myCode">${esc(code)}</textarea>
    <button class="sbtn wide prim" id="myShare">${navigator.share ? 'Поделиться' : 'Скопировать'}</button>`);
  $('#myName').onchange = async () => { S.settings.myName = $('#myName').value.trim(); save(); $('#myCode').value = await makeShareCode(); };
  $('#myShare').onclick = async () => {
    const c = $('#myCode').value;
    if (navigator.share) { try { await navigator.share({ text: c }); return; } catch {} }
    try { await navigator.clipboard.writeText(c); toast('Код скопирован'); } catch { $('#myCode').select(); toast('Выдели и скопируй код'); }
  };
}
function friendItem(n, i) { const p = S.friends[n].playlists[i]; return { id: 'f' + n + '_' + i, ...p, temp: true, order: 0 }; }
document.addEventListener('click', (e) => {
  const t = e.target;
  const q = t.closest('[data-qi]'); if (q) return queuePlay(q.dataset.qi);
  const fr = t.closest('[data-fr]'); if (fr) return friendSheet(+fr.dataset.fr);
  const fp = t.closest('[data-frplay]'); if (fp) { const [n, i] = fp.dataset.frplay.split(':').map(Number); closeSheet(); return openPl(friendItem(n, i)); }
  const fa = t.closest('[data-fradd]'); if (fa) { const [n, i] = fa.dataset.fradd.split(':').map(Number); const p = S.friends[n].playlists[i];
    if (S.items.some((x) => x.url === p.url)) return toast('Уже в библиотеке');
    S.items.forEach((x) => x.order++); S.items.push({ id: 'i' + Date.now(), ...p, added: Date.now(), order: 0 }); save(); renderAll(); return toast('Добавлено в библиотеку'); }
  const fd = t.closest('[data-frdel]'); if (fd) { S.friends.splice(+fd.dataset.frdel, 1); save(); renderFriends(); closeSheet(); return toast('Друг удалён'); }
  const a = t.closest('[data-act]')?.dataset.act;
  if (a === 'queue') queueSheet();
  if (a === 'addfriend') addFriendSheet();
  if (a === 'mycode') myCodeSheet();
}, true);


/* ================= страница плейлиста: список песен ================= */
let ytProbe = null, ytProbeReady = null, scProbe = null, plCur = null, plToken = 0;
function getYtProbe() {
  if (ytProbeReady) return ytProbeReady;
  ytProbeReady = ytReady.then(() => new Promise((res) => {
    ytProbe = new YT.Player('ytProbe', { width: 1, height: 1, playerVars: { playsinline: 1, origin: location.origin }, events: { onReady: () => res(ytProbe) } });
  }));
  return ytProbeReady;
}
async function ytTracks(url) {
  const { list, v } = ytIds(url);
  if (!list) return v ? [{ id: v }] : [];
  const p = await getYtProbe();
  return new Promise((res) => {
    let done = false; const fin = () => { if (done) return; done = true; let ids = []; try { ids = p.getPlaylist() || []; } catch {} res(ids.map((id) => ({ id }))); };
    const h = (e) => { if (e.data === 5 || e.data === -1) setTimeout(fin, 300); };
    try { p.addEventListener('onStateChange', h); p.cuePlaylist({ list, listType: 'playlist', index: 0 }); } catch { return res([]); }
    setTimeout(fin, 6000);
  });
}
function scTracks(url, onUpdate) {
  return scReady.then(() => new Promise((res) => {
    if (!window.SC) return res([]);
    const map = (arr) => (arr || []).map((x) => ({ t: x.title || '', a: (x.user && x.user.username) || '', img: (x.artwork_url || (x.user && x.user.avatar_url) || '').replace('-large.', '-t200x200.'), dur: (x.duration || 0) / 1000 }));
    const grab = (first) => scProbe.getSounds((arr) => { const m = map(arr); if (first) res(m); else onUpdate(m); });
    const go = () => { grab(true); setTimeout(() => grab(false), 1800); setTimeout(() => grab(false), 4500); };
    const fr = $('#scProbe');
    if (!scProbe) { fr.src = `https://w.soundcloud.com/player/?url=${enc(url)}&auto_play=false`; scProbe = SC.Widget(fr); scProbe.bind(SC.Widget.Events.READY, go); }
    else scProbe.load(url, { auto_play: false, callback: go });
    setTimeout(() => res([]), 9000);
  }));
}
function plRow(n, t, a, img, dur, i) {
  return `<button class="ptr" data-pti="${i}"><span class="qn">${n}</span><span class="qim">${img ? `<img src="${esc(img)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span><span class="qx"><b>${esc(t || 'Трек ' + n)}</b><small>${esc(a || '')}</small></span>${dur ? `<span class="pdur">${fmt(dur)}</span>` : ''}</button>`;
}
async function openPl(it) {
  if (!['yt', 'sc', 'sp'].includes(it.svc)) return playItem(it);
  plCur = it; const tok = ++plToken; const s = SVC[it.svc];
  $('#plv').style.setProperty('--c', s.c);
  $('#plBg').style.backgroundImage = it.cover ? `url("${it.cover}")` : 'none';
  $('#plHead').innerHTML = `${it.cover ? `<img class="plcv" src="${esc(it.cover)}" alt="">` : `<div class="plcv gen" style="background:linear-gradient(135deg,${s.acc.join(',')})">${esc((it.title || '?')[0].toUpperCase())}</div>`}
    <h2>${esc(it.title)}</h2><div class="pls"><i class="dot" style="background:${s.c}"></i>${KIND[it.kind] || 'Плейлист'} · ${s.name}${it.author ? ' · ' + esc(it.author) : ''}</div>
    <div class="plb"><button class="plgo" data-plact="play"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>Слушать</button><button class="plsh" data-plact="shuffle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>Перемешать</button></div>`;
  $('#plList').innerHTML = `<div class="qempty"><span class="spin"></span>Загружаю песни…</div>`;
  $('#plv').classList.add('on');
  const put = (rows) => { if (tok !== plToken) return; $('#plList').innerHTML = rows.length ? rows.join('') : `<div class="qempty">Список песен недоступен — нажми «Слушать»</div>`; };
  if (it.svc === 'sp') return put([]), ($('#plList').innerHTML = `<div class="qempty">Spotify не отдаёт список песен встроенному плееру. Нажми «Слушать», песни переключаются кнопками ⏮ ⏭.</div>`);
  if (it.svc === 'yt') {
    const tr = await ytTracks(it.url); if (tok !== plToken) return;
    put(tr.map((x, i) => plRow(i + 1, '', '', `https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`, 0, i)));
    tr.slice(0, 60).forEach(async (x, i) => { const m = await ytTitle(x.id); const el = document.querySelector(`#plList [data-pti="${i}"]`); if (el && tok === plToken) { el.querySelector('b').textContent = m.t || 'Видео ' + (i + 1); el.querySelector('small').textContent = m.a; } });
  }
  if (it.svc === 'sc') {
    const u = it.scApi || it.url;
    const draw = (tr) => put(tr.map((x, i) => plRow(i + 1, x.t, x.a, x.img, x.dur, i)));
    draw(await scTracks(u, draw));
  }
}
function closePl() { $('#plv').classList.remove('on'); plToken++; }

/* ================= свайп по мини-плееру: вправо — следующая, влево — назад ================= */
(() => {
  const m = $('#mini'); let x0 = 0, y0 = 0, dx = 0, on = false, swiped = false;
  m.addEventListener('touchstart', (e) => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; dx = 0; on = true; swiped = false; m.style.transition = 'none'; }, { passive: true });
  m.addEventListener('touchmove', (e) => { if (!on) return; const t = e.touches[0]; dx = t.clientX - x0; const dy = t.clientY - y0; if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) { on = false; m.style.transform = ''; return; } m.style.transform = `translateX(${dx * 0.6}px)`; m.style.opacity = String(1 - Math.min(Math.abs(dx) / 400, 0.4)); }, { passive: true });
  m.addEventListener('touchend', () => {
    if (!on) return; on = false; m.style.transition = 'transform .35s cubic-bezier(.2,.9,.3,1.2), opacity .3s';
    if (Math.abs(dx) > 70) {
      swiped = true; const dir = dx > 0 ? 1 : -1;
      m.style.transform = `translateX(${dir * 120}%)`; m.style.opacity = '0';
      control(dir > 0 ? 'next' : 'prev'); if (navigator.vibrate) navigator.vibrate(8);
      setTimeout(() => { m.style.transition = 'none'; m.style.transform = `translateX(${-dir * 60}%)`; requestAnimationFrame(() => { m.style.transition = 'transform .4s cubic-bezier(.2,.9,.3,1.1), opacity .3s'; m.style.transform = ''; m.style.opacity = ''; }); }, 220);
    } else { m.style.transform = ''; m.style.opacity = ''; }
  });
  m.addEventListener('click', (e) => { if (swiped) { swiped = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
})();

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-play]')) return;
  const o = t.closest('[data-open]'); if (o) { e.stopImmediatePropagation(); const it = S.items.find((i) => i.id === o.dataset.open); if (it) openPl(it); return; }
  if (t.closest('[data-plclose]')) return closePl();
  const pa = t.closest('[data-plact]'); if (pa && plCur) { const sh = pa.dataset.plact === 'shuffle'; closePl(); return playItem(plCur, { shuffle: sh }); }
  const pt = t.closest('[data-pti]'); if (pt && plCur) { const i = +pt.dataset.pti; closePl(); return playItem(plCur, { index: i }); }
}, true);

window.__lxS = () => S; window.__lxT = { makeShareCode, readShareCode, queueSheet, myCodeSheet, openPl };
accent(); renderAll(); renderFriends(); go('home');
for (const it of S.items) if (!it.cover) enrich(it);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
