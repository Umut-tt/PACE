// PACE yetenek modülleri. Her modül: run(stage, lv, end) -> temizleme fonksiyonu; end(puan 0..1, ayrıntı)
// Tuval light-dark() anlamaz: değişkeni gerçek renge çevirir, tema değişince yeniler.
let cssMemo = {}, probe;
const forget = () => { cssMemo = {}; };
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', forget);
new MutationObserver(forget).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
function css(v) { if (!cssMemo[v]) { if (!probe) { probe = document.createElement('i'); probe.hidden = true; document.body.append(probe); } probe.style.color = `var(${v})`; cssMemo[v] = getComputedStyle(probe).color; } return cssMemo[v]; }
const COL = { red: '#e0342b', yellow: '#f5b800', green: '#12a150', sky: '#1d8fe1' };
function canvas(stage, w, h, label) {
  const c = document.createElement('canvas'); c.setAttribute('role', 'img'); c.setAttribute('aria-label', label);
  const k = Math.min(2.5, Math.max(1.5, devicePixelRatio || 1)); c.width = w * k; c.height = h * k; c.style.aspectRatio = w + '/' + h; c.style.maxWidth = w + 'px';
  stage.append(c); const x = c.getContext('2d'); x.scale(k, k); return [c, x];
}
function loop(fn) { let id, last = performance.now(), on = true; const f = n => { if (!on) return; const dt = Math.min(0.1, (n - last) / 1000); last = n; fn(dt, n); if (on) id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); return () => { on = false; cancelAnimationFrame(id); }; }
const status = (stage, t) => { let e = $('.dstat', stage); if (!e) { e = document.createElement('p'); e.className = 'dstat'; stage.prepend(e); } e.textContent = t; };
function buttons(stage, list, cb) { // [etiket, değer, sınıf]
  const r = document.createElement('div'); r.className = 'pads';
  list.forEach(([t, v, c]) => { const b = document.createElement('button'); b.className = 'pad ' + (c || ''); b.textContent = t; b.setAttribute('aria-label', t); b.addEventListener('pointerdown', e => { e.preventDefault(); cb(v, b); }); b.addEventListener('click', e => { if (e.detail === 0) cb(v, b); }); r.append(b); });
  stage.append(r); return r;
}
const onKeys = (map, cb) => { const f = e => { const v = map[e.key] ?? map[e.key.toLowerCase()]; if (v !== undefined) { e.preventDefault(); if (!e.repeat) cb(v); } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); };
const shape = (x, kind, cx, cy, r, color) => { x.fillStyle = color; x.beginPath(); if (kind === 'c') x.arc(cx, cy, r, 0, 7); else x.rect(cx - r, cy - r, r * 2, r * 2); x.fill(); };

/* 1. Sürdürülebilir dikkat */
function runSustained(stage, lv, end) {
  const W = 640, H = 340, N = 14, pad = 6 * lv, B = { l: 210 - pad, r: 430 + pad, t: 80 - lv * 3, b: 260 + lv * 3 };
  const early = 130 - lv * 7, late = 480 - lv * 28; let n = 0, T, t = 0, resp = null, res = [], show = 0;
  const [, x] = canvas(stage, W, H, 'Topların arkasından geçtiği gri alan ve kural çizgisi');
  function mk() {
    const type = pick(['x', 'v', 'h']), sp = 120 + lv * 9, balls = []; let col = 'black', line, D;
    const mkBall = (c, dir, px, py, tT) => { const dist = (dir > 0 ? px - B.l : B.r - px) + 130; const vx = dir * dist / tT, vy = R(-22, 22); return { c, x0: px - vx * tT, y0: py - vy * tT, vx, vy }; };
    const dir = pick([1, -1]);
    if (type === 'x') { const px = R(B.l + 60, B.r - 60), py = R(B.t + 50, B.b - 50); D = (Math.max(px - B.l, B.r - px) + 130) / sp; balls.push(mkBall('red', dir, px, py, D), mkBall('yellow', -dir, px, py, D)); line = { x: px, y: py }; }
    else {
      col = pick(['red', 'yellow']); const o = col === 'red' ? 'yellow' : 'red', y1 = B.t + 45, y2 = B.b - 45, sw = pick([0, 1]);
      if (type === 'v') { const lx = R(B.l + 40, B.r - 40); D = ((dir > 0 ? lx - B.l : B.r - lx) + 130) / sp; const b = mkBall(col, dir, lx, sw ? y1 : y2, D); balls.push(b); line = { x: lx }; }
      else { D = (B.r - B.l + 130) / sp; const b = mkBall(col, dir, dir > 0 ? B.r : B.l, sw ? y1 : y2, D); balls.push(b); }
      const D2 = D * (pick([0.72, 0.85, 1.2, 1.35])); balls.push(mkBall(o, pick([1, -1]), (B.l + B.r) / 2, sw ? y2 : y1, D2));
    }
    return { type, col, balls, line, D: D * 1000 };
  }
  function press(c) { if (!T || resp || show > 0) return; resp = { c, d: t - T.D }; }
  const draw = () => {
    x.fillStyle = css('--stage'); x.fillRect(0, 0, W, H);
    for (const b of T.balls) { const s = t / 1000, bx = b.x0 + b.vx * s, by = b.y0 + b.vy * s; shape(x, 'c', bx, by, 13, COL[b.c]); }
    x.fillStyle = '#8b949b'; x.fillRect(B.l, B.t, B.r - B.l, B.b - B.t);
    x.strokeStyle = T.type === 'x' ? '#0b1318' : COL[T.col]; x.lineWidth = 7; x.beginPath();
    if (T.type === 'x') { x.moveTo(T.line.x - 45, T.line.y); x.lineTo(T.line.x + 45, T.line.y); } else if (T.type === 'v') { x.moveTo(T.line.x, B.t - 14); x.lineTo(T.line.x, B.b + 14); } else { const my = (B.t + B.b) / 2; x.moveTo(B.l + 20, my); x.lineTo(B.r - 20, my); }
    x.stroke();
    if (show > 0) { const r = res[res.length - 1]; x.fillStyle = r.ok ? COL.green : COL.red; x.font = 'bold 20px Overpass,sans-serif'; x.textAlign = 'center'; x.fillText(r.msg, W / 2, 36); }
  };
  T = mk(); status(stage, `1 / ${N}`);
  const pads = [['Siyah', 'black', 'k'], ['Kırmızı', 'red', 'r'], ['Sarı', 'yellow', 'y']]; buttons(stage, pads, press);
  const off = onKeys({ 1: 'black', 2: 'red', 3: 'yellow' }, press);
  const stop = loop(dt => {
    t += dt * 1000;
    if (show > 0) { show -= dt; if (show <= 0) { if (++n >= N) { stop(); off(); const ok = res.filter(r => r.ok), rt = ok.length ? Math.round(avg(ok.map(r => r.d))) : 0; return end(ok.length / N, ok.length ? `${N} denemenin ${ok.length} tanesi doğru. Ortalama sapman ${rt} ms; artı değer geç, eksi değer erken bastığını gösterir.` : "Hiç doğru basış yok. Çizginin rengine ve yönüne göre hangi butonun geçerli olduğunu kural ekranında tekrar oku."); } T = mk(); t = 0; resp = null; status(stage, `${n + 1} / ${N}`); } }
    else if (resp || t > T.D + late + 250) { const d = resp ? resp.d : 0; const ok = !!resp && resp.c === T.col && d > -early && d < late; res.push({ ok, d, msg: !resp ? 'Basmadın' : resp.c !== T.col ? 'Yanlış buton' : d <= -early ? 'Çok erken' : d >= late ? 'Çok geç' : `${d > 0 ? '+' : ''}${Math.round(d)} ms` }); show = 0.9; }
    draw();
  });
  return () => { stop(); off(); };
}

