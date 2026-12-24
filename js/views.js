// Ekranlar ve yönlendirme
const phase = r => { const a = (r.ability + r.math + r.phys + r.eng) / 4; return a < 0.3 ? 0 : a < 0.65 ? 1 : 2; };
const PH = [['Temel', 'Kuralları öğren, konu eksiklerini kapat. Hız önemli değil.'], ['Hızlanma', 'Seviyeleri 4’ten 7’ye taşı, soruları süreyle çöz.'], ['Sınav temposu', 'Haftada bir tam deneme, seviye 8 ve üzeri, konuşma pratiği.']];

/* ---------- Günlük plan ---------- */
function plan() {
  const d = today(); if (d.plan && d.plan.length && (S.eng || d.plan[0].k === 'lvl')) return d.plan;
  const p = [], add = (k, t, m, h, w) => p.push({ k, t, m, h, w }), wd = new Date().getDay();
  if (!S.eng) add('lvl', 'İngilizce seviye tespiti', 8, 'seviye', 'Derslerin doğru yerden başlasın');
  add('voc', 'Kelime kartları', 5, 'kelime', 'Aralıklı tekrar');
  const g = nextGram(); if (g) add('g-' + g.id, 'Dil bilgisi: ' + g.t, 10, 'g-' + g.id, g.lv);
  const ds = DRILLS.slice().sort((a, b) => mod(a.id).best - mod(b.id).best || (mod(a.id).at || 0) - (mod(b.id).at || 0));
  ds.slice(0, S.set.mins > 60 ? 3 : 2).forEach(x => add('d-' + x.id, 'PACE: ' + x.t, x.m + 3, 'd-' + x.id, 'Seviye ' + mod(x.id).lv));
  const m = MATH.slice().sort((a, b) => (mastery('m-' + a.id) >= 0.7) - (mastery('m-' + b.id) >= 0.7))[0], f = PHYS.slice().sort((a, b) => (mastery('p-' + a.id) >= 0.7) - (mastery('p-' + b.id) >= 0.7))[0];
  const M = () => add('m-' + m.id, 'Matematik: ' + m.t, 12, 'm-' + m.id, '%' + pct(mastery('m-' + m.id))), F = () => add('p-' + f.id, 'Fizik: ' + f.t, 12, 'p-' + f.id, '%' + pct(mastery('p-' + f.id)));
  if (S.set.mins <= 30) (wd % 2 ? M : F)(); else { M(); F(); }
  if (S.set.mins >= 60) [['mock', 'Kısa deneme', 15, 'deneme', 'Haftalık ölçüm'], ['r', 'Okuma', 8, 'okuma', ''], ['l', 'Dinleme', 6, 'dinleme', ''], ['s', 'İngilizce konuşma', 8, 'konusma', 'Belgede konuşma barajı var'], ['r', 'Okuma', 8, 'okuma', ''], ['i', 'Mülakat sorusu', 8, 'mulakat', ''], ['s', 'İngilizce konuşma', 8, 'konusma', 'Belgede konuşma barajı var']].slice(wd, wd + 1).forEach(a => add(...a));
  d.plan = p; save(); return p;
}
function nextGram() { const base = S.eng ? S.eng.i : 0; return GRAMMAR.filter(g => LEVELS.indexOf(g.lv) >= base && mastery('g-' + g.id) < 0.7)[0] || GRAMMAR.filter(g => mastery('g-' + g.id) < 0.7)[0]; }
function streak() { let n = 0; const d = new Date(); if (!(S.days[dayKey(d)] || {}).min) d.setDate(d.getDate() - 1); while ((S.days[dayKey(d)] || {}).min) { n++; d.setDate(d.getDate() - 1); } return n; }

/* ---------- Yapay ufuk: hazırlık arttıkça burun kalkar ---------- */
function horizon(a) {
  const y = 150 + a * 150, L = []; for (let p = -30; p <= 30; p += 5) if (p) { const Y = y - p * 5.2, w = p % 10 ? 22 : 48; L.push(`<path d="M${200 - w} ${Y}H${200 + w}"/>` + (p % 10 ? '' : `<text x="${200 - w - 16}" y="${Y + 5}">${Math.abs(p)}</text><text x="${200 + w + 16}" y="${Y + 5}">${Math.abs(p)}</text>`)); }
  const tk = [-60, -45, -30, -20, -10, 0, 10, 20, 30, 45, 60].map(d => `<path d="M200 ${d % 30 ? 24 : 16}V34" transform="rotate(${d} 200 170)"/>`).join('');
  return `<svg class="adi" viewBox="0 0 400 340" role="img" aria-label="Yapay ufuk göstergesi: genel hazırlık yüzde ${pct(a)}"><defs><clipPath id="face"><circle cx="200" cy="170" r="140"/></clipPath><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f6fbd"/><stop offset="1" stop-color="#4fb4f0"/></linearGradient><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2f"/><stop offset="1" stop-color="#5a3517"/></linearGradient></defs>
  <circle cx="200" cy="170" r="166" fill="#20282d"/><circle cx="200" cy="170" r="158" fill="#0c1114"/><g clip-path="url(#face)"><rect x="40" y="${y - 420}" width="320" height="420" fill="url(#sk)"/><rect x="40" y="${y}" width="320" height="420" fill="url(#gr)"/><path d="M40 ${y}H360" stroke="#fff" stroke-width="3"/><g class="pl">${L.join('')}</g></g><g class="pl">${tk}</g><path d="M200 36l-9 16h18z" fill="#ffc400"/><path d="M108 170h54l14 16M292 170h-54l-14 16" fill="none" stroke="#0c1114" stroke-width="12"/><path d="M108 170h54l14 16M292 170h-54l-14 16" fill="none" stroke="#ffc400" stroke-width="7"/><circle cx="200" cy="170" r="6" fill="#ffc400"/><path d="M62 300a190 190 0 0 1-22-40" fill="none"/></svg>`;
}

