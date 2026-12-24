// İngilizce içeriği. Sorularda doğru cevap her zaman ilk seçenektir; ekranda karıştırılır.
// Soru biçimi: [soru, [doğru, yanlış, yanlış, yanlış], açıklama]
const GRAMMAR = [
{id:'be',lv:'A1',t:'am / is / are',l:`<p>“Olmak” fiili. İsim, sıfat ya da yer söylerken kullanılır; Türkçedeki “-im, -sin, -dir” ekinin karşılığıdır.</p><ul><li>I <b>am</b> · he / she / it <b>is</b> · you / we / they <b>are</b></li><li>Olumsuz: is <b>not</b> (isn't). Soru: <b>Is</b> he a pilot?</li></ul><p class="ex">The runway <b>is</b> wet. — Pist ıslak.</p>`,q:[
['The captain ___ in the cockpit.',['is','are','am','be'],'“The captain” tekildir (he/she), bu yüzden “is”.'],
['My parents ___ teachers.',['are','is','am','be'],'“My parents” çoğuldur: are.'],
['___ you ready for the test?',['Are','Is','Am','Do'],'“Ready” sıfattır, fiil yok; soru “Are you” ile kurulur.'],
['I ___ not tired today.',['am','is','are','do'],'I ile her zaman “am”.'],
['The passengers ___ on board now.',['are','is','am','has'],'Çoğul özne: are.'],
['It ___ very cold in Erzurum in winter.',['is','are','has','does'],'“It” ile “is”.']]},
{id:'pres',lv:'A1',t:'Geniş zaman (Present Simple)',l:`<p>Alışkanlıklar, tarifeler ve her zaman doğru olan bilgiler için.</p><ul><li>he / she / it ile fiile <b>-s</b> gelir: She <b>works</b>.</li><li>Olumsuz: <b>don't / doesn't</b> + yalın fiil. Soru: <b>Do / Does</b> + özne + yalın fiil.</li></ul><p class="ex">The flight <b>leaves</b> at nine every day. — Uçuş her gün dokuzda kalkar.</p>`,q:[
['She ___ from Istanbul to Ankara every week.',['flies','fly','flying','is fly'],'She ile fiil -s alır; fly → flies.'],
['___ he speak English?',['Does','Do','Is','Has'],'He ile yardımcı fiil “does”.'],
['Water ___ at 100 degrees Celsius at sea level.',['boils','boil','is boil','boiling'],'Genel gerçek: geniş zaman, it → -s.'],
["They ___ work on Sundays.",["don't","doesn't","aren't","isn't"],'They ile “don’t”.'],
['How often ___ you study physics?',['do','does','are','have'],'You ile “do”.'],
["The bus ___ stop here.",["doesn't","don't","isn't","aren't"],'The bus = it, bu yüzden “doesn’t”.']]},
{id:'cont',lv:'A2',t:'Şimdiki zaman (Present Continuous)',l:`<p>Şu anda olan ya da kesinleşmiş yakın planlar için: <b>am/is/are + fiil-ing</b>.</p><ul><li><i>now, at the moment, right now</i> bu zamanı işaret eder.</li><li>know, like, want, need, believe gibi durum fiilleri genelde -ing almaz.</li></ul><p class="ex">We <b>are flying</b> over Ankara now. — Şu an Ankara'nın üzerinden uçuyoruz.</p>`,q:[
['Please be quiet. The controller ___.',['is speaking','speaks','speak','are speaking'],'Şu anda oluyor: is + speaking.'],
['I ___ the answer.',['know','am knowing','knowing','am know'],'“Know” durum fiilidir, -ing almaz.'],
['We ___ our instructor tomorrow at ten.',['are meeting','meets','meeting','is meeting'],'Kesinleşmiş plan: are meeting.'],
['Look! The plane ___.',['is landing','lands','land','landing'],'“Look!” şu ana işaret eder.'],
['He usually ___ the bus, but today he is driving.',['takes','is taking','take','taking'],'“Usually” alışkanlık: geniş zaman.'],
['What ___ you ___ right now?',['are / doing','do / do','are / do','is / doing'],'Right now: are you doing.']]},
{id:'past',lv:'A2',t:'Geçmiş zaman (Past Simple)',l:`<p>Bitmiş, zamanı belli olaylar için: <b>fiilin 2. hali</b>.</p><ul><li>Olumsuz ve soruda <b>did / didn't</b> + <u>yalın</u> fiil.</li><li>Düzensizler: go–went, fly–flew, take–took, see–saw, leave–left.</li></ul><p class="ex">The aircraft <b>took off</b> at 08:40. — Uçak 08.40'ta kalktı.</p>`,q:[
['We ___ to Izmir last summer.',['flew','fly','flown','flied'],'fly – flew – flown; geçmiş zaman “flew”.'],
['Did you ___ the safety briefing?',['see','saw','seen','seeing'],'Did’den sonra yalın fiil.'],
["He ___ pass the first exam.",["didn't","doesn't","wasn't","hasn't"],'Did not + yalın fiil (pass).'],
['The weather ___ terrible yesterday.',['was','were','did','is'],'It → was.'],
['When ___ the flight leave?',['did','was','does it','has'],'Geçmiş soru: did + özne + yalın fiil.'],
['They ___ the engine two hours ago.',['checked','check','have checked','are checking'],'“Ago” geçmiş zaman ister.']]},
{id:'art',lv:'A2',t:'a / an / the ve miktar',l:`<p>İlk kez söz edilen tekil sayılabilir isim <b>a/an</b> alır; ikimizin de bildiği şey <b>the</b> alır.</p><ul><li><b>much / a little</b>: sayılamayan (fuel, time, information). <b>many / a few</b>: sayılabilen (flights, seats).</li><li>information, advice, equipment, luggage sayılamaz: çoğul -s almaz.</li></ul><p class="ex">We don't have <b>much fuel</b>. — Çok yakıtımız yok.</p>`,q:[
['There is ___ aircraft on the runway.',['an','a','some','many'],'Ünlü sesle başlıyor: an aircraft.'],
['How ___ luggage do you have?',['much','many','few','a lot'],'Luggage sayılamaz: much.'],
['Could you give me some ___?',['information','informations','an information','informationes'],'Information çoğul eki almaz.'],
['Only ___ passengers were injured.',['a few','a little','much','little'],'Passengers sayılabilir: a few.'],
['I bought a headset. ___ headset was expensive.',['The','A','An','Some'],'İkinci kez söz ediliyor: the.'],
['We have very ___ time before departure.',['little','few','many','a few'],'Time sayılamaz: little.']]},
{id:'comp',lv:'A2',t:'Karşılaştırma',l:`<p>Kısa sıfat: <b>-er than / the -est</b>. Uzun sıfat: <b>more … than / the most …</b></p><ul><li>good–better–best, bad–worse–worst, far–further–furthest</li><li>Eşitlik: <b>as … as</b></li></ul><p class="ex">A jet is <b>faster than</b> a propeller aircraft. — Jet, pervaneliden hızlıdır.</p>`,q:[
['This runway is ___ than the other one.',['longer','more long','longest','the longer'],'Kısa sıfat: long → longer.'],
['It was the ___ landing of my life.',['worst','worse','baddest','most bad'],'bad – worse – worst; “the” en üstünlük.'],
['Physics is ___ than I expected.',['more difficult','difficulter','most difficult','the more difficult'],'Uzun sıfat: more difficult.'],
['She is as ___ as her brother.',['tall','taller','tallest','more tall'],'as … as arasında yalın sıfat.'],
['Today the visibility is ___ than yesterday.',['better','gooder','best','more good'],'good → better.'],
['Istanbul is ___ city in Türkiye.',['the biggest','bigger','the bigger','biggest than'],'En üstünlük: the biggest.']]},
{id:'fut',lv:'A2',t:'Gelecek: will / going to',l:`<p><b>going to</b>: önceden verilmiş karar ya da kanıta dayalı tahmin. <b>will</b>: o anda verilen karar, söz, genel tahmin.</p><ul><li>when, before, after, as soon as’ten sonra <b>will gelmez</b>: When I <b>land</b>, I will call you.</li></ul><p class="ex">Look at those clouds. It <b>is going to</b> rain. — Şu bulutlara bak, yağacak.</p>`,q:[
['The phone is ringing. — I ___ get it.',["'ll",'am going to','going to','am'],'O anda verilen karar: will.'],
['I will call you when I ___.',['arrive','will arrive','arrived','am going to arrive'],'When’den sonra gelecek için geniş zaman.'],
['She has bought the books. She ___ study medicine.',['is going to','will to','goes to','going to'],'Önceden verilmiş karar: be going to.'],
['Look at that car! It ___ crash!',['is going to','will be','goes to','crashes'],'Gözle görülen kanıt: going to.'],
['As soon as the rain ___, we will depart.',['stops','will stop','stopped','is going to stop'],'As soon as + geniş zaman.'],
['Do you think humans ___ live on Mars?',['will','are','going to','shall to'],'Genel tahmin: will.']]},
{id:'modal',lv:'B1',t:'Kipler: must, should, can, may',l:`<p>Kiplerden sonra <b>yalın fiil</b> gelir.</p><ul><li><b>must / have to</b>: zorunluluk. <b>mustn't</b>: yasak. <b>don't have to</b>: gerek yok (yasak değil!).</li><li><b>should</b>: tavsiye. <b>may / might</b>: olasılık. <b>must be</b>: güçlü çıkarım. <b>can't be</b>: imkânsız çıkarım.</li></ul><p class="ex">You <b>mustn't</b> smoke on board. — Uçakta sigara içmek yasak.</p>`,q:[
["You ___ bring food; lunch is provided.",["don't have to","mustn't","can't","shouldn't to"],'Gerek yok anlamı: don’t have to.'],
['Passengers ___ open the doors during flight. It is forbidden.',["mustn't","don't have to","needn't","might not"],'Yasak: mustn’t.'],
['He has been awake for 20 hours. He ___ be exhausted.',['must','can','should to',"can't"],'Güçlü çıkarım: must be.'],
['You look ill. You ___ see a doctor.',['should','should to','may to','ought'],'Tavsiye: should + yalın fiil.'],
["That ___ be the captain; he is in Paris today.",["can't","mustn't","don't have to","shouldn't to"],'İmkânsız çıkarım: can’t be.'],
['Take an umbrella. It ___ rain later.',['might','must to','has','can to'],'Olasılık: might.']]},
{id:'perf',lv:'B1',t:'Present Perfect',l:`<p><b>have / has + V3</b>. Geçmişte başlayıp süren ya da zamanı belirtilmeyen, sonucu bugünü etkileyen olaylar.</p><ul><li><b>for</b> + süre, <b>since</b> + başlangıç noktası</li><li>already, yet, just, ever, never ile sık kullanılır. <i>yesterday, ago, in 2020</i> ile kullanılmaz.</li></ul><p class="ex">I <b>have studied</b> English <b>for</b> five years. — Beş yıldır İngilizce çalışıyorum.</p>`,q:[
['I have lived here ___ 2015.',['since','for','from','in'],'Başlangıç noktası: since.'],
['She has worked for the company ___ ten years.',['for','since','during','from'],'Süre: for.'],
['Have you ever ___ a glider?',['flown','flew','fly','flying'],'Have + V3: flown.'],
["The flight hasn't departed ___.",['yet','already','just','ever'],'Olumsuzda “henüz”: yet.'],
['He ___ his licence in 2019.',['got','has got','has gotten','gets'],'Belli geçmiş tarih: Past Simple.'],
['The crew have ___ arrived; they are at the gate.',['just','yet','ago','since'],'“Az önce”: just.']]},
{id:'pcont',lv:'B1',t:'Past Continuous ve bağlaçları',l:`<p><b>was / were + -ing</b>: geçmişte sürmekte olan eylem. Araya giren kısa olay Past Simple olur.</p><ul><li><b>while</b> + süren eylem, <b>when</b> + kısa olay</li></ul><p class="ex">We <b>were descending</b> when the light <b>came on</b>. — Alçalıyorduk ki ışık yandı.</p>`,q:[
['I ___ when the alarm went off.',['was sleeping','slept','am sleeping','have slept'],'Sürmekte olan eylem: was sleeping.'],
['While they ___, it started to snow.',['were waiting','waited for','are waiting','was waiting'],'While + were waiting.'],
['He was driving home when he ___ the accident.',['saw','was seeing','sees','has seen'],'Araya giren kısa olay: saw.'],
['What ___ at eight last night?',['were you doing','did you did','are you doing','you were doing'],'Belli bir anda süren eylem.'],
['The engine failed while the aircraft ___.',['was climbing','climbs','has climbed','were climbing'],'Aircraft burada tekil: was climbing.'],
['When the captain entered, everyone ___ up.',['stood','was standing','stands','has stood'],'Art arda iki kısa olay: Past Simple.']]},
{id:'cond1',lv:'B1',t:'Koşul cümleleri 0, 1, 2',l:`<p>0: If + geniş, geniş (kural). 1: If + geniş, <b>will</b> (gerçek olasılık). 2: If + <b>geçmiş</b>, <b>would</b> (hayali durum).</p><ul><li>If’li tarafta <b>will / would olmaz</b>.</li><li><b>unless</b> = if not</li></ul><p class="ex">If I <b>were</b> you, I <b>would</b> apply. — Yerinde olsam başvururdum.</p>`,q:[
['If it rains, we ___ at home.',['will stay','would stay','stayed','stay to'],'1. tip: will.'],
['If I ___ rich, I would buy an aircraft.',['were','am','will be','would be'],'2. tip, hayali: were.'],
['If you heat ice, it ___.',['melts','melted','would melt','melting'],'0. tip, bilimsel gerçek.'],
['We will miss the flight ___ we hurry.',['unless','if','when','because'],'Acele etmezsek: unless.'],
['What would you do if you ___ your passport?',['lost','lose','will lose','would lose'],'2. tip: if + geçmiş.'],
['If she ___ harder, she will pass.',['studies','will study','studied','would study'],'1. tip: if + geniş zaman.']]},
{id:'pass',lv:'B1',t:'Edilgen çatı (Passive)',l:`<p><b>be + V3</b>. İşi yapan önemsiz ya da bilinmiyorsa kullanılır. Teknik metinlerde ve fizik sorularında çok geçer.</p><ul><li>is made · was made · has been made · will be made · can be made · is being made</li></ul><p class="ex">The aircraft <b>is inspected</b> before each flight. — Uçak her uçuştan önce denetlenir.</p>`,q:[
['The engine ___ in 2022.',['was replaced','replaced','is replaced','has replaced'],'Geçmişte edilgen: was replaced.'],
['All doors must ___ before take-off.',['be closed','close','closed','been closed'],'Kip + be + V3.'],
['A new terminal ___ at the moment.',['is being built','is building','is built','has built'],'Şu anda sürüyor: is being built.'],
['The results ___ yet.',["haven't been announced","haven't announced","aren't announcing","didn't announce"],'Yet + edilgen perfect.'],
['The flight was cancelled ___ bad weather.',['because of','because','by','although'],'İsimden önce: because of.'],
['This aircraft ___ by two pilots.',['is flown','flies','is flying','flew'],'is + V3 (flown).']]},
{id:'rel',lv:'B1',t:'Sıfat cümlecikleri: who, which, whose',l:`<p>İsmi niteleyen cümle parçası. <b>who</b> kişi, <b>which</b> nesne, <b>that</b> ikisi, <b>where</b> yer, <b>whose</b> iyelik.</p><ul><li>Virgüllü (ek bilgi) cümlecikte <b>that kullanılmaz</b>.</li></ul><p class="ex">The pilot <b>who</b> landed the plane is my aunt. — Uçağı indiren pilot halam.</p>`,q:[
['The man ___ sits next to me is an engineer.',['who','which','whose','where'],'Kişi: who.'],
['The pilot ___ licence expired cannot fly.',['whose','who','which','that'],'“Pilotun lisansı”: whose.'],
['The airport ___ we landed was very small.',['where','which','who','that it'],'Yer bildiriyor: where.'],
['The A350, ___ is a wide-body aircraft, has two engines.',['which','that','who','what'],'Virgüllü ek bilgi: which, that olmaz.'],
['This is the book ___ helped me the most.',['that','who','where','whose'],'Nesne: that / which.'],
['The reason ___ he resigned is unknown.',['why','which','where','what'],'the reason why.']]},
{id:'ger',lv:'B1',t:'-ing mi, to mu?',l:`<p>Bazı fiillerden sonra <b>-ing</b>, bazılarından sonra <b>to + fiil</b> gelir.</p><ul><li>-ing: enjoy, avoid, finish, suggest, mind, keep, practise</li><li>to: want, decide, hope, plan, agree, manage, refuse</li><li>Edattan sonra her zaman <b>-ing</b>: interested <b>in flying</b></li></ul><p class="ex">She <b>managed to land</b> safely. — Güvenle inmeyi başardı.</p>`,q:[
['He avoided ___ about the mistake.',['talking','to talk','talk','talked'],'avoid + -ing.'],
['They decided ___ the flight.',['to cancel','cancelling','cancel','to cancelling'],'decide + to.'],
['She is good at ___ problems.',['solving','solve','to solve','solved'],'Edattan (at) sonra -ing.'],
['Would you mind ___ the window?',['closing','to close','close','closed'],'mind + -ing.'],
['We managed ___ the airport on time.',['to reach','reaching','reach','reached'],'manage + to.'],
['I look forward to ___ from you.',['hearing','hear','heard','be heard'],'look forward to’daki to edattır: -ing.']]},
{id:'conn',lv:'B2',t:'Bağlaçlar: although, despite, however',l:`<p><b>although / even though</b> + cümle. <b>despite / in spite of</b> + isim ya da -ing. <b>however</b>: yeni cümle başında, virgülle.</p><ul><li>Sonuç: <b>therefore, so</b>. Amaç: <b>in order to, so that</b>. Neden: <b>because</b> + cümle, <b>due to</b> + isim. Karşıtlık: <b>whereas</b>.</li></ul><p class="ex"><b>Despite</b> the fog, they landed. — Sise rağmen indiler.</p>`,q:[
['___ the strong wind, the landing was smooth.',['Despite','Although','However','Because'],'İsim öbeği geliyor: despite.'],
['___ he was tired, he continued working.',['Although','Despite','Due to','However'],'Cümle geliyor: although.'],
['The runway was closed. ___, we were diverted to Ankara.',['Therefore','Although','Whereas','Despite'],'Sonuç bildiriyor: therefore.'],
['She speaks slowly ___ everyone can understand.',['so that','in order to','due to','despite'],'Amaç + cümle: so that.'],
['The delay was ___ a technical fault.',['due to','because','since','although'],'İsimden önce: due to.'],
['My brother loves flying, ___ I prefer trains.',['whereas','despite','therefore','so that'],'Karşıtlık: whereas.']]},
{id:'rep',lv:'B2',t:'Dolaylı anlatım',l:`<p>Aktarırken zaman bir derece geri gider: is → was, will → would, have → had, can → could.</p><ul><li>Soru aktarırken düz cümle dizilişi: He asked where I <b>was</b>.</li><li>Emir: told / asked + kişi + <b>to</b> + fiil</li></ul><p class="ex">She said she <b>would</b> call. — Arayacağını söyledi.</p>`,q:[
['He said that he ___ busy.',['was','is being','be','has'],'is → was.'],
['She asked me where ___.',['I lived','did I live','do I live','lived I'],'Dolaylı soruda düz diziliş.'],
['The instructor told us ___ the checklist.',['to read','read','reading','that read'],'told + kişi + to.'],
['They said they ___ the day before.',['had arrived','have arrived','arrive','will arrive'],'Past → Past Perfect.'],
['He asked ___ I had any experience.',['if','that','what','do'],'Evet/hayır sorusu: if / whether.'],
['She warned us ___ late.',['not to be',"don't be",'to not being','not be'],'Olumsuz emir: not to + fiil.']]},
{id:'cond3',lv:'B2',t:'Koşul 3, karma ve wish',l:`<p>3. tip: <b>If + had V3, would have V3</b> (geçmişte olmamış). Karma: If + had V3, would + yalın (sonucu bugün).</p><ul><li>wish + geçmiş = bugüne dair pişmanlık; wish + had V3 = geçmişe dair</li></ul><p class="ex">If we <b>had left</b> earlier, we <b>would have caught</b> the plane. — Erken çıksaydık uçağı yakalardık.</p>`,q:[
['If I had known, I ___ you.',['would have told','would tell','will tell','had told'],'3. tip: would have V3.'],
['If they ___ the warning, the accident would not have happened.',['had noticed','noticed','would notice','have noticed'],'If + had V3.'],
['I wish I ___ taller.',['were','am','will be','have been'],'Şimdiki pişmanlık: wish + geçmiş.'],
['I wish I ___ harder last year.',['had studied','studied','have studied','would study'],'Geçmiş pişmanlık: had V3.'],
['If I had slept well, I ___ so tired now.',["wouldn't be","won't be","wouldn't have been","am not"],'Karma: sonucu bugünde.'],
['___ you need help, call this number.',['Should','Would','Had','Were'],'Devrik 1. tip: Should you need…']]},
{id:'pperf',lv:'B2',t:'Past Perfect ve Future Perfect',l:`<p><b>had + V3</b>: geçmişteki iki olaydan daha önce olanı. <b>will have + V3</b>: gelecekteki bir ana kadar bitmiş olacak.</p><ul><li>by the time + geçmiş → had V3; <b>by</b> + gelecek tarih → will have V3</li></ul><p class="ex">By the time we arrived, the gate <b>had closed</b>. — Vardığımızda kapı kapanmıştı.</p>`,q:[
['When I got to the airport, the plane ___.',['had already left','already leaves','has already left','was already leave'],'Daha önce olan olay: had left.'],
['By next June, I ___ my training.',['will have finished','will finish by','have finished','finished'],'By + gelecek: will have V3.'],
['She was nervous because she ___ before.',["hadn't flown","hasn't flown","didn't flew","doesn't fly"],'Geçmişten öncesi: had not flown.'],
['By the time he retires, he ___ for 40 years.',['will have been flying','is flying','has flown','flew'],'Gelecekte bir ana kadar süren eylem.'],
['After they ___ the checks, they started the engines.',['had completed','have completed','complete','will complete'],'Önce biten eylem: had completed.'],
['It was the first time I ___ snow.',['had seen','have seen','see','was seeing'],'It was the first time + had V3.']]},
{id:'inv',lv:'C1',t:'Devrik yapı ve vurgu',l:`<p>Olumsuz anlamlı zarf başa gelince yardımcı fiil öznenin önüne geçer.</p><ul><li><b>Never have I</b>…, <b>Rarely do we</b>…, <b>Not only did he</b>…, <b>No sooner had</b>… <b>than</b>, <b>Hardly had</b>… <b>when</b></li><li>Vurgu: <b>It was</b> the wind <b>that</b> caused the delay.</li></ul><p class="ex"><b>Rarely do</b> we see such storms. — Böyle fırtınaları nadiren görürüz.</p>`,q:[
['Never ___ such a beautiful sunset.',['have I seen','I have seen','I saw','did I saw'],'Never başta: yardımcı fiil öne geçer.'],
['No sooner had we taken off ___ the warning light came on.',['than','when','then','that'],'No sooner … than.'],
['Not only ___ late, but he also forgot his licence.',['was he','he was','did he','he did'],'Not only + devrik: was he late.'],
['Hardly had he sat down ___ the phone rang.',['when','than','that','then'],'Hardly … when.'],
['Under no circumstances ___ this door.',['should you open','you should open','you open','do open you'],'Olumsuz öbek başta: devrik.'],
['It was the co-pilot ___ noticed the problem.',['who','which','whom','what'],'Vurgu cümlesi, kişi: who / that.']]},
{id:'adv',lv:'C1',t:'Kısaltılmış cümlecikler ve çıkarım',l:`<p>Aynı özneli yan cümle kısaltılabilir: <b>Having finished</b> the checks, … / <b>Built</b> in 1990, …</p><ul><li>Geçmişe çıkarım: <b>must have V3</b> (kesin olmuştur), <b>can't have V3</b> (olamaz), <b>should have V3</b> (yapılmalıydı, yapılmadı)</li></ul><p class="ex"><b>Having landed</b>, we taxied to the gate. — İndikten sonra kapıya ilerledik.</p>`,q:[
['___ the briefing, the crew walked to the aircraft.',['Having completed','Completed','Have completed','To have complete'],'Önce biten eylem: Having + V3.'],
['The lights are off. They ___ home.',['must have gone','should go','can have gone','must went'],'Geçmişe güçlü çıkarım.'],
['You ___ me earlier! Now it is too late.',['should have told','should tell','must tell','would told'],'Yapılmamış, yapılmalıydı.'],
['___ in 1933, the company is older than many states.',['Founded','Founding','Having found','To found'],'Edilgen kısaltma: Founded.'],
["He ___ the message; his phone was off.",["can't have read","mustn't read","shouldn't have read to","can't read have"],'Olumsuz güçlü çıkarım.'],
['Not ___ what to do, she called the tower.',['knowing','known','know','to knowing'],'Olumsuz kısaltma: Not knowing.']]}
];

