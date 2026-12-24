// Sınav görevleri: rehber, kısa yanıt, boşluk doldurma, cümle kurma, tekrar ve yazma ekranları
const textQs = (listen, f, n) => { const A = listen ? LISTENING : READING; return shuffle(A.map((r, i) => i).filter(i => f(A[i]))).slice(0, n).flatMap(i => A[i].q.map(q => ({ ...fromStatic(q, (listen ? 'l-' : 'r-') + i, listen ? 'Dinleme' : 'Okuma'), [listen ? 'audio' : 'pass']: A[i].x }))); };
const replyQs = n => shuffle(REPLIES).slice(0, n).map(([x, o, ex]) => ({ ...fromStatic(['Choose the best response.', o, `“${x}” ${ex}`], 'x-yanit', 'Kısa yanıt'), audio: x }));

/* ---------- Sınav rehberi ---------- */
const EXAMS = [
['THY online İngilizce testi', 'Geçerli belgen yoksa ilk eleme budur. Aşağıdaki bilgiler aday ve hazırlık sitelerinden; THY resmî biçimi ve barajı yayımlamıyor.', [['Dil bilgisi', 'yaklaşık 8 soru', '#ingilizce', 'Dersler'], ['Kelime', 'yaklaşık 8 soru', '#kelime', 'Kartlar'], ['Okuma', 'yaklaşık 8 soru', '#okuma', 'Metinler'], ['Dinleme', 'yaklaşık 8 soru', '#dinleme', 'Kayıtlar'], ['Tam test', '32 soru, 35–40 dakika, kamera açık', '#deneme', 'THY tarzı deneme']], 'Çoktan seçmeli; yazma ve konuşma yok. Belge yerine geçmez, bu yüzden sonunda yine TOEFL, IELTS ya da PTE gerekir.'],
['TOEFL iBT', 'Sınav 21 Ocak 2026’da baştan yenilendi. Daha eski kitap ve videolardaki yazma ve konuşma görevleri artık sorulmuyor.', [['Okuma: kelime tamamlama', '30 madde', '#tamamla', 'Kelime tamamlama'], ['Okuma: günlük ve akademik metin', 'yaklaşık 20 soru', '#okuma', 'TOEFL tarzı metinler'], ['Dinleme: yanıt seçme', '15–19 soru', '#yanitla', 'Kısa yanıtlar'], ['Dinleme: konuşma, duyuru, ders', 'yaklaşık 30 soru, kayıt bir kez', '#dinleme', 'Kayıtlar'], ['Yazma: cümle kurma', '10 madde', '#cumle', 'Cümle kurma'], ['Yazma: e-posta ve akademik tartışma', 'yaklaşık 7 ve 10 dakika', '#yazma', 'Yazma'], ['Konuşma: dinle ve tekrarla', '7 cümle', '#tekrar', 'Dinle ve tekrarla'], ['Konuşma: röportaj', '4 soru', '#konusma', 'Konuşma']], 'Toplam yaklaşık 90 dakika. Okuma ve dinleme, başarına göre kolaylaşır ya da zorlaşır; ilk bölümde acele etme. Puan 1–6 arası: 4 yaklaşık B2, 5 yaklaşık C1, 6 yaklaşık C2.'],
['IELTS Academic', 'Dört beceri ayrı ayrı 0–9 arası puanlanır, genel puan dördünün ortalamasıdır. 2026 ortasından itibaren bilgisayarda yapılıyor.', [['Dinleme', '40 soru, yaklaşık 30 dakika, kayıt bir kez', '#notlar', 'Not tamamlama'], ['Okuma', '40 soru, 60 dakika, 3 uzun metin', '#okuma', 'IELTS tarzı metinler'], ['Yazma 1: veri anlatma', 'en az 150 kelime, 20 dakika', '#yazma', 'Yazma'], ['Yazma 2: deneme', 'en az 250 kelime, 40 dakika, iki kat ağırlık', '#yazma', 'Yazma'], ['Konuşma', '11–14 dakika, karşında bir insan', '#konusma', 'Konuşma']], 'Okuma ve dinlemede yaklaşık 23 doğru 6, 30 doğru 7, 35 doğru 8 eder. Yanlış doğruyu götürmez; boş bırakma.']];
function vExams() {
  screen(`<section class="wrap">${back('ingilizce', 'İngilizce')}<h1>Sınav rehberi</h1><p class="lead">Üç sınav da aynı İngilizceyi ölçer, yalnızca görevler değişir. B2’ye kadar genel çalış. Sonra bir belge sınavı seç ve son 6–8 haftayı onun görevlerine ayır; THY için TOEFL ve IELTS’in ikisi birden gerekmiyor.</p></section>
  ${EXAMS.map(([t, l, rows, n]) => `<section class="wrap"><h2>${t}</h2><p>${l}</p><table><thead><tr><th>Bölüm</th><th>Gerçek sınavda</th><th>Burada çalış</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><a href="${r[2]}">${r[3]}</a></td></tr>`).join('')}</tbody></table><p>${n}</p></section>`).join('')}
  <section class="wrap cols"><div><h2>En yüksek puan için</h2><ul><li>Yazma ve konuşmayı kendi kendine puanlamak zordur. Haftada bir metnini Claude’a ya da bir öğretmene değerlendirt.</li><li>Sınava bir ay kala resmî deneme çöz. Buradaki sorular alıştırmadır, resmî soru değildir.</li><li>IELTS harita ve şema soruları burada yok; onları resmî denemeden çalış.</li></ul></div><div><h2>Kaynaklar</h2><ul><li><a href="https://www.ets.org/toefl/ibt/about/content/" target="_blank" rel="noopener">TOEFL iBT içeriği (ETS)</a></li><li><a href="https://www.cambridgeenglish.org/exams-and-tests/ielts/test-format/" target="_blank" rel="noopener">IELTS biçimi (Cambridge)</a></li><li><a href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" target="_blank" rel="noopener">IELTS puanlama (ielts.org)</a></li><li><a href="https://cadetpro.com/thy-pilot-alimi-take-off-cadet-rehberi" target="_blank" rel="noopener">THY testi (CadetPro, resmî değil)</a></li></ul><p class="muted">24 Aralık 2026’da kontrol edildi.</p></div></section>`);
}