function vToday() {
  const p = plan(), r = readiness(), a = (r.ability + r.math + r.phys + r.eng) / 4, d = today(), left = p.filter(x => !d.done[x.k]), ph = phase(r), nx = left[0];
  const days = Array.from({ length: 14 }, (_, i) => { const x = new Date(); x.setDate(x.getDate() - 13 + i); return [x, (S.days[dayKey(x)] || {}).min || 0]; }), mx = Math.max(30, ...days.map(x => x[1]));
  screen(`<section class="sky"><div class="wrap hero"><div><h1>${nx ? 'Bugünkü uçuş planın' : 'Bugünün planı tamam'}</h1><p class="lead">${nx ? `${left.length} çalışma kaldı, yaklaşık ${left.reduce((s, x) => s + x.m, 0)} dakika.` : 'İstersen zayıf bir modülden bir tur daha at ya da dinlen; uyku belleğe çalışmaktan az katkı vermez.'}</p>
  <ol class="plan">${p.map(x => `<li class="${d.done[x.k] ? 'done' : ''}"><a href="#${x.h}"><span class="tick" aria-hidden="true">${d.done[x.k] ? '✓' : ''}</span><span><b>${esc(x.t)}</b>${x.w ? `<small>${esc(x.w)}</small>` : ''}</span><span class="num">${x.m} dk</span></a></li>`).join('')}</ol>
  <div class="row">${nx ? `<a class="btn sun" href="#${nx.h}">${Object.keys(d.done).length ? 'Devam et' : 'Başla'}</a>` : ''}<label class="sel">Günlük süre <select id="mins">${[30, 60, 90].map(m => `<option ${S.set.mins === m ? 'selected' : ''} value="${m}">${m} dk</option>`).join('')}</select></label></div></div>
  <figure>${horizon(a)}<figcaption>Genel hazırlık <b>%${pct(a)}</b>. Çalıştıkça uçağın burnu ufkun üzerine çıkar.</figcaption></figure></div></section>
  <section class="earth"><div class="wrap four">${[['PACE yetenek', r.ability, 'pace'], ['Matematik', r.math, 'pace-matematik'], ['Fizik', r.phys, 'pace-fizik'], ['İngilizce', r.eng, 'ingilizce']].map(([t, v, h]) => `<a href="#${h}"><span>${t}</span><b class="big">%${pct(v)}</b>${bar(v, t)}</a>`).join('')}</div></section>
  <section class="wrap cols"><div><h2>${PH[ph][0]} aşamasındasın</h2><p>${PH[ph][1]}</p><ol class="ph">${PH.map((x, i) => `<li class="${i === ph ? 'now' : i < ph ? 'done' : ''}"><b>${x[0]}</b><span>${['%0–30', '%30–65', '%65 üzeri'][i]}</span></li>`).join('')}</ol>${S.wrong.length ? `<p><a class="btn ghost" href="#yanlislar">Yanlışlarımı çöz (${S.wrong.length})</a></p>` : ''}</div>
  <div><h2>${streak() ? streak() + ' gündür çalışıyorsun' : 'Son 14 gün'}</h2><div class="days" role="img" aria-label="Son 14 günün çalışma süreleri">${days.map(([x, m]) => `<span title="${x.toLocaleDateString('tr-TR')}: ${Math.round(m)} dk"><i style="height:${m ? Math.max(6, m / mx * 100) : 2}%"></i><small>${x.getDate()}</small></span>`).join('')}</div><p class="muted">Bugün ${Math.round(d.min)} dakika. <span id="sync">${dbDoc ? 'Hesabına kaydedildi' : 'Bu cihazda kayıtlı'}</span>. <a href="#yedek">Yedekle ya da taşı</a></p></div></section>
  ${installHint()}<section class="wrap"><div class="note"><b>Bilmen gereken:</b> THY artık DLR-1 değil <a href="#surec">PACE</a> uyguluyor ve 15 Nisan 2026’da mevcut alım sürecini iptal etti. Yeni ilan açılana kadar geçen zaman, hazırlık için senin lehine.</div></section>`);
  $('#mins').onchange = e => { S.set.mins = +e.target.value; S.set.at = Date.now(); delete today().plan; save(); vToday(); };
}

