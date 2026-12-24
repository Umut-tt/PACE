// Durum, kayıt, ses ve soru çözme ekranı
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const main = $('#main');
const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const pct = x => Math.round(x * 100);

/* ---------- Durum ---------- */
const KEY = 'pilot-hazirlik-v1';
const blank = () => ({ v: 1, epoch: 0, eng: null, mods: {}, top: {}, srs: {}, days: {}, mocks: [], wrong: [], notes: {}, set: { mins: 60, tr: true, cap: false } });
let S = blank();
try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && j.v === 1) S = Object.assign(blank(), j); } catch (e) {}

// İki cihazın kaydını birleştirir: her kalemde daha çok çalışılmış / daha yeni olan kalır.
function merge(a, b) {
  if ((a.epoch || 0) !== (b.epoch || 0)) return (a.epoch || 0) > (b.epoch || 0) ? a : b;
  const o = Object.assign(blank(), a), newer = (x, y) => !x ? y : !y ? x : (y.at || 0) > (x.at || 0) ? y : x;
  for (const f of ['mods', 'top', 'srs', 'notes']) { o[f] = { ...a[f] }; for (const k in b[f] || {}) o[f][k] = newer(o[f][k], b[f][k]); }
  o.days = { ...a.days };
  for (const k in b.days || {}) { const x = o.days[k], y = b.days[k]; o.days[k] = x ? { min: Math.max(x.min || 0, y.min || 0), done: { ...x.done, ...y.done }, plan: x.plan || y.plan } : y; }
  const seen = new Set(); o.mocks = [...(a.mocks || []), ...(b.mocks || [])].filter(m => !seen.has(m.at) && seen.add(m.at)).sort((x, y) => x.at - y.at).slice(-60);
  const late = (b.wat || 0) > (a.wat || 0) ? b : a; o.wrong = late.wrong || []; o.wat = late.wat || 0;
  o.eng = newer(a.eng, b.eng); o.set = ((b.set || {}).at || 0) > ((a.set || {}).at || 0) ? { ...a.set, ...b.set } : { ...b.set, ...a.set };
  return o;
}
let dbDoc = null, dbTimer = 0, dbBusy = false, dbAgain = false;
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (dbDoc) { clearTimeout(dbTimer); dbTimer = setTimeout(push, 1200); }
}
async function push() {
  if (dbBusy) { dbAgain = true; return; }
  dbBusy = true;
  try { await dbDoc.set({ json: JSON.stringify(S) }); syncNote('Hesabına kaydedildi'); } catch (e) { syncNote('Şimdilik bu cihazda kayıtlı'); }
  dbBusy = false; if (dbAgain) { dbAgain = false; push(); }
}
const syncNote = t => { const e = $('#sync'); if (e) e.textContent = t; };
async function initSync() {
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) return syncNote('Bu cihazda kayıtlı');
    const id = await user.id(); if (!id) return syncNote('Bu cihazda kayıtlı');
    const doc = db.doc('data/users/' + id + '/state');
    const snap = await doc.get();
    if (snap.exists) { S = merge(S, Object.assign(blank(), JSON.parse(snap.data().json))); if (!busy) route(); }
    else if (snap.metadata && snap.metadata.fromCache) return syncNote('Bu cihazda kayıtlı');
    dbDoc = doc; save();
  } catch (e) { syncNote('Bu cihazda kayıtlı'); }
}