/* 2. Çeviklik */
const AG = { L: ['←', 'Sol'], R: ['→', 'Sağ'], U: ['↑', 'Yukarı'], D: ['↓', 'Aşağı'] };
const agKinds = [['red', 'c', 'Kırmızı daire'], ['green', 'c', 'Yeşil daire'], ['red', 's', 'Kırmızı kare'], ['green', 's', 'Yeşil kare']];
function runAgility(stage, lv, end) {
  const W = 420, H = 460, L = 210, Bn = 270, dur = 46, half = lv >= 4 ? dur / 2 : 1e9, win = 620 - lv * 34; let map = ['L', 'R', 'U', 'D'], t = 0, next = 0.6, items = [], hit = 0, miss = 0, fals = 0, targets = 0, pause = 0, swapped = false, msg = '', msgT = 0;
  const leg = document.createElement('p'); leg.className = 'legend'; const setLeg = () => { leg.innerHTML = agKinds.map((k, i) => `<span><i class="${k[0]} ${k[1]}"></i>${AG[map[i]][0]}</span>`).join(''); }; stage.append(leg); setLeg();
  const [, x] = canvas(stage, W, H, 'Aşağıdan yukarı hareket eden şekiller ve ortadaki tepki alanı');
  const say2 = (m, c) => { msg = m; msgT = 0.5; say2.c = c; };
  function press(k) {
    if (pause > 0) return; const s = items.filter(i => i.touch && !i.done && t - i.touch < win / 1000).sort((a, b) => a.touch - b.touch)[0];
    if (!s) { const soon = items.filter(i => !i.done && !i.touch && i.type === 'go' && i.y - i.r - Bn < i.v * 0.35)[0]; if (soon) { soon.done = true; targets++; miss++; say2('Erken', COL.red); } else { fals++; say2('Gereksiz', COL.red); } return; }
    s.done = true; if (s.type !== 'go') { fals++; return say2('Sahte', COL.red); } targets++; if (map[s.k] === k) { hit++; say2('Doğru', COL.green); } else { miss++; say2('Yanlış tuş', COL.red); }
  }
  const off = onKeys({ ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' }, press);
  const pr = buttons(stage, [['←', 'L'], ['↑', 'U'], ['↓', 'D'], ['→', 'R']], press); [...pr.children].forEach((b, i) => b.setAttribute('aria-label', ['Sol', 'Yukarı', 'Aşağı', 'Sağ'][i]));
  const stop = loop(dt => {
    if (pause > 0) { pause -= dt; status(stage, `Kural değişti! ${Math.ceil(pause)}`); return; }
    t += dt; status(stage, `Kalan ${Math.max(0, Math.ceil(dur - t))} sn · doğru ${hit}`);
    if (!swapped && t > half) { swapped = true; map = pick([['R', 'L', 'D', 'U'], ['U', 'D', 'L', 'R'], ['D', 'L', 'R', 'U']]); setLeg(); items = []; pause = 5; leg.classList.add('hot'); return; }
    if (t > next && t < dur - 3) { const fake = Math.random() < (lv === 1 ? 0.1 : 0.18 + lv * 0.02), type = fake ? pick(lv < 3 ? ['stop'] : ['stop', 'behind', 'top']) : 'go'; const r = 17; items.push({ k: R(0, 3), type, r, x: R(40, W - 40), y: type === 'top' ? L - r - 6 : H + r, v: 85 + lv * 11 + R(0, 25 + lv * 5), stopAt: Bn + r + R(6, 40) }); next = t + (1.75 - lv * 0.11) * (0.7 + Math.random() * 0.6); }
    x.fillStyle = css('--stage'); x.fillRect(0, 0, W, H);
    const pos = i => { if (i.held) { i.held -= dt; if (i.held <= 0) i.gone = true; return; } i.y -= i.v * dt; if (i.type === 'stop' && i.y <= i.stopAt) { i.y = i.stopAt; i.held = 0.6; } if (i.type !== 'stop' && i.type !== 'top' && !i.touch && i.y - i.r <= Bn) i.touch = t; if (i.type === 'go' && !i.done && i.touch && t - i.touch > win / 1000) { i.done = true; targets++; miss++; say2('Kaçtı', COL.red); } if (i.y < -20) i.gone = true; };
    items.forEach(pos); items = items.filter(i => !i.gone); const d = i => shape(x, agKinds[i.k][1], i.x, i.y, i.r, COL[agKinds[i.k][0]]);
    items.filter(i => i.type === 'behind').forEach(d); x.fillStyle = css('--strip'); x.fillRect(0, L, W, Bn - L); items.filter(i => i.type !== 'behind').forEach(d);
    if (msgT > 0) { msgT -= dt; x.fillStyle = say2.c; x.font = 'bold 20px Overpass,sans-serif'; x.textAlign = 'center'; x.fillText(msg, W / 2, 34); }
    if (t > dur) { stop(); off(); const tot = targets + fals; end(tot ? hit / tot : 0, `${hit} doğru, ${miss} kaçan ya da yanlış, ${fals} gereksiz basış.`); }
  });
  return () => { stop(); off(); };
}

/* 3. Görsel-işitsel bellek */
const CITIES = ['Amsterdam', 'Berlin', 'Cairo', 'Dublin', 'Geneva', 'Helsinki', 'Lisbon', 'London', 'Madrid', 'Milan', 'Oslo', 'Paris', 'Prague', 'Rome', 'Tokyo', 'Vienna'];
function runAVM(stage, lv, end) {
  const N = 6; let n = 0, good = 0, dead = false, timers = []; const wait = ms => new Promise(r => timers.push(setTimeout(r, ms)));
  const box = document.createElement('div'); stage.append(box);
  const map = closed => `<svg viewBox="0 0 400 260" class="corr" role="img" aria-label="İstanbul çevresinde 1–10 numaralı hava koridorları">${Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, X = 200 + Math.cos(a) * 165, Y = 130 + Math.sin(a) * 105, on = closed && closed.includes(i + 1), px = 200 + Math.cos(a) * 95, py = 130 + Math.sin(a) * 60, rot = Math.atan2(130 - py, 200 - px) * 180 / Math.PI; return `<line x1="200" y1="130" x2="${X}" y2="${Y}" class="${on ? 'on' : ''}"/>${on ? `<path transform="translate(${px} ${py}) rotate(${rot})" d="M14 0 L-2 -3 L-8 -13 L-12 -13 L-8 -2 L-14 -1 L-17 -6 L-20 -6 L-18 0 L-20 6 L-17 6 L-14 1 L-8 2 L-12 13 L-8 13 L-2 3Z"/>` : ''}<circle cx="${X}" cy="${Y}" r="15"/><text x="${X}" y="${Y + 5}">${i + 1}</text>`; }).join('')}<circle cx="200" cy="130" r="9" class="ist"/><text x="200" y="158">İstanbul</text></svg>`;
  async function round() {
    const nc = Math.min(5, 2 + Math.floor(lv / 4)), nd = Math.min(9, 3 + Math.floor(lv / 2) + (n > 3 ? 1 : 0)), cor = shuffle(Array.from({ length: 10 }, (_, i) => i + 1)), closed = cor.slice(0, nc);
    const nBad = clamp(R(1, 1 + Math.floor(lv / 3)), 1, nc), cs = shuffle([...closed.slice(0, nBad), ...cor.slice(nc, nc + nd - nBad)]), names = shuffle(CITIES).slice(0, cs.length); const right = names.filter((_, i) => !closed.includes(cs[i]));
    status(stage, `${n + 1} / ${N} · Kapalı koridorları ezberle`); box.innerHTML = map(closed) + '<p class="cap" role="status">Bu koridorlardan İstanbul’a uçak geliyor: kapalılar.</p>'; await wait(4200 - lv * 120); if (dead) return;
    status(stage, `${n + 1} / ${N} · Kalkışları dinle`); box.innerHTML = map() + '<p class="cap" role="status"></p>'; await wait(700);
    for (let i = 0; i < cs.length; i++) { if (dead) return; const line = `To ${names[i]} on corridor ${cs[i]}`, cap = $('.cap', box), p = say(line, 0.95 + lv * 0.02); if (S.set.cap) cap.textContent = line; const ok = await p; if (dead) return; if (!ok) { cap.textContent = line; await wait(1700); cap.textContent = ''; } await wait(900 - lv * 45); }
    status(stage, `${n + 1} / ${N} · Hangi şehirlere uçak kalkabildi?`); const list = shuffle([...names, ...shuffle(CITIES.filter(c => !names.includes(c))).slice(0, 12 - names.length)]), sel = new Set();
    box.innerHTML = `<div class="grid4">${list.map(c => `<button class="pick" aria-pressed="false">${c}</button>`).join('')}</div><div class="row"><button class="btn" id="okb">Onayla</button></div>`;
    $$('.pick', box).forEach(b => b.onclick = () => { const c = b.textContent; sel.has(c) ? sel.delete(c) : sel.add(c); b.setAttribute('aria-pressed', sel.has(c)); });
    $('#okb', box).onclick = () => { const ok = sel.size === right.length && right.every(c => sel.has(c)); if (ok) good++; box.innerHTML = `<div class="why ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru.' : 'Eksik ya da fazla.'}</b> Kalkabilenler: ${right.join(', ')}. Kapalı koridorlar: ${closed.join(', ')}.</div><button class="btn" id="nx">Devam</button>`; $('#nx', box).onclick = () => { if (++n >= N) end(good / N, `${N} setin ${good} tanesi tamamen doğru. Bu modülde kısmi puan yok.`); else round(); }; $('#nx', box).focus(); };
  }
  round(); return () => { dead = true; timers.forEach(clearTimeout); hush(); };
}

/* 4. Rakam dizisi */
function keepRule(a) { return a.filter((d, i) => i === 0 || d > a[i - 1]); }
function runDigit(stage, lv, end) {
  const N = 8; let n = 0, good = 0, dead = false, tm = 0, off = () => {}; const box = document.createElement('div'); stage.append(box); const wait = ms => new Promise(r => tm = setTimeout(r, ms));
  async function round() {
    const len = Math.round(4 + lv * 0.8 + n * 0.45), a = [R(1, 9)]; while (a.length < len) { const d = R(1, 9); if (d !== a[a.length - 1]) a.push(d); } const right = keepRule(a);
    status(stage, `Dizi ${n + 1} / ${N}`); box.innerHTML = '<div class="digit" aria-live="assertive">+</div>'; await wait(900);
    for (const d of a) { if (dead) return; $('.digit', box).textContent = d; await wait(1000 - lv * 25); if (dead) return; $('.digit', box).textContent = ''; await wait(140); }
    if (dead) return; let v = [], left = 25; box.innerHTML = `<div class="entry" id="en" aria-live="polite">Aklında tuttuklarını sırayla gir</div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button class="pad" data-k="${k}">${k}</button>`).join('')}<button class="pad" data-k="x">Sil</button><button class="pad" data-k="ok">Tamam</button></div>`;
    const put = k => { if (k === 'ok') return check(); if (k === 'x') v.pop(); else if (v.length < 14) v.push(+k); $('#en', box).textContent = v.join(' ') || '–'; };
    $$('.pad', box).forEach(b => b.onclick = () => put(b.dataset.k)); const m = { Backspace: 'x', Enter: 'ok' }; for (let i = 1; i < 10; i++) m[i] = String(i); off = onKeys(m, put);
    const cd = () => { status(stage, `Dizi ${n + 1} / ${N} · ${left} sn`); if (left-- <= 0) check(); else tm = setTimeout(cd, 1000); }; cd();
    function check() { clearTimeout(tm); off(); const ok = v.join() === right.join(); if (ok) good++; box.innerHTML = `<div class="why ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru.' : 'Yanlış.'}</b> Dizi: ${a.map((d, i) => i === 0 || d > a[i - 1] ? `<b class="kept">${d}</b>` : d).join(' ')}<br>Cevap: ${right.join(' ')} · Sen: ${v.join(' ') || 'boş'}</div><button class="btn" id="nx">Devam</button>`; $('#nx', box).onclick = () => { if (++n >= N) end(good / N, `${N} dizinin ${good} tanesi tam doğru.`); else round(); }; $('#nx', box).focus(); }
  }
  round(); return () => { dead = true; clearTimeout(tm); off(); };
}