/* ---------- PACE ---------- */
const topicList = (T, pre) => `<div class="list">${T.map(t => `<a href="#${pre}${t.id}"><span><b>${esc(t.t)}</b><small>${esc(t.en || t.lv)}</small></span>${bar(mastery(pre + t.id), t.t)}<span class="num">%${pct(mastery(pre + t.id))}</span></a>`).join('')}</div>`;
function vPace(sec) {
  screen(`<section class="band blue"><div class="wrap"><h1>PACE: 9 modül</h1><p class="lead">7 yetenek ve 2 bilgi modülü, iki kısa arayla yaklaşık 5–6 saat. Her birinde kendi seviyenden başlarsın; %80 ve üzeri yaptığında seviye atlarsın.</p></div></section>
  <section class="wrap"><h2>Yetenek modülleri</h2><div class="mods">${DRILLS.map(d => { const m = mod(d.id); return `<a href="#d-${d.id}">${icon(d.id)}<span><b>${d.t}</b><small lang="en">${d.en}</small></span><span class="lv" aria-label="Geçilen seviye ${m.best} / 10">${Array.from({ length: 10 }, (_, i) => `<i class="${i < m.best ? 'on' : ''}"></i>`).join('')}</span><span class="muted">${m.n ? `Sıradaki seviye ${m.lv} · ${m.n} tur` : 'Henüz denemedin'}</span></a>`; }).join('')}</div></section>
  <section class="wrap" id="s-matematik"><h2>Matematik</h2><p>30 soru, 30 dakika, hesap makinesi yok, sorular İngilizce. Aday paylaşımlarına göre baraj yaklaşık %70, yani 21 doğru.</p>${topicList(MATH, 'm-')}</section>
  <section class="wrap" id="s-fizik"><h2>Fizik</h2><p>30 soru, 30 dakika, lise düzeyi, sorular İngilizce. Çoğu kavram bilgisi. Baraj yine yaklaşık %70.</p>${topicList(PHYS, 'p-')}</section>`);
  if (sec) { const e = $('#s-' + sec); if (e) e.scrollIntoView(); }
}
function icon(id) {
  const s = { sa: '<circle cx="9" cy="24" r="6" fill="#e0342b"/><rect x="18" y="8" width="20" height="32" fill="#8b949b"/><path d="M29 4v40" stroke="#f5b800" stroke-width="4"/>', ag: '<rect x="2" y="16" width="44" height="12" fill="#8b949b"/><circle cx="15" cy="36" r="7" fill="#12a150"/><rect x="28" y="14" width="13" height="13" fill="#e0342b"/>', av: '<path d="M24 24L6 10M24 24L42 10M24 24L24 44M24 24L5 34M24 24L43 34" stroke="#8b949b" stroke-width="3"/><circle cx="24" cy="24" r="6" fill="#1d8fe1"/><circle cx="42" cy="10" r="5" fill="#f5b800"/>', ds: '<text x="24" y="31" text-anchor="middle" font-size="19" font-weight="700" textLength="44" fill="currentColor">248</text>', td: '<path d="M8 22L24 30V46L8 38Z" fill="#e6cf9d"/><path d="M24 30L40 22V38L24 46Z" fill="#c9ad74"/><path d="M8 22L18 6L34 14L24 30Z" fill="#c44e34"/><path d="M34 14L40 22L24 30Z" fill="#9c3a25"/>', or: '<path d="M4 4H44V44H14M4 4V44M4 14H24V34M34 14V34H14V24" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="9" cy="40" r="4" fill="#1d8fe1"/>', mi: '<circle cx="24" cy="24" r="21" fill="#20282d"/><path d="M24 24L36 12" stroke="#fff" stroke-width="4"/><circle cx="24" cy="24" r="4" fill="#ffc400"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6" stroke="#fff" stroke-width="2"/>' }[id];
  return `<svg class="ic" viewBox="0 0 48 48" aria-hidden="true">${s}</svg>`;
}
let queue = null; // peş peşe yetenek turu
function vDrill(id) {
  const D = DRILLS.find(d => d.id === id); if (!D) return vPace(); const m = mod(id); let lv = m.lv;
  screen(`<section class="wrap drill">${back('pace', 'PACE')}<h1>${D.t}</h1><div class="cols"><div>${D.rule}</div><div class="note"><b>Nasıl gelişirsin</b><p>${D.tip}</p></div></div>
  <div class="row"><button class="btn big" id="go">Seviye <span id="lvt">${lv}</span> ile başla</button><button class="btn ghost" id="dn" aria-label="Seviyeyi düşür">−</button><button class="btn ghost" id="up" aria-label="Seviyeyi artır">+</button><span class="muted">yaklaşık ${D.m} dakika</span></div>
  ${id === 'av' || id === 'mi' ? `<label class="chk"><input type="checkbox" id="cap" ${S.set.cap ? 'checked' : ''}> Duyduğum sözleri yazıyla da göster (yalnız alışma için; sınavda yok)</label><button class="btn ghost" id="snd">Sesi dene</button> <span id="sndr" class="muted"></span>` : ''}
  ${m.h.length ? `<h2>Son turların</h2><div class="hist">${m.h.slice(-12).map(h => `<span><i style="height:${Math.max(4, h[2])}%" class="${h[2] >= 80 ? 'ok' : ''}"></i><small>%${h[2]}</small><small>S${h[1]}</small></span>`).join('')}</div>` : ''}</section>`);
  const L = x => { lv = clamp(x, 1, 10); $('#lvt').textContent = lv; }; $('#dn').onclick = () => L(lv - 1); $('#up').onclick = () => L(lv + 1); $('#go').onclick = () => runDrill(D, lv);
  if ($('#cap')) { $('#cap').onchange = e => { S.set.cap = e.target.checked; S.set.at = Date.now(); save(); }; $('#snd').onclick = async () => { $('#sndr').textContent = 'Çalıyor…'; const ok = await say('To Amsterdam on corridor eight'); const e = $('#sndr'); if (e) e.textContent = ok ? 'Ses çalışıyor.' : 'Bu cihazda İngilizce ses yok; sözler yazıyla gösterilecek.'; }; }
}
function runDrill(D, lv) {
  startClock(); screen(`<section class="wrap drill"><div class="qtop"><h1 class="h3">${D.t} · seviye ${lv}</h1><button class="ghost" id="quit">Bırak</button></div><div id="stage"></div></section>`); busy = true;
  $('#quit').onclick = () => { queue = null; vDrill(D.id); };
  const stop = D.run($('#stage'), lv, (score, info) => {
    const was = mod(D.id).best, m = recordDrill(D.id, lv, score); if (queue) queue.res.push([D.t, score, lv]); cleanup = null; hush(); busy = false; const nxt = queue && queue.ids.shift();
    main.innerHTML = `<section class="wrap drill"><h1>%${pct(score)}</h1>${bar(score)}<p class="lead">${score >= 0.8 ? (m.best > was ? `Seviye ${lv} geçildi.` : 'Bu seviyede sağlamsın.') + (lv < 10 ? ` Sıradaki hedef seviye ${m.lv}.` : '') : score >= 0.5 ? 'Seviyeyi geçmek için %80 gerekiyor. Aynı seviyede devam.' : lv > 1 ? `Bir adım geri: seviye ${m.lv} ile tempoyu oturt.` : 'İlk turlarda bu normal. Kuralı bir kez daha oku ve tekrar dene.'}</p><p>${esc(info)}</p><div class="row">${queue ? `<button class="btn" id="nq">${nxt ? 'Sonraki modül' : 'Tur sonucunu gör'}</button>` : `<button class="btn" id="ag">Seviye ${m.lv} ile tekrar</button><a class="btn ghost" href="#d-${D.id}" id="info">Kural ve ipuçları</a><a class="btn ghost" href="#bugun">Günlük plana dön</a>`}</div></section>`;
    if ($('#ag')) { $('#ag').onclick = () => runDrill(D, m.lv); $('#info').onclick = e => { e.preventDefault(); vDrill(D.id); }; }
    if ($('#nq')) $('#nq').onclick = () => { if (nxt) { const X = DRILLS.find(d => d.id === nxt); runDrill(X, mod(nxt).lv); } else { const r = queue.res; queue = null; saveMock('Yetenek turu', avg(r.map(x => x[1]))); finish('mock'); screen(`<section class="wrap"><h1>Yetenek turu bitti</h1><p class="lead">Ortalaman %${pct(avg(r.map(x => x[1])))}. En çok kazancı ${esc(r.slice().sort((a, b) => a[1] - b[1])[0][0])} modülünden sağlarsın.</p><div class="list">${r.map(x => `<div><span><b>${x[0]}</b><small>Seviye ${x[2]}</small></span>${bar(x[1])}<span class="num">%${pct(x[1])}</span></div>`).join('')}</div><a class="btn" href="#deneme" id="dq">Bitir</a></section>`); $('#dq').onclick = () => go('deneme'); } };
  }); cleanup = stop;
}
function vTopic(pre, id) {
  const math = pre === 'm-', T = (math ? MATH : PHYS).find(t => t.id === id); if (!T) return vPace(); const p = mastery(pre + id), d = p < 0.35 ? 1 : p < 0.7 ? 2 : 3;
  screen(`<section class="wrap lesson">${back(math ? 'pace-matematik' : 'pace-fizik', math ? 'Matematik' : 'Fizik')}<h1>${esc(T.t)}</h1><p class="muted" lang="en">${esc(T.en)}</p><div class="les">${T.l}</div><div class="row"><button class="btn big" id="go">10 soru çöz</button><button class="btn ghost" id="fast">10 soru, 10 dakika</button></div><label class="chk"><input type="checkbox" id="tr" ${S.set.tr ? 'checked' : ''}> Soruların altında Türkçesini göster</label><p class="muted">Ustalık %${pct(p)}. ${p >= 0.7 ? 'Bu konu yeterli; Türkçeyi kapatıp hıza çalış.' : 'Hedef %70.'}</p></section>`);
  $('#tr').onchange = e => { S.set.tr = e.target.checked; S.set.at = Date.now(); save(); };
  const run = secs => quiz({ title: T.t, qs: topicQs(T, pre, 10, d), secs, key: pre + id, backTo: pre + id, again: () => run(secs) }); $('#go').onclick = () => run(0); $('#fast').onclick = () => run(600);
}

