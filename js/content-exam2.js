// Sınav görevleri: kısa yanıt, not tamamlama, kelime tamamlama, cümle kurma, tekrar, yazma. İlerleme sıra numarasıyla saklanır; yenisini hep SONA ekle.

// Dinle ve yanıt seç: [duyulan cümle, [doğru, yanlış, yanlış, yanlış], açıklama]
const REPLIES = [
['Do you mind if I open the window?',['Not at all, go ahead.','Yes, I’d like that.','I’ve already closed the door.','No, it’s a new one.'],'“Do you mind…?” sorusuna izin vermek için olumsuz yanıt verilir: Not at all.'],
['How come you weren’t in class yesterday?',['I had a doctor’s appointment.','By bus, usually.','It starts at ten.','Yes, I really enjoyed it.'],'How come = neden. “Nasıl geldin” değil.'],
['The printer’s out of paper again.',['I’ll get some from the office.','It’s on the first page.','I read it this morning.','You should print it out.'],'Dolaylı rica: kâğıt bitmiş, biri getirsin.'],
['Would you rather meet on Monday or Tuesday?',['Either is fine with me.','Yes, I would.','We met last week.','I’d rather not say no.'],'İki seçenek sorusuna “either is fine” denebilir.'],
['I can’t believe the exam was moved to this Friday.',['I know, I’m not ready either.','It’s a very moving story.','Yes, on the second floor.','I believe it’s next to the bank.'],'Şikâyete katılma. “moved” burada tarihi değişti demek.'],
['Could you keep an eye on my bag for a minute?',['Sure, take your time.','It’s a lovely bag.','My eyes are fine, thanks.','About a kilo, I think.'],'keep an eye on = göz kulak olmak.'],
['Who’s giving the lecture this afternoon?',['Someone from the physics department.','At half past two.','In the main hall.','I gave it back yesterday.'],'Who sorusu kişi ister; saat ve yer tuzaktır.'],
['You’ve been to Rome before, haven’t you?',['Yes, a couple of times.','No, I’m going to work.','It’s bigger than I am.','She has, I think so.'],'Eklenti sorusu: evet/hayır ve kısa bilgi.'],
['I’m afraid the course is already full.',['Is there a waiting list?','I’m not afraid of it.','Yes, I’m full, thank you.','It was a great meal.'],'“I’m afraid” = ne yazık ki.'],
['When is the report due?',['By the end of the week.','It’s about ten pages.','To Professor Hill.','Due to the weather.'],'due = teslim tarihi. “due to” = yüzünden.'],
['Shouldn’t we have turned left at the bridge?',['You’re right, let’s go back.','No, I left it at home.','It’s a very old bridge.','Yes, it’s my turn.'],'Geçmişte yapılmamış bir şeyi hatırlatıyor.'],
['Have you had a chance to look at my draft?',['I’ll do it tonight, I promise.','There’s a good chance of rain.','Yes, you look great.','No, it isn’t cold in here.'],'have a chance to = fırsat bulmak.'],
['The bus is running late again, isn’t it?',['Yes, by at least ten minutes.','No, I prefer walking to running.','It runs on electricity.','I was late too, sorry.'],'run late = gecikmek.'],
['What did you think of the new cafeteria?',['The food’s better, but it’s noisy.','I think about it every day.','It’s behind the library.','I didn’t think it was yours.'],'What did you think of…? görüş sorar.'],
['Any idea where I could get this phone fixed?',['There’s a shop on Green Street.','It’s a good idea.','I got it for my birthday.','Around five o’clock.'],'“Do you have” düşmüş kısa soru; yer bekler.'],
['I thought you were going to call Mark.',['Oh no, it slipped my mind.','He called me a taxi.','Yes, that’s his name.','I think so too.'],'slip one’s mind = aklından çıkmak. Cümle hafif bir sitem.'],
['Let me know if you need a hand with those boxes.',['Thanks, I think I can manage.','My hands are clean.','I need five of them.','They know me already.'],'need a hand = yardıma ihtiyaç duymak.'],
['Why don’t we take a break?',['Good idea, I’m exhausted.','Because we’re late.','Nothing is broken.','We took it back.'],'“Why don’t we…?” öneridir, neden sorusu değil.'],
['There’s hardly any milk left.',['I’ll buy some on the way home.','It’s on the left, over there.','That’s hard to do.','Yes, there’s plenty.'],'hardly any = neredeyse hiç.'],
['How long have you been waiting?',['Since a quarter to nine.','About two metres.','For the number six bus.','I’ll wait here.'],'How long + present perfect: since / for + süre.']
];