/* ---------- Kısa yanıtlar ---------- */
function vReplies() {
  screen(`<section class="wrap lesson">${back('ingilizce', 'İngilizce')}<h1>Kısa yanıtlar</h1><p class="lead">Tek bir cümle duyarsın, ona verilecek en doğal yanıtı seçersin. Tuzak genelde duyduğun kelimeyi yineleyen seçenektir.</p><button class="btn big" id="go">10 soru çöz</button><p class="muted">Ustalık %${pct(mastery('x-yanit'))}</p></section>`);
  const run = () => quiz({ title: 'Kısa yanıtlar', qs: replyQs(10), key: 'l', backTo: 'yanitla', again: run }); $('#go').onclick = run;
}

/* ---------- Boşluk doldurma: not tamamlama ve kelime tamamlama ---------- */
const NOT = { A: () => NOTES, pre: 'n-', h: 'notlar', key: 'l', t: 'Not tamamlama', l: 'Önce boşluklara bak, ne tür bilgi geleceğini tahmin et: ad, sayı, yer. Kayıt bir kez çalınır. IELTS’te yazım yanlışı puan kaybettirir.' };
const TAM = { A: () => CTEST, pre: 'c-', h: 'tamamla', key: 'r', t: 'Kelime tamamlama', l: 'Kelimelerin ilk harfleri verilir, gerisini sen yazarsın. Önce metnin tamamını oku; dil bilgisi ve anlam birlikte ipucu verir. Bir metne yaklaşık 3 dakika ayır.' };
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/^(£|\$)|[.,;:!?]+$/g, '').replace(/\s+/g, ' ').trim();
function vGaps(K) {
  const A = K.A();
  screen(`<section class="wrap">${back('ingilizce', 'İngilizce')}<h1>${K.t}</h1><p class="lead">${K.l}</p><div class="list">${A.map((r, i) => `<button data-i="${i}"><span><b lang="en">${esc(r.t)}</b><small>${r.lv}</small></span>${bar(mastery(K.pre + i), r.t)}<span class="num">%${pct(mastery(K.pre + i))}</span></button>`).join('')}</div></section>`);
  $$('.list button').forEach(b => b.onclick = () => gapRun(K, +b.dataset.i));
}
function gapRun(K, i) {
  const r = K.A()[i], audio = K === NOT ? r.x : '', src = audio ? r.n : r.x, keys = []; startClock();
  const body = src.split(/\[([^\]]+)\]/).map((t, j) => { if (j % 2 === 0) return audio ? esc(t) : esc(t).replace(/(\S+)$/, '<span class="gw">$1'); keys.push(t.split('|')); return `<input class="gap" style="width:${audio ? 11 : t.length + 3}ch" aria-label="Boşluk ${keys.length}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">${audio ? '' : '</span>'}`; }).join('');
  screen(`<section class="wrap quiz"><div class="qtop"><h1 class="h3" lang="en">${esc(r.t)}</h1><button class="ghost" id="quit">Bırak</button></div>${audio ? '<button class="btn" id="play">Kaydı başlat</button><p id="cap" class="muted">Hazır olunca başlat. Dinlerken yaz.</p>' : ''}<div class="gaps ${audio ? 'form' : ''}" lang="en">${body}</div><div class="row" id="ctl"><button class="btn" id="chk">Kontrol et</button></div><div id="res" role="status"></div></section>`); busy = true;
  const inp = $$('.gap'); $('#quit').onclick = () => { screen(''); vGaps(K); };
  inp.forEach((e, j) => e.onkeydown = v => { if (v.key === 'Enter') { v.preventDefault(); (inp[j + 1] || $('#chk')).focus(); } });
  if (audio) $('#play').onclick = async () => { const b = $('#play'), c = $('#cap'); b.disabled = true; c.textContent = 'Çalıyor…'; inp[0].focus({ preventScroll: true }); const ok = await play(audio, 0.92); if (ok === null || !c.isConnected) return; c.textContent = ok ? 'Kayıt bitti. Yazımını gözden geçir.' : 'Bu cihazda ses çalınamadı, metni oku: ' + audio; };
  $('#chk').onclick = () => {
    const empty = inp.filter(e => !e.value.trim()).length, c = $('#chk'); if (empty && !c.dataset.sure) { c.dataset.sure = 1; c.textContent = `${empty} boşluk kaldı, yine de kontrol et`; return; }
    hush(); let n = 0; inp.forEach((e, j) => { const v = norm(e.value), ok = keys[j].some(k => norm(k) === v); if (ok) n++; mark(K.pre + i, ok); e.disabled = true; e.classList.add(ok ? 'ok' : 'no'); e.setAttribute('aria-label', `Boşluk ${j + 1}: ${ok ? 'doğru' : 'yanlış, doğrusu ' + keys[j][0]}`); if (!ok) e.insertAdjacentHTML('afterend', `<b class="fix">${esc(keys[j][0])}</b>`); });
    finish(K.key); busy = false; if (audio) $('#play').disabled = false, $('#play').textContent = 'Yeniden dinle';
    $('#res').innerHTML = `<h2>${n} / ${inp.length} doğru</h2>${audio ? `<details class="tx"><summary>Kaydın metni</summary><p lang="en">${esc(r.x)}</p></details>` : ''}`;
    $('#ctl').innerHTML = '<button class="btn" id="ag">Tekrar</button><button class="btn ghost" id="ls">Listeye dön</button>'; $('#ag').onclick = () => gapRun(K, i); $('#ls').onclick = () => vGaps(K);
  };
}

