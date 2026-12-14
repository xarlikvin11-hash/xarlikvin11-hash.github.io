{
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ================= площадки ================= */
const ICON = {
  sp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.6.6 0 0 1-.9.2c-2.4-1.5-5.4-1.8-9-1a.6.6 0 1 1-.3-1.2c3.9-.9 7.2-.5 9.9 1.1.3.2.4.6.3.9zm1.2-2.7a.8.8 0 0 1-1.1.3c-2.7-1.7-6.9-2.2-10.1-1.2a.8.8 0 1 1-.5-1.5c3.7-1.1 8.3-.6 11.4 1.3.4.2.5.7.3 1.1zm.1-2.8C14.7 9 9.4 8.8 6.3 9.7a.9.9 0 1 1-.5-1.8c3.5-1.1 9.4-.9 13.1 1.3a.9.9 0 0 1-1 1.7z"/></svg>',
  yt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.5a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zm0 1.2a5.3 5.3 0 1 0 0 10.6 5.3 5.3 0 0 0 0-10.6zM10 9l5 3-5 3z"/></svg>',
  sc: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11 8.5c.4-.2 1-.3 1.6-.3a4.6 4.6 0 0 1 4.5 3.7 2.6 2.6 0 1 1 .9 5.1H11zm-1.5.6h.9V17h-.9zm-1.6 1h.9V17h-.9zm-1.6.9h.9V17h-.9zm-1.6.8h.9V17h-.9zm-1.6.9h.9v3.7H3.1z"/></svg>',
  dz: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 15h3v3H3zm4.5-2h3v5h-3zm4.5-3h3v8h-3zm4.5-4h3v12h-3z"/></svg>',
  am: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M9 17.5V6l11-2v11.5a2.5 2.5 0 1 1-1.5-2.3V7.3L10.5 8.8v8.7A2.5 2.5 0 1 1 9 15.2z"/></svg>'
};
const enc = encodeURIComponent;
const SVC = {
  yt: { name: 'YouTube Music', c: '#ff3355', acc: ['#ff3355', '#ff8a3d'], play: 'yt', desc: 'Играет прямо в Lyrqon', search: (q) => `https://music.youtube.com/search?q=${enc(q)}` },
  sc: { name: 'SoundCloud', c: '#ff7a1a', acc: ['#ff7a1a', '#ff3d6e'], play: 'sc', desc: 'Играет прямо в Lyrqon', search: (q) => `https://soundcloud.com/search/sounds?q=${enc(q)}` },
  sp: { name: 'Spotify', c: '#1ed760', acc: ['#1ed760', '#0fa3b1'], play: 'sp', desc: 'Плеер Spotify внутри, полные треки — в приложении', search: (q) => `https://open.spotify.com/search/${enc(q)}` },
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
S.items = S.items.filter((i) => SVC[i.svc]); S.history = S.history.filter((h) => SVC[h.svc]); // Яндекс и VK убраны
S.items.forEach((i, n) => { if (typeof i.order !== 'number') i.order = n; });
let saveT;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem('lyrix', JSON.stringify(S)); } catch {} try { cloudPush(); } catch {} }, 300); };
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
  if (s === 'friends') { try { renderLf(); if (me) lfLoad(); } catch {} }
  if (changed) { const el = $('#' + s); el.scrollTop = 0; el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
  if (s === 'search') setTimeout(() => $('#q').focus(), 350);
}
function accent() {
  document.documentElement.classList.toggle('mono', !!S.settings.mono);
  try { document.querySelector('meta[name=theme-color]').content = S.settings.mono ? '#000000' : '#07060b'; } catch {}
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
  $('#qHint').textContent = `Результаты откроются в ${SVC[m].name}${SVC[m].play === 'ext' ? '' : ' — понравившийся плейлист можно скопировать и добавить в Lyrqon'}.`;
  const q = $('#q').value.trim().toLowerCase();
  const hits = q ? sorted().filter((i) => (i.title + ' ' + (i.author || '')).toLowerCase().includes(q)) : [];
  $('#libHits').textContent = q ? `${hits.length}` : '';
  $('#libSearch').innerHTML = q ? (hits.length ? hits.map(rowHTML).join('') : '<div class="hint" style="margin-top:0">В библиотеке ничего нет</div>') : '<div class="hint" style="margin-top:0">Начни вводить — тут появятся совпадения из твоей библиотеки</div>';
}
const APP_VER = '12';
function renderSettings() {
  const st = S.settings;
  const tg = (k) => `<button class="tg ${st[k] ? 'on' : ''}" data-tg="${k}" aria-pressed="${!!st[k]}"></button>`;
  const opt = (b, s, c) => `<div class="opt"><div class="l"><b>${b}</b>${s ? `<small>${s}</small>` : ''}</div>${c}</div>`;
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  $('#sets').innerHTML = (standalone ? '' : `<div class="sgrp"><h3>Установить на iPhone</h3><ol class="steps"><li>Открой эту страницу в Safari</li><li>Нажми «Поделиться» (квадрат со стрелкой) внизу</li><li>Выбери «На экран „Домой“» → «Добавить»</li><li>Запускай Lyrqon с иконки — он откроется на весь экран, как приложение</li></ol></div>`) +
    `<div class="sgrp"><h3>Площадки</h3>${opt('Мои площадки', S.services.map((k) => SVC[k].name).join(', '), '<button class="sbtn" data-act="svc">Изменить</button>')}</div>` +
    `<div class="sgrp"><h3>Внешний вид</h3>${opt('Акцентный цвет', '', `<div class="sw">${Object.entries(ACCENTS).map(([k, [a, b]]) => `<button data-accent="${k}" class="${st.accent === k ? 'on' : ''}" style="background:linear-gradient(135deg,${a},${b})" aria-label="${k}"></button>`).join('')}</div>`)}
      ${opt('Чёрно-белая тема', 'Всё без цвета: интерфейс, обложки и плееры', tg('mono'))}${opt('Цвет под площадку', 'Плеер подкрашивается в цвет сервиса', tg('svcColor'))}${opt('Анимации', '', tg('anim'))}</div>` +
    `<div class="sgrp"><h3>Библиотека</h3>${opt('Перенести с компьютера', 'В Lyrqon на ПК: Настройки → Библиотека → Экспорт. Скинь файл на телефон и выбери его тут', '<label class="sbtn" style="display:grid;place-items:center">Импорт<input type="file" id="impFile" accept=".json,application/json" hidden></label>')}
      ${opt('Резервная копия', 'Сохранить библиотеку в файл', '<button class="sbtn" data-act="export">Экспорт</button>')}
      ${opt('История', `${S.history.length} треков`, '<button class="sbtn red" data-act="clearhist">Очистить</button>')}</div>` +
    `<div class="sgrp"><h3>Как это работает</h3><div class="hint" style="margin:0 0 14px">YouTube Music и SoundCloud играют прямо в Lyrqon. Spotify показывает свой плеер: без входа там 30-секундные отрывки, полные треки — по кнопке «Открыть в Spotify». Deezer и Apple Music открываются в своих приложениях. Если заблокировать экран, Safari может поставить YouTube на паузу — это ограничение iPhone.</div></div>`;
  $('#impFile') && ($('#impFile').onchange = importFile);
  try { renderAccount(); } catch {}
  $('#sets').insertAdjacentHTML('beforeend', `<div style="text-align:center;color:var(--mute);font-size:12px;padding:10px 0 4px">Lyrqon для iPhone · версия ${APP_VER}</div>`);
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
  if (s === 0 && cur.lx) { lxNext(); return; }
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
  cur = { svc: it.svc, item: it, lx: opts.lx || null };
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
        if (cur && cur.lx) return lxNext();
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
        c.addListener('playback_update', (e) => { np.playing = !e.data.isPaused; np.pos = e.data.position / 1000; np.dur = e.data.duration / 1000; tick();
          if (cur && cur.lx && e.data.isPaused && e.data.duration > 0 && e.data.position >= e.data.duration - 700 && !cur.lxEnded) { cur.lxEnded = true; lxNext(); } });
        c.addListener('ready', () => { try { c.play(); } catch {} });
      });
    } else { spC.loadUri(uri); setTimeout(() => { try { spC.play(); } catch {} }, 600); }
  }
  pushHistory();
}
function hintTap() { setTimeout(() => { if (cur && cur.svc === 'yt' && !np.playing) toast('Если не заиграло — нажми на видео'); }, 2500); }