/* ---------- İngilizce ---------- */
function vEng() {
  const known = Object.values(S.srs).filter(x => x.b >= 3).length, tot = Object.values(VOCAB).flat().length, ng = nextGram();
  screen(`<section class="band blue"><div class="wrap"><h1>İngilizce${S.eng ? ': ' + LEVELS[S.eng.i] + ' düzeyinden' : ''}</h1><p class="lead">${S.eng ? 'Dersler tespit edilen düzeyinden başlıyor. Altındaki konular açık, istediğinde dön.' : 'Önce 8 dakikalık seviye tespitini çöz, plan doğru yerden başlasın.'}</p><div class="row"><a class="btn sun" href="#${S.eng ? (ng ? 'g-' + ng.id : 'okuma') : 'seviye'}">${S.eng ? 'Sıradaki derse geç' : 'Seviyemi ölç'}</a>${S.eng ? '<a class="btn line" href="#seviye">Yeniden ölç</a>' : ''}</div></div></section>
  <section class="wrap"><div class="tiles"><a href="#kelime"><b>Kelime</b><span>${known} / ${tot} öğrenildi</span>${bar(known / tot)}</a><a href="#okuma"><b>Okuma</b><span>${READING.length} metin, A2–C1</span></a><a href="#dinleme"><b>Dinleme</b><span>${LISTENING.length} kayıt, A2–C1</span></a><a href="#konusma"><b>Konuşma</b><span>${SPEAKING.length} konu</span></a></div></section>
  <section class="wrap"><h2>Dil bilgisi</h2>${LEVELS.map(l => { const g = GRAMMAR.filter(x => x.lv === l); return `<h3>${l}</h3>${topicList(g, 'g-')}`; }).join('')}</section>
  <section class="wrap cols"><div><h2>Hangi belge?</h2><p>THY’nin kendi online testi yalnızca ön elemedir, belge yerine geçmez. Mülakattan önce son 2 yılda alınmış bir belge gerekir. Üçünde de asıl tuzak <b>konuşma alt puanıdır</b>.</p><table><thead><tr><th>Sınav</th><th>Toplam</th><th>Konuşma</th></tr></thead><tbody><tr><td>IELTS</td><td>6.0</td><td>6.0</td></tr><tr><td>TOEFL iBT</td><td>60</td><td>18</td></tr><tr><td>PTE Academic</td><td>53</td><td>53</td></tr></tbody></table><p class="muted">Şubat 2026 ilanındaki değerler. Evden girilen sürümler kabul edilmiyor. Yeni ilanda değişebilir, kayıt olmadan önce ilanı kontrol et.</p></div><div><h2>Ne zaman girmeli?</h2><p>Belge 2 yıl geçerli sayıldığı için çok erken alırsan yeni ilanda süresi dolabilir. B1’in altındaysan önce burada B2’ye çık. B2’deysen bir resmî deneme çöz, konuşman 6’ya yakınsa randevu al.</p><p>İnsanla konuşmak seni rahatlatıyorsa IELTS, bilgisayara konuşmak kolay geliyorsa TOEFL ya da PTE daha uygun olur.</p></div></section>`);
}
function vGram(id) {
  const g = GRAMMAR.find(x => x.id === id); if (!g) return vEng();
  screen(`<section class="wrap lesson">${back('ingilizce', 'İngilizce')}<h1>${esc(g.t)}</h1><p class="muted">${g.lv} · ustalık %${pct(mastery('g-' + id))}</p><div class="les">${g.l}</div><button class="btn big" id="go">6 soru çöz</button></section>`);
  const run = () => quiz({ title: g.t, qs: shuffle(g.q).map(q => fromStatic(q, 'g-' + id)), key: 'g-' + id, backTo: 'g-' + id, again: run }); $('#go').onclick = run;
}
function vLevel() {
  screen(`<section class="wrap lesson">${back('ingilizce', 'İngilizce')}<h1>Seviye tespiti</h1><p class="lead">20 soru, kolaydan zora. Bilmediğini boş bırak; tahmin seni yanlış seviyeye koyar.</p><button class="btn big" id="go">Başla</button></section>`);
  $('#go').onclick = () => { const qs = LEVELS.flatMap(l => shuffle(GRAMMAR.filter(g => g.lv === l).flatMap(g => g.q.map(q => [q, g.id]))).slice(0, 4).map(([q, k]) => ({ ...fromStatic(q, ''), lv: l, gk: k })));
    let i = 0; const got = LEVELS.map(() => 0); startClock();
    const draw = () => { const q = qs[i]; screen(`<section class="wrap quiz"><div class="qtop"><h1 class="h3">Seviye tespiti</h1><button class="ghost" id="quit">Bırak</button></div><p class="muted">Soru ${i + 1} / 20</p><p class="q">${esc(q.q)}</p><div class="opts">${q.opts.map((o, j) => `<button class="opt" data-j="${j}"><b>${'ABCD'[j]}</b><span>${esc(o)}</span></button>`).join('')}<button class="opt" data-j="-1"><b>?</b><span>Bilmiyorum</span></button></div></section>`); busy = true; $('#quit').onclick = () => go('ingilizce'); $$('.opt').forEach(b => b.onclick = () => { if (+b.dataset.j === q.a) got[LEVELS.indexOf(q.lv)]++; if (++i < 20) draw(); else fin(); }); };
    const fin = () => { let L = 0; while (L < 4 && got[L] >= 3) L++; S.eng = { i: L, at: Date.now() }; GRAMMAR.forEach(g => { if (LEVELS.indexOf(g.lv) < L && mastery('g-' + g.id) < 0.7) S.top['g-' + g.id] = { p: 0.7, n: 3, at: Date.now() }; }); finish('lvl'); const d = today(); if (d.plan) delete d.plan; save(); const n = nextGram();
      screen(`<section class="wrap"><h1>${LEVELS[L]} düzeyinden başlıyorsun</h1><p class="lead">${L === 0 ? 'Temelden kuracağız. Günde bir ders ve 15 kelimeyle ilerle.' : LEVELS[L - 1] + ' konularını biliyorsun, onları geçtik.'} THY belgesi için gereken düzey yaklaşık B2.</p>${LEVELS.map((l, x) => `<div class="lrow"><b>${l}</b>${bar(got[x] / 4)}<span class="num">${got[x]}/4</span></div>`).join('')}<div class="row"><a class="btn" href="#${n ? 'g-' + n.id : 'ingilizce'}">İlk derse geç</a><a class="btn ghost" href="#bugun">Günlük plan</a></div></section>`); };
    draw(); };
}
const GAPS = [0, 1, 2, 4, 9, 21, 45];
function vVocab() {
  const now = Date.now(), all = Object.entries(VOCAB).flatMap(([g, w]) => w.map(x => ({ g, w: x[0], m: x[1], e: x[2] })));
  const due = shuffle(all.filter(x => S.srs[x.w] && S.srs[x.w].due <= now)), lv = S.eng ? S.eng.i : 0, st = lv >= 3 ? 3 : lv >= 2 ? 1 : 0, keys = Object.keys(VOCAB), ord = x => { const i = keys.indexOf(x.g); return i < st ? i + 100 : i; };
  const fresh = all.filter(x => !S.srs[x.w]).sort((a, b) => ord(a) - ord(b)).slice(0, Math.max(0, Math.min(10, 20 - due.length))), cards = [...due.slice(0, 15), ...fresh]; startClock(); let i = 0, ok = 0; const again = [];
  if (!cards.length) return screen(`<section class="wrap">${back('ingilizce', 'İngilizce')}<h1>Bugünlük kelime bitti</h1><p class="lead">Tekrar zamanı gelen kart yok, bütün kelimeleri gördün. Yarın yine bak.</p></section>`);
  const draw = () => { const c = cards[i]; screen(`<section class="wrap quiz"><div class="qtop"><h1 class="h3">Kelime kartları</h1><a class="ghost" href="#ingilizce">Bırak</a></div><p class="muted">${i + 1} / ${cards.length} · ${esc(c.g)}${S.srs[c.w] ? '' : ' · yeni'}</p><div class="card"><p class="word" lang="en">${esc(c.w)}</p><p lang="en">${esc(c.e)}</p><div id="ans" hidden><p class="mean">${esc(c.m)}</p></div></div><div class="row" id="ctl"><button class="btn big" id="sh">Anlamı göster</button><button class="btn ghost" id="sp">Dinle</button></div></section>`); $('#sp').onclick = () => say(c.w + '. ' + c.e, 0.9); $('#sh').onclick = () => { $('#ans').hidden = false; $('#ctl').innerHTML = '<button class="btn red" id="no">Bilemedim</button><button class="btn" id="ye">Bildim</button>'; $('#no').onclick = () => rate(c, 0); $('#ye').onclick = () => rate(c, 1); $('#ye').focus(); }; };
  const rate = (c, k) => { const s = S.srs[c.w] || { b: 0 }, first = !again.includes(c.w); const b = k ? (first ? Math.min(6, s.b + 1) : 1) : 0; S.srs[c.w] = { b, due: Date.now() + GAPS[b] * 864e5 - (b ? 6 * 36e5 : 0), at: Date.now() }; if (k) ok += first ? 1 : 0; else { again.push(c.w); cards.push(c); } save(); if (++i < cards.length) draw(); else { finish('voc'); screen(`<section class="wrap"><h1>${ok} kelimeyi ilk seferde bildin</h1><p class="lead">Bilemediklerin yarın, bildiklerin giderek uzayan aralıklarla geri gelecek.</p><div class="row"><button class="btn" id="mo">10 kelime daha</button><a class="btn ghost" href="#bugun">Günlük plana dön</a></div></section>`); $('#mo').onclick = vVocab; } };
  draw();
}
function vTexts(listen) {
  const A = listen ? LISTENING : READING, h = listen ? 'dinleme' : 'okuma', pre = listen ? 'l-' : 'r-';
  screen(`<section class="wrap">${back('ingilizce', 'İngilizce')}<h1>${listen ? 'Dinleme' : 'Okuma'}</h1><p class="lead">${listen ? 'Kaydı en fazla iki kez dinle, sonra soruları çöz.' : 'Önce soruları oku, sonra metinde ara. Dakikada yaklaşık 200 kelime hedefle.'}</p><div class="list">${A.map((r, i) => `<button data-i="${i}"><span><b>${esc(r.t)}</b><small>${r.lv}</small></span>${bar(mastery(pre + i), r.t)}<span class="num">%${pct(mastery(pre + i))}</span></button>`).join('')}</div></section>`);
  const run = i => quiz({ title: A[i].t, qs: A[i].q.map(q => ({ ...fromStatic(q, pre + i), [listen ? 'audio' : 'pass']: A[i].x })), key: listen ? 'l' : 'r', backTo: h, again: () => run(i) }); $$('.list button').forEach(b => b.onclick = () => run(+b.dataset.i));
}