/* ---------- Cümle kurma ---------- */
function vBuild() {
  screen(`<section class="wrap lesson">${back('ingilizce', 'İngilizce')}<h1>Cümle kurma</h1><p class="lead">Parçalara sırayla dokunup anlamlı bir yanıt kur. TOEFL’da 10 cümle için yaklaşık 7 dakikan var. En sık konu dolaylı sorulardır: where it is, whether I can…</p><button class="btn big" id="go">10 cümle kur</button><p class="muted">Ustalık %${pct(mastery('x-cumle'))}</p></section>`);
  $('#go').onclick = () => {
    const qs = shuffle(BUILD).slice(0, 10); let i = 0, right = 0; startClock();
    const draw = () => {
      const [ask, src, end, ex] = qs[i], ok = src.split('|'), pool = shuffle(ok.map((t, k) => ({ t, k }))), put = []; let done = false;
      if (pool.map(x => x.t).join() === ok.join()) pool.reverse();
      screen(`<section class="wrap quiz"><div class="qtop"><h1 class="h3">Cümle kurma</h1><button class="ghost" id="quit">Bırak</button></div><p class="muted">Cümle ${i + 1} / ${qs.length}</p><p class="q" lang="en">${esc(ask)}</p><div class="bline" id="line" lang="en" aria-label="Kurduğun cümle"></div><div class="chips" id="pool" lang="en"></div><div id="res" role="status"></div><div class="row"><button class="btn" id="ok" disabled>Kontrol et</button></div></section>`); busy = true;
      const chip = x => `<button class="chip" data-k="${x.k}">${esc(x.t)}</button>`;
      const paint = () => { $('#line').innerHTML = put.map(chip).join('') + `<span>${put.length ? end : ''}</span>`; $('#pool').innerHTML = pool.filter(x => !put.includes(x)).map(chip).join(''); $('#ok').disabled = put.length < pool.length;
        $$('#pool .chip').forEach(b => b.onclick = () => { put.push(pool.find(x => x.k === +b.dataset.k)); paint(); }); $$('#line .chip').forEach(b => b.onclick = () => { if (done) return; put.splice(put.findIndex(x => x.k === +b.dataset.k), 1); paint(); }); };
      paint(); $('#quit').onclick = () => { screen(''); vBuild(); };
      $('#ok').onclick = () => {
        if (done) { if (++i < qs.length) draw(); else { finish('yz'); screen(`<section class="wrap"><h1>${right} / ${qs.length} doğru</h1>${bar(right / qs.length)}<p class="lead">${right >= 8 ? 'Söz dizimin sağlam. Sırada hız var.' : 'Yanlışların çoğu dolaylı sorudaysa “İsim cümlecikleri” dersine bak.'}</p><div class="row"><button class="btn" id="ag">Yeni tur</button><a class="btn ghost" href="#g-ncl">İsim cümlecikleri dersi</a><a class="btn ghost" href="#ingilizce">Bitir</a></div></section>`); $('#ag').onclick = vBuild; } return; }
        done = true; const full = ok.join(' ') + end, good = put.map(x => x.t).join(' ') === ok.join(' '); if (good) right++; mark('x-cumle', good); save();
        $('#res').innerHTML = `<div class="why ${good ? 'ok' : 'no'}"><b>${good ? 'Doğru.' : 'Yanlış.'}</b> <span lang="en">${esc(full)}</span><br>${esc(ex)}</div>`; $('#ok').textContent = i < qs.length - 1 ? 'Sonraki' : 'Sonucu gör'; $('#ok').focus();
      };
    }; draw();
  };
}