/* 5. 3B uzamsal algı: 3×3 ızgarada kat yükseklikleri ve çatılar */
const rotG = g => g.map((_, r) => g.map((_, c) => { const v = g[2 - c][r]; return v ? { h: v.h, f: v.f === 'x' ? 'y' : v.f === 'y' ? 'x' : v.f } : null; }));
const mirG = g => g.map(r => r.slice().reverse());
const strG = g => { let rs = g.map(r => r.map(v => v ? v.h + v.f : '..')); rs = rs.filter(r => r.some(v => v !== '..')); while (rs[0] && rs.every(r => r[0] === '..')) rs = rs.map(r => r.slice(1)); while (rs[0] && rs.every(r => r[r.length - 1] === '..')) rs = rs.map(r => r.slice(0, -1)); return rs.map(r => r.join('')).join('/'); };
const sameG = (a, b) => { let r = b; for (let i = 0; i < 4; i++) { if (strG(a) === strG(r)) return true; r = rotG(r); } return false; };
function genHouse(lv) {
  const maxH = lv < 4 ? 2 : 3, n = clamp(3 + Math.floor(lv / 3), 3, 6);
  for (;;) {
    const g = [0, 1, 2].map(() => [null, null, null]), cells = [[1, 1]]; g[1][1] = {};
    for (let k = 0; cells.length < n && k < 200; k++) { const [r, c] = pick(cells), [dr, dc] = pick([[0, 1], [1, 0], [0, -1], [-1, 0]]), a = r + dr, b = c + dc; if (a >= 0 && a < 3 && b >= 0 && b < 3 && !g[a][b]) { g[a][b] = {}; cells.push([a, b]); } }
    for (const [r, c] of cells) g[r][c] = { h: R(1, maxH), f: pick(['-', '-', 'x', 'y', 'p']) };
    let r = rotG(g), sym = false; for (let i = 0; i < 3; i++) { if (strG(r) === strG(g)) sym = true; r = rotG(r); }
    if (!sym && !sameG(g, mirG(g))) return g;
  }
}
function mutate(g, lv) {
  const k = R(0, 3), m = g.map(r => r.map(v => v ? { ...v } : null)), cells = []; m.forEach((r, i) => r.forEach((v, j) => v && cells.push([i, j])));
  if (k === 0) return mirG(m); const [r, c] = pick(cells);
  if (k === 1) m[r][c].h = m[r][c].h === 1 ? 2 : m[r][c].h - 1; else if (k === 2) m[r][c].f = pick(['-', 'x', 'y', 'p'].filter(f => f !== m[r][c].f)); else { const [a, b] = pick(cells); [m[r][c], m[a][b]] = [m[a][b], m[r][c]]; }
  return m;
}
function drawHouse(x, g, yaw, cx, cy, s) {
  const E = 0.5, cE = Math.cos(E), sE = Math.sin(E), cy0 = Math.cos(yaw), sy0 = Math.sin(yaw), H = 0.72, cells = []; g.forEach((r, i) => r.forEach((v, j) => v && cells.push({ v, X: j, Y: i })));
  const mx = (Math.min(...cells.map(c => c.X)) + Math.max(...cells.map(c => c.X))) / 2, my = (Math.min(...cells.map(c => c.Y)) + Math.max(...cells.map(c => c.Y))) / 2;
  const P = (X, Y, Z) => { const a = X - mx, b = Y - my, u = a * cy0 - b * sy0, w = a * sy0 + b * cy0; return [cx + u * s, cy + (w * sE - (Z - 1.1) * cE) * s, w]; };
  const poly = (pts, col) => { x.fillStyle = col; x.strokeStyle = '#1b2a33'; x.lineWidth = 1; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fill(); x.stroke(); };
  cells.sort((a, b) => P(a.X, a.Y, 0)[2] - P(b.X, b.Y, 0)[2]);
  const nr = (nx, ny) => ({ u: nx * cy0 - ny * sy0, w: nx * sy0 + ny * cy0 }), shade = (rgb, k) => `rgb(${rgb.map(c => Math.round(c * k)).join()})`, wall = [244, 226, 190], roof = [196, 78, 52];
  for (const { v, X, Y } of cells) {
    const z = v.h * H, h = 0.5;
    for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const n = nr(nx, ny); if (n.w <= 0.01) continue; const k = 0.78 - n.u * 0.2 + n.w * 0.06, tx = -ny, ty = nx, q = (a, zz) => P(X + nx * h + tx * a, Y + ny * h + ty * a, zz);
      poly([q(-h, 0), q(h, 0), q(h, z), q(-h, z)], shade(wall, k)); for (let f = 0; f < v.h; f++) poly([q(-0.2, f * H + 0.24), q(0.2, f * H + 0.24), q(0.2, f * H + 0.52), q(-0.2, f * H + 0.52)], '#3f7fa8');
    }
    const T = [P(X - h, Y - h, z), P(X + h, Y - h, z), P(X + h, Y + h, z), P(X - h, Y + h, z)], faces = [];
    if (v.f === '-') poly(T, '#d9dee1');
    else if (v.f === 'p') { const a = P(X, Y, z + 0.6); [[0, 1, 0, -1], [1, 2, 1, 0], [2, 3, 0, 1], [3, 0, -1, 0]].forEach(([i, j, nx, ny]) => faces.push({ p: [T[i], T[j], a], n: nr(nx, ny), c: roof })); }
    else { const a = v.f === 'x' ? P(X - h, Y, z + 0.5) : P(X, Y - h, z + 0.5), b = v.f === 'x' ? P(X + h, Y, z + 0.5) : P(X, Y + h, z + 0.5);
      if (v.f === 'x') faces.push({ p: [T[0], T[1], b, a], n: nr(0, -1), c: roof }, { p: [T[3], T[2], b, a], n: nr(0, 1), c: roof }, { p: [T[0], T[3], a], n: nr(-1, 0), c: wall }, { p: [T[1], T[2], b], n: nr(1, 0), c: wall });
      else faces.push({ p: [T[0], T[3], b, a], n: nr(-1, 0), c: roof }, { p: [T[1], T[2], b, a], n: nr(1, 0), c: roof }, { p: [T[0], T[1], a], n: nr(0, -1), c: wall }, { p: [T[3], T[2], b], n: nr(0, 1), c: wall }); }
    faces.sort((a, b) => a.n.w - b.n.w).forEach(f => poly(f.p, shade(f.c, 0.8 - f.n.u * 0.22 + f.n.w * 0.08)));
  }
}
let offc; function pix(g, yaw) { offc = offc || Object.assign(document.createElement('canvas'), { width: 80, height: 80 }); const x = offc.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, 80, 80); drawHouse(x, g, yaw, 40, 46, 17); return x.getImageData(0, 0, 80, 80).data; }
function visDiff(a, ya, b, yb) { const p = pix(a, ya), q = pix(b, yb); let n = 0; for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 90) n++; return n; }
function houseQ(lv) {
  for (;;) {
    const g = genHouse(lv), base = R(0, 3) * Math.PI / 2 + 0.5, views = [base, base + Math.PI + (lv > 5 ? 0.35 : 0)], opts = [{ g, ok: true }];
    for (let k = 0; opts.length < 4 && k < 80; k++) { const m = mutate(g, lv); if (!opts.some(o => sameG(o.g, m))) opts.push({ g: m }); }
    if (opts.length < 4) continue; let fine = true;
    for (const o of opts) { let t = 0; do { o.yaw = lv < 4 ? base + pick([1, 3]) * Math.PI / 2 : Math.random() * 6.283; t++; } while (t < 25 && (o.ok ? views.some(v => Math.abs(Math.sin((o.yaw - v) / 2)) < 0.25) : [0, 1, 2, 3].some(q => visDiff(o.g, o.yaw, g, o.yaw + q * Math.PI / 2) < 70))); if (t >= 25) fine = false; }
    if (fine) return { g, views, opts: shuffle(opts) };
  }
}
function run3D(stage, lv, end) {
  const N = 10, lim = 48 - lv * 3; let n = 0, good = 0, tm = 0, left = 0; const box = document.createElement('div'); stage.append(box); let off = () => {};
  function round() {
    const Q = houseQ(lv); left = lim; box.innerHTML = `<div class="two" id="vw"></div><p class="muted">Aynı ev hangisi?</p><div class="grid4 h" id="op"></div><div id="fb"></div>`;
    const put = (p, g, yaw) => { const [, x] = canvas(p, 190, 170, 'Ev görünümü'); x.fillStyle = '#eef3f6'; x.fillRect(0, 0, 190, 170); drawHouse(x, g, yaw, 95, 100, 38); };
    Q.views.forEach(v => put($('#vw', box), Q.g, v)); let done = false;
    const ans = j => { if (done || j >= 4) return; done = true; clearInterval(tm); off(); const ok = j >= 0 && Q.opts[j].ok; if (ok) good++; const bs = $$('.house', box); bs.forEach((b, i) => { b.disabled = true; if (Q.opts[i].ok) b.classList.add('ok'); else if (i === j) b.classList.add('no'); }); $('#fb', box).innerHTML = `<div class="row"><b>${ok ? 'Doğru.' : j < 0 ? 'Süre doldu.' : 'Yanlış.'}</b><button class="btn" id="nx">Devam</button></div>`; $('#nx', box).onclick = () => { if (++n >= N) end(good / N, `${N} evin ${good} tanesini doğru buldun.`); else round(); }; $('#nx', box).focus({ preventScroll: true }); };
    Q.opts.forEach((o, j) => { const b = document.createElement('button'); b.className = 'house'; b.setAttribute('aria-label', 'Seçenek ' + 'ABCD'[j]); put(b, o.g, o.yaw); b.append('ABCD'[j]); b.onclick = () => ans(j); $('#op', box).append(b); });
    off = onKeys({ 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }, ans); const s = () => { status(stage, `${n + 1} / ${N} · ${left} sn`); if (left-- <= 0) ans(-1); }; s(); tm = setInterval(s, 1000);
  }
  round(); return () => { clearInterval(tm); off(); };
}