/* ---------- Yazılı/sözlü yanıt + Claude geri bildirimi ---------- */
let samp = null, dict = null;
async function coach(prompt, out, btn) {
  btn.disabled = true; out.hidden = false; out.textContent = 'Değerlendiriliyor…';
  try { const r = await samp(prompt, { onText: ({ text }) => { out.textContent = text; }, cache: false }); out.textContent = r.text; } catch (e) { out.textContent = e.code === 'rate_limited' ? 'Şu an çok istek var, birkaç dakika sonra tekrar dene.' : e.code === 'not_granted' ? 'Geri bildirim için izin verilmedi. Yanıtını aşağıdaki ölçütlerle kendin değerlendir.' : 'Geri bildirim alınamadı, tekrar dene.'; }
  btn.disabled = false;
}
function answerBox(id, lang) { return `<label for="ans">Yanıtın</label><textarea id="ans" rows="8" placeholder="${lang === 'en' ? 'Write or say your answer in English…' : 'Yaz ya da konuş…'}">${esc((S.notes[id] || {}).t || '')}</textarea><div class="row">${dict ? '<button class="btn ghost" id="mic">Konuşarak yaz</button>' : ''}${samp ? '<button class="btn" id="ask">Geri bildirim al</button>' : '<button class="btn" id="cop">Değerlendirme metnini kopyala</button>'}<button class="btn ghost" id="fin">Tamamladım</button></div><p id="mst" class="muted" role="status"></p><div class="fb" id="fb" hidden></div>`; }
function wireAnswer(id, key, mk) {
  const ta = $('#ans'); ta.oninput = () => { S.notes[id] = { t: ta.value.slice(0, 4000), at: Date.now() }; save(); }; startClock();
  if ($('#mic')) { let on = false, base = ''; const offs = [dict.onPartial(({ text }) => { if (on) ta.value = base + text; }), dict.onFinal(({ text }) => { if (on) { base += text + ' '; ta.value = base; ta.oninput(); } }), dict.onState(({ state }) => { on = state === 'listening'; const m = $('#mic'); if (m) m.textContent = on ? 'Durdur' : 'Konuşarak yaz'; })]; $('#mic').onclick = () => { if (on) return dict.stop(); base = ta.value ? ta.value + ' ' : ''; on = true; dict.start().catch(() => { on = false; const m = $('#mst'); if (m) m.textContent = 'Mikrofon açılamadı, yazarak devam edebilirsin.'; }); }; cleanup = () => { on = false; try { dict.stop(); } catch (e) {} offs.forEach(f => typeof f === 'function' && f()); }; }
  if ($('#ask')) $('#ask').onclick = e => { if (ta.value.trim().length < 30) { $('#mst').textContent = 'Önce birkaç cümle yaz.'; return; } $('#mst').textContent = ''; finish(key); coach(mk(ta.value), $('#fb'), e.target); };
  if ($('#cop')) $('#cop').onclick = async () => { if (ta.value.trim().length < 30) { $('#mst').textContent = 'Önce birkaç cümle yaz.'; return; } finish(key); const ok = await copyText(mk(ta.value)); const m = $('#mst'); if (m) m.textContent = ok ? 'Kopyalandı. Claude uygulamasında yeni bir sohbete yapıştır, yanıtını değerlendirsin.' : 'Kopyalanamadı. Yanıtını seçip elle kopyala.'; };
  $('#fin').onclick = () => { finish(key); $('#mst').textContent = 'Günlük plana işlendi.'; };
}
let spI = new Date().getDate() % SPEAKING.length;
function vSpeak() {
  const q = SPEAKING[spI], id = 'sp' + spI; screen(`<section class="wrap lesson">${back('ingilizce', 'İngilizce')}<h1>Konuşma</h1><p class="word s" lang="en">${esc(q)}</p><div class="row"><button class="btn ghost" id="sp">Soruyu dinle</button><button class="btn ghost" id="nx">Başka soru</button><button class="btn ghost" id="tm">2 dakika tut</button></div><p class="muted">1 dakika düşün, 2 dakika durmadan konuş. Düzen: görüş, neden, örnek, sonuç.</p>${answerBox(id, 'en')}</section>`);
  wireAnswer(id, 's', a => `You are an IELTS speaking examiner coaching a Turkish learner who needs band 6 in speaking for an airline cadet application. Question: "${q}"\nTheir answer (typed or transcribed, so ignore punctuation):\n"""${a}"""\nReply in Turkish, plain text without markdown, max 220 words: 1) approximate band for vocabulary, grammar and coherence (say that pronunciation cannot be judged from text), 2) the three most important mistakes, each with the English correction, 3) an improved version of their answer in natural B2 English, 4) one thing to practise next.`);
  $('#sp').onclick = () => say(q, 0.95); $('#nx').onclick = () => { spI = (spI + 1) % SPEAKING.length; vSpeak(); };
  $('#tm').onclick = e => { let s = 120; const b = e.target; b.disabled = true; const t = setInterval(() => { if (!b.isConnected) return clearInterval(t); b.textContent = Math.floor(--s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s <= 0) { clearInterval(t); b.textContent = 'Süre doldu'; b.disabled = false; } }, 1000); };
}
const IV = [
['Motivasyon', 'Neden pilot olmak istiyorsun?', 'Gerçekçilik ve kararlılık. Çocukluk hayalinde kalma; mesleğin zor yanlarını bildiğini ve somut ne yaptığını göster.'],
['Motivasyon', 'Neden bu havayolu?', 'Şirketi araştırıp araştırmadığın. Filo, uçuş ağı ve eğitim sürecinden güncel ve doğru bir bilgi ver.'],
['Motivasyon', 'Eğitimi ya da seçimi geçemezsen ne yaparsın?', 'Dayanıklılık. B planın olsun, ama hedefinden vazgeçmediğini göster.'],
['Ekip', 'Ekipte biri üzerine düşeni yapmadığında ne yaptın? Gerçek bir örnek ver.', 'Çatışmayı erken, saygılı ve doğrudan ele alma.'],
['Ekip', 'Bir anlaşmazlığı nasıl çözdüğünü anlat.', 'Karşı tarafı dinleme ve ortak hedefe dönme.'],
['Ekip', 'Liderlik yaptığın bir durumu anlat.', 'Görev paylaşımı, takip ve herkesin fikrini alma.'],
['Karar', 'Eksik bilgiyle hızlı karar vermek zorunda kaldığın bir an?', 'Seçenekleri tartma, riski görme, sonradan gözden geçirme.'],
['Karar', 'Kaptanın bir hata yaptığını fark ettin, ne yaparsın?', 'Çekinmeden ama saygıyla söyleme. Kademeli ilerle: bilgi ver, endişeni belirt, çözüm öner, güvenlik tehlikedeyse kararlı ol.'],
['Kendini tanıma', 'Yaptığın önemli bir hatayı ve ne öğrendiğini anlat.', 'Sorumluluk alma. Suçu başkasına atma; değiştirdiğin davranışı söyle.'],
['Kendini tanıma', 'En zayıf yönün ne?', 'Dürüstlük ve gelişim. “Mükemmeliyetçiyim” gibi hazır cevaplardan kaçın.'],
['Stres', 'Çok baskı altında olduğun bir dönemi anlat.', 'Önceliklendirme, sakin kalma ve yardım isteme.'],
['İngilizce', 'Tell us about yourself.', 'Akıcılık. 90 saniye: bugün, geçmiş, hedef.'],
['İngilizce', 'Why should we choose you?', 'İki güçlü yön, her birine tek kanıt.'],
['Teknik', 'Uçak nasıl uçar?', 'Dört kuvveti sade bir dille anlatabilme. Fizik bölümündeki “Uçak nasıl uçar?” dersine bak.']
];
let ivI = -1;
function vInterview() {
  screen(`<section class="band blue"><div class="wrap"><h1>Yetkinlik ve mülakat</h1><p class="lead">PACE’ten sonra grup çalışması ve birebir görüşme, ardından Türkçe ve İngilizce kurul mülakatı gelir. Burada bilgi değil, davranışın ölçülür.</p></div></section>
  <section class="wrap cols"><div><h2>Cevabını dört adımda kur</h2><ol class="star"><li><b>Durum</b> Nerede, ne oluyordu? İki cümle.</li><li><b>Görev</b> Senden beklenen neydi?</li><li><b>Eylem</b> <u>Sen</u> ne yaptın? Sürenin yarısı burada.</li><li><b>Sonuç</b> Ne oldu, ne öğrendin?</li></ol></div><div><h2>Grup çalışmasında</h2><ul><li>İlk dakikada süreyi ve hedefi netleştir, planı söyle.</li><li>Sessiz kalan kişiye adıyla söz ver.</li><li>Başkasının iyi fikrini sahiplenmeden üzerine ekle.</li><li>Fikrin kabul edilmezse kararı destekle, küsme.</li><li>Bitmeden iki dakika önce kararı özetle.</li></ul></div></section>
  <section class="wrap"><h2>Sorular</h2><div class="list iv">${IV.map((q, i) => `<button data-i="${i}"><span><b>${esc(q[1])}</b><small>${q[0]}</small></span><span class="num">${(S.notes['iv' + i] || {}).t ? 'Yanıtladın' : ''}</span></button>`).join('')}</div></section>`);
  $$('.iv button').forEach(b => b.onclick = () => { ivI = +b.dataset.i; vIv(); });
}
function vIv() {
  const q = IV[ivI], en = q[0] === 'İngilizce'; screen(`<section class="wrap lesson"><button class="back" id="bk">‹ Bütün sorular</button><h1>${esc(q[1])}</h1><div class="note"><b>Ne ölçülüyor?</b> ${esc(q[2])}</div>${answerBox('iv' + ivI, en ? 'en' : 'tr')}</section>`); $('#bk').onclick = vInterview;
  wireAnswer('iv' + ivI, 'i', a => `Sen havayolu aday pilot seçiminde deneyimli bir CRM değerlendiricisisin. Soru: "${q[1]}" (ölçülen: ${q[2]})\nAdayın yanıtı:\n"""${a}"""\nTürkçe, düz metin (markdown yok), en çok 200 kelime yaz: güçlü yan, eksik olan (Durum-Görev-Eylem-Sonuç yapısına göre), kurulun sorabileceği iki takip sorusu, daha iyi bir açılış cümlesi${en ? ' (İngilizce) ve önemli İngilizce hataların düzeltmesi' : ''}. Adayın yaşamadığı bir olay uydurma. Abartılı övgü yapma.`);
}