function control(what) {
  if (!cur) return;
  if (cur.lx && (what === 'next' || what === 'prev')) { what === 'next' ? lxNext() : lxPrev(); return; }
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
      navigator.mediaSession.metadata = new MediaMetadata({ title: np.title || 'Lyrqon', artist: np.artist || '', album: 'Lyrqon', artwork: np.art ? [{ src: np.art, sizes: '512x512' }] : [] });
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
  const file = new File([data], 'lyrqon-library.json', { type: 'application/json' });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Библиотека Lyrqon' }); return; } } catch (err) { if (err && err.name === 'AbortError') return; }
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
// вставка ссылки, когда приложение открыли с ссылкой в буфере: ?add=URL (через «Поделиться» → Lyrqon не работает в PWA, но так можно из Быстрых команд)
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

/* ================= друзья (код LYRQON1: совместим с ПК) ================= */
S.friends = S.friends || [];
const b64u = (u8) => { let s = ''; u8.forEach((b) => (s += String.fromCharCode(b))); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (s) => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s); return Uint8Array.from(b, (c) => c.charCodeAt(0)); };
async function makeShareCode() {
  const data = { v: 1, app: 'lyrix', name: S.settings.myName || 'Друг', playlists: sorted().map((i) => ({ svc: i.svc, url: i.url, kind: i.kind, title: i.title, author: i.author || '', cover: i.cover || '' })) };
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  if (window.CompressionStream) { const comp = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); return 'LYRQON1:' + b64u(comp); }
  return JSON.stringify(data);
}
async function readShareCode(text) {
  const t = (text || '').trim(); if (!t) return null;
  try {
    let d; const m = t.match(/(?:LYRQON1|LYRIX1):([A-Za-z0-9_-]+)/);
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
  if (!S.friends.length) { box.innerHTML = `<div class="empty"><b>Пока пусто</b>Попроси друга открыть Lyrqon (на ПК или iPhone) → Друзья → «Мой код» и прислать его тебе. Потом нажми «Добавить друга».</div>`; return; }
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
    <textarea id="frCode" class="ta" placeholder="LYRQON1:…" rows="5"></textarea>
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
    const map = (arr) => (arr || []).map((x) => ({ u: x.permalink_url || '', t: x.title || '', a: (x.user && x.user.username) || '', img: (x.artwork_url || (x.user && x.user.avatar_url) || '').replace('-large.', '-t200x200.'), dur: (x.duration || 0) / 1000 }));
    const grab = (first) => scProbe.getSounds((arr) => { const m = map(arr); if (first) res(m); else onUpdate(m); });
    const go = () => { grab(true); setTimeout(() => grab(false), 1800); setTimeout(() => grab(false), 4500); };
    const fr = $('#scProbe');
    if (!scProbe) { fr.src = `https://w.soundcloud.com/player/?url=${enc(url)}&auto_play=false`; scProbe = SC.Widget(fr); scProbe.bind(SC.Widget.Events.READY, go); }
    else scProbe.load(url, { auto_play: false, callback: go });
    setTimeout(() => res([]), 9000);
  }));
}
let plTracks = [];
function plRow(n, t, a, img, dur, i) {
  return `<div class="ptr lxtr"><button class="lxplay" data-pti="${i}"><span class="qn">${n}</span><span class="qim">${img ? `<img src="${esc(img)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span><span class="qx"><b>${esc(t || 'Трек ' + n)}</b><small>${esc(a || '')}</small></span>${dur ? `<span class="pdur">${fmt(dur)}</span>` : ''}</button><button class="lxadd" data-ptadd="${i}" aria-label="Добавить в плейлист"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>`;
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
    plTracks = tr.map((x) => ({ svc: 'yt', url: 'https://music.youtube.com/watch?v=' + x.id, kind: 'track', title: '', author: '', cover: `https://i.ytimg.com/vi/${x.id}/hqdefault.jpg` }));
    put(tr.map((x, i) => plRow(i + 1, '', '', `https://i.ytimg.com/vi/${x.id}/mqdefault.jpg`, 0, i)));
    tr.slice(0, 60).forEach(async (x, i) => { const m = await ytTitle(x.id); const el = document.querySelector(`#plList [data-pti="${i}"]`); if (plTracks[i]) { plTracks[i].title = m.t; plTracks[i].author = m.a; } if (el && tok === plToken) { el.querySelector('b').textContent = m.t || 'Видео ' + (i + 1); el.querySelector('small').textContent = m.a; } });
  }
  if (it.svc === 'sc') {
    const u = it.scApi || it.url;
    const draw = (tr) => { plTracks = tr.map((x) => ({ svc: 'sc', url: x.u, kind: 'track', title: x.t, author: x.a, cover: x.img })); put(tr.map((x, i) => plRow(i + 1, x.t, x.a, x.img, x.dur, i))); };
    draw(await scTracks(u, draw));
  }
}
function closePl() { $('#plv').classList.remove('on'); plToken++; try { LX.open = null; if (LX.chan) { sb.removeChannel(LX.chan); LX.chan = null; } } catch {} }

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