// Not tamamlama (IELTS dinleme 1. bölüm): kayıt bir kez çalınır, [cevap|başka doğru yazım] boşluktur
const NOTES = [
{t:'Renting a bicycle',lv:'A2–B1',x:`Man: Good morning, City Bikes. How can I help? Woman: Hello, I'd like to rent a bike for the weekend. Man: Of course. Can I take your surname? Woman: It's Barlow. That's B, A, R, L, O, W. Man: Thank you. And when would you like to collect it? Woman: On Friday, if possible. Man: That's fine. A standard bike is eighteen pounds a day. Woman: Does that include a helmet? Man: The helmet is free, but the lock is three pounds extra. Woman: Okay. And what do I need to bring? Man: Just your passport. We keep a copy, not the original. Woman: Great. Where exactly are you? Man: We're next to the station, opposite the market.`,n:`Customer’s surname: [Barlow]
Collection day: [Friday]
Price per day: £ [18|eighteen]
Free with the bike: a [helmet]
Costs £3 extra: a [lock]
Bring: your [passport]
Shop is opposite the [market]`},
{t:'Joining a sports centre',lv:'B1',x:`Receptionist: Riverside Sports Centre, good afternoon. Man: Hi, I'd like some information about membership. Receptionist: Sure. We have two types. Full membership is forty-five pounds a month. Off-peak is thirty, no, sorry, thirty-two pounds a month, but you can only come before four o'clock. Man: Off-peak sounds good, I work in the evenings. Is the swimming pool included? Receptionist: It is, but it's closed for repairs until the tenth of March. Man: That's all right. Do I need to do anything before I start? Receptionist: Yes, there's a short training session in the gym. It takes about forty minutes and it's with our instructor, Janet. Man: And how do I pay? Receptionist: By card or bank transfer. We don't take cash any more. Man: Fine. Oh, is there parking? Receptionist: Yes, behind the building. It's free for the first two hours.`,n:`Off-peak membership: £ [32|thirty-two|thirty two] a month
Off-peak members must come before [4|four|4:00|4 pm|4pm] o’clock
Swimming pool closed until 10 [March]
Before starting: a training session of [40|forty] minutes
Instructor’s name: [Janet]
Payment: card or bank [transfer]; no [cash]
Parking: [behind] the building`},
{t:'A museum tour',lv:'B2',x:`Welcome to the Harbour Museum, everyone. My name's Peter, and before we go in, let me tell you how the morning will work. The building you see was opened in eighteen ninety-two, not as a museum but as a warehouse, where they stored mainly tea and cotton. It became a museum only after the fire of nineteen seventy-one. We'll begin on the second floor, with the maps, and work our way down. The most popular room is the one with the model ships, so I've booked it for us at eleven fifteen, when it's quieter. You may take photographs everywhere except in the letters room, because light damages the paper. If you get separated from the group, please wait at the main staircase. And finally, your ticket gives you ten per cent off in the shop, but not in the café.`,n:`Building opened in [1892]
First used as a [warehouse]
Goods stored: tea and [cotton]
Tour begins on the [second|2nd] floor
Model ships: visit at [11:15|11.15|eleven fifteen]
No photographs in the [letters|letter] room, because [light] damages paper
Meeting point if lost: main [staircase]
10% discount in the [shop]`},
{t:'Lecture notes: the history of concrete',lv:'C1',x:`Concrete seems such a modern material that people are often surprised to learn how old it is. The Romans used it on an enormous scale, and their secret ingredient was volcanic ash. Mixed with lime and sea water, it actually grew stronger over time, which is why some Roman harbours survive to this day. After the fall of the empire the recipe was largely forgotten for more than a thousand years. The modern version dates from eighteen twenty-four, when an English bricklayer, Joseph Aspdin, patented Portland cement, named after a type of stone it resembled. Now, concrete has one great weakness. It resists pressure extremely well, but it cracks easily when it's stretched. The solution, developed in the nineteenth century, was to put steel inside it. The problem today is environmental. Making cement is responsible for around eight per cent of the world's carbon dioxide emissions, partly because of the fuel, but mainly because of the chemical reaction itself.`,n:`Roman concrete contained volcanic [ash]
Mixed with lime and [sea water|seawater], it became stronger with time
Recipe forgotten for more than a [thousand|1000|1,000] years
Portland cement patented in [1824]
Named after a type of [stone]
Weakness: cracks when it is [stretched]
Solution: [steel] inside the concrete
Cement causes about [8|eight] % of CO₂ emissions
Main cause: the chemical [reaction]`}
];