/* ---------- Deneme ---------- */
const saveMock = (t, sc) => { S.mocks = [...S.mocks, { at: Date.now(), t, sc: pct(sc) }].slice(-60); save(); };
const mixQs = (T, pre, n) => { const out = [], seen = new Set(); while (out.length < n) for (const t of shuffle(T)) { if (out.length >= n) break; const q = topicQs(t, pre, 1, 2)[0]; if (q && !seen.has(q.q)) { seen.add(q.q); out.push(q); } } return out; };
const MOCK = {
  mat: ['Matematik denemesi', '30 soru · 30 dakika', () => exam('Matematik denemesi', mixQs(MATH, 'm-', 30), 1800, 'mat')],
  fiz: ['Fizik denemesi', '30 soru · 30 dakika', () => exam('Fizik denemesi', mixQs(PHYS, 'p-', 30), 1800, 'fiz')],
  ing: ['Online İngilizce denemesi', '32 soru · 38 dakika', () => { const gr = shuffle(GRAMMAR.filter(g => g.lv !== 'A1').flatMap(g => g.q.map(q => fromStatic(q, 'g-' + g.id)))).slice(0, 15), words = Object.values(VOCAB).flat(), vo = shuffle(words).slice(0, 7).map(w => mkS(`Choose the Turkish meaning of “${w[0]}”.`, '', w[1], shuffle(words.filter(x => x[1] !== w[1])).slice(0, 3).map(x => x[1]), `${w[0]}: ${w[1]}. ${w[2]}`)), r = R(1, 3), l = pick([[1, 2], [2, 3], [1, 3]]); exam('İngilizce denemesi', [...gr, ...vo, ...READING[r].q.map(q => ({ ...fromStatic(q, 'r-' + r), pass: READING[r].x })), ...l.flatMap(i => LISTENING[i].q.map(q => ({ ...fromStatic(q, 'l-' + i), audio: LISTENING[i].x })))].slice(0, 32), 2280, 'ing'); }],
  kisa: ['Kısa karma deneme', '15 soru · 15 dakika', () => exam('Kısa deneme', shuffle([...mixQs(MATH, 'm-', 7), ...mixQs(PHYS, 'p-', 8)]), 900, 'kisa')],
  yet: ['Yetenek turu', '7 modül · yaklaşık 25 dakika', () => { queue = { ids: DRILLS.map(d => d.id), res: [] }; const f = DRILLS.find(d => d.id === queue.ids.shift()); runDrill(f, mod(f.id).lv); }]
};
function exam(title, qs, secs, id) { quiz({ title, qs, secs, exam: true, key: 'mock', backTo: 'deneme', done: s => saveMock(title, s), again: () => MOCK[id][2](), verdict: s => s >= 0.85 ? 'Rahat geçer bir sonuç. Bu düzeyi korumak için haftada bir deneme yeter.' : s >= 0.7 ? 'Barajın üzerindesin, ama gerçek sınav gerginliği için %85’i hedefle.' : 'Bildirilen %70 barajının altındasın. Aşağıdaki yanlışların konularına dön.' }); }
function vMock() {
  screen(`<section class="band blue"><div class="wrap"><h1>Deneme sınavları</h1><p class="lead">Süre işler, çözümler en sonda açılır. Matematik ve fizikte yanında kâğıt kalem olsun, hesap makinesi olmasın.</p></div></section><section class="wrap"><div class="tiles m">${Object.entries(MOCK).map(([k, m]) => `<button data-k="${k}"><b>${m[0]}</b><span>${m[1]}</span></button>`).join('')}</div></section>
  <section class="wrap"><h2>Sonuçların</h2>${S.mocks.length ? `<div class="list">${S.mocks.slice(-15).reverse().map(m => `<div><span><b>${esc(m.t)}</b><small>${new Date(m.at).toLocaleDateString('tr-TR')}</small></span>${bar(m.sc / 100)}<span class="num">%${m.sc}</span></div>`).join('')}</div>` : '<p>Henüz deneme çözmedin. İlk kısa deneme başlangıç noktanı gösterir, düşük çıkması normaldir.</p>'}</section>`);
  $$('[data-k]').forEach(b => b.onclick = () => MOCK[b.dataset.k][2]());
}
function vWrong() {
  screen(`<section class="wrap">${back('bugun', 'Bugün')}<h1>Yanlışların</h1><p class="lead">${S.wrong.length ? `${S.wrong.length} soru bekliyor. Doğru çözdüğün listeden çıkar.` : 'Bekleyen yanlış yok.'}</p>${S.wrong.length ? '<button class="btn big" id="go">Çözmeye başla</button>' : ''}</section>`);
  const run = () => S.wrong.length ? quiz({ title: 'Yanlışlarım', qs: shuffle(S.wrong).slice(0, 15), key: 'w', backTo: 'yanlislar', again: run }) : vWrong(); if ($('#go')) $('#go').onclick = run;
}