/* ================= облако: аккаунт, синхронизация, плейлисты Lyrqon ================= */
const SB_URL = 'https://tmjcskqpmwibtnfvhnwu.supabase.co';
const SB_KEY = 'sb_publishable_E1THWjk8w4G0gtPje6gFJA_GnNiCfXz';
let sb = null, me = null, myProfile = null, cloudPulled = false, pushT = null;
const LX = { mine: [], pub: [], items: {}, open: null, chan: null };
const sbReady = loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js').then(async () => {
  sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  sb.auth.onAuthStateChange((ev, session) => { const was = me && me.id; me = session ? session.user : null; if ((me && me.id) !== was) onAuth(); });
  const { data } = await sb.auth.getSession(); me = data.session ? data.session.user : null; onAuth();
}).catch(() => {});

function ruErr(e) {
  const m = (e && (e.message || e.error_description || e)) + '';
  if (/Invalid login credentials/i.test(m)) return 'Неверная почта или пароль';
  if (/Email not confirmed/i.test(m)) return 'Сначала подтверди почту — открой письмо от Supabase и нажми ссылку';
  if (/already registered|already exists/i.test(m)) return 'Такая почта уже зарегистрирована — просто войди';
  if (/Password should be at least/i.test(m)) return 'Пароль — минимум 6 символов';
  if (/rate limit|too many/i.test(m)) return 'Слишком много попыток, подожди немного';
  if (/invalid code/i.test(m)) return 'Код приглашения не найден';
  if (/fetch|network/i.test(m)) return 'Нет связи с сервером';
  return m.slice(0, 120);
}
async function onAuth() {
  renderSettings(); renderLx();
  if (!me) { LX.mine = []; LX.pub = []; renderLx(); LF.me = null; LF.list = []; LF.loaded = false; lfSubscribe(); renderLf(); return; }
  try { const { data } = await sb.from('profiles').select('name').eq('id', me.id).maybeSingle(); myProfile = data; } catch {}
  renderSettings();
  await cloudPull();
  await loadLx();
  await lfLoadMe(); lfSubscribe(); lfLoad(); npBeat(true);
  const pj = localStorage.getItem('lyrixJoin'); if (pj) { localStorage.removeItem('lyrixJoin'); joinLx(pj); }
}
function renderAccount() {
  const box = $('#sets'); if (!box) return;
  let html;
  if (!sb) html = `<div class="sgrp acc"><h3>Аккаунт Lyrqon</h3><div class="accnote">Подключаюсь к серверу…</div></div>`;
  else if (!me) html = `<div class="sgrp acc"><h3>Аккаунт Lyrqon</h3>
    <div class="accnote">Войди, чтобы библиотека была одна на ПК и iPhone, и чтобы создавать плейлисты Lyrqon с треками из любых площадок.</div>
    <input class="ainp" id="aEmail" type="email" autocomplete="email" placeholder="Почта" inputmode="email">
    <input class="ainp" id="aPass" type="password" autocomplete="current-password" placeholder="Пароль (от 6 символов)">
    <input class="ainp" id="aName" autocomplete="nickname" placeholder="Имя (для регистрации)">
    <div class="abtns"><button class="sbtn prim" id="aIn">Войти</button><button class="sbtn" id="aUp">Создать аккаунт</button></div>
    <div class="accnote" id="aMsg"></div></div>`;
  else html = `<div class="sgrp acc"><h3>Аккаунт Lyrqon</h3>
    <div class="accme"><span class="fav">${esc(((myProfile && myProfile.name) || me.email || '?')[0].toUpperCase())}</span><span class="fx"><b>${esc((myProfile && myProfile.name) || 'Без имени')}</b><small>${esc(me.email || '')}</small></span></div>
    <div class="accnote">Библиотека синхронизируется с сервером. Плейлисты Lyrqon — во вкладке «Библиотека».</div>
    <div class="abtns"><button class="sbtn" id="aSync">Синхронизировать сейчас</button><button class="sbtn red" id="aOut">Выйти</button></div></div>`;
  box.insertAdjacentHTML('afterbegin', html);
  const msg = (t) => { const m = $('#aMsg'); if (m) m.textContent = t; };
  if ($('#aIn')) $('#aIn').onclick = async () => {
    const email = $('#aEmail').value.trim(), password = $('#aPass').value;
    if (!email || !password) return msg('Введи почту и пароль');
    msg('Вхожу…'); const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) msg(ruErr(error)); else toast('Ты вошёл в Lyrqon');
  };
  if ($('#aUp')) $('#aUp').onclick = async () => {
    const email = $('#aEmail').value.trim(), password = $('#aPass').value, name = $('#aName').value.trim() || email.split('@')[0];
    if (!email || !password) return msg('Введи почту и пароль');
    msg('Создаю аккаунт…');
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: location.origin + location.pathname } });
    if (error) return msg(ruErr(error));
    if (data.session) toast('Аккаунт создан'); else msg('Готово! Мы отправили письмо на ' + email + '. Открой его, нажми ссылку подтверждения, потом вернись сюда и нажми «Войти».');
  };
  if ($('#aOut')) $('#aOut').onclick = async () => { await sb.auth.signOut(); toast('Ты вышел из аккаунта'); };
  if ($('#aSync')) $('#aSync').onclick = async () => { await cloudPull(true); await loadLx(); toast('Синхронизировано'); };
}