/* ---------- Ses kaydı: yalnızca o an dinlemek için, hiçbir yere kaydedilmez ---------- */
const canRec = () => !window.claude && !!window.MediaRecorder && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
const recBox = () => canRec() ? '<div class="rec"><button class="btn ghost" id="rec">Sesimi kaydet</button><span id="recs" class="muted" role="status">Kayıt telefonunda kalır, sayfadan çıkınca silinir.</span><audio id="recp" controls hidden></audio></div>' : '';
function wireRec() {
  const b = $('#rec'); if (!b) return; let mr = null, st = null, url = '', gone = false, wait = false; const prev = cleanup;
  const free = () => { if (st) st.getTracks().forEach(t => t.stop()); st = null; };
  cleanup = () => { gone = true; if (prev) prev(); if (mr && mr.state === 'recording') mr.stop(); free(); if (url) URL.revokeObjectURL(url); };
  b.onclick = async () => {
    if (wait) return; if (mr && mr.state === 'recording') return mr.stop(); wait = true; hush();
    try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { wait = false; $('#recs') && ($('#recs').textContent = 'Mikrofona izin verilmedi. Kaydetmeden de sesli çalışabilirsin.'); return; }
    wait = false; if (gone) return free(); const parts = [];
    try { mr = new MediaRecorder(st); mr.ondataavailable = e => parts.push(e.data); mr.onstop = () => { free(); if (gone) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(parts, { type: mr.mimeType })); const p = $('#recp'); p.src = url; p.hidden = false; b.textContent = 'Yeniden kaydet'; $('#recs').textContent = 'Kaydını dinle; duraklamalarına ve kelime sonlarına dikkat et.'; }; mr.start(); b.textContent = 'Kaydı durdur'; $('#recs').textContent = 'Kaydediliyor…'; } catch (e) { free(); $('#recs').textContent = 'Bu cihazda kayıt yapılamıyor.'; }
  };
}