const today = () => { const k = dayKey(); return S.days[k] || (S.days[k] = { min: 0, done: {} }); };
let t0 = Date.now();
const startClock = () => { t0 = Date.now(); };
function finish(key) { // etkinlik bitti: süre ve günlük plan işareti
  const d = today(); d.min = Math.round((d.min + clamp((Date.now() - t0) / 60000, 0.2, 45)) * 10) / 10; d.done[key] = 1; t0 = Date.now(); save();
}
function mark(key, ok) { // konu ustalığı 0..1
  const t = S.top[key] || { p: 0, n: 0 }; const w = t.n < 3 ? 0.3 : 0.18;
  S.top[key] = { p: t.p + w * ((ok ? 1 : 0) - t.p), n: t.n + 1, at: Date.now() };
}
const mastery = k => (S.top[k] || { p: 0 }).p;
const mod = id => S.mods[id] || { lv: 1, best: 0, n: 0, h: [] };
function recordDrill(id, lv, score) {
  const m = { ...mod(id) }; m.h = [...m.h, [dayKey(), lv, pct(score)]].slice(-30); m.n++; m.at = Date.now();
  if (score >= 0.8) { m.best = Math.max(m.best, lv); m.lv = Math.min(10, lv + 1); }
  else if (score < 0.5) m.lv = Math.max(1, lv - 1); else m.lv = lv;
  S.mods[id] = m; finish('d-' + id); return m;
}
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
// Yazma ve üretim: cümle kurma, kelime tamamlama ve yazılan görev sayısı (8 görev tam sayılır)
const wordCount = t => (String(t).trim().match(/\S+/g) || []).length;
const wroteIt = i => wordCount((S.notes['wr' + i] || {}).t || '') >= WKIND[WRITING[i].k].min * 0.8;
const written = () => avg([mastery('x-cumle'), avg(CTEST.map((_, i) => mastery('c-' + i))), Math.min(1, WRITING.filter((_, i) => wroteIt(i)).length / 8)]);
function readiness() {
  const words = Object.values(VOCAB).flat().length, known = Object.values(S.srs).filter(x => x.b >= 3).length;
  return { ability: avg(DRILLS.map(d => mod(d.id).best / 10)), math: avg(MATH.map(t => mastery('m-' + t.id))), phys: avg(PHYS.map(t => mastery('p-' + t.id))), eng: 0.4 * avg(GRAMMAR.map(g => mastery('g-' + g.id))) + 0.2 * Math.min(1, known / words) + 0.15 * avg(READING.map((_, i) => mastery('r-' + i))) + 0.15 * avg(LISTENING.map((_, i) => mastery('l-' + i))) + 0.1 * written() };
}

/* ---------- Ses ---------- */
let ttsCap = null, noVoice = !('speechSynthesis' in window);
const enVoice = alt => { try { const v = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)), a = v.find(x => /en-GB/i.test(x.lang)) || v[0]; return alt ? v.find(x => /en[-_]US/i.test(x.lang) && x.name !== a.name) || a : a; } catch (e) { return null; } };
if (!noVoice) try { speechSynthesis.getVoices(); } catch (e) { noVoice = true; }
let playNo = 0;
const hush = () => { playNo++; try { speechSynthesis.cancel(); } catch (e) {} if (ttsCap) try { ttsCap.stop(); } catch (e) {} };
// Metni okur; okunabildiyse true döner. Çağıran, false dönerse metni gösterir.
function say(text, rate = 1, pitch = 1, alt = false) {
  return new Promise(res => {
    const other = () => ttsCap ? ttsCap.speak(text, { rate: clamp(rate, 0.7, 1.5), language: 'en' }).then(() => res(true), () => res(false)) : res(false);
    const v = !noVoice && enVoice(alt); if (!v) return other();
    const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate; u.pitch = pitch;
    let began = false; const t = setTimeout(() => { if (!began) { noVoice = true; try { speechSynthesis.cancel(); } catch (e) {} other(); } }, 2500);
    u.onstart = () => { began = true; clearTimeout(t); }; u.onend = () => { clearTimeout(t); if (began) res(true); }; u.onerror = () => { clearTimeout(t); if (began) res(false); };
    speechSynthesis.speak(u);
  });
}