// [kelime, anlam, örnek]; gruplar sıklık ve seviyeye göre
const VOCAB = {
'Temel günlük (A2)':[['arrive','varmak','We arrive at noon.'],['delay','gecikme','There is a two-hour delay.'],['luggage','bagaj','My luggage is lost.'],['weather','hava durumu','The weather is clear.'],['safe','güvenli','Flying is safe.'],['quick','hızlı','Take a quick look.'],['choose','seçmek','Choose the correct answer.'],['remember','hatırlamak','Remember the numbers.'],['although','-e rağmen','Although it rained, we left.'],['enough','yeterli','We have enough fuel.'],['increase','artmak, artırmak','Prices increase every year.'],['decrease','azalmak','The speed decreased.'],['between','arasında','Fly between the two points.'],['above','üzerinde','We are above the clouds.'],['below','altında','The town is below us.'],['turn','dönmek','Turn left at the light.'],['straight','düz','Go straight ahead.'],['heavy','ağır, yoğun','Heavy rain is expected.'],['light','hafif, ışık','The box is light.'],['empty','boş','The seat is empty.']],
'İş ve mülakat (B1)':[['achieve','başarmak','She achieved her goal.'],['responsibility','sorumluluk','I take responsibility for it.'],['experience','deneyim','I have no flying experience.'],['strength','güçlü yön','Patience is my strength.'],['weakness','zayıf yön','Describe a weakness.'],['improve','geliştirmek','I want to improve my English.'],['solve','çözmek','We solved the problem together.'],['decision','karar','It was a hard decision.'],['pressure','baskı, basınç','I work well under pressure.'],['reliable','güvenilir','He is a reliable colleague.'],['conflict','çatışma','We had a conflict in the team.'],['deadline','son tarih','The deadline is Friday.'],['challenge','zorluk, meydan okuma','It was a real challenge.'],['opportunity','fırsat','This is a great opportunity.'],['confident','kendinden emin','She sounds confident.'],['honest','dürüst','Be honest in the interview.'],['support','desteklemek','My team supported me.'],['manage','başarmak, yönetmek','I managed to finish it.'],['goal','hedef','My goal is to become a pilot.'],['skill','beceri','Listening is a skill.']],
'Havacılık temel (B1)':[['runway','pist','The runway is 3,000 metres long.'],['taxiway','taksi yolu','Follow the taxiway to the gate.'],['altitude','irtifa','Maintain your altitude.'],['heading','uçuş başı, yön','Turn to heading 270.'],['airspeed','hava hızı','Check the airspeed.'],['climb','tırmanmak','Climb to 5,000 feet.'],['descend','alçalmak','We began to descend.'],['approach','yaklaşma','The approach was stable.'],['take-off','kalkış','Take-off was on time.'],['landing','iniş','It was a smooth landing.'],['crew','mürettebat','The crew is on board.'],['cockpit','kokpit','Visitors cannot enter the cockpit.'],['wing','kanat','The wing generates lift.'],['engine','motor','Both engines are running.'],['fuel','yakıt','We have enough fuel.'],['gear','iniş takımı, dişli','The landing gear is down.'],['headwind','karşı rüzgâr','A headwind slows us down.'],['tailwind','arka rüzgâr','A tailwind saves time.'],['turbulence','türbülans','We expect some turbulence.'],['visibility','görüş mesafesi','Visibility is poor in fog.']],
'Fizik terimleri (B2)':[['force','kuvvet','Force equals mass times acceleration.'],['mass','kütle','Mass is measured in kilograms.'],['weight','ağırlık','Weight is a force.'],['acceleration','ivme','The acceleration is constant.'],['velocity','hız (vektörel)','Velocity has a direction.'],['friction','sürtünme','Friction opposes motion.'],['density','yoğunluk','Oil has a lower density than water.'],['buoyancy','kaldırma kuvveti (sıvıda)','Buoyancy keeps the ship afloat.'],['torque','tork, moment','Apply torque to the bolt.'],['lever','kaldıraç','A lever multiplies force.'],['pulley','makara','The pulley changes the direction.'],['current','akım','Current is measured in amperes.'],['voltage','gerilim','The voltage is 12 V.'],['resistance','direnç','Resistance is measured in ohms.'],['wavelength','dalga boyu','Red light has a long wavelength.'],['frequency','frekans','Frequency is measured in hertz.'],['refraction','kırılma','Refraction bends light.'],['equilibrium','denge','The body is in equilibrium.'],['lift','taşıma kuvveti','The wing produces lift.'],['drag','geri sürükleme','Drag acts against motion.']],
'Matematik terimleri (B2)':[['fraction','kesir','One half is a fraction.'],['ratio','oran','The ratio is 3 to 5.'],['percentage','yüzde','What percentage is it?'],['average','ortalama','The average is 12.'],['sum','toplam','The sum of the angles is 180°.'],['difference','fark','Find the difference.'],['product','çarpım','The product of 3 and 4 is 12.'],['quotient','bölüm','The quotient is 5.'],['remainder','kalan','The remainder is 2.'],['consecutive','ardışık','Three consecutive numbers.'],['odd','tek (sayı)','Seven is an odd number.'],['even','çift (sayı)','Eight is an even number.'],['perimeter','çevre','Find the perimeter of the square.'],['area','alan','The area is 20 m².'],['volume','hacim','The volume of the cube is 8.'],['radius','yarıçap','The radius is 5 cm.'],['angle','açı','A right angle is 90°.'],['slope','eğim','The slope is positive.'],['twice','iki katı','He is twice as old.'],['solve for x','x’i bul','Solve for x.']],
'Akademik (B2–C1)':[['assess','değerlendirmek','They assess your skills.'],['assume','varsaymak','Assume the speed is constant.'],['consequence','sonuç','Every error has a consequence.'],['contribute','katkıda bulunmak','Fatigue contributed to the error.'],['crucial','çok önemli','Communication is crucial.'],['despite','-e rağmen','Despite the fog, we landed.'],['enhance','artırmak, iyileştirmek','Training enhances safety.'],['evidence','kanıt','There is no evidence.'],['fatigue','yorgunluk','Fatigue affects judgement.'],['hazard','tehlike','Birds are a hazard.'],['implement','uygulamak','They implemented new rules.'],['maintain','sürdürmek, korumak','Maintain your speed.'],['occur','meydana gelmek','The incident occurred at night.'],['prevent','önlemek','Checklists prevent errors.'],['procedure','prosedür','Follow the procedure.'],['require','gerektirmek','The job requires patience.'],['sufficient','yeterli','Is the evidence sufficient?'],['thorough','ayrıntılı, titiz','A thorough inspection.'],['vary','değişmek','Results vary.'],['whereas','oysa','I like tea, whereas she likes coffee.']],
'Karıştırılanlar ve deyimsel fiiller (B2)':[['take off','kalkmak, havalanmak','The plane took off.'],['carry out','yürütmek, yapmak','They carried out a test.'],['put off','ertelemek','Don’t put off studying.'],['find out','öğrenmek','I found out the truth.'],['look into','araştırmak','They are looking into it.'],['run out of','tükenmek','We ran out of time.'],['deal with','baş etmek','I can deal with stress.'],['give up','vazgeçmek','Never give up.'],['call off','iptal etmek','The match was called off.'],['point out','belirtmek','She pointed out an error.'],['affect','etkilemek (fiil)','Noise affects focus.'],['effect','etki (isim)','It has a big effect.'],['economical','tutumlu','An economical engine.'],['sensible','mantıklı','A sensible choice.'],['sensitive','hassas','A sensitive instrument.'],['actually','aslında','Actually, I disagree.'],['eventually','en sonunda','Eventually we landed.'],['borrow','ödünç almak','May I borrow a pen?'],['lend','ödünç vermek','Can you lend me a pen?'],['raise','kaldırmak, artırmak','Raise your hand.']],
'Acil durum ve CRM (B2–C1)':[['emergency','acil durum','Declare an emergency.'],['malfunction','arıza','A malfunction was reported.'],['divert','başka meydana yönelmek','We diverted to Ankara.'],['evacuate','tahliye etmek','Evacuate the aircraft.'],['awareness','farkındalık','Situational awareness is vital.'],['workload','iş yükü','Share the workload.'],['priority','öncelik','Safety is the priority.'],['delegate','görev vermek','A leader delegates tasks.'],['assertive','kararlı, çekinmeden konuşan','Be assertive, not aggressive.'],['cooperate','iş birliği yapmak','The crew cooperated well.'],['confirm','teyit etmek','Confirm the altitude.'],['acknowledge','aldığını bildirmek','Acknowledge the message.'],['misunderstanding','yanlış anlama','It was a misunderstanding.'],['cautious','temkinli','Be cautious in fog.'],['threat','tehdit','Identify the threat.'],['mitigate','hafifletmek','Mitigate the risk.'],['judgement','muhakeme','Good judgement saves lives.'],['distraction','dikkat dağıtıcı','Avoid distractions.'],['calm','sakin','Stay calm.'],['feedback','geri bildirim','Accept feedback openly.']]
};