/* ---------- Dinle ve tekrarla ---------- */
function vRepeat() {
  screen(`<section class="wrap">${back('ingilizce', 'İngilizce')}<h1>Dinle ve tekrarla</h1><p class="lead">Cümleyi bir kez dinle ve hemen, aynı tonlamayla yinele. Sonra metni açıp kendini dürüstçe puanla. Cümleler giderek uzar.</p><div class="list">${REPEAT.map((r, i) => `<button data-i="${i}"><span><b lang="en">${esc(r.t)}</b><small>7 cümle</small></span>${bar(mastery('t-' + i), r.t)}<span class="num">%${pct(mastery('t-' + i))}</span></button>`).join('')}</div></section>`);
  $$('.list button').forEach(b => b.onclick = () => { const k = +b.dataset.i, A = REPEAT[k].s; let i = 0, sum = 0; startClock();
    const draw = () => {
      screen(`<section class="wrap quiz"><div class="qtop"><h1 class="h3" lang="en">${esc(REPEAT[k].t)}</h1><button class="ghost" id="quit">Bırak</button></div><p class="muted">Cümle ${i + 1} / ${A.length}</p><div class="row"><button class="btn big" id="play">Cümleyi dinle</button></div>${recBox()}<p id="cap" class="muted"></p><div class="card" id="txt" hidden><p class="word s" lang="en">${esc(A[i])}</p><p>Ne kadarını doğru söyledin?</p></div><div class="row" id="ctl"><button class="btn ghost" id="sh">Söyledim, metni göster</button></div></section>`); busy = true; wireRec();
      $('#quit').onclick = vRepeat; $('#play').onclick = async () => { const c = $('#cap'); c.textContent = 'Çalıyor…'; const ok = await play(A[i], 0.95); if (ok === null || !c.isConnected) return; c.textContent = ok ? 'Şimdi sen söyle.' : 'Bu cihazda ses çalınamadı; metni açıp sesli oku.'; };
      $('#sh').onclick = () => { $('#txt').hidden = false; $('#ctl').innerHTML = '<button class="btn" data-v="1">Tamamını</button><button class="btn ghost" data-v="0.5">Birkaç kelime eksik</button><button class="btn red" data-v="0">Kaçırdım</button>'; $$('#ctl button').forEach(x => x.onclick = () => { const v = +x.dataset.v; sum += v; mark('t-' + k, v === 1); save(); if (++i < A.length) draw(); else { finish('s'); screen(`<section class="wrap"><h1>7 cümleden ${String(sum).replace('.', ',')} puan</h1>${bar(sum / A.length)}<p class="lead">Kaçırdığın cümleleri yarın yeniden dene. Uzun cümlede kelimeleri değil, anlam gruplarını aklında tut.</p><div class="row"><button class="btn" id="ag">Başka set</button><a class="btn ghost" href="#ingilizce">Bitir</a></div></section>`); $('#ag').onclick = vRepeat; } }); };
    }; draw(); });
}