/* ---------- Yedek ve taşıma ---------- */
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }
const standalone = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const installHint = () => window.claude || standalone() ? '' : '<section class="wrap"><div class="note"><b>Ana ekrana ekle:</b> Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun. Android’de Chrome menüsünden “Uygulamayı yükle”. Çalışmaya oradan başla; iPhone, Safari’deki kaydı ana ekrandaki uygulamaya aktarmaz.</div></section>';
function readBackup(t) { const m = /\{[\s\S]*\}/.exec(t), j = m && JSON.parse(m[0]); if (!j || j.v !== 1 || typeof j.mods !== 'object' || typeof j.days !== 'object') throw 0; return Object.assign(blank(), j); }
function vBackup() {
  screen(`<section class="wrap lesson">${back('bugun', 'Bugün')}<h1>Yedekle ya da taşı</h1><p class="lead">${window.claude ? 'İlerlemeni telefondaki uygulamaya taşımak için kodu kopyala, orada bu sayfaya yapıştır.' : 'İlerlemen yalnızca bu telefonda duruyor. Uygulamayı silersen o da silinir; ara sıra yedek al.'}</p>
  <h2>Yedek al</h2><div class="row"><button class="btn" id="bc">Yedek kodunu kopyala</button></div><label for="bo">Kopyalama çalışmazsa buradan seç</label><textarea id="bo" readonly rows="3">${esc(JSON.stringify(S))}</textarea>
  <h2>Yedekten yükle</h2><label for="bi">Yedek kodunu yapıştır</label><textarea id="bi" rows="4" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><div class="row"><button class="btn" id="bl">Yükle</button></div><p class="muted">Buradaki ilerleme silinmez, ikisi birleştirilir.</p><p id="bs" role="status"></p></section>`);
  $('#bc').onclick = async () => { const ok = await copyText(JSON.stringify(S)); $('#bs').textContent = ok ? 'Yedek kodu kopyalandı. Notlar uygulamasına yapıştırabilirsin.' : 'Kopyalanamadı, kutudaki metni elle seç.'; if (!ok) $('#bo').select(); };
  $('#bl').onclick = () => { try { S = merge(S, readBackup($('#bi').value)); delete today().plan; save(); $('#bo').value = JSON.stringify(S); $('#bi').value = ''; $('#bs').textContent = 'Yüklendi. İlerlemen birleştirildi.'; } catch (e) { $('#bs').textContent = 'Bu kod okunamadı. Kodun tamamını kopyaladığından emin ol.'; } };
}