/* --- синхронизация библиотеки --- */
const libPayload = () => ({ items: S.items.map(({ id, svc, url, kind, title, author, cover, custom, scApi, added, order }) => ({ id, svc, url, kind, title, author, cover, custom, scApi, added, order })), friends: S.friends || [], services: S.services });
function cloudPush() {
  if (!sb || !me || !cloudPulled) return;
  clearTimeout(pushT);
  pushT = setTimeout(async () => { try { await sb.from('libraries').upsert({ user_id: me.id, data: libPayload(), updated_at: new Date().toISOString() }); } catch {} }, 1200);
}
async function cloudPull(force) {
  if (!sb || !me) return;
  try {
    const { data, error } = await sb.from('libraries').select('data').eq('user_id', me.id).maybeSingle();
    if (error) throw error;
    const remote = data && data.data;
    if (remote && Array.isArray(remote.items)) {
      const have = new Set(S.items.map((i) => i.url)); let added = 0;
      remote.items.forEach((r) => { if (r && r.url && SVC[r.svc] && !have.has(r.url)) { S.items.push({ ...r, id: r.id || 'i' + Date.now() + Math.random().toString(36).slice(2, 6) }); added++; } });
      if (Array.isArray(remote.friends)) { const fn = new Set((S.friends || []).map((f) => f.name)); S.friends = S.friends || []; remote.friends.forEach((f) => { if (!fn.has(f.name)) S.friends.push(f); }); }
      if (Array.isArray(remote.services)) S.services = [...new Set([...S.services, ...remote.services.filter((k) => SVC[k])])];
      if (added) { S.items.sort((a, b) => a.order - b.order).forEach((i, n) => (i.order = n)); }
      try { localStorage.setItem('lyrix', JSON.stringify(S)); } catch {}
      renderAll(); renderFriends && renderFriends();
    }
    cloudPulled = true; cloudPush();
  } catch (e) { if (force) toast(ruErr(e)); }
}