/* 6. Uzamsal yönelim: dört açıdan labirent */
const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // yukarı, sağ, aşağı, sol
function genMaze(n) { const w = Array.from({ length: n * n }, () => [1, 1, 1, 1]), seen = new Set([0]), st = [0]; while (st.length) { const c = st[st.length - 1], X = c % n, Y = (c / n) | 0, o = [0, 1, 2, 3].filter(d => { const a = X + DIR[d][0], b = Y + DIR[d][1]; return a >= 0 && b >= 0 && a < n && b < n && !seen.has(b * n + a); }); if (!o.length) { st.pop(); continue; } const d = pick(o), m = (Y + DIR[d][1]) * n + X + DIR[d][0]; w[c][d] = 0; w[m][(d + 2) % 4] = 0; seen.add(m); st.push(m); } return w; }
function mazeLen(w, n, a, b) { const D = { [a]: 0 }, q = [a]; for (const c of q) { if (c === b) return D[c]; for (let d = 0; d < 4; d++) if (!w[c][d]) { const m = c + DIR[d][0] + DIR[d][1] * n; if (!(m in D)) { D[m] = D[c] + 1; q.push(m); } } } return D[b]; }
function runMaze(stage, lv, end) {
  const N = 4, n = 4 + Math.floor(lv * 0.7), sw = Math.max(3, 8 - Math.floor(lv / 2)), lim = 45 + n * 5, S0 = 480, G = 12, Q = (S0 - G) / 2; let k = 0, sc = [], w, pos, goal, act, mv, left, best, tm, rot, cnt, flash = 0;
  const [c, x] = canvas(stage, S0, S0, 'Aynı labirentin dört açıdan görünümü'); c.classList.add('maze');
  const T = (r, X, Y) => { for (let i = 0; i < r; i++) [X, Y] = [n - 1 - Y, X]; return [X, Y]; };
  function draw() {
    x.fillStyle = css('--stage'); x.fillRect(0, 0, S0, S0); const s = Q / n;
    for (let p = 0; p < 4; p++) {
      const ox = (p % 2) * (Q + G), oy = (p > 1) * (Q + G), on = p === act; x.save(); x.translate(ox, oy); x.fillStyle = on ? css('--bg') : css('--strip'); x.fillRect(0, 0, Q, Q); x.globalAlpha = on ? 1 : 0.35;
      const g = T(rot[p], goal % n, (goal / n) | 0); x.fillStyle = COL.green; x.fillRect(g[0] * s + 3, g[1] * s + 3, s - 6, s - 6); x.strokeStyle = css('--ink'); x.lineWidth = 2.5; x.beginPath();
      for (let i = 0; i < n * n; i++) { const [X, Y] = T(rot[p], i % n, (i / n) | 0); for (let d = 0; d < 4; d++) if (w[i][d]) { const e = (d + rot[p]) % 4; const a = [[0, 0, 1, 0], [1, 0, 1, 1], [0, 1, 1, 1], [0, 0, 0, 1]][e]; x.moveTo((X + a[0]) * s, (Y + a[1]) * s); x.lineTo((X + a[2]) * s, (Y + a[3]) * s); } } x.stroke();
      if (on) { const b = T(rot[p], pos % n, (pos / n) | 0); shape(x, 'c', (b[0] + 0.5) * s, (b[1] + 0.5) * s, s * 0.28, flash ? COL.red : COL.sky); x.strokeStyle = COL.sky; x.lineWidth = 6; x.strokeRect(1, 1, Q - 2, Q - 2); } x.restore();
    }
  }
  const st = () => status(stage, `Labirent ${k + 1} / ${N} · ${left} sn · hamle ${mv} (en kısa ${best})`);
  function start() { w = genMaze(n); pos = 0; goal = n * n - 1; act = R(0, 3); mv = 0; cnt = 0; left = lim; best = mazeLen(w, n, 0, goal); rot = lv === 1 ? shuffle([0, 0, 1, 1]) : shuffle([0, 1, 2, 3]); st(); draw(); clearInterval(tm); tm = setInterval(() => { left--; st(); if (left <= 0) fin(false); }, 1000); }
  function fin(ok) { clearInterval(tm); sc.push(ok ? 0.5 + 0.5 * Math.min(1, (best + 2) / mv) : 0); if (++k >= N) { off(); end(avg(sc), `${sc.filter(v => v).length} / ${N} labirentten çıktın. Az hamle daha yüksek puan getirir.`); } else start(); }
  function move(d) { if (k >= N) return; const real = (d - rot[act] + 4) % 4; if (w[pos][real]) { flash = 1; draw(); setTimeout(() => { flash = 0; if (k < N) draw(); }, 140); return; } pos += DIR[real][0] + DIR[real][1] * n; mv++; if (pos === goal) return fin(true); if (++cnt >= sw) { cnt = 0; act = pick([0, 1, 2, 3].filter(p => p !== act)); } st(); draw(); }
  const off = onKeys({ ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }, move); const p = buttons(stage, [['←', 3], ['↑', 0], ['↓', 2], ['→', 1]], move); [...p.children].forEach((b, i) => b.setAttribute('aria-label', ['Sol', 'Yukarı', 'Aşağı', 'Sağ'][i]));
  start(); return () => { clearInterval(tm); off(); };
}