const READING = [
{t:'A new route',lv:'A2',x:`Elif lives in Izmir and works for a small travel company. Every month she visits Istanbul for a meeting. Last year she always took the bus because it was cheap, but the journey was eight hours long and she arrived very tired. In March, an airline opened a new morning flight. Now Elif leaves home at six, lands in Istanbul before nine, and returns the same evening. The ticket costs a little more than the bus, but she does not need a hotel any more, so the total cost is lower.`,q:[
['Why did Elif take the bus last year?',['It was cheap.','It was fast.','There was no bus station.','She disliked meetings.'],'“because it was cheap”.'],
['What changed in March?',['A morning flight started.','She moved to Istanbul.','The bus became faster.','Her company closed.'],'“an airline opened a new morning flight”.'],
['Why is the total cost lower now?',['She no longer pays for a hotel.','The ticket is cheaper than the bus.','Her company pays for food.','She visits less often.'],'Bilet biraz daha pahalı, ama otel gerekmiyor.'],
['How long was the bus journey?',['Eight hours','Six hours','Nine hours','Three hours'],'“eight hours long”.']]},
{t:'Why checklists matter',lv:'B1',x:`In 1935 a new bomber crashed during a demonstration flight in the United States. The pilot was very experienced, but he had forgotten to release a lock on the controls. Some people said that the aircraft was simply too complicated for one person to fly. Instead of asking for longer training, a group of pilots wrote a short list of the steps for take-off, flight and landing. With this checklist, crews flew the same type of aircraft for thousands of hours without a similar accident. Today checklists are used not only in aviation but also in hospitals, where they have reduced mistakes during operations. The idea is not that experts lack knowledge. It is that human memory is unreliable, especially when people are busy or under stress.`,q:[
['What caused the 1935 crash?',['The pilot forgot to release a lock.','The pilot had no experience.','One of the engines failed during take-off.','The weather was bad.'],'“he had forgotten to release a lock on the controls”.'],
['How did the pilots respond?',['They wrote a short list of steps.','They asked for longer training.','They stopped flying the aircraft.','They built a new aircraft.'],'“Instead of asking for longer training … wrote a short list”.'],
['According to the text, checklists are useful because',['memory is unreliable under stress.','experts have little knowledge.','hospitals demand them.','aircraft are badly designed.'],'Son cümle ana fikri verir.'],
['The word “reduced” is closest in meaning to',['lowered','caused','hidden','repeated'],'reduce = azaltmak.']]},
{t:'Fatigue on long flights',lv:'B2',x:`Fatigue is more than feeling sleepy. Studies of long-haul crews show that after about seventeen hours without sleep, a person's reaction time can be similar to that of someone who has drunk alcohol. What makes fatigue particularly dangerous is that tired people are poor judges of their own condition; they tend to believe they are performing well when, in fact, their errors are increasing. For this reason, airlines do not rely solely on pilots' self-assessment. Duty hours are limited by regulation, extra pilots are carried on very long routes, and some operators permit controlled rest, a short planned nap in the seat while the other pilot remains in charge. Critics once argued that sleeping in the cockpit could never be acceptable. However, research suggested that a brief nap during cruise makes crews more alert in the final, most demanding phase of the flight.`,q:[
['Why is self-assessment of fatigue unreliable?',['Tired people overestimate their performance.','Pilots often hide their tiredness from airlines.','Reaction time cannot be measured.','Fatigue only affects passengers.'],'“tend to believe they are performing well”.'],
['What is “controlled rest”?',['A short planned nap while the other pilot is in charge','A full day off that follows a very long-distance flight','Sleep before duty in a hotel','A limit on duty hours'],'Metinde virgülle tanımlanıyor.'],
['What did the research suggest about naps during cruise?',['They improve alertness for landing.','They are unacceptable.','They increase errors during landing.','They make flights longer.'],'“more alert in the final, most demanding phase”.'],
['The word “solely” means',['only','partly','safely','rarely'],'solely = yalnızca.']]},
{t:'The cost of a quieter sky',lv:'C1',x:`Residents living beneath flight paths have long demanded quieter aircraft, and engineers have largely delivered: a modern jet is perceived as far less noisy than its counterpart from the 1960s. Yet complaints have not fallen in proportion. Part of the explanation lies in frequency rather than volume. As individual aircraft became quieter, airports were allowed to schedule more of them, so that a few very loud events were replaced by an almost continuous murmur. Moreover, satellite navigation concentrates traffic along narrow corridors. While this shortens routes and saves fuel, it also means that the same households are overflown repeatedly, whereas previously the burden had been shared, albeit unintentionally, by a wider area. Some airports now rotate their corridors to provide predictable periods of respite. Whether that is fairer is debatable, since it exposes to noise communities that had hitherto been spared.`,q:[
['Why have complaints not fallen in proportion to noise levels?',['There are more flights, concentrated in narrow corridors.','Modern jets are actually louder.','Residents have become less patient with every kind of noise.','Airports have closed at night.'],'Sıklık ve dar koridorlar iki nedendir.'],
['Before satellite navigation, noise was',['spread over a wider area without intention.','limited by law.','shared according to a carefully agreed plan.','absent near airports.'],'“shared, albeit unintentionally, by a wider area”.'],
['The author’s attitude to rotating corridors is',['uncertain about its fairness.','fully supportive.','strongly opposed.','indifferent to residents.'],'“Whether that is fairer is debatable”.'],
['“Respite” is closest in meaning to',['relief','danger','noise','traffic'],'respite = kısa rahatlama.']]}
];