// Kelime tamamlama (TOEFL “Complete the Words”): wo[rd] → “wo” görünür, “rd” yazılır. Her metinde 10 boşluk.
const CTEST = [
{t:'Honey',lv:'B1',x:`Honey is one of the few foods that almost never go bad. Jars found in anc[ient] tombs were st[ill] safe to e[at] after thousands of ye[ars]. The reason i[s] simple. Honey cont[ains] very little wa[ter], and it is slightly acid, so bacteria can[not] grow in it. If hon[ey] is left open, however, it takes in moisture from the a[ir] and slowly loses this protection.`},
{t:'Tides',lv:'B1',x:`The level of the sea rises and falls twice a day in most parts of the world. These move[ments] are called tides, and th[ey] are caused mai[nly] by the gravity of the Mo[on]. The side of the Ea[rth] that faces the Moon is pul[led] more strongly th[an] the centre, so the wa[ter] rises there. The Sun al[so] plays a part, but its effect is less th[an] half as strong.`},
{t:'The printing press',lv:'B2',x:`Before the fifteenth century, books in Europe were copied by hand. This was sl[ow] work, and only the ri[ch] could afford to o[wn] them. The printing press cha[nged] the situation comp[letely]. Within fifty years, mil[lions] of books had been prod[uced], and prices had fal[len] sharply. Ideas could now spr[ead] faster than any gover[nment] could control them.`},
{t:'Bilingual brains',lv:'B2',x:`People who speak two languages rarely switch one of them off completely. Even wh[en] they are using only o[ne], the other rem[ains] active in the backg[round]. The brain must there[fore] choose the right wo[rd] and ignore its ri[val]. Some resea[rchers] believe that this const[ant] practice improves attention, alth[ough] recent studies have produced mixed results.`},
{t:'Fast fashion',lv:'C1',x:`Clothing has become remarkably cheap over the past few decades. As a con[sequence], many garments are thr[own] away after being w[orn] only a few times. Critics ar[gue] that the low price hi[des] the real cost, wh[ich] is paid by poorly pa[id] workers and by the enviro[nment]. Producing a single cotton shirt req[uires] an enormous am[ount] of water, much of it in dry regions.`},
{t:'Placebos',lv:'C1',x:`A placebo is a treatment with no active ingredient, such as a sugar pill. Surprisingly, pat[ients] who receive one of[ten] report that they feel bet[ter]. The effect is stro[ngest] for symptoms such as pa[in], which depend par[tly] on expectation. It does n[ot] mean that the ill[ness] was imaginary. Rather, it sug[gests] that beliefs can infl[uence] the way the brain processes signals from the body.`}
];