// Konuşmayı okur: “Ad: cümle” bölümlerinde ad söylenmez, ikinci konuşmacı farklı sesle okunur. Uzun kayıt cümlelere bölünür (bazı tarayıcılar uzun okumayı keser).
const turns = x => { const p = x.split(/(?:^|\s)((?:Dr )?[A-Z][a-z]+): /); if (p.length < 3) return [[0, x]]; const who = []; return p.slice(1).reduce((o, t, i, a) => { if (i % 2) { const n = a[i - 1]; if (!who.includes(n)) who.push(n); o.push([who.indexOf(n), t]); } return o; }, []); };
async function play(x, rate = 0.95) {
  hush(); const no = playNo;
  for (const [w, t] of turns(x)) for (const c of t.match(/[^.!?]+[.!?]+["”’]?|[^.!?]+$/g) || [t]) { if (!c.trim()) continue; const ok = await say(c.trim(), rate, w % 2 ? 1.25 : 1, w % 2 === 1); if (no !== playNo) return null; if (!ok) return false; }
  return true;
}

// iPhone ilk sesi yalnızca dokunuşla başlatır: ilk dokunuşta sessiz bir okuma ile izni açarız.
addEventListener('click', () => { if (!noVoice) try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) {} }, { once: true, capture: true });

/* ---------- Ekran yönetimi ---------- */
let cleanup = null, busy = false;
function screen(html) { if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; } hush(); busy = false; main.innerHTML = html; window.scrollTo(0, 0); }
const back = (href, t) => `<a class="back" href="#${href}">‹ ${t}</a>`;
const bar = (x, label = '') => `<span class="bar" role="img" aria-label="${label || '%' + pct(x)}"><i style="width:${pct(x)}%"></i></span>`;
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

/* ---------- Soru çözme ----------
   o = {title, qs:[{q,tr,opts,a,ex,k}], secs, exam, key, backTo, done(result), after} */
function quiz(o) {
  startClock(); busy = true;
  const qs = o.qs, ans = qs.map(() => null), flag = qs.map(() => false), heard = new Set(); let i = 0, end = o.secs ? Date.now() + o.secs * 1000 : 0, timer = 0, over = false;
  screen(''); busy = true;
  const showTr = q => q.tr && (S.set.tr || ans[i] !== null) && !o.exam;
  function draw() {
    const q = qs[i], done = !o.exam && ans[i] !== null, old = $('.passage'), top = old && old.dataset.p === q.pass ? old.scrollTop : 0;
    main.innerHTML = `<section class="wrap quiz"><div class="qtop"><h1 class="h3">${esc(o.title)}</h1><span class="num" id="clock"></span><button class="ghost" id="quit">Bırak</button></div>
    <div class="steps" aria-hidden="true">${qs.map((_, j) => `<i class="${j === i ? 'now' : ''} ${ans[j] === null ? '' : o.exam ? 'got' : ans[j] === qs[j].a ? 'ok' : 'no'} ${flag[j] ? 'flag' : ''}"></i>`).join('')}</div>
    <p class="muted">Soru ${i + 1} / ${qs.length}${q.label ? ' · ' + esc(q.label) : ''}</p>
    ${q.pass ? `<div class="passage" lang="en" tabindex="0">${esc(q.pass)}</div>` : ''}${q.audio ? `<button class="btn" id="play" ${heard.has(q.audio) ? 'disabled' : ''}>${heard.has(q.audio) ? 'Kayıt çalındı' : 'Kaydı dinle'}</button><p id="cap" class="muted">${o.once ? 'Gerçek sınavdaki gibi bir kez çalınır. Not al.' : ''}</p>` : ''}
    <p class="q">${esc(q.q)}</p>${showTr(q) ? `<p class="tr">${esc(q.tr)}</p>` : ''}
    <div class="opts">${q.opts.map((t, j) => `<button data-j="${j}" class="opt ${done ? (j === q.a ? 'ok' : j === ans[i] ? 'no' : '') : ans[i] === j ? 'sel' : ''}" ${done ? 'disabled' : ''}><b>${'ABCD'[j]}</b><span>${esc(t)}</span></button>`).join('')}</div>
    ${done ? `<div class="why ${ans[i] === q.a ? 'ok' : 'no'}" role="status"><b>${ans[i] === q.a ? 'Doğru.' : 'Yanlış.'}</b> ${esc(q.ex)}</div>${q.audio ? `<details class="tx"><summary>Kaydın metni</summary><p lang="en">${esc(q.audio)}</p></details>` : ''}` : ''}
    <div class="row">${o.exam ? `<button class="btn ghost" id="prev" ${i ? '' : 'disabled'}>Önceki</button><button class="btn ghost" id="flag">${flag[i] ? 'İşareti kaldır' : 'Sonra bak'}</button><button class="btn" id="next">${i < qs.length - 1 ? 'Sonraki' : 'Sınavı bitir'}</button>` : `<button class="btn" id="next" ${done ? '' : 'disabled'}>${i < qs.length - 1 ? 'Sonraki' : 'Sonucu gör'}</button>`}</div></section>`;
    if (q.pass) { const e = $('.passage'); e.dataset.p = q.pass; e.scrollTop = top; } // aynı metinde kaldığın yer korunur
    $$('.opt').forEach(b => b.onclick = () => choose(+b.dataset.j));
    $('#next').onclick = next; $('#quit').onclick = () => go(o.backTo);
    if (o.exam) { $('#prev').onclick = () => { i--; draw(); }; $('#flag').onclick = () => { flag[i] = !flag[i]; draw(); }; }
    if (q.audio) $('#play').onclick = async () => { $('#cap').textContent = 'Çalıyor…'; if (o.once) { heard.add(q.audio); $('#play').disabled = true; } const ok = await play(q.audio); if (ok === null) return; if (!ok) heard.delete(q.audio); if (over || qs[i].audio !== q.audio) return; const c = $('#cap'), b = $('#play'); if (b && !ok) b.disabled = false; if (c) c.textContent = ok ? o.once ? 'Kayıt bitti.' : '' : 'Bu cihazda ses çalınamadı, metni oku: ' + q.audio; };
    tick();
  }
  function choose(j) { const q = qs[i]; if (!o.exam && ans[i] !== null) return; ans[i] = j; if (!o.exam) grade(q, j); draw(); if (!o.exam) $('#next').focus(); }
  function grade(q, j) {
    const ok = j === q.a; if (q.k) mark(q.k, ok);
    const same = S.wrong.findIndex(w => w.q === q.q && w.ex === q.ex);
    if (!ok && same < 0 && !q.audio && !q.pass) S.wrong = [...S.wrong, { q: q.q, tr: q.tr || '', opts: q.opts, a: q.a, ex: q.ex, k: q.k || '' }].slice(-60);
    if (ok && same >= 0) S.wrong = S.wrong.filter((_, x) => x !== same);
    S.wat = Date.now(); save();
  }
  function next() { if (i < qs.length - 1) { i++; draw(); const h = $('.q'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } else { const e = ans.filter(x => x === null).length; if (o.exam && e && !next.sure) { next.sure = true; $('#next').textContent = `${e} soru boş, yine de bitir`; } else fin(); } }
  function tick() { const c = $('#clock'); if (!end || !c || over) return; const s = Math.max(0, Math.round((end - Date.now()) / 1000)); c.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); c.classList.toggle('low', s < 60); if (!s) fin(); }
  function fin() {
    if (over) return; over = true; clearInterval(timer); removeEventListener('keydown', key);
    if (o.exam) qs.forEach((q, j) => grade(q, ans[j] === null ? -1 : ans[j]));
    const r = qs.filter((q, j) => ans[j] === q.a).length, sc = r / qs.length; finish(o.key); if (o.done) o.done(sc, r); save();
    const wrong = qs.map((q, j) => [q, ans[j]]).filter(([q, a]) => a !== q.a); const pass = o.pass || 0.7; hush(); busy = false; cleanup = null;
    main.innerHTML = `<section class="wrap"><h1>${r} / ${qs.length} doğru</h1><p class="lead">${o.verdict ? o.verdict(sc) : sc >= pass ? 'Bu başarı oranı hedefin üzerinde. Konuyu birkaç gün sonra tekrar et ki kalıcı olsun.' : 'Hedef %' + pct(pass) + '. Aşağıdaki çözümleri oku, sonra yeni sorularla bir tur daha at.'}</p>${bar(sc)}
    <div class="row"><button class="btn" id="again">Yeni tur</button><a class="btn ghost" href="#${o.backTo}">Bitir</a></div>
    ${wrong.length ? `<h2>Yanlış ve boşlar</h2>${wrong.map(([q, a]) => `<div class="rev"><p><b>${esc(q.q)}</b></p>${q.tr ? `<p class="tr">${esc(q.tr)}</p>` : ''}<p>Doğru: <b>${esc(q.opts[q.a])}</b>${a !== null ? ` · Senin cevabın: ${esc(q.opts[a])}` : ' · Boş bıraktın'}</p><p class="muted">${esc(q.ex)}</p></div>`).join('')}` : ''}</section>`;
    $('#again').onclick = () => o.again ? o.again() : go(o.backTo); window.scrollTo(0, 0);
  }
  const key = e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const n = '1234'.indexOf(e.key), m = 'abcd'.indexOf(e.key.toLowerCase()); const j = n >= 0 ? n : m; if (j >= 0 && j < qs[i].opts.length) choose(j); };
  addEventListener('keydown', key); if (end) timer = setInterval(tick, 500);
  cleanup = () => { over = true; clearInterval(timer); removeEventListener('keydown', key); };
  draw();
}
const fromStatic = (q, k, label) => { const [t, o, ex, tr] = q, opts = o.includes('Not Given') ? ['True', 'False', 'Not Given'] : shuffle(o); return { q: t, opts, a: opts.indexOf(o[0]), ex, tr, k, label }; };
// Bir konudan n soru: üreteçler + sabit sorular, tekrar etmeden
function topicQs(T, pre, n, d) {
  const st = shuffle(T.s || []).map(q => fromStatic(q, pre + T.id)), out = [], seen = new Set(); let gi = R(0, 9);
  for (let g = 0; out.length < n && g < 200; g++) { let q; if (st.length && (!T.g.length || out.length % 2 === 0)) q = st.pop(); else if (T.g.length) q = { ...T.g[gi++ % T.g.length](d), k: pre + T.id }; else break; if (!seen.has(q.q)) { seen.add(q.q); out.push(q); } }
  return shuffle(out);
}