/* 7. MIC: gösterge takibi + sesli görev */
const NATO = ['Alfa', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', 'India', 'Juliett', 'Kilo', 'Lima', 'Mike', 'November', 'Oscar', 'Papa', 'Quebec', 'Romeo', 'Sierra', 'Tango', 'Uniform', 'Victor', 'Whiskey', 'X-ray', 'Yankee', 'Zulu'];
const isV = w => /^[AEIOU]/.test(w);
function runMIC(stage, lv, end) {
  const act = { h: lv !== 2, a: lv >= 2, s: lv >= 6 }, W = 660, H = 250, dur = 70 + lv * 2, tol = { h: 14 - lv * 0.8, a: 190 - lv * 12, s: 9 - lv * 0.4 }, gust = 0.5 + lv * 0.13;
  let hdg = 360, alt = 3000, ias = 110, thr = 110, tg = { h: 360, a: 3000, s: 110 }, t = 0, inT = 0, all = 0, next = 6, jx = 0, jy = 0, vx = 0, vy = 0, seq = [], runN = 0, need = null, okA = 0, totA = 0, badA = 0, dead = false, words = 0, wt = 0, wx = 0;
  const [, x] = canvas(stage, W, H, 'Yön, irtifa ve hız göstergeleri'); const cap = document.createElement('p'); cap.className = 'cap'; stage.append(cap);
  const angle = d => ((d % 360) + 540) % 360 - 180;
  function dial(cx, name, val, frac, tf, on, ok, tx) {
    const cy = 122, r = 92; x.globalAlpha = on ? 1 : 0.25; x.fillStyle = '#12181c'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.lineWidth = 6; x.strokeStyle = !on ? '#667' : ok ? COL.green : COL.red; x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = 2;
    for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18, q = i % 3 ? 7 : 14; x.beginPath(); x.moveTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6)); x.lineTo(cx + Math.cos(a) * (r - 6 - q), cy + Math.sin(a) * (r - 6 - q)); x.stroke(); }
    const pt = (f, l) => { const a = f * 2 * Math.PI - Math.PI / 2; return [cx + Math.cos(a) * l, cy + Math.sin(a) * l]; }; x.fillStyle = COL.yellow; const b = pt(tf, r - 10); x.beginPath(); x.arc(b[0], b[1], 8, 0, 7); x.fill(); const p = pt(frac, r - 22); x.lineWidth = 5; x.beginPath(); x.moveTo(cx, cy); x.lineTo(...p); x.stroke();
    x.fillStyle = '#12181c'; x.fillRect(cx - 38, cy + 24, 76, 30); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = 'bold 26px "B612 Mono",monospace'; x.fillText(val, cx, cy + 48); x.fillStyle = css('--ink'); x.font = 'bold 22px Overpass,sans-serif'; x.fillText(on ? `${name} → ${tx}` : name, cx, 243); x.globalAlpha = 1;
  }
  const h3 = v => String(Math.round(((v % 360) + 360) % 360) || 360).padStart(3, '0');
  // Sesli görev: üç ardışık ünlü → beyaz, üç ardışık ünsüz → kırmızı
  async function audio() { while (!dead && t < dur - 3) { if (need && words > need.at) { totA++; need = null; } const last = seq[seq.length - 1], w = pick(NATO.filter(n => Math.random() < (last !== undefined && runN < 3 ? 0.62 : 0.4) ? isV(n) === !!last : isV(n) !== !!last).concat(pick(NATO))), v = isV(w); runN = seq.length && v === last ? runN + 1 : 1; seq.push(v); words++; if (runN === 3) { need = { v, at: words + 1 }; runN = 0; seq = []; } const p = say(w, 1); if (S.set.cap) cap.textContent = w; const ok = await p; if (dead) return; if (!ok) cap.textContent = w; await new Promise(r => setTimeout(r, ok ? 1100 - lv * 45 : 1700)); if (dead) return; if (!ok) { cap.textContent = ''; await new Promise(r => setTimeout(r, 200)); } } }
  function resp(v) { if (need && need.v === v) { okA++; totA++; need = null; cap.textContent = 'Doğru'; } else { badA++; cap.textContent = 'Yanlış basış'; } }
  const thrF = d => { if (act.s) thr = clamp(thr + d, 70, 170); };
  const pads = document.createElement('div'); pads.className = 'mic'; pads.innerHTML = '<div class="stick" tabindex="0" role="application" aria-label="Sanal kumanda kolu"><i></i></div><div class="micb"></div>'; stage.append(pads); const mb = $('.micb', pads);
  buttons(mb, [['Kırmızı', false, 'r'], ['Beyaz', true, 'w']], resp); if (act.s) buttons(mb, [['Hız −', -4], ['Hız +', 4]], thrF);
  const held = {}, kd = e => { const k = e.key; if (/^Arrow/.test(k)) { held[k] = 1; e.preventDefault(); } if (e.repeat && !/^[wsWS]$/.test(k)) return; const l = k.toLowerCase(); if (l === 'w') thrF(3); if (l === 's') thrF(-3); if (l === 'k') resp(false); if (l === 'b') resp(true); }, ku = e => { delete held[e.key]; }; addEventListener('keydown', kd); addEventListener('keyup', ku);
  const sk = $('.stick', pads), kn = $('i', sk); let drag = false; const mvS = e => { const b = sk.getBoundingClientRect(); jx = clamp((e.clientX - b.left) / b.width * 2 - 1, -1, 1); jy = clamp((e.clientY - b.top) / b.height * 2 - 1, -1, 1); };
  sk.onpointerdown = e => { drag = true; try { sk.setPointerCapture(e.pointerId); } catch (_) {} mvS(e); }; sk.onpointermove = e => drag && mvS(e); sk.onpointerup = sk.onpointercancel = () => { drag = false; jx = jy = 0; };
  const stop = loop(dt => {
    t += dt; let ix = jx, iy = jy; if (held.ArrowLeft) ix = -0.8; if (held.ArrowRight) ix = 0.8; if (held.ArrowUp) iy = -0.8; if (held.ArrowDown) iy = 0.8;
    try { const g = [...navigator.getGamepads()].find(Boolean); if (g && !drag && Math.hypot(g.axes[0], g.axes[1]) > 0.08) { ix = g.axes[0]; iy = g.axes[1]; } } catch (e) {}
    if (!drag) kn.style.transform = `translate(${ix * 45}px,${iy * 45}px)`; else kn.style.transform = `translate(${jx * 45}px,${jy * 45}px)`;
    vx += (ix * 22 - vx) * dt * 2.5; vy += (iy * 330 - vy) * dt * 2.2; wx += (Math.random() - 0.5) * dt * 9; wx *= 0.995; const gst = Math.sin(t * 0.7) * gust;
    if (act.h) hdg += (vx + (gst + wx) * 1.6) * dt; if (act.a) alt += (vy + Math.sin(t * 0.53 + 2) * gust * 38) * dt; if (act.s) ias += ((thr - ias) * 0.6 - vy * 0.012 + Math.cos(t * 0.4) * gust * 1.4) * dt;
    if (t > next) { next = t + 17 - lv * 0.7; const o = pick(Object.keys(act).filter(k => act[k])); if (o === 'h') tg.h = hdg + pick([-1, 1]) * R(3, 6) * 10, tg.h = Math.round(tg.h / 10) * 10; if (o === 'a') tg.a = clamp(tg.a + pick([-1, 1]) * R(3, 6) * 100, 1500, 4500); if (o === 's') tg.s = clamp(tg.s + pick([-1, 1]) * R(2, 4) * 5, 80, 150); wt = t; }
    const ok = { h: Math.abs(angle(hdg - tg.h)) < tol.h, a: Math.abs(alt - tg.a) < tol.a, s: Math.abs(ias - tg.s) < tol.s }, ks = Object.keys(act).filter(k => act[k]);
    if (t - wt > 5) { all += dt * ks.length; inT += dt * ks.filter(k => ok[k]).length; }
    x.clearRect(0, 0, W, H); dial(110, 'Yön', h3(hdg), hdg / 360, tg.h / 360, act.h, ok.h, h3(tg.h)); dial(330, 'İrtifa', Math.round(alt / 10) * 10, alt / 6000, tg.a / 6000, act.a, ok.a, tg.a); dial(550, 'Hız', Math.round(ias), ias / 200, tg.s / 200, act.s, ok.s, tg.s);
    status(stage, `Kalan ${Math.max(0, Math.ceil(dur - t))} sn`);
    if (t > dur) { fin(); const tr = all ? inT / all : 0, au = Math.max(0, okA - badA * 0.5) / Math.max(1, totA + (need ? 1 : 0)); end(0.6 * Math.min(1, tr * 1.1) + 0.4 * Math.min(1, au), `Göstergeler zamanın %${pct(tr)} kadarında sınır içindeydi. Sesli görevde ${totA} fırsatın ${okA} tanesini yakaladın, ${badA} yanlış basışın var.`); }
  });
  function fin() { dead = true; stop(); hush(); removeEventListener('keydown', kd); removeEventListener('keyup', ku); }
  audio(); return fin;
}