// Cümle kurma (TOEFL “Build a Sentence”): [konuşmanın önceki cümlesi, parçalar doğru sırada | ile, son noktalama, açıklama]
const BUILD = [
['What did the manager want to know?','She|wanted to know|if|I|had finished|the report','.','Dolaylı soruda düz sıra: if + özne + fiil.'],
['Did you find the lab?','Yes, but|I had to|ask someone|where|it|was','.','where it was: dolaylı soru, düz sıra.'],
['Why is Leyla so happy?','She|has just been|offered|a job|in Berlin','.','Edilgen present perfect: has been offered.'],
['How was the concert?','It|was|much better than|I|had expected','.','better than + geçmişten önceki beklenti: had expected.'],
['The library opens at ten on Sunday.','Could you|tell me|what time|it|opens|on weekdays, too','?','what time it opens: dolaylı soru.'],
['I heard you moved.','The flat|we live in now|is|closer to|my office','.','“which” düşmüş sıfat cümleciği: the flat we live in.'],
['Did Omar pass the exam?','He|would have passed|if|he|had studied|a little harder','.','Koşul 3: would have V3 + if + had V3.'],
['Are you coming to the lake with us?','It|depends on|whether|I|can finish|my essay','.','depends on whether + düz cümle.'],
['What did you think of the guide?','She|explained|everything|so clearly|that|nobody had any questions','.','so + zarf + that.'],
['Why was the match cancelled?','The rain|was|so heavy|that|the players|could hardly see','.','so + sıfat + that; hardly fiilden önce.'],
['Has the new printer arrived?','The technician|is having|it|delivered|tomorrow morning','.','Ettirgen: have + nesne + V3.'],
['Do you still play the piano?','I|used to play|every day|before|I|started university','.','used to + yalın fiil.'],
['What did the doctor say?','He|suggested|that|I|get|more sleep','.','suggest that + özne + yalın fiil.'],
['Do you know who wrote this?','I|have no idea|whose|handwriting|this|is','.','whose handwriting this is: dolaylı soru sırası.'],
['Is the bridge finished?','By next summer,|they|will have been|building it|for|three years','.','Future perfect continuous: will have been + -ing.'],
['Was the lecture useful?','Not only|was it|useful,|but|it was also|funny','.','Not only ile başlayınca devrik: was it.'],
['What should I bring?','All|you need|is|a pen and|your student card','.','All (that) you need is…'],
['Why did you leave early?','I|didn’t want to|miss|the last train|home','.','want to + yalın fiil + nesne.']
];

// Dinle ve tekrarla (TOEFL): kısadan uzuna 7 cümle
const REPEAT = [
{t:'Campus tour',s:['Welcome to the campus.','The library is on your left.','You can borrow books for three weeks.','The cafeteria is open until eight in the evening.','If you lose your card, please go to the main office.','Students who live here can use the gym free of charge.','Before we finish the tour, does anyone have a question about the buildings we have seen?']},
{t:'At the airport',s:['Please have your ticket ready.','Your flight leaves from gate twelve.','Large bags must be checked in here.','You may take one small bag on board with you.','Passengers with children are invited to board first.','Because of strong winds, the flight will be about forty minutes late.','If you have a connecting flight, our staff will tell you which gate you should go to.']},
{t:'Science laboratory',s:['Put on your glasses.','Do not touch the hot plate.','Write your results in the table.','Wash your hands before you leave the room.','Never pour water into a strong acid.','If anything breaks, tell your instructor before you clean it up.','The experiment should be repeated three times so that you can calculate an average result.']},
{t:'Crew briefing',s:['Good morning, everyone.','We have a full flight today.','The weather is clear along the route.','Expect some turbulence during the descent.','Two passengers will need help when we board.','If you notice anything unusual, please tell me immediately.','Although we are leaving ten minutes late, we should still arrive on time because of the tailwind.']}
];