/* --- плейлисты Lyrqon --- */
async function loadLx() {
  if (!sb || !me) return renderLx();
  try {
    const [{ data: pls }, { data: mem }] = await Promise.all([
      sb.from('playlists').select('id,title,cover,owner,is_public,invite_code,created_at,playlist_items(count)').order('created_at', { ascending: false }),
      sb.from('playlist_members').select('playlist_id,role').eq('user_id', me.id)
    ]);
    const memb = new Map((mem || []).map((m) => [m.playlist_id, m.role]));
    const norm = (p) => ({ ...p, count: (p.playlist_items && p.playlist_items[0] && p.playlist_items[0].count) || 0, mine: p.owner === me.id, role: p.owner === me.id ? 'owner' : memb.get(p.id) || null });
    const all = (pls || []).map(norm);
    LX.mine = all.filter((p) => p.mine || p.role);
    LX.pub = all.filter((p) => !p.mine && !p.role && p.is_public);
  } catch {}
  renderLx();
}
function lxCover(p, items) {
  const its = items || LX.items[p.id] || [];
  const covers = its.map((x) => x.cover).filter(Boolean).slice(0, 4);
  if (p.cover) return `<img src="${esc(p.cover)}" alt="">`;
  if (covers.length >= 4) return `<div class="lxq">${covers.map((c) => `<img src="${esc(c)}" alt="">`).join('')}</div>`;
  if (covers.length) return `<img src="${esc(covers[0])}" alt="">`;
  return `<div class="lxg">${esc((p.title || '?')[0].toUpperCase())}</div>`;
}
function renderLx() {
  const box = $('#lxBox'); if (!box) return;
  if (!me) { box.innerHTML = `<div class="lxhead"><h2>Плейлисты Lyrqon</h2></div><button class="lxlogin" data-go="settings"><b>Войди в аккаунт Lyrqon</b><span>Чтобы собирать свои плейлисты из треков YouTube, SoundCloud и Spotify вместе и слушать их с друзьями</span></button>`; return; }
  const row = (p) => `<button class="lxrow" data-lx="${p.id}"><span class="lxc">${lxCover(p)}</span><span class="fx"><b>${esc(p.title)}</b><small>${p.count} ${p.count === 1 ? 'трек' : p.count > 1 && p.count < 5 ? 'трека' : 'треков'}${p.mine ? '' : p.role ? ' · общий' : ''}${p.is_public ? ' · публичный' : ''}</small></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg></button>`;
  box.innerHTML = `<div class="lxhead"><h2>Плейлисты Lyrqon</h2><button class="lxnew" data-act="lxnew">+ Создать</button></div>
    ${LX.mine.length ? LX.mine.map(row).join('') : `<div class="accnote" style="padding:4px 2px 10px">Создай плейлист и добавляй в него песни кнопкой «+» — с любой площадки.</div>`}
    <button class="lxjoin" data-act="lxjoin">Вступить по приглашению</button>
    ${LX.pub.length ? `<div class="lxhead" style="margin-top:14px"><h2>Публичные</h2></div>${LX.pub.slice(0, 20).map(row).join('')}` : ''}`;
}
async function lxItems(pid) {
  const { data, error } = await sb.from('playlist_items').select('id,svc,url,kind,title,author,cover,added_by,position').eq('playlist_id', pid).order('position', { ascending: true });
  if (error) throw error;
  LX.items[pid] = data || []; return LX.items[pid];
}
function lxFind(pid) { return LX.mine.find((p) => p.id === pid) || LX.pub.find((p) => p.id === pid); }
async function openLx(pid) {
  const p = lxFind(pid); if (!p) return;
  LX.open = pid; const tok = ++plToken; plCur = null;
  $('#plv').style.setProperty('--c', 'var(--acc)');
  $('#plBg').style.backgroundImage = 'none';
  const head = (items) => {
    const svcs = [...new Set(items.map((x) => x.svc))].filter((k) => SVC[k]);
    const canEdit = p.mine || p.role === 'editor';
    $('#plHead').innerHTML = `<div class="plcv lxbig">${lxCover(p, items)}</div>
      <h2>${esc(p.title)}</h2><div class="pls">Плейлист Lyrqon · ${items.length} ${items.length === 1 ? 'трек' : items.length > 1 && items.length < 5 ? 'трека' : 'треков'}${svcs.length ? ' · ' + svcs.map((k) => `<i class="dot" style="background:${SVC[k].c}"></i>`).join('') : ''}</div>
      <div class="plb"><button class="plgo" data-lxact="play" style="background:linear-gradient(120deg,var(--acc),var(--acc2));color:#fff"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>Слушать</button><button class="plsh" data-lxact="shuffle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>Перемешать</button></div>
      <div class="lxacts">${canEdit ? `<button data-lxact="addlink">+ Ссылка</button>` : ''}${p.mine || p.role ? `<button data-lxact="invite">Пригласить</button>` : `<button data-lxact="follow">Сохранить себе</button>`}${p.mine ? `<button data-lxact="public">${p.is_public ? 'Сделать личным' : 'Сделать публичным'}</button><button data-lxact="delete" class="red">Удалить</button>` : p.role ? `<button data-lxact="leave" class="red">Выйти</button>` : ''}</div>`;
  };
  const body = (items) => {
    const canEdit = p.mine || p.role === 'editor';
    $('#plList').innerHTML = items.length ? items.map((x, i) => `<div class="ptr lxtr"><button class="lxplay" data-lxi="${i}"><span class="qn">${i + 1}</span><span class="qim">${x.cover ? `<img src="${esc(x.cover)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span><span class="qx"><b>${esc(x.title || 'Трек')}</b><small><i class="dot" style="background:${(SVC[x.svc] || SVC.yt).c}"></i>${esc(x.author || (SVC[x.svc] || {}).name || '')}</small></span></button>${canEdit ? `<button class="lxdel" data-lxdel="${x.id}" aria-label="Убрать"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>` : ''}</div>`).join('')
      : `<div class="qempty">Тут пока пусто.<br>Открой любой плейлист YouTube или SoundCloud и жми «+» у песни — или добавь ссылку на трек кнопкой «+ Ссылка».</div>`;
  };
  head(LX.items[pid] || []); $('#plList').innerHTML = `<div class="qempty"><span class="spin"></span>Загружаю…</div>`;
  $('#plv').classList.add('on');
  try { const items = await lxItems(pid); if (tok !== plToken) return; head(items); body(items); } catch (e) { $('#plList').innerHTML = `<div class="qempty">${esc(ruErr(e))}</div>`; }
  // реальное время: изменения от друзей сразу видны
  try {
    if (LX.chan) sb.removeChannel(LX.chan);
    LX.chan = sb.channel('pl-' + pid).on('postgres_changes', { event: '*', schema: 'public', table: 'playlist_items', filter: 'playlist_id=eq.' + pid }, async () => {
      if (LX.open !== pid) return; const items = await lxItems(pid); head(items); body(items); loadLx();
    }).subscribe();
  } catch {}
  LX.redraw = async () => { const items = await lxItems(pid); head(items); body(items); };
}
const lxTrack = (x) => ({ id: 'lx_' + x.id, svc: x.svc, url: x.url, kind: x.kind || 'track', title: x.title || 'Трек', author: x.author || '', cover: x.cover || '', temp: true, order: 0 });
function lxPlay(pid, idx, shuffle) {
  let list = (LX.items[pid] || []).filter((x) => SVC[x.svc] && SVC[x.svc].play !== 'ext');
  if (!list.length) return toast('В плейлисте пока нет треков, которые играют в Lyrqon');
  if (shuffle) { list = list.slice(); for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } idx = 0; }
  else if (idx != null) { const want = (LX.items[pid] || [])[idx]; idx = Math.max(0, list.indexOf(want)); }
  closePl();
  playItem(lxTrack(list[idx || 0]), { lx: { pid, list, idx: idx || 0 } });
}
function lxNext() {
  if (!cur || !cur.lx) return; const L = cur.lx;
  let n = L.idx + 1;
  if (n >= L.list.length) { if (mode.repeat === 'all') n = 0; else { np.playing = false; renderNp(); return toast('Плейлист закончился'); } }
  playItem(lxTrack(L.list[n]), { lx: { ...L, idx: n } });
}
function lxPrev() {
  if (!cur || !cur.lx) return; const L = cur.lx;
  if (np.pos > 4) { try { if (cur.svc === 'yt') ytP.seekTo(0); if (cur.svc === 'sc') scW.seekTo(0); if (cur.svc === 'sp') spC.seek(0); } catch {} return; }
  const n = Math.max(0, L.idx - 1); playItem(lxTrack(L.list[n]), { lx: { ...L, idx: n } });
}
async function lxCreate(title, firstTrack) {
  if (!me) { toast('Сначала войди в аккаунт Lyrqon'); go('settings'); return null; }
  const id = (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  const ins = await sb.from('playlists').insert({ id, title: title.slice(0, 120), owner: me.id });
  if (ins.error) { toast(ruErr(ins.error)); return null; }
  const { data, error } = await sb.from('playlists').select('id,title,cover,owner,is_public,invite_code,created_at').eq('id', id).single();
  if (error) { toast(ruErr(error)); return null; }
  LX.mine.unshift({ ...data, count: 0, mine: true, role: 'owner' });
  if (firstTrack) await lxAdd(data.id, firstTrack, true);
  await loadLx(); return data;
}
async function lxAdd(pid, t, silent) {
  const row = { playlist_id: pid, svc: t.svc, url: t.url, kind: t.kind || 'track', title: (t.title || '').slice(0, 300), author: (t.author || '').slice(0, 200), cover: t.cover || null, added_by: me.id };
  const { error } = await sb.from('playlist_items').insert(row);
  if (error) { toast(ruErr(error)); return false; }
  const p = lxFind(pid); if (!silent) toast(`Добавлено в «${p ? p.title : 'плейлист'}»`);
  loadLx(); if (LX.open === pid && LX.redraw) LX.redraw();
  return true;
}
function newLxSheet(firstTrack) {
  sheet(`<div class="shh"><h3>Новый плейлист Lyrqon</h3><small>Можно добавлять треки с любых площадок</small></div>
    <input class="ainp" id="lxTitle" placeholder="Название" maxlength="120">
    <button class="sbtn wide prim" id="lxMake">Создать</button>`);
  setTimeout(() => $('#lxTitle') && $('#lxTitle').focus(), 350);
  $('#lxMake').onclick = async () => { const t = $('#lxTitle').value.trim(); if (!t) return toast('Придумай название'); const p = await lxCreate(t, firstTrack); if (p) { closeSheet(); toast(firstTrack ? `Создан «${p.title}» и трек добавлен` : `Создан «${p.title}»`); } };
}
function addToSheet(t) {
  if (!t || !t.url) return toast('Не получилось узнать, что это за трек');
  const s = SVC[t.svc] || SVC.yt;
  const editable = LX.mine.filter((p) => p.mine || p.role === 'editor');
  const head = `<div class="shh"><h3>Добавить в плейлист</h3><small><i class="dot" style="background:${s.c}"></i>${esc(t.title || 'Трек')}${t.author ? ' · ' + esc(t.author) : ''}</small></div>`;
  const lx = !me ? `<button class="lxrow" data-go="settings" data-closesheet><span class="lxc"><div class="lxg">L</div></span><span class="fx"><b>Войти в аккаунт Lyrqon</b><small>Плейлисты Lyrqon хранятся на сервере</small></span></button>`
    : `<div class="adsec">Плейлисты Lyrqon</div>${editable.map((p) => `<button class="lxrow" data-addto="${p.id}"><span class="lxc">${lxCover(p)}</span><span class="fx"><b>${esc(p.title)}</b><small>${p.count} треков${p.mine ? '' : ' · общий'}</small></span></button>`).join('')}
      <button class="lxrow" data-act="lxnewwith"><span class="lxc"><div class="lxg">+</div></span><span class="fx"><b>Новый плейлист Lyrqon</b><small>Создать и сразу добавить</small></span></button>`;
  sheet(head + lx + `<div class="adsec">Свой плейлист в ${s.name}</div><button class="lxrow" data-openext="${esc(t.url)}"><span class="lxc">${icon(t.svc in SVC ? t.svc : 'yt')}</span><span class="fx"><b>Открыть в ${s.name}</b><small>Там нажми «Добавить в плейлист» — это делается в самом сервисе</small></span></button>`);
  LX.pending = t;
}
async function currentTrack() {
  if (!cur) return null;
  const it = cur.item;
  if (cur.lx || it.kind === 'track' && !/[?&]list=/.test(it.url)) return { svc: it.svc, url: it.url, kind: 'track', title: np.title || it.title, author: np.artist || it.author, cover: np.art || it.cover };
  if (cur.svc === 'yt') { try { const d = ytP.getVideoData(); if (d && d.video_id) return { svc: 'yt', url: 'https://music.youtube.com/watch?v=' + d.video_id, kind: 'track', title: d.title, author: d.author, cover: `https://i.ytimg.com/vi/${d.video_id}/hqdefault.jpg` }; } catch {} }
  if (cur.svc === 'sc') return new Promise((res) => { try { scW.getCurrentSound((x) => res(x && x.permalink_url ? { svc: 'sc', url: x.permalink_url, kind: 'track', title: x.title, author: x.user && x.user.username, cover: (x.artwork_url || (x.user && x.user.avatar_url) || '').replace('-large.', '-t500x500.') } : null)); } catch { res(null); } });
  if (cur.svc === 'sp') return null;
  return null;
}
function joinSheet() {
  if (!me) { toast('Сначала войди в аккаунт Lyrqon'); return go('settings'); }
  sheet(`<div class="shh"><h3>Вступить в плейлист</h3><small>Вставь ссылку-приглашение или код</small></div><input class="ainp" id="joinCode" placeholder="https://…#join=… или код"><button class="sbtn wide prim" id="joinOk">Вступить</button>`);
  $('#joinOk').onclick = () => { const v = $('#joinCode').value.trim(); const m = v.match(/join=([a-z0-9]+)/i); joinLx(m ? m[1] : v); };
}
async function joinLx(code) {
  if (!code) return;
  if (!me) { localStorage.setItem('lyrixJoin', code); toast('Войди в аккаунт — и плейлист откроется'); return go('settings'); }
  const { data, error } = await sb.rpc('lx_join', { code });
  if (error) return toast(ruErr(error));
  closeSheet(); await loadLx(); go('lib'); toast('Ты в плейлисте!'); openLx(data);
}
async function lxAction(a) {
  const pid = LX.open, p = lxFind(pid); if (!p) return;
  if (a === 'play' || a === 'shuffle') return lxPlay(pid, 0, a === 'shuffle');
  if (a === 'invite') {
    const link = location.origin + location.pathname + '#join=' + p.invite_code;
    const text = `Залетай в мой плейлист «${p.title}» в Lyrqon: ${link}\nИли код: ${p.invite_code}`;
    if (navigator.share) { try { await navigator.share({ text }); return; } catch {} }
    try { await navigator.clipboard.writeText(text); toast('Приглашение скопировано'); } catch { sheet(`<div class="shh"><h3>Приглашение</h3><small>Скопируй и отправь другу</small></div><textarea class="ta" rows="4" readonly>${esc(text)}</textarea>`); }
  }
  if (a === 'public') { const { error } = await sb.from('playlists').update({ is_public: !p.is_public }).eq('id', pid); if (error) return toast(ruErr(error)); p.is_public = !p.is_public; toast(p.is_public ? 'Теперь его видят все в «Публичных»' : 'Плейлист снова личный'); openLx(pid); loadLx(); }
  if (a === 'delete') { if (!confirm(`Удалить плейлист «${p.title}» у всех участников?`)) return; const { error } = await sb.from('playlists').delete().eq('id', pid); if (error) return toast(ruErr(error)); closePl(); toast('Плейлист удалён'); loadLx(); }
  if (a === 'leave') { const { error } = await sb.from('playlist_members').delete().eq('playlist_id', pid).eq('user_id', me.id); if (error) return toast(ruErr(error)); closePl(); toast('Ты вышел из плейлиста'); loadLx(); }
  if (a === 'follow') { const n = await lxCreate(p.title, null); if (n) { for (const x of LX.items[pid] || []) await lxAdd(n.id, x, true); toast('Сохранено в твои плейлисты'); loadLx(); } }
  if (a === 'addlink') {
    sheet(`<div class="shh"><h3>Добавить по ссылке</h3><small>Трек с YouTube, SoundCloud или Spotify</small></div><input class="ainp" id="lxLink" placeholder="Вставь ссылку на трек"><button class="sbtn wide" id="lxPaste">Вставить из буфера</button><button class="sbtn wide prim" id="lxLinkOk">Добавить</button>`);
    $('#lxPaste').onclick = async () => { try { $('#lxLink').value = await navigator.clipboard.readText(); } catch { toast('Вставь вручную: долгий тап → Вставить'); } };
    $('#lxLinkOk').onclick = async () => {
      const pr = parse($('#lxLink').value); if (!pr) return toast('Не похоже на ссылку на трек');
      const m = await meta(pr.svc, pr.url).catch(() => null);
      const ok = await lxAdd(pid, { svc: pr.svc, url: pr.url, kind: (m && m.kind) || pr.kind, title: (m && m.title) || KIND[pr.kind] || 'Трек', author: m && m.author, cover: m && m.cover }); if (ok) closeSheet();
    };
  }
}
document.addEventListener('click', async (e) => {
  const t = e.target;
  const lxr = t.closest('[data-lx]'); if (lxr) { e.stopImmediatePropagation(); closeSheet(); return openLx(lxr.dataset.lx); }
  const la = t.closest('[data-lxact]'); if (la) { e.stopImmediatePropagation(); return lxAction(la.dataset.lxact); }
  const li = t.closest('[data-lxi]'); if (li && LX.open) { e.stopImmediatePropagation(); return lxPlay(LX.open, +li.dataset.lxi); }
  const ld = t.closest('[data-lxdel]'); if (ld) { e.stopImmediatePropagation(); const { error } = await sb.from('playlist_items').delete().eq('id', ld.dataset.lxdel); if (error) return toast(ruErr(error)); toast('Трек убран'); LX.redraw && LX.redraw(); loadLx(); return; }
  const at = t.closest('[data-addto]'); if (at && LX.pending) { e.stopImmediatePropagation(); closeSheet(); return lxAdd(at.dataset.addto, LX.pending); }
  const ox = t.closest('[data-openext]'); if (ox) { e.stopImmediatePropagation(); closeSheet(); return window.open(ox.dataset.openext, '_blank'); }
  const pa = t.closest('[data-ptadd]'); if (pa) { e.stopImmediatePropagation(); const tr = (plTracks || [])[+pa.dataset.ptadd]; return addToSheet(tr); }
  if (t.closest('[data-closesheet]')) closeSheet();
  const act = t.closest('[data-act]') && t.closest('[data-act]').dataset.act;
  if (act === 'lxnew') { e.stopImmediatePropagation(); if (!me) { toast('Сначала войди в аккаунт Lyrqon'); return go('settings'); } return newLxSheet(null); }
  if (act === 'lxnewwith') { e.stopImmediatePropagation(); return newLxSheet(LX.pending); }
  if (act === 'lxjoin') { e.stopImmediatePropagation(); return joinSheet(); }
  if (act === 'addcur') { e.stopImmediatePropagation(); const tr = await currentTrack(); if (!tr) return toast(cur && cur.svc === 'sp' ? 'Spotify не говорит, какой трек играет — добавь его ссылкой в плейлисте Lyrqon' : 'Сейчас ничего не играет'); return addToSheet(tr); }
}, true);
// приглашение по ссылке #join=…
(() => { const m = location.hash.match(/join=([a-z0-9]+)/i); if (m) { history.replaceState(null, '', location.pathname); const go_ = () => joinLx(m[1]); if (me) go_(); else { localStorage.setItem('lyrixJoin', m[1]); setTimeout(() => { if (!me) { toast('Войди в аккаунт — и плейлист откроется', 3500); go('settings'); } }, 2500); } } })();


/* ================= друзья в Lyrqon: код друга, «сейчас слушает», приватность ================= */
const LF = { list: [], loaded: false, me: null, chan: null, t: null, sig: '', beat: 0, track: '', trackFor: '' };
const LF_STALE = 3 * 60 * 1000;
const agoRu = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'только что' : m < 60 ? `${m} мин назад` : m < 1440 ? `${Math.round(m / 60)} ч назад` : `${Math.round(m / 1440)} дн назад`; };
async function lfLoadMe() {
  if (!me) { LF.me = null; return; }
  try { const { data } = await sb.from('profiles').select('name,avatar,friend_code,share_listening').eq('id', me.id).maybeSingle(); LF.me = data; } catch {}
}
async function lfLoad() {
  if (!me) { LF.list = []; LF.loaded = false; return renderLf(); }
  try { const { data, error } = await sb.rpc('lx_friends'); if (!error) { LF.list = data || []; LF.loaded = true; } } catch {}
  renderLf();
}
const lfReload = () => { clearTimeout(LF.t); LF.t = setTimeout(lfLoad, 400); };
function lfSubscribe() {
  try { if (LF.chan) sb.removeChannel(LF.chan); } catch {}
  LF.chan = null; if (!me) return;
  LF.chan = sb.channel('friends-live')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'now_playing' }, lfReload)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'friendships' }, lfReload).subscribe();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && me) { lfLoad(); npBeat(true); } });