const DRILLS = [
{id:'sa',t:'Sürdürülebilir dikkat',en:'Sustained attention',run:runSustained,m:3,rule:`<p>Kırmızı ve sarı toplar gri alanın arkasında görünmez olur. Hızlarını zihninde sürdür ve doğru anda doğru butona bas.</p><ul><li><b>Siyah çizgi:</b> iki top kesiştiği anda <b>siyah</b> buton</li><li><b>Dikey renkli çizgi:</b> aynı renkteki top çizgiyi kestiği anda o rengin butonu</li><li><b>Yatay renkli çizgi:</b> aynı renkteki top gri alandan çıktığı anda o rengin butonu</li></ul><p>Klavye: 1 siyah, 2 kırmızı, 3 sarı. Yalnız ilk basış sayılır.</p>`,tip:'Top gri alana girmeden önce sessizce ritim say ve aynı ritimle devam et. Aday anlatımlarına göre erken basmak doğrudan yanlış, geç basmak ise yalnızca yavaş tepki sayılıyor. Kararsızsan bir an bekle.'},
{id:'ag',t:'Çeviklik',en:'Agility',run:runAgility,m:2,rule:`<p>Şekiller aşağıdan yukarı çıkar. Şekil ortadaki banda <b>değdiği anda</b> ona ait yöne bas.</p><ul><li>Kırmızı daire ← · Yeşil daire → · Kırmızı kare ↑ · Yeşil kare ↓</li><li>Bandın <b>arkasından</b> geçen, banda gelmeden duran ya da üstte beliren şekillere <b>basma</b>.</li><li>4. seviyeden sonra kural ortada bir kez değişir.</li></ul>`,tip:'Renk ve şekli birlikte tek bir isim gibi kodla: “kırmızı daire sol”. Kural değişince yeni eşleşmeyi içinden iki kez tekrar et. Gözünü şekillerde değil, bandın alt kenarında tut.'},
{id:'av',t:'Görsel-işitsel bellek',en:'Audio-visual memory',run:runAVM,m:4,rule:`<p>Önce İstanbul’a uçak gelen koridorları görürsün: bunlar <b>kapalıdır</b>. Sonra İngilizce kalkış talimatları duyarsın: “To Amsterdam on corridor 8”.</p><p>Koridoru <b>açık</b> olan şehirleri aklında tut ve listeden işaretle. Sıra önemsiz, ama hepsi doğru olmalı.</p>`,tip:'Kapalı koridorları tek bir sayı gibi ezberle (3 ve 7 → “otuz yedi”). Kapalı koridora giden şehri duyduğun an unut. Kalanların baş harflerinden bir kelime kur.'},
{id:'ds',t:'Rakam dizisi',en:'Digit span',run:runDigit,m:3,rule:`<p>Rakamlar birer saniye arayla gelir.</p><ul><li><b>İlk rakamı</b> her zaman tut.</li><li>Sonra yalnızca <b>bir önceki rakamdan büyük</b> olanları tut.</li></ul><p class="ex">2 4 8 3 5 1 → 2 4 8 5</p><p>Karşılaştırma, tuttuğun son rakamla değil, <b>ekranda gördüğün son rakamla</b> yapılır.</p>`,tip:'Tuttuklarını içinden ikili üçlü gruplayarak söyle (“iki dört – sekiz beş”). Elenen rakamı ezberleme, sadece bir sonraki karşılaştırma için bir saniye tut.'},
{id:'td',t:'3B uzamsal algı',en:'3D spatial perception',run:run3D,m:5,rule:`<p>Bir evin iki farklı açıdan görünümü verilir. Dört seçenekten <b>aynı evin döndürülmüş halini</b> bul. Seviye arttıkça kat ve bölüm sayısı artar.</p><p>Pencereler her yüzde aynıdır, onlarda fark arama.</p>`,tip:'Evin en belirgin parçasını (en yüksek kule, tek sivri çatı) çapa seç. Çapanın sağında ve solunda ne olduğunu söyle, sonra seçeneklerde kontrol et. Ayna görüntüsü en sık tuzaktır.'},
{id:'or',t:'Uzamsal yönelim',en:'Spatial orientation',run:runMaze,m:4,rule:`<p>Aynı labirent dört farklı açıdan çizilir. Topu yön tuşlarıyla <b>yeşil çıkışa</b> götür. Birkaç hamlede bir etkin bölme değişir ve yönler o bölmenin açısına göre çalışır.</p><p>Az hamle ve az süre daha iyi puan getirir.</p>`,tip:'Harekete başlamadan 5–10 saniye yolu çıkıştan geriye doğru izle. Bölme değişince önce topu, sonra çıkışı bul, sonra oyna. Mutlak yön değil “sıradaki dönüş” diye düşün.'},
{id:'mi',t:'MIC: göstergeler ve ses',en:'Psychomotor & multitasking',run:runMIC,m:3,rule:`<p>Göstergeleri sarı hedefe eşit tut. Aynı anda havacılık alfabesini dinle.</p><ul><li>Kol sağ/sol → <b>yön</b>. Kolu kendine çek (aşağı) → <b>irtifa artar</b>.</li><li>6. seviyeden sonra <b>hız</b> da açılır: Hız − / + ya da S / W.</li><li>Art arda <b>üç ünlü</b> (Alfa, Echo, India, Oscar, Uniform) → <b>beyaz</b> (B). Art arda <b>üç ünsüz</b> → <b>kırmızı</b> (K). Basınca ya da üçlü tamamlanınca sayım sıfırlanır.</li></ul><p>Sanal kolu sürükle, ok tuşlarını kullan ya da bilgisayara joystick tak.</p>`,tip:'Büyük düzeltme yerine küçük ve erken düzeltme yap, hedefe varmadan kolu bırak. Gözün göstergeler arasında sürekli dolaşsın. Sesi sayı gibi tut: “ünsüz bir, ünsüz iki, bas”. Gerçek sınava yakın bir his için ucuz bir USB joystick iyi yatırımdır.'}
];