/* ---------- Süreç ---------- */
const STEPS = [['Başvuru', 'careers.turkishairlines.com üzerinden, yalnızca ilan açıkken. e-Devlet belgeleri PDF yüklenir.', ''], ['Online İngilizce testi', 'Geçerli dil belgen yoksa. Yaklaşık 32 soru, 35–40 dakika, kamera açık.', 'ingilizce'], ['PACE', '9 modül, yaklaşık 5–6 saat. Toplam 2 hak; bilgi modülünden kalan yaklaşık 3, yetenekten kalan 6 ay bekliyor.', 'pace'], ['Yetkinlik değerlendirmesi', 'Grup çalışması ve birebir görüşme.', 'mulakat'], ['Kurul mülakatı', 'İK ve kaptan pilot, Türkçe ve İngilizce. Dil belgesi, evrak ve boy-kilo kontrolü.', 'mulakat'], ['Sağlık', 'İşyeri hekimi ve SHGM yetkili merkezden 1. sınıf sağlık muayenesi.', ''], ['Eğitim', 'Yaklaşık 2 yıl: entegre ATPL, tip eğitimi, hat eğitimi. Eğitim bedeli sonradan maaştan geri ödeniyor.', '']];
const SRC = [['Süreç iptali, 15 Nisan 2026 (FlightHaber)', 'https://www.flighthaber.com/turk-hava-yollari-take-off-cadet-pilot-alim-sureclerini-iptal-etti/'], ['Şubat 2026 ilan şartları (HavaPortal)', 'https://havaportal.com.tr/konu/thy-take-off-cadet-ilani-2-subat-2026.1889/'], ['PACE modüllerinin kuralları (HavaPortal)', 'https://havaportal.com.tr/blog/thy-pace-bilgi-ve-kurulum-2025/'], ['PACE aday deneyimi (HavaPortal)', 'https://havaportal.com.tr/konu/thy-pace-sinav-tecrubesi-rehber-2025.1564/'], ['DLR’den PACE’e geçiş (CadetPro)', 'https://cadetpro.com/blog/dlr-den-pace-e-thy-pilot-secme-sisteminde-ne-degisti'], ['Aşamalar ve haklar (CadetPro)', 'https://cadetpro.com/thy-pilot-alimi-take-off-cadet-rehberi'], ['PACE nedir (AFM, İngilizce)', 'https://afm.aero/turkish-technology-promotes-pace-pilot-assessment-platform-to-airlines-and-flight-academies-worldwide']];
function vProcess() {
  screen(`<section class="band blue"><div class="wrap"><h1>Süreç ve şartlar</h1><p class="lead">24 Aralık 2026 itibarıyla açık bir ilan bulunamadı. THY, küresel ve bölgesel belirsizlikleri gerekçe göstererek Take-Off Cadet sürecini 15 Nisan 2026’da iptal etti.</p><div class="row"><a class="btn sun" href="https://careers.turkishairlines.com" target="_blank" rel="noopener">THY kariyer sayfasını aç</a></div></div></section>
  <section class="wrap cols"><div><h2>DLR-1 değil, PACE</h2><p>THY psikometrik aşamada DLR-1’i bıraktı; Turkish Technology’nin geliştirdiği PACE’i kullanıyor. İnternetteki DLR-1 kaynaklarının çoğu bu yüzden eski. Mental aritmetik, bellek ve dikkat çalışmaları yine işe yarar ama görevlerin kuralları farklı.</p><p>DLR sınavını bugün de kullanan başka havayolları olabilir; başvuracağın ilanın sınav adını kontrol et.</p></div>
  <div><h2>Sana uyuyor mu?</h2><form id="el" class="el"><label>Doğum tarihi<input type="date" id="bd" value="${esc(S.set.bd || '')}"></label><label>Boy (cm)<input type="number" id="ht" inputmode="numeric" min="120" max="230" value="${esc(S.set.ht || '')}"></label><label>Kilo (kg)<input type="number" id="wt" inputmode="decimal" min="35" max="200" value="${esc(S.set.wt || '')}"></label><label>Lisans diploması<select id="dg"><option value="">Seç</option><option value="1" ${S.set.dg === '1' ? 'selected' : ''}>Var</option><option value="0" ${S.set.dg === '0' ? 'selected' : ''}>Yok / okuyorum</option></select></label></form><ul id="elr" class="chkl"></ul></div></section>
  <section class="wrap"><h2>Aşamalar</h2><ol class="route">${STEPS.map(s => `<li><b>${s[0]}</b><p>${s[1]}</p>${s[2] ? `<a href="#${s[2]}">Çalış</a>` : ''}</li>`).join('')}</ol><p class="note">Bir aşamadan iki kez olumsuz sonuç alan aday o sürece bir daha giremiyor (İngilizce testi hariç). Bu yüzden hazır olmadan girmek yerine hazır olup girmek önemli.</p></section>
  <section class="wrap cols"><div><h2>Diğer şartlar</h2><p class="muted">Şubat 2026 ilanından; yeni ilanda değişebilir.</p><ul><li>T.C. vatandaşlığı ya da mavi kart</li><li>Lisansı normal süreden en çok 2 yıl 1 ay geç bitirmiş olmak (hazırlık için 1 yıl daha)</li><li>Askerlik yapılmış ya da eğitim başında en az 2 yıl tecilli</li><li>Adli sicil ve arşiv kaydı olmaması</li><li>Daha önce PPL, CPL ya da ATPL eğitimi <b>almamış</b> olmak. İlan beklerken pilotluk kursuna yazılmadan önce bunu düşün.</li></ul></div><div><h2>Kaynaklar</h2><ul>${SRC.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul><p class="muted">Modül süreleri, soru sayıları ve %70 barajı THY’nin yayımladığı bilgiler değil, aday ve hazırlık sitelerinin aktarımıdır. Buradaki alıştırmalar bu tariflere göre yapıldı, gerçek sınav soruları değildir. Uygulamanın THY ile bağlantısı yoktur.</p></div></section>`);
  const chk = () => { ['bd', 'ht', 'wt', 'dg'].forEach(k => S.set[k] = $('#' + k).value); const o = [], { bd, ht, wt, dg } = S.set, h = +ht, w = +String(wt).replace(',', '.'); if (bd) { const ok = bd >= '1996-01-01' && bd <= '2005-12-31'; o.push([ok, ok ? 'Doğum tarihin son ilanın aralığında' : 'Son ilan 01.01.1996–31.12.2005 doğumluları alıyordu; aralık her ilanda kayıyor']); } if (h) o.push([h >= 160 && h <= 195, `Boy ${h} cm (160–195)`]); if (h && w) { const b = w / (h / 100) ** 2; o.push([b >= 20 && b <= 30, `Vücut kitle indeksi ${b.toFixed(1).replace('.', ',')} (20–30)`]); } if (dg) o.push([dg === '1', dg === '1' ? 'Lisans şartı tamam' : 'Başvuruda lisans mezuniyeti isteniyor']); $('#elr').innerHTML = o.map(x => `<li class="${x[0] ? 'ok' : 'no'}">${esc(x[1])}</li>`).join('') || '<li>Bilgilerini gir, son ilanla karşılaştıralım.</li>'; };
  chk(); $('#el').oninput = () => { chk(); S.set.at = Date.now(); save(); }; $('#el').onsubmit = e => e.preventDefault();
}

/* ---------- Yönlendirme ---------- */
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'bugun', p = h.slice(0, 2), id = h.slice(2); if (p !== 'd-' && h !== 'deneme') queue = null; if (h === 'deneme') queue = null;
  const tab = p === 'd-' || p === 'm-' || p === 'p-' || h.startsWith('pace') ? 'pace' : p === 'g-' || ['kelime', 'okuma', 'dinleme', 'konusma', 'seviye'].includes(h) ? 'ingilizce' : h === 'yanlislar' || h === 'yedek' ? 'bugun' : h;
  $$('nav a').forEach(a => { const on = a.hash === '#' + tab; if (on) { a.setAttribute('aria-current', 'page'); const n = a.parentNode; n.scrollLeft = a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2; } else a.removeAttribute('aria-current'); });
  if (h !== 'pace' && h.startsWith('pace-')) return vPace(h.slice(5));
  if (p === 'd-') return vDrill(id); if (p === 'm-' || p === 'p-') return vTopic(p, id); if (p === 'g-') return vGram(id);
  ({ bugun: vToday, pace: vPace, ingilizce: vEng, seviye: vLevel, kelime: vVocab, okuma: () => vTexts(false), dinleme: () => vTexts(true), konusma: vSpeak, mulakat: vInterview, deneme: vMock, surec: vProcess, yanlislar: vWrong, yedek: vBackup }[h] || vToday)();
}
addEventListener('hashchange', route); route();
if (window.claude && claude.use) { initSync(); claude.use('tts').then(t => { ttsCap = t; }).catch(() => {}); claude.use('sample').then(s => { samp = s; }).catch(() => {}); claude.use('dictation').then(d => { dict = d; }).catch(() => {}); }