/* ---------- Yazma ---------- */
// kind: t2 = IELTS görev 2, t1 = IELTS görev 1, em = TOEFL e-posta, ad = TOEFL akademik tartışma
const WKIND = {
t2:{t:'IELTS görev 2: deneme',m:40,min:250,to:'250–290 kelime',l:`<p>Bir görüşü, sorunu ya da iki tarafı tartışırsın. Yazma puanında görev 1’in <b>iki katı</b> ağırlığı var, o yüzden sınavda da 40 dakikayı buna ayır.</p><ol><li><b>Giriş (2 cümle):</b> soruyu kendi kelimelerinle söyle, sonra görüşünü açıkça yaz.</li><li><b>Gelişme 1:</b> tek ana fikir, nedeni, somut örnek.</li><li><b>Gelişme 2:</b> ikinci fikir ya da karşı görüş ve yanıtın.</li><li><b>Sonuç (1–2 cümle):</b> görüşünü yineler, yeni fikir eklemez.</li></ol><p>İlk 5 dakika plan, son 5 dakika kontrol. Sorunun <b>her parçasını</b> yanıtlamadıysan dilin iyi olsa da puan düşer.</p>`,c:['Sorunun her parçasını yanıtladım','Görüşüm girişte belli ve sonuçta aynı','Her gelişme paragrafında tek ana fikir ve bir örnek var','Virgülle bağlanmış iki tam cümle yok','Özne–fiil uyumunu ve a/an/the’yi kontrol ettim','Aynı kelimeyi sürekli yinelemedim']},
t1:{t:'IELTS görev 1: veri anlatma',m:20,min:150,to:'160–190 kelime',l:`<p>Tabloyu ya da grafiği anlatırsın. <b>Yorum ve neden yazma</b>, yalnızca gördüğünü yaz.</p><ol><li><b>Giriş (1 cümle):</b> verinin neyi gösterdiğini kendi kelimelerinle söyle.</li><li><b>Genel bakış (2 cümle):</b> “Overall, …” En büyük iki eğilim, sayı vermeden. Bu bölüm yoksa 6’yı geçmek zor.</li><li><b>İki ayrıntı paragrafı:</b> sayıları gruplayıp karşılaştır. Her rakamı tek tek sayma.</li></ol><p>Kalıplar: <i>rose from X to Y, fell by 10 points, accounted for, twice as high as, whereas, respectively</i>.</p>`,c:['“Overall” ile başlayan bir genel bakış var','En yüksek ve en düşük değerleri yazdım','Sayıları karşılaştırdım, tek tek sıralamadım','Neden ya da kişisel görüş eklemedim','Geçmiş veri için geçmiş zaman kullandım','Yüzde (percent) ile yüzde puanı (percentage points) ayrımına baktım']},
em:{t:'TOEFL: e-posta',m:7,min:80,to:'100–130 kelime',l:`<p>Durum ve <b>üç madde</b> verilir; üçünü de karşılamalısın. 7 dakika var, plan için yalnızca 1 dakika ayır.</p><ol><li>Hitap: <i>Dear Professor Hill,</i> ya da <i>Hi Anna,</i></li><li>İlk cümlede neden yazdığını söyle.</li><li>Her madde için 1–2 cümle.</li><li>Kibar istek: <i>I would be grateful if you could… / Would it be possible to…?</i></li><li>Kapanış: <i>Best regards,</i> ve adın.</li></ol><p>Kime yazdığına göre ton seç. Hocaya “Hey, I want…” yazma.</p>`,c:['Üç maddenin üçünü de karşıladım','Hitap ve kapanış var','Ton, yazdığım kişiye uygun','Ne istediğim ilk iki cümlede belli','Yazım ve noktalamayı kontrol ettim']},
ad:{t:'TOEFL: akademik tartışma',m:10,min:100,to:'110–140 kelime',l:`<p>Bir hocanın sorusu ve iki öğrencinin yanıtı verilir. Sen de tartışmaya katkı yaparsın.</p><ol><li>İlk cümlede görüşünü söyle.</li><li>Bir arkadaşının fikrine değin: <i>I see Emre’s point, but…</i></li><li><b>Yeni</b> bir neden ve somut bir örnek ekle; söylenenleri tekrar etme.</li><li>Bir cümleyle bağla.</li></ol><p>En az 100 kelime. Bir fikri iyi açmak, üç fikri sıralamaktan iyidir.</p>`,c:['Görüşüm ilk iki cümlede belli','Bir arkadaşın fikrine değindim','Onların söylemediği bir neden ekledim','Somut bir örnek verdim','En az 100 kelime yazdım']}
};
const TBL = (cap, rows) => ({ cap, rows });
const WRITING = [
{k:'t2',p:'Some people believe that university students should study whatever they like. Others believe that they should only be allowed to study subjects that will be useful in the future, such as those related to science and technology. Discuss both these views and give your own opinion.',m:`It is sometimes argued that universities should offer only subjects with an obvious practical value, while others maintain that students ought to be free to choose. Although I accept that society needs engineers and scientists, I believe that the choice should belong to the student.

Those who favour useful subjects have a reasonable case. Universities are often supported by public money, and many countries face a shortage of doctors, programmers and technicians. If places were limited to these fields, employers would find the staff they need and fewer graduates would be without work. A young person who completes a nursing degree, for example, can usually find a job within months, which cannot be said of every subject.

However, this argument rests on the assumption that we know which skills will be useful. Twenty years ago few people would have predicted the current demand for experts in online privacy, a field that requires knowledge of law and ethics as well as technology. Moreover, students who are forced into a subject tend to perform poorly, and some leave before graduating, which wastes the very money the policy was intended to save. A motivated historian who has learned to analyse evidence and write clearly may contribute more than an unwilling engineer.

In my view, the better solution is to inform rather than to restrict. Governments could publish reliable figures on employment and offer scholarships in areas of shortage, leaving the final decision to the individual.

In conclusion, while practical subjects deserve support, limiting students to them would be both unfair and short-sighted. People work best at what they have chosen, and the future is too uncertain for anyone else to choose on their behalf.`},
{k:'t2',p:'In many countries, the number of people travelling by plane is increasing. Some people think that governments should tax flights more heavily in order to protect the environment. To what extent do you agree or disagree?',m:`Air travel has never been more popular, and its effect on the climate has led to calls for higher taxes on flying. I largely agree with this proposal, provided that the tax is designed carefully and the income is spent well.

The main argument in favour is one of fairness. A return flight between two continents can produce as much carbon dioxide per passenger as several months of driving, yet in many countries aviation fuel is taxed less than petrol. As a result, a plane ticket is sometimes cheaper than a train ticket for the same journey, although the train is far cleaner. A higher tax would make the price reflect the damage, and some travellers would choose the railway or a video call instead.

There are, nevertheless, valid objections. A single fixed tax hits a family that flies once a year much harder than a business traveller who flies every week. It could also harm islands and remote regions, where there is no realistic alternative. For these reasons I would support a tax that rises with the number of flights a person takes, with exceptions for places that depend on air links.

How the money is used matters just as much. If it simply disappears into the general budget, people will regard it as a punishment. If it pays for better railways and for research into cleaner fuels, it can reduce emissions in the long term as well as discourage unnecessary trips today.

To conclude, I agree that flights should be taxed more heavily, but only through a system that targets frequent flyers and invests the income in cleaner transport.`},
{k:'t2',p:'In some countries, more and more people are choosing to live alone. What are the reasons for this? Is it a positive or negative development?'},
{k:'t2',p:'Some people think that children should begin formal education at a very early age. Others think they should not start school until they are at least seven. Discuss both views and give your own opinion.'},
{k:'t2',p:'Many jobs that used to be done by people are now done by machines and software. Do the advantages of this development outweigh the disadvantages?'},
{k:'t2',p:'In many cities, traffic and air pollution are serious problems. What are the main causes, and what measures could be taken to solve them?'},
{k:'t2',p:'Some employers value practical experience more than formal qualifications. To what extent do you agree or disagree with this approach?'},
{k:'t2',p:'Fewer young people read books for pleasure than in the past. Why is this the case, and what can be done to encourage reading?'},
{k:'t1',p:'The table below shows how people in one city travelled to work in 1990, 2005 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',d:TBL('Travel to work (% of workers)',[['','1990','2005','2020'],['Car','48','55','41'],['Bus','30','20','16'],['Metro','7','14','25'],['Bicycle','4','4','11'],['On foot','11','7','7']]),m:`The table illustrates the means of transport used by commuters in a city in three years between 1990 and 2020.

Overall, the car was the most common choice throughout the period, although its share was lower at the end than at the beginning. The bus became much less popular, whereas the metro and the bicycle gained ground.

In 1990 almost half of all workers (48%) drove to work, and this figure rose to 55% in 2005 before falling sharply to 41% in 2020. The proportion of bus passengers declined in every period, from 30% to 20% and then to 16%, so that it had almost halved by the end.

The metro showed the opposite trend. Only 7% of commuters used it in 1990, but its share doubled to 14% by 2005 and reached a quarter in 2020, when it overtook the bus as the second most popular option. Cycling remained unchanged at 4% for the first fifteen years and then nearly tripled to 11%. Walking, by contrast, fell from 11% to 7% and did not change after 2005.`},
{k:'t1',p:'The table below shows the average number of hours per week that people in four age groups spent on three free-time activities in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',d:TBL('Hours per week, 2023',[['Age','Television','Online video and games','Reading'],['16–24','6','19','2'],['25–44','10','12','3'],['45–64','17','7','4'],['65 +','26','3','7']])},
{k:'t1',p:'The table below gives information about the electricity produced from four sources in one country in 2000, 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',d:TBL('Electricity production (terawatt hours)',[['Source','2000','2010','2020'],['Coal','120','105','48'],['Natural gas','40','78','85'],['Nuclear','60','60','52'],['Wind and solar','1','12','76']])},
{k:'t1',p:'The table below shows the number of passengers and the average delay at three airports in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',d:TBL('Passengers and delays',[['Airport','Passengers 2015 (millions)','Passengers 2025 (millions)','Average delay 2015 (minutes)','Average delay 2025 (minutes)'],['North','42','68','14','23'],['Central','31','33','19','12'],['Bay','9','21','8','9']])},
{k:'em',p:'You borrowed a book from Professor Hill, and it was damaged by rain on your way home. Write an email to Professor Hill. In your email, do the following:\n• Explain what happened to the book\n• Apologise and offer a solution\n• Ask how the professor would like you to proceed',m:`Subject: Your copy of “Modern Physics”

Dear Professor Hill,

I am writing about the copy of “Modern Physics” that you kindly lent me last Tuesday. Unfortunately, I was caught in heavy rain on my way home, and the water got into my bag. The cover is bent and about twenty pages are stained, although the text can still be read.

I am very sorry. I should have wrapped the book properly. I have found a new copy of the same edition online, and I would be happy to order it for you. It could be delivered by Monday.

Would you like me to buy that copy, or would you prefer to choose another solution? I can also bring the damaged book to your office at any time this week.

Best regards,
Deniz`},
{k:'em',p:'You signed up for a weekend photography course, but the organiser has changed the dates and you can no longer attend. Write an email to the organiser, Ms Rossi. In your email, do the following:\n• Explain why the new dates do not suit you\n• Ask about a refund or a place on a later course\n• Request an answer by a certain day'},
{k:'em',p:'Your classmate Daniel missed an important lecture because he was ill. He has asked you for help. Write an email to Daniel. In your email, do the following:\n• Tell him what the lecture was about\n• Offer a way to share your notes\n• Remind him about something that is due soon'},
{k:'em',p:'You live in a student residence, and the heating in your room has not worked for three days. Write an email to the building manager, Mr Olsen. In your email, do the following:\n• Describe the problem and how long it has lasted\n• Explain how it affects you\n• Say when someone can come to repair it'},
{k:'em',p:'Your university wants to close the study room on weekends to save money. Write an email to the dean, Dr Patel. In your email, do the following:\n• Say why the room is important at weekends\n• Suggest another way to save money\n• Offer to help or to discuss the matter'},
{k:'ad',p:'Professor: This week we are discussing work. Many companies now let employees work from home. Should companies require people to come to the office for at least part of the week? Why or why not?\n\nClara: I think they should. New employees learn by watching others, and that is hard to do on a screen.\n\nEmre: I disagree. People waste hours in traffic every week. If the work gets done, it should not matter where.',m:`In my opinion, companies should ask for some office days, but they should give each day a clear purpose. Emre is right that commuting wastes time, and there is little sense in travelling for an hour only to sit in silence and answer emails. However, I would add a reason that Clara did not mention: trust. When colleagues have met in person, they find it easier to admit mistakes and to ask for help. In a project I did last year, our group worked online for a month and nobody said that they were behind schedule. After one afternoon together, two members openly asked for support, and we finished on time. For this reason, one or two shared days a week, used for teamwork rather than routine tasks, seem to me the most sensible balance.`},
{k:'ad',p:'Professor: Some cities have made public transport free for everyone. Is this a good way to spend public money? Why or why not?\n\nMei: Yes. It helps people with low incomes to reach jobs and schools, and it reduces the number of cars.\n\nLucas: I’m not convinced. If buses are free, there will be less money to improve them, and quality matters more than price.'},
{k:'ad',p:'Professor: Should students be allowed to use artificial intelligence tools when they write assignments? Explain your view.\n\nSofia: They should, because they will use these tools at work anyway. Schools ought to prepare us for real life.\n\nDavid: I’m against it. Writing is how we learn to think. If a program does it for us, we lose that skill.'},
{k:'ad',p:'Professor: Governments spend large amounts on exploring space. Do you think this money would be better spent on problems here on Earth?\n\nAisha: I do. Millions of people have no clean water. That should come first.\n\nTom: Space research has given us satellites, weather forecasts and new materials. It solves problems on Earth, too.'},
{k:'ad',p:'Professor: Is it better for young people to choose a career early and specialise, or to try several different jobs first? Give reasons.\n\nNina: Specialising early is better. Doctors and pilots need years of training, so they cannot afford to wait.\n\nOscar: Most eighteen-year-olds don’t know themselves yet. Trying different jobs prevents a costly mistake.'}
];