const LISTENING = [
{t:'Gate change',lv:'A2',x:`Attention please. This is an announcement for passengers travelling to Berlin on flight four one seven. Your gate has changed. Please go to gate twenty-three, not gate thirteen. Boarding will begin at ten fifteen. Please have your passport and boarding pass ready.`,q:[
['Which gate should the passengers go to?',['23','13','15','17'],'“gate twenty-three, not gate thirteen”.'],
['When does boarding begin?',['10:15','10:50','4:17','10:13'],'“ten fifteen”.'],
['What should passengers have ready?',['Passport and boarding pass','Ticket, passport and luggage','Passport and money','Only the ticket'],'Son cümle.']]},
{t:'Two trainees',lv:'B1',x:`Anna: How did the physics exam go, Mark? Mark: Better than I expected, actually. The electricity questions were easy, but I ran out of time at the end. Anna: So you didn't finish? Mark: I left two questions blank. Next time I'll start with the topics I know best. Anna: Good idea. Do you want to study together on Thursday? Mark: I can't on Thursday, I'm working. How about Saturday morning? Anna: Perfect.`,q:[
['What was Mark’s problem in the exam?',['He ran out of time.','He found electricity hard.','He arrived late.','He forgot his pen.'],'“I ran out of time at the end”.'],
['What will Mark do next time?',['Start with the topics he knows best','Study alone','Leave the electricity questions until last','Skip physics'],'“start with the topics I know best”.'],
['When will they study together?',['Saturday morning','Thursday','Friday evening','Saturday night'],'Perşembe çalışıyor.']]},
{t:'Weather briefing',lv:'B2',x:`Good morning. A cold front is moving in from the northwest and should reach the airfield by early afternoon. Until then, expect good visibility with light winds. Once the front arrives, the wind will strengthen to around thirty knots, and the cloud base may drop below one thousand feet. If you are planning a training flight, I would strongly recommend completing it before noon. Conditions are expected to improve overnight, although some fog patches are likely at dawn.`,q:[
['When will the front arrive?',['Early afternoon','Early morning','Overnight','At dawn'],'“by early afternoon”.'],
['What does the speaker recommend?',['Flying before noon','Flying at night','Cancelling all flights','Waiting for the front'],'“completing it before noon”.'],
['What is likely at dawn?',['Fog patches','Strong wind','Heavy snow','A cold front'],'“some fog patches are likely at dawn”.']]},
{t:'Speaking up',lv:'C1',x:`One of the most uncomfortable lessons in aviation is that many accidents happened while somebody in the cockpit knew that something was wrong. Junior officers often hinted at a problem rather than stating it, because they were reluctant to challenge a captain. Modern training tackles this from both ends. Juniors practise raising concerns in clear, escalating steps, and captains are taught to invite disagreement before it is needed. The aim isn't to weaken authority. It's to make sure that the person with the authority also has the information.`,q:[
['What did junior officers often do?',['Hint at problems indirectly','Challenge captains openly','Ignore the checklist','Refuse to fly'],'“hinted at a problem rather than stating it”.'],
['What are captains taught?',['To invite disagreement early','To avoid juniors','To hand over the controls sooner','To speak more loudly'],'“invite disagreement before it is needed”.'],
['What is the main aim of the training?',['Getting information to the decision-maker','Weakening the captain’s role','Reducing the time that training takes','Finding someone to blame'],'Son cümle.']]}
];

const SPEAKING = [
'Tell me about yourself and why you want to become a pilot.',
'Describe a time when you worked in a team to solve a problem.',
'Describe a situation in which you had to make a quick decision.',
'What are the advantages and disadvantages of living in a big city?',
'Talk about a skill you learned recently. How did you learn it?',
'Do you think aircraft will fly without pilots in the future? Why or why not?',
'Describe a mistake you made and what you learned from it.',
'Some people prefer to travel by train rather than by plane. What is your opinion?',
'Describe a person who has influenced you.',
'How do you deal with stress? Give an example.'
];

// Seviye tespit: gramer havuzundan her seviyeden soru seçilir
const LEVELS = ['A1','A2','B1','B2','C1'];