/* ---------- Yazma ---------- */
function vWrite() {
  screen(`<section class="wrap">${back('ingilizce', 'İngilizce')}<h1>Yazma</h1><p class="lead">Önce rehberi oku, süreyi başlat ve yaz. Bitince metnini Claude’a değerlendirt, sonra örnek yanıtla karşılaştır. Aynı metni ertesi gün düzelterek yeniden yazmak, yeni metin yazmak kadar geliştirir.</p></section>
  ${Object.entries(WKIND).map(([k, w]) => `<section class="wrap"><h2>${w.t}</h2><p class="muted">${w.m} dakika · en az ${w.min} kelime · hedef ${w.to}</p><details class="tx"><summary>Nasıl yazılır?</summary><div class="les">${w.l}</div></details><div class="list iv">${WRITING.map((x, i) => x.k === k ? `<button data-i="${i}"><span><b class="cut" lang="en">${esc(x.p.replace(/^Professor: /, '').split('\n')[0])}</b>${x.m ? '<small>Örnek yanıt var</small>' : ''}</span><span class="num">${wroteIt(i) ? 'Yazdın' : ''}</span></button>` : '').join('')}</div></section>`).join('')}`);
  $$('.list button').forEach(b => b.onclick = () => vWriteTask(+b.dataset.i));
}
function vWriteTask(i) {
  const x = WRITING[i], w = WKIND[x.k], id = 'wr' + i, tb = x.d ? `<table><caption>${esc(x.d.cap)}</caption><thead><tr>${x.d.rows[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${x.d.rows.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
  screen(`<section class="wrap lesson"><button class="back" id="bk">‹ Bütün görevler</button><h1>${w.t}</h1><div class="passage full" lang="en">${esc(x.p)}</div>${tb ? `<div class="tw" lang="en">${tb}</div>` : ''}<div class="row"><button class="btn" id="tm">${w.m} dakikayı başlat</button><span class="num" id="left"></span></div><details class="tx"><summary>Nasıl yazılır?</summary><div class="les">${w.l}</div></details>${answerBox(id, 'en')}<p id="wc" class="muted"></p><h2>Göndermeden önce</h2>${w.c.map(c => `<label class="chk"><input type="checkbox"> ${esc(c)}</label>`).join('')}${x.m ? `<details class="tx"><summary>Örnek yanıtı gör (önce kendin yaz)</summary><p lang="en" class="pre">${esc(x.m)}</p><p class="muted">Uygulama için yazılmış güçlü bir örnektir, resmî puanı yoktur.</p></details>` : ''}</section>`);
  $('#bk').onclick = vWrite; $('#fin').textContent = 'Bitirdim'; busy = true;
  const data = x.d ? '\nData:\n' + x.d.cap + '\n' + x.d.rows.map(r => r.join(' | ')).join('\n') : '', ielts = x.k[0] === 't';
  wireAnswer(id, 'yz', a => `You are ${ielts ? 'an experienced IELTS Academic writing examiner' : 'an experienced TOEFL iBT writing rater (2026 format)'} coaching a Turkish learner who is aiming for a top score. Task (${w.min}+ words, ${w.m} minutes):\n"""${x.p}${data}"""\nTheir answer (${wordCount(a)} words):\n"""${a}"""\nBe strict and honest; do not inflate the score. Reply in Turkish, plain text without markdown, max 350 words: 1) ${ielts ? `an approximate band (0-9) for each criterion: ${x.k === 't1' ? 'task achievement' : 'task response'}, coherence and cohesion, lexical resource, grammatical range and accuracy` : 'an approximate score from 0 to 5 with the reason, covering task completion, development, organisation and language'}, 2) the five most important mistakes, each quoted with its English correction and a short reason, 3) the single change that would raise the score most, 4) one paragraph of their text rewritten in better English, keeping their ideas.`);
  const ta = $('#ans'), cnt = () => { const n = wordCount(ta.value); $('#wc').textContent = `${n} kelime. ${n < w.min ? `En az ${w.min} gerekiyor.` : 'Kelime sınırı tamam.'}`; }; ta.addEventListener('input', cnt); cnt(); ta.spellcheck = false; ta.setAttribute('lang', 'en');
  $('#tm').onclick = () => { const end = Date.now() + w.m * 60000, b = $('#tm'), l = $('#left'); b.disabled = true; ta.focus(); const tick = () => { if (!l.isConnected) return clearInterval(t); const s = Math.max(0, Math.round((end - Date.now()) / 1000)); l.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (!s) { clearInterval(t); l.textContent = 'Süre doldu'; b.disabled = false; } }; const t = setInterval(tick, 500); tick(); };
}