setInterval(() => { if (me && !document.hidden && $('#friends').classList.contains('on')) lfLoad(); }, 30000);

function renderLf() {
  const box = $('#lfBox'); if (!box) return;
  if (!me) { box.innerHTML = `<button class="lxlogin" data-go="settings"><b>Смотри, что слушают друзья</b><span>Войди в аккаунт Lyrqon — добавляй друзей по коду и смотри, что у них играет прямо сейчас</span></button>`; return; }
  const share = !LF.me || LF.me.share_listening !== false;
  const focus = document.activeElement && document.activeElement.id === 'lfCode';
  const list = !LF.loaded ? `<div class="lfempty">Загружаю…</div>` : !LF.list.length ? `<div class="lfempty">Пока нет друзей в Lyrqon. Отправь другу свой код или введи его код — вы сразу увидите друг друга.</div>`
    : LF.list.map((f, i) => {
      const fresh = f.updated_at && Date.now() - new Date(f.updated_at).getTime() < LF_STALE, live = f.title && f.playing && fresh, s = SVC[f.svc];
      const lbl = live ? 'Слушает сейчас' : f.title ? `Слушал ${agoRu(new Date(f.updated_at).getTime())}` : 'Пока ничего не слушал или скрывает';
      return `<div class="lfc ${live ? 'live' : ''}" style="--i:${Math.min(i, 10)}"><div class="lfh"><span class="fav">${f.avatar ? `<img src="${esc(f.avatar)}" alt="">` : esc((f.name || '?')[0].toUpperCase())}</span><span class="fx"><b>${esc(f.name || 'Друг')}</b><small>${live ? '<i class="lfpulse"></i>' : ''}${lbl}</small></span><button class="lfx" data-lfdel="${f.id}" aria-label="Удалить"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
        ${f.title ? `<button class="lft" ${f.url && s ? `data-lfplay="${i}"` : 'disabled'}><span class="lfcv">${f.cover ? `<img src="${esc(f.cover)}" alt="" onerror="this.remove()">` : ''}</span><span class="fx"><b>${esc(f.title)}</b><small>${s ? `<i class="dot" style="background:${s.c}"></i>` : ''}${esc(f.artist || (s ? s.name : ''))}</small></span>${f.url && s ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' : ''}</button>` : ''}</div>`;
    }).join('');
  if (focus && $('#lfList')) { $('#lfList').innerHTML = list; return; }
  box.innerHTML = `<div class="lfbox"><div class="lfcode"><span><small>Твой код друга</small><b>${esc(LF.me ? LF.me.friend_code : '…')}</b></span><button class="sbtn" data-lfa="copy">Отправить</button></div>
    <div class="lfadd"><input id="lfCode" class="ainp" maxlength="16" placeholder="Код друга" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="sbtn prim" data-lfa="add">Добавить</button></div>
    <div class="lfpriv"><span><b>Показывать, что я слушаю</b><small>${share ? 'Друзья видят твой трек' : 'Невидимка: друзья ничего не видят'}</small></span><button class="tg ${share ? 'on' : ''}" data-lfa="share" aria-pressed="${share}"></button></div></div>
    <div id="lfList">${list}</div>
    <div class="lxhead" style="margin-top:16px"><h2>Плейлисты друзей</h2></div>`;
}
document.addEventListener('click', async (e) => {
  const a = e.target.closest('[data-lfa]')?.dataset.lfa;
  if (a === 'copy' && LF.me) {
    const text = `Добавь меня в друзья в Lyrqon: мой код ${LF.me.friend_code}\nhttps://xarlikvin11-hash.github.io`;
    if (navigator.share) { try { await navigator.share({ text }); return; } catch {} }
    try { await navigator.clipboard.writeText(text); toast('Код скопирован'); } catch { toast(LF.me.friend_code); }
    return;
  }
  if (a === 'add') {
    const code = ($('#lfCode').value || '').trim(); if (!code) return toast('Введи код друга');
    const { data, error } = await sb.rpc('lx_add_friend', { code });
    if (error) { const m = error.message || ''; return toast(/not found/i.test(m) ? 'Такого кода нет — проверь буквы и цифры' : /own code/i.test(m) ? 'Это твой собственный код' : ruErr(error)); }
    $('#lfCode').value = ''; $('#lfCode').blur(); toast(`${(data && data.name) || 'Друг'} теперь у тебя в друзьях`); return lfLoad();
  }
  if (a === 'share' && LF.me) {
    const v = LF.me.share_listening === false;
    const { error } = await sb.from('profiles').update({ share_listening: v }).eq('id', me.id);
    if (error) return toast(ruErr(error));
    LF.me.share_listening = v;
    if (!v) { try { await sb.from('now_playing').upsert({ user_id: me.id, title: null, artist: null, cover: null, svc: null, url: null, playing: false, updated_at: new Date().toISOString() }); } catch {} } else { LF.sig = ''; npBeat(true); }
    toast(v ? 'Друзья снова видят, что ты слушаешь' : 'Невидимка включена'); return renderLf();
  }
  const d = e.target.closest('[data-lfdel]');
  if (d) {
    const f = LF.list.find((x) => x.id === d.dataset.lfdel); if (!f || !confirm(`Удалить ${f.name || 'друга'} из друзей?`)) return;
    const a1 = me.id < f.id ? me.id : f.id, b1 = me.id < f.id ? f.id : me.id;
    const { error } = await sb.from('friendships').delete().eq('a', a1).eq('b', b1);
    if (error) return toast(ruErr(error)); toast('Друг удалён'); return lfLoad();
  }
  const p = e.target.closest('[data-lfplay]');
  if (p) { const f = LF.list[+p.dataset.lfplay]; if (f && f.url && SVC[f.svc]) { if (SVC[f.svc].play === 'ext') return window.open(f.url, '_blank'); playItem({ id: 'fr_' + f.id, svc: f.svc, url: f.url, kind: 'track', title: f.title, author: f.artist || '', cover: f.cover || '', temp: true, order: 0 }); } }
});

/* --- отправляем друзьям, что играет у меня --- */
async function npBeat(force) {
  if (!sb || !me || !LF.me || LF.me.share_listening === false || !cur || !np.title || np.title === '—') return;
  if (LF.trackFor !== cur.svc + np.title) { LF.trackFor = cur.svc + np.title; LF.track = ''; try { const t = await currentTrack(); if (t && t.url) LF.track = t.url; } catch {} if (!LF.track && cur.item && cur.item.kind === 'track') LF.track = cur.item.url; }
  const row = { user_id: me.id, title: np.title.slice(0, 300), artist: (np.artist || '').slice(0, 300), cover: np.art && /^https?:/.test(np.art) ? np.art.slice(0, 2000) : null, svc: cur.svc, url: (LF.track || '').slice(0, 2000) || null, playing: !!np.playing, updated_at: new Date().toISOString() };
  const sig = [row.title, row.artist, row.playing, row.url].join('|');
  if (!force && sig === LF.sig && (!row.playing || Date.now() - LF.beat < 60000)) return;
  LF.sig = sig; LF.beat = Date.now();
  try { await sb.from('now_playing').upsert(row); } catch {}
}
setInterval(() => npBeat(false), 5000);

window.__lxS = () => S; window.__lxT = { makeShareCode, readShareCode, queueSheet, myCodeSheet, openPl };
accent(); renderAll(); renderFriends(); renderLx(); go('home');
for (const it of S.items) if (!it.cover) enrich(it);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
