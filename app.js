
{
const NAME={ru:'Креа Студия',uz:'Crea Studio',en:'Crea Studio'};
const P=window.P||null,A=P?'/':'',CONTACT='Fattrail'; // P = {l,p,c,n} on the built site; none = preview with #addresses
// address of a page: home, study-COURSE (n = lesson 1.. or 'sertifikat'), or a lab tool
const U=(id,n,l=L)=>{const c=id.startsWith('study-')&&id.slice(6);if(!P)return '#'+id+(n?'-'+n:'');return (l=='ru'?'/':'/'+l+'/')+(id=='home'?'':id=='hall'?'lab/':c?c+'/'+(n?n+'/':''):'lab/'+id+'/')};
let L=P?P.l:'ru';try{if(!P)L=localStorage.kl_l||'ru';if(!['ru','uz','en'].includes(L))L='ru';}catch(e){}
const save=()=>{try{localStorage.kl_l=L}catch(e){}};
const LG=['ru','uz','en'],T=a=>{const x=a[LG.indexOf(L)];return typeof x=='string'?x.replace(/(\d) (?=\d{3})/g,'$1\u00a0'):x},t=(...a)=>T(a),$=s=>document.querySelector(s);

/* ---------- drawings ---------- */
const top_=[112,108,66,56],half=[y=>y<96?13:13+(y-96)*.449,y=>y<86?13:Math.sqrt(Math.max(0,5256-(y-162)**2)),()=>58.5,y=>y<204?30.5:Math.sqrt(Math.max(0,930-(y-204)**2))];
const icons={
blog:'<rect x="42" y="72" width="36" height="54" rx="7" fill="#fff"/><path d="M54 88L70 98L54 108Z" fill="#1f3fd6"/>',
photo:'<path d="M36 86H48L53 78H68L73 86H85V118H36Z" fill="#fff"/><circle cx="60" cy="101" r="11" fill="#2a1019"/><circle cx="57" cy="98" r="4" fill="#8fe0ea"/>',
design:'<path d="M35 118L78 74L88 84L45 126L32 129Z" fill="#fff"/><path d="M78 74L84 68L94 78L88 84Z" fill="#ff6a4d"/>',
video:'<rect x="40" y="90" width="42" height="30" rx="3" fill="#fff"/><path d="M39 87L79 74L82 82L42 95Z" fill="#2a1019"/><path d="M50 83L56 90M63 79L69 86" stroke="#fff" stroke-width="4"/>',
music:'<path d="M50 114V82L76 76V108" fill="none" stroke="#fff" stroke-width="6"/><ellipse cx="44" cy="115" rx="9" ry="7" fill="#fff"/><ellipse cx="70" cy="109" rx="9" ry="7" fill="#fff"/>',
text:'<path d="M40 74H72L82 84V126H40Z" fill="#fff"/><path d="M47 92H74M47 102H74M47 112H66" stroke="#2a1019" stroke-width="4"/>',
sell:'<path d="M40 88H80L84 126H36Z" fill="#fff"/><path d="M50 95V84A10 10 0 0 1 70 84V95" fill="none" stroke="#2a1019" stroke-width="4"/>',
blogger:'<path d="M34 72H86Q92 72 92 78V108Q92 114 86 114H62L46 128V114H34Q28 114 28 108V78Q28 72 34 72Z" fill="#fff"/><path d="M60 106Q42 94 48 85Q55 78 60 87Q65 78 72 85Q78 94 60 106Z" fill="#ff6a4d"/>',
phone:'<rect x="34" y="68" width="52" height="34" rx="5" fill="#fff"/><circle cx="60" cy="85" r="9" fill="#2a1019"/><path d="M60 104L42 130M60 104L78 130M60 104V130" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
edit:'<path d="M28 82H92V124H28Z" fill="#fff"/><path d="M28 70L90 60L92 72L30 82Z" fill="#2a1019"/><path d="M40 68L48 79M56 65.500L64 76.500M72 63L80 74" stroke="#fff" stroke-width="5"/><path d="M53 92L73 103L53 114Z" fill="#ff6a4d"/>'};
const D=[
['blogger',1,'#a45be0'],['phone',0,'#2bb9d0'],['edit',2,'#f4558f'],
['blog',0,'#4a68f5'],['photo',1,'#22b8ac'],['design',2,'#ffb340'],['video',3,'#d844bd'],['music',1,'#8a63f2'],['text',2,'#2fb981'],['sell',0,'#e8455c']];
// Rendered pictures (render/flasks.py): img/gK = empty glass of shape K, img/ID = the same glass full. The page crops the full one at the level.
const im=(n,x='')=>`<image href="${A}img/${n}.webp" y="-34" width="200" height="290" ${x}/>`;
const liquid=(id,p)=>{if(p<=0)return '';const[,k,c]=D.find(d=>d[0]==id),y=238-(238-top_[k])*p,h=half[k](y),e=Math.max(1.5,h*.14);
return `<svg y="${y}" width="200" height="${256-y}" viewBox="0 ${y} 200 ${256-y}">${im(id)}</svg><ellipse cx="100" cy="${y}" rx="${h}" ry="${e}" fill="${c}"/><ellipse cx="100" cy="${y}" rx="${h}" ry="${e}" fill="url(#surf)" stroke="#fffb" stroke-width=".8"/>`};
const star=(x,y,q,d)=>`<path class="tw" style="animation-delay:${d}s;transform-origin:${x}px ${y}px" d="M${x} ${y-q}Q${x+q*.1} ${y-q*.1} ${x+q} ${y}Q${x+q*.1} ${y+q*.1} ${x} ${y+q}Q${x-q*.1} ${y+q*.1} ${x-q} ${y}Q${x-q*.1} ${y-q*.1} ${x} ${y-q}Z" fill="#fff"/>`;
const flask=(id,p=level(id))=>{const i=D.findIndex(d=>d[0]==id),[,k,c]=D[i],a=i*.7%3;
return `<svg class="fl" viewBox="0 -34 200 290" aria-hidden="true"><ellipse cx="104" cy="243" rx="${k==3?52:86}" ry="10" fill="url(#shad)"/><ellipse cx="104" cy="244" rx="${k==3?34:60}" ry="5" fill="${c}" opacity="${p>0?.5:0}"/>
${im('g'+k)}<g class="lq">${liquid(id,p)}</g>${im('g'+k,`clip-path="url(#m${k})"`)}
<g transform="translate(100 ${[195,178,186,156][k]}) scale(${k==3?.5:.6}) translate(-60 -${id=='phone'?99:id=='sell'?98:98})">${mark(id)}</g>
${[star(118,-14,13,a)+star(52,176,10,a+1.1)+star(146,150,7,a+2),star(118,-14,13,a)+star(42,122,12,a+1.1)+star(160,176,8,a+2),star(146,32,14,a)+star(46,92,10,a+1.1)+star(152,150,8,a+2),star(122,-16,13,a)+star(74,84,9,a+1.1)+star(130,190,7,a+2)][k]}</svg>`};
const mark=id=>icons[id].replace(/#fff\b/g,'url(#gold)').replace(/#2a1019|#1f3fd6/g,'#1c070e').replace(/#8fe0ea|#ffd9a8/g,'#ffe9bd');
const level=()=>1;
const pic=(o,alt='',raw='')=>`<img src="${A}img/${o}${raw}.webp" width="1000" height="750" alt="${alt}">`;

/* ---------- content: every item is [ru, uz] ---------- */
// Blogger answers by topic, same order as the topics in C.blog.r[0].w. sc = script of Monday's reel, fr = opening lines, cap = caption, st = stories, ho = ideas for the five HOL dates, why = first frame.
const HOL=[['1 января, Новый год','1-yanvar, Yangi yil','1 January, New Year'],['14 января, День защитников Родины','14-yanvar, Vatan himoyachilari kuni','14 January, Defenders’ Day'],['8 марта, Женский день','8-mart, Xotin-qizlar kuni','8 March, Women’s Day'],['Около 10 марта, Рамазан хайит, точную дату объявят позже','10-mart atrofida, Ramazon hayiti, aniq sana keyinroq e’lon qilinadi','Around 10 March, Eid al-Fitr, the exact date is announced later'],['21 марта, Навруз','21-mart, Navro‘z','21 March, Navruz']];
const BLOG=[
{ru:{sc:`0–3 с. Купюры на столе. «Ужин на всю семью за пятьдесят тысяч?»
3–8 с. Продукты крупно, рядом цены.
8–15 с. Быстрая нарезка, казан, пар.
15–18 с. Полная тарелка. «Хватило всем».
18–20 с. «Какую сумму взять завтра?»`,fr:`1. Пятьдесят тысяч, четверо голодных, один казан.
2. Осталось десять минут до прихода гостей.
3. Угадайте, что идёт дальше.
4. Один продукт, три блюда.
5. Сколько это стоит на базаре и в кафе?
6. Вот что бывает, если не дать тесту отдохнуть.`,cap:`Пятьдесят тысяч сумов, четверо голодных и один казан. Напишите в комментариях сумму, на которую приготовить завтра.

#рецепты #ташкент #ужин #бюджетно`,st:`1. Фото стола и вопрос: «Кто уже позавтракал?»
2. Пять секунд, как режете овощи, без слов.
3. Опрос: «Острое или нет?»
4. Готовое блюдо и цена продуктов.
5. «Пришлите фото своего ужина, лучшие покажу завтра».`,ho:['три салата, которые готовят заранее','плов для папы, готовят дети','завтрак маме за 15 минут','как накрывают стол в вашей семье','сумаляк от казана до пиалы'],why:'Начните с готового блюда крупным планом: пар, хруст, разрез. Продукты и нарезку покажите после.'},
uz:{sc:`0–3 s. Stol ustida pul. «Ellik mingga butun oilaga kechki ovqat?»
3–8 s. Mahsulotlar yaqindan, yonida narxi.
8–15 s. Tez to‘g‘rash, qozon, bug‘.
15–18 s. To‘la likopcha. «Hammaga yetdi».
18–20 s. «Ertaga qancha pulga pishiray?»`,fr:`1. Ellik ming so‘m, to‘rt kishi, bitta qozon.
2. Mehmonlar kelishiga o‘n daqiqa qoldi.
3. Endi nima solinishini toping.
4. Bitta masalliq, uchta taom.
5. Bu bozorda qancha, kafeda qancha?
6. Xamirga dam bermasangiz, mana nima bo‘ladi.`,cap:`Ellik ming so‘m, to‘rt kishi va bitta qozon. Ertaga qancha pulga pishiray? Izohda yozing.

#retsept #toshkent #kechkiovqat #tejamkor`,st:`1. Stol surati va savol: «Kim nonushta qilib bo‘ldi?»
2. Besh soniya sabzavot to‘g‘raysiz, so‘zsiz.
3. So‘rovnoma: «Achchiqmi yoki yo‘qmi?»
4. Tayyor taom va masalliqlar narxi.
5. «Kechki ovqatingiz suratini yuboring, eng yaxshilarini ertaga ko‘rsataman».`,ho:['oldindan tayyorlanadigan uchta salat','dadamga palov, bolalar pishiradi','onamga 15 daqiqada nonushta','oilangizda dasturxon qanday tuzaladi','sumalak qozondan piyolagacha'],why:'Tayyor taomni yaqindan ko‘rsatib boshlang: bug‘, qarsillash, kesilgan joyi. Masalliq va to‘g‘rashni keyin ko‘rsating.'},
en:{sc:`0–3 s. Banknotes on the table. “Dinner for the whole family for fifty thousand?”
3–8 s. Close-ups of the ingredients with their prices.
8–15 s. Quick chopping, the cauldron, steam.
15–18 s. A full plate. “Enough for everyone.”
18–20 s. “How much should I spend tomorrow?”`,fr:`1. Fifty thousand soum, four hungry people, one pot.
2. Ten minutes until the guests arrive.
3. Guess what goes in next.
4. One ingredient, three dishes.
5. What does this cost at the bazaar and in a café?
6. This is what happens if you don’t rest the dough.`,cap:`Fifty thousand soum, four hungry people and one pot. Tell me in the comments how much I should spend tomorrow.

#recipes #tashkent #dinner #budgetmeals`,st:`1. A photo of the table and a question: “Who’s had breakfast?”
2. Five seconds of chopping vegetables, no words.
3. A poll: “Spicy or not?”
4. The finished dish and what it cost.
5. “Send me a photo of your dinner, I’ll show the best ones tomorrow.”`,ho:['three salads you can make ahead','plov for dad, cooked by the kids','breakfast for mum in 15 minutes','how your family sets the table','sumalak from the cauldron to the bowl'],why:'Open with the finished dish up close: steam, crunch, the cut. Show the ingredients and chopping after that.'}},
{ru:{sc:`0–3 с. Лицо без макияжа, рядом часы. «До выхода семь минут».
3–8 с. Тон и консилер, движения быстрые, камера близко.
8–14 с. Брови, тушь, румяна. На экране идёт время.
14–17 с. Поворот к окну, готовый образ.
17–20 с. «Сколько минут уходит у вас?»`,fr:`1. Семь минут до выхода, начинаем.
2. Этот шаг пропускают почти все.
3. Одна половина лица с базой, вторая без.
4. Три средства, больше ничего не нужно.
5. Почему тон скатывается к обеду?
6. Кисть за двадцать тысяч против кисти за двести.`,cap:`Семь минут, пять средств и выход из дома вовремя. Что из этого вы пропускаете по утрам?

#макияж #ташкент #утро #бьютисоветы`,st:`1. Косметичка на столе и вопрос: «Что лишнее?»
2. Утренний уход, пять секунд на шаг.
3. Опрос: «Матовая помада или блеск?»
4. До и после при одном и том же свете.
5. «Задайте вопрос об уходе, отвечу вечером».`,ho:['блестящий макияж, который не осыпается','уход для мужчин в подарок, три средства','образ для мамы за 10 минут','лёгкий макияж для гостей','весенний образ к платью из атласа'],why:'Покажите готовый образ или половину лица «до», половину «после». Средства на столе покажите позже.'},
uz:{sc:`0–3 s. Makiyajsiz yuz, yonida soat. «Chiqishga yetti daqiqa qoldi».
3–8 s. Ton va konsiler, harakatlar tez, kamera yaqin.
8–14 s. Qosh, tush, rumyana. Ekranda vaqt ketyapti.
14–17 s. Derazaga burilish, tayyor obraz.
17–20 s. «Sizga necha daqiqa kerak bo‘ladi?»`,fr:`1. Chiqishga yetti daqiqa, boshladik.
2. Bu qadamni deyarli hamma tashlab ketadi.
3. Yuzning bir tomoni bazali, ikkinchisi bazasiz.
4. Uchta vosita, boshqa hech narsa kerak emas.
5. Nega ton tushgacha yig‘ilib qoladi?
6. Yigirma minglik mo‘yqalam va ikki yuz minglik mo‘yqalam.`,cap:`Yetti daqiqa, beshta vosita va uydan o‘z vaqtida chiqish. Ertalab shulardan qaysi birini tashlab ketasiz?

#makiyaj #toshkent #ertalab #gozallik`,st:`1. Stolda kosmetichka va savol: «Qaysi biri ortiqcha?»
2. Ertalabki parvarish, har qadamga besh soniya.
3. So‘rovnoma: «Mat pomadami yoki blesk?»
4. Bir xil yorug‘likda oldin va keyin.
5. «Parvarish haqida savol bering, kechqurun javob beraman».`,ho:['to‘kilmaydigan yaltiroq makiyaj','erkaklarga sovg‘a, uchta parvarish vositasi','onam uchun 10 daqiqada obraz','mehmonga borish uchun yengil makiyaj','atlas ko‘ylakka mos bahorgi obraz'],why:'Tayyor obrazni yoki yuzning yarmi «oldin», yarmi «keyin» holatini ko‘rsating. Stoldagi vositalarni keyinroq ko‘rsatasiz.'},
en:{sc:`0–3 s. A bare face, a clock beside it. “Seven minutes until I leave.”
3–8 s. Foundation and concealer, quick moves, camera close.
8–14 s. Brows, mascara, blush. A timer runs on screen.
14–17 s. A turn to the window, the finished look.
17–20 s. “How many minutes do you need?”`,fr:`1. Seven minutes until I leave, let’s go.
2. Almost everyone skips this step.
3. Half my face with primer, half without.
4. Three products, that’s all you need.
5. Why does foundation gather by lunchtime?
6. A twenty-thousand brush against a two-hundred-thousand one.`,cap:`Seven minutes, five products and out of the door on time. Which one do you skip in the morning?

#makeup #tashkent #morning #beautytips`,st:`1. A make-up bag on the table and a question: “What doesn’t belong?”
2. Morning skincare, five seconds a step.
3. A poll: “Matte lipstick or gloss?”
4. Before and after in the same light.
5. “Ask me about skincare, I’ll answer tonight.”`,ho:['glitter make-up that stays put','a skincare gift for men, three products','a look for mum in 10 minutes','light make-up for visiting family','a spring look to match an atlas dress'],why:'Show the finished look, or half the face “before” and half “after”. Keep the products on the table for later.'}},
{ru:{sc:`0–3 с. Закрытая коробка на столе. «Приехало сегодня утром».
3–7 с. Разрезаете скотч, крупно руки и бумага.
7–14 с. Достаёте три вещи, каждую две секунды, цена на экране.
14–17 с. Любимая вещь отдельно, близко.
17–20 с. «Какую отложить для вас?»`,fr:`1. Эту коробку мы ждали три недели.
2. Одну вещь из этой партии мы оставили бы себе.
3. Что можно взять до ста тысяч?
4. Покажу брак, который мы вернули.
5. Два одинаковых товара, разная цена. Почему?
6. Собираем заказ, который уезжает через час.`,cap:`Новая партия уже на полках. Напишите номер вещи из видео, пришлём цену и размеры.

#новинки #ташкент #магазин #доставка`,st:`1. Закрытая коробка и вопрос: «Что внутри?»
2. Распаковка, пять секунд.
3. Опрос: «Синяя или зелёная?»
4. Вещь на вас или в интерьере, цена на экране.
5. «Ответьте на сторис, отложим до вечера».`,ho:['подарки до ста тысяч, подборка','три подарка для папы и брата','подарок маме с бесплатной упаковкой','что принести в гости, если не знаете вкус','новая посуда к праздничному столу'],why:'Начните с самой красивой вещи и цены. Полку, вывеску и коробку покажите после.'},
uz:{sc:`0–3 s. Stolda yopiq quti. «Bugun ertalab keldi».
3–7 s. Skotchni kesasiz, qo‘l va qog‘oz yaqindan.
7–14 s. Uchta narsani olasiz, har biriga ikki soniya, narxi ekranda.
14–17 s. Eng yoqqan narsa alohida, yaqindan.
17–20 s. «Sizga qaysi birini olib qo‘yay?»`,fr:`1. Bu qutini uch hafta kutdik.
2. Shu partiyadan bittasini o‘zimizga olib qolardik.
3. Yuz minggacha nima olsa bo‘ladi?
4. Qaytarib yuborgan brakni ko‘rsataman.
5. Ikkita bir xil tovar, narxi har xil. Nega?
6. Bir soatdan keyin ketadigan buyurtmani yig‘amiz.`,cap:`Yangi tovarlar javonda. Videodagi buyum raqamini yozing, narxi va o‘lchamlarini yuboramiz.

#yangiliklar #toshkent #dokon #yetkazibberish`,st:`1. Yopiq quti va savol: «Ichida nima bor?»
2. Qutini ochish, besh soniya.
3. So‘rovnoma: «Ko‘kmi yoki yashil?»
4. Buyum o‘zingizda yoki xonada, narxi ekranda.
5. «Storisga javob yozing, kechgacha olib qo‘yamiz».`,ho:['yuz minggacha sovg‘alar to‘plami','ota va akaga uchta sovg‘a','onaga sovg‘a, qadoqlash bepul','didini bilmasangiz, mehmonga nima olib borish kerak','bayram dasturxoni uchun yangi idishlar'],why:'Eng chiroyli buyum va narxidan boshlang. Javon, peshlavha va qutini keyin ko‘rsating.'},
en:{sc:`0–3 s. A closed box on the table. “This came in this morning.”
3–7 s. You cut the tape, hands and paper up close.
7–14 s. Three items come out, two seconds each, price on screen.
14–17 s. Your favourite on its own, close.
17–20 s. “Which one shall I put aside for you?”`,fr:`1. We waited three weeks for this box.
2. There’s one thing in this batch we’d keep for ourselves.
3. What can you get for under a hundred thousand?
4. Here’s the faulty item we sent back.
5. Two identical products, two prices. Why?
6. Packing an order that leaves in an hour.`,cap:`The new delivery is on the shelves. Send us the number of the item in the video and we’ll reply with the price and sizes.

#newin #tashkent #shop #delivery`,st:`1. A closed box and a question: “What’s inside?”
2. Unpacking, five seconds.
3. A poll: “Blue or green?”
4. The item on you or at home, price on screen.
5. “Reply to this story and we’ll hold it until tonight.”`,ho:['gifts under a hundred thousand','three gifts for a father or brother','a gift for mum with free wrapping','what to bring when you don’t know their taste','new tableware for the festive table'],why:'Open with the most beautiful item and its price. Show the shelf, the sign and the box afterwards.'}},
{ru:{sc:`0–3 с. Коврик у кровати, таймер на 5:00. «Инвентарь не нужен».
3–7 с. Приседания, вид сбоку.
7–11 с. Отжимания от стола, показываете и лёгкий вариант.
11–16 с. Планка, на экране бегут секунды.
16–20 с. Таймер звенит. «Кто завтра со мной?»`,fr:`1. Пять минут, коврик и никаких отговорок.
2. Колени болят после приседаний? Проверьте вот это.
3. Первая тренировка и десятая, найдите разницу.
4. Самое сложное упражнение стоит в начале.
5. Планка, тридцать секунд. Засекаем вместе.
6. Зал не нужен, хватит стула.`,cap:`Пять минут утром, без зала и инвентаря. Новичкам: делайте в своём темпе и остановитесь, если больно. Отметьте друга, с которым начнёте завтра.

#тренировкадома #ташкент #зарядка #спорт`,st:`1. Кроссовки у двери и вопрос: «Идём?»
2. Разминка, пять секунд, без слов.
3. Опрос: «Утром или вечером?»
4. Одно упражнение: как правильно и как нет.
5. «Напишите, сколько продержались в планке».`,ho:['тренировка на 10 минут после застолья','отжимания вместе с папой или братом','зарядка с мамой, стул вместо тренажёра','лёгкая прогулка вместо зала','игры во дворе всей семьёй'],why:'Начните с движения: прыжок, планка, таймер. Рассказ о себе и о программе оставьте на конец.'},
uz:{sc:`0–3 s. Karavot yonida gilamcha, taymer 5:00. «Jihoz kerak emas».
3–7 s. O‘tirib-turish, yon tomondan.
7–11 s. Stolga tayanib otjimaniye, yengil usulini ham ko‘rsatasiz.
11–16 s. Planka, ekranda soniyalar yuradi.
16–20 s. Taymer jiringlaydi. «Ertaga kim men bilan?»`,fr:`1. Besh daqiqa, gilamcha va hech qanday bahona yo‘q.
2. O‘tirib-turgandan keyin tizza og‘riydimi? Mana buni tekshiring.
3. Birinchi va o‘ninchi mashg‘ulot, farqini toping.
4. Eng qiyin mashq boshida turadi.
5. Planka, o‘ttiz soniya. Birga vaqt olamiz.
6. Zal shart emas, stul yetadi.`,cap:`Ertalab besh daqiqa, zalsiz va jihozsiz. Yangi boshlaganlarga: o‘z tezligingizda bajaring, og‘risa to‘xtang. Ertaga birga boshlaydigan do‘stingizni belgilang.

#uydamashq #toshkent #badantarbiya #sport`,st:`1. Eshik oldida krossovka va savol: «Ketdikmi?»
2. Qizishish mashqi, besh soniya, so‘zsiz.
3. So‘rovnoma: «Ertalabmi yoki kechqurun?»
4. Bitta mashq: to‘g‘ri va noto‘g‘ri usuli.
5. «Plankada necha soniya turdingiz, yozing».`,ho:['bayram dasturxonidan keyin 10 daqiqalik mashq','ota yoki aka bilan birga otjimaniye','ona bilan badantarbiya, trenajyor o‘rniga stul','zal o‘rniga yengil sayr','butun oila bilan hovlidagi o‘yinlar'],why:'Harakatdan boshlang: sakrash, planka, taymer. O‘zingiz va dastur haqidagi gapni oxiriga qoldiring.'},
en:{sc:`0–3 s. A mat by the bed, a timer at 5:00. “No equipment.”
3–7 s. Squats, filmed from the side.
7–11 s. Push-ups against a table, with an easier version.
11–16 s. Plank, seconds running on screen.
16–20 s. The timer rings. “Who’s joining me tomorrow?”`,fr:`1. Five minutes, a mat and no excuses.
2. Knees hurt after squats? Check this.
3. Workout one and workout ten, spot the difference.
4. The hardest exercise comes first.
5. Plank, thirty seconds. Let’s time it together.
6. You don’t need a gym, a chair will do.`,cap:`Five minutes in the morning, no gym, no equipment. New to this? Go at your own pace and stop if it hurts. Tag a friend who’ll start with you tomorrow.

#homeworkout #tashkent #morningexercise #sport`,st:`1. Trainers by the door and a question: “Shall we?”
2. A warm-up, five seconds, no words.
3. A poll: “Morning or evening?”
4. One exercise: the right way and the wrong way.
5. “Tell me how long you held the plank.”`,ho:['a 10-minute workout after the feast','push-ups with your dad or brother','morning exercises with mum, a chair for equipment','a gentle walk instead of the gym','garden games for the whole family'],why:'Open with movement: a jump, a plank, a timer. Leave the talk about yourself and the programme for the end.'}},
{ru:{sc:`0–3 с. Окно поезда или машины, рассвет. «Один день в Самарканде».
3–8 с. Три места, по полторы секунды каждое.
8–13 с. Еда крупно и цена на экране.
13–17 с. Тихий кадр: узор, тень, шаги.
17–20 с. «Сколько стоил день, смотрите в подписи».`,fr:`1. Выехали в шесть утра, вернулись к ужину.
2. Весь день стоил меньше, чем вы думаете.
3. Сюда туристы обычно не доходят.
4. Одну вещь мы зря не взяли с собой.
5. Горы за один день, без палатки. Реально?
6. Этот вид открывается через десять минут пути.`,cap:`Самарканд за один день: дорога, обед и три места без спешки. Вышло [ваша сумма] на человека. Куда поехать в следующий раз?

#самарканд #узбекистан #путешествия #выходные`,st:`1. Рюкзак и вопрос: «Что забыли положить?»
2. Дорога, пять секунд из окна.
3. Опрос: «Горы или озеро?»
4. Обед в пути и его цена.
5. «Посоветуйте место на выходные, съезжу и покажу».`,ho:['куда съездить на один день, если холодно','поездка с папой: рыбалка или горы','мамин выходной: парк, чай, фото','к родным в другой город, дорога в кадрах','первые цветы, где их увидеть'],why:'Поставьте самый красивый вид первым кадром. Сборы и дорогу покажите после него.'},
uz:{sc:`0–3 s. Poyezd yoki mashina oynasi, tong. «Samarqandda bir kun».
3–8 s. Uchta joy, har biriga bir yarim soniya.
8–13 s. Taom yaqindan, narxi ekranda.
13–17 s. Sokin kadr: naqsh, soya, qadamlar.
17–20 s. «Bir kun qanchaga tushgani matnda».`,fr:`1. Ertalab oltida chiqdik, kechki ovqatga qaytdik.
2. Butun kun siz o‘ylagandan arzonga tushdi.
3. Bu yerga sayyohlar odatda yetib kelmaydi.
4. Bitta narsani olmaganimizga afsuslandik.
5. Bir kunda toqqa, chodirsiz. Bo‘ladimi?
6. Bu manzara o‘n daqiqalik yo‘ldan keyin ochiladi.`,cap:`Samarqand bir kunda: yo‘l, tushlik va shoshilmasdan uchta joy. Bir kishiga [sizning summangiz] ketdi. Keyingi safar qayerga boraylik?

#samarqand #ozbekiston #sayohat #damolish`,st:`1. Ryukzak va savol: «Nimani unutdim?»
2. Yo‘l, oynadan besh soniya.
3. So‘rovnoma: «Tog‘mi yoki ko‘lmi?»
4. Yo‘ldagi tushlik va narxi.
5. «Dam olish kuniga joy tavsiya qiling, borib ko‘rsataman».`,ho:['sovuqda bir kunga qayerga borish mumkin','ota bilan sayohat: baliq ovi yoki tog‘','onaning dam olish kuni: bog‘, choy, surat','boshqa shahardagi qarindoshlarga, yo‘l kadrlarda','birinchi gullarni qayerda ko‘rish mumkin'],why:'Eng chiroyli manzarani birinchi kadrga qo‘ying. Yig‘inish va yo‘lni undan keyin ko‘rsating.'},
en:{sc:`0–3 s. A train or car window at dawn. “One day in Samarkand.”
3–8 s. Three places, a second and a half each.
8–13 s. The food up close, its price on screen.
13–17 s. A quiet shot: a pattern, a shadow, footsteps.
17–20 s. “What the day cost is in the caption.”`,fr:`1. We left at six and were back for dinner.
2. The whole day cost less than you’d think.
3. Tourists don’t usually make it this far.
4. There’s one thing we should have packed.
5. The mountains in a day, no tent. Possible?
6. This view is a ten-minute walk away.`,cap:`Samarkand in a day: the journey, lunch and three places without rushing. It came to [your total] per person. Where should I go next?

#samarkand #uzbekistan #travel #weekend`,st:`1. A backpack and a question: “What did I forget?”
2. The road, five seconds from the window.
3. A poll: “Mountains or a lake?”
4. Lunch on the way and its price.
5. “Suggest a place for the weekend, I’ll go and show you.”`,ho:['where to go for a day when it’s cold','a trip with dad: fishing or mountains','mum’s day off: a park, tea, photos','visiting family in another city, the journey in shots','the first flowers and where to see them'],why:'Put the most beautiful view in the first frame. Show the packing and the road after it.'}},
{ru:{sc:`0–3 с. Будильник и кружка. «Мой рабочий день за двадцать секунд».
3–8 с. Дорога и рабочее место, быстрые кадры.
8–14 с. Самое интересное дело дня, руки крупно.
14–17 с. Что пошло не так и как решили.
17–20 с. «А кем работаете вы?»`,fr:`1. Об этом в моей профессии молчат.
2. Мой рабочий день начинается не с кофе.
3. Ошибка новичка, которую видно сразу.
4. Что лежит в моей рабочей сумке?
5. Три вопроса, которые задают на каждом собеседовании.
6. Сколько на самом деле длится мой обед?`,cap:`Один обычный рабочий день, без прикрас. Спросите в комментариях о моей профессии, на самый частый вопрос отвечу в следующем видео.

#работа #ташкент #профессия #карьера`,st:`1. Рабочий стол и вопрос: «Кем я работаю?»
2. Пять секунд процесса, без лиц коллег.
3. Опрос: «Офис или работа на выезде?»
4. Инструмент дня и зачем он нужен.
5. «Задайте вопрос о профессии, отвечу вечером».`,ho:['итоги года на работе в девяти кадрах','профессия отца или деда, короткая история','женщины нашей команды, по одному кадру, с их согласия','как поздравить коллег, готовый текст','субботник или украшение офиса за 20 секунд'],why:'Начните с самого необычного момента работы. Дорогу и рабочий стол покажите после него.'},
uz:{sc:`0–3 s. Budilnik va krujka. «Ish kunim yigirma soniyada».
3–8 s. Yo‘l va ish joyi, tez kadrlar.
8–14 s. Kunning eng qiziq ishi, qo‘llar yaqindan.
14–17 s. Nima chappa ketdi va qanday hal qildik.
17–20 s. «Siz kim bo‘lib ishlaysiz?»`,fr:`1. Kasbimda bu haqda gapirishmaydi.
2. Ish kunim qahvadan boshlanmaydi.
3. Yangi boshlovchining darrov ko‘rinadigan xatosi.
4. Ish sumkamda nima bor?
5. Har bir suhbatda beriladigan uchta savol.
6. Tushligim aslida necha daqiqa davom etadi?`,cap:`Oddiy bir ish kuni, bezaksiz. Kasbim haqida izohda savol bering, eng ko‘p berilganiga keyingi videoda javob beraman.

#ish #toshkent #kasb #karyera`,st:`1. Ish stoli va savol: «Men kim bo‘lib ishlayman?»
2. Besh soniya jarayon, hamkasblarning yuzisiz.
3. So‘rovnoma: «Ofismi yoki ko‘chma ish?»
4. Kun asbobi va u nimaga kerak.
5. «Kasbim haqida savol bering, kechqurun javob beraman».`,ho:['ishdagi yil yakuni to‘qqiz kadrda','ota yoki bobo kasbi, qisqa hikoya','jamoamiz ayollari, bittadan kadr, roziligi bilan','hamkasblarni qanday tabriklash, tayyor matn','hashar yoki ofisni bezash 20 soniyada'],why:'Ishning eng noodatiy lahzasidan boshlang. Yo‘l va ish stolini undan keyin ko‘rsating.'},
en:{sc:`0–3 s. An alarm clock and a mug. “My working day in twenty seconds.”
3–8 s. The commute and the workplace, quick shots.
8–14 s. The most interesting job of the day, hands up close.
14–17 s. What went wrong and how it was fixed.
17–20 s. “What do you do for a living?”`,fr:`1. Nobody in my job talks about this.
2. My working day doesn’t start with coffee.
3. A beginner’s mistake you can spot at once.
4. What’s in my work bag?
5. Three questions they ask at every interview.
6. How long is my lunch break really?`,cap:`One ordinary working day, nothing polished. Ask about my job in the comments and I’ll answer the most common question in the next video.

#work #tashkent #myjob #career`,st:`1. A desk and a question: “What’s my job?”
2. Five seconds of the process, no colleagues’ faces.
3. A poll: “Office or out on site?”
4. Tool of the day and what it’s for.
5. “Ask me about my job, I’ll answer tonight.”`,ho:['your year at work in nine shots','your father’s or grandfather’s job, a short story','the women on our team, one shot each, with their consent','how to congratulate colleagues, a ready text','a clean-up day or decorating the office in 20 seconds'],why:'Open with the most unusual moment of your job. Show the commute and the desk after it.'}},
{ru:{sc:`0–3 с. Часы 7:50, портфель на полу. «До школы десять минут».
3–8 с. Завтрак, форма, поиски второго носка.
8–13 с. Собираем портфель по списку на двери.
13–17 с. Дверь закрывается, тишина.
17–20 с. «Что вы забываете чаще всего?»`,fr:`1. Десять минут до школы, а носок один.
2. Этот список на двери спас наши утра.
3. Что ребёнок отвечает на вопрос «как дела в школе?»
4. Пять игр, для которых хватит стола и бумаги.
5. Бабушка делает это быстрее всех нас.
6. Вечер без телефона, пробуем всей семьёй.`,cap:`Наш способ собраться в школу за десять минут: список на двери и портфель с вечера. А что помогает вам? Поделитесь, пригодится всем родителям.

#семья #ташкент #школа #мамыипапы`,st:`1. Утренняя кухня и вопрос: «Кто уже встал?»
2. Пять секунд сборов, лицо ребёнка можно не показывать.
3. Опрос: «Портфель с вечера или утром?»
4. Рисунок или поделка дня.
5. «Во что вы играете дома? Соберу список».`,ho:['ёлочная игрушка из бумаги с ребёнком','подарок папе своими руками','письмо маме, читаем вслух','как дети помогают накрывать на стол','сажаем цветок и ведём дневник роста'],why:'Начните со смешного или узнаваемого момента: один носок, пустой портфель. Объяснения дайте потом.'},
uz:{sc:`0–3 s. Soat 7:50, sumka polda. «Maktabgacha o‘n daqiqa».
3–8 s. Nonushta, forma, ikkinchi paypoqni qidirish.
8–13 s. Eshikdagi ro‘yxat bo‘yicha sumkani yig‘amiz.
13–17 s. Eshik yopiladi, jimlik.
17–20 s. «Siz ko‘pincha nimani unutasiz?»`,fr:`1. Maktabgacha o‘n daqiqa, paypoq esa bitta.
2. Eshikdagi shu ro‘yxat ertalablarimizni qutqardi.
3. «Maktabda ishlar qanday?» degan savolga bola nima deydi?
4. Stol va qog‘oz yetadigan beshta o‘yin.
5. Buvim buni hammamizdan tez qiladi.
6. Telefonsiz oqshom, butun oila sinab ko‘ramiz.`,cap:`Maktabga o‘n daqiqada tayyorlanish usulimiz: eshikdagi ro‘yxat va kechqurun yig‘ilgan sumka. Sizga nima yordam beradi? Yozing, hamma ota-onalarga foydasi tegadi.

#oila #toshkent #maktab #otaonalar`,st:`1. Ertalabki oshxona va savol: «Kim uyg‘ondi?»
2. Besh soniya tayyorgarlik, bolaning yuzini ko‘rsatmasa ham bo‘ladi.
3. So‘rovnoma: «Sumka kechqurunmi yoki ertalab?»
4. Kun rasmi yoki qo‘l ishi.
5. «Uyda nima o‘ynaysizlar? Ro‘yxat tuzaman».`,ho:['bola bilan qog‘ozdan archa o‘yinchog‘i','otaga qo‘lbola sovg‘a','onaga xat, ovoz chiqarib o‘qiymiz','bolalar dasturxon tuzashga qanday yordam beradi','gul ekamiz va o‘sish kundaligini yuritamiz'],why:'Kulgili yoki tanish lahzadan boshlang: bitta paypoq, bo‘sh sumka. Tushuntirishni keyin bering.'},
en:{sc:`0–3 s. The clock says 7:50, a school bag on the floor. “Ten minutes until school.”
3–8 s. Breakfast, uniform, the hunt for the second sock.
8–13 s. Packing the bag from a list on the door.
13–17 s. The door closes, silence.
17–20 s. “What do you forget most often?”`,fr:`1. Ten minutes until school and only one sock.
2. This list on the door saved our mornings.
3. What a child says when you ask “how was school?”
4. Five games that need only a table and paper.
5. Grandma does this faster than any of us.
6. An evening without phones, the whole family tries it.`,cap:`How we get ready for school in ten minutes: a list on the door and the bag packed the night before. What helps you? Share it, other parents will thank you.

#family #tashkent #school #parents`,st:`1. The kitchen in the morning and a question: “Who’s up?”
2. Five seconds of getting ready, you don’t have to show your child’s face.
3. A poll: “Pack the bag at night or in the morning?”
4. Drawing or craft of the day.
5. “What do you play at home? I’ll make a list.”`,ho:['a paper tree decoration made with your child','a handmade gift for dad','a letter to mum, read aloud','how children help to set the table','planting a flower and keeping a growth diary'],why:'Open with a funny, familiar moment: one sock, an empty bag. Explain things afterwards.'}}];
const C={
blog:{n:['Блогер','Bloger','Blogger'],d:['Выберите свою тему, и всё ниже будет про неё: план, сценарий, подпись, сторис','Mavzuingizni tanlang, pastdagi hammasi shu haqda bo‘ladi: reja, ssenariy, matn, storis','Pick your topic and everything below will be about it: plan, script, caption, stories'],bot:'kreator_assistant_bot',w:[
[['Еда','Taomlar','Food'],[['Рилс: ужин на семью за 50 000 сумов','Reels: 50 000 so‘mga oilaviy kechki ovqat','Reel: a family dinner for 50,000 soum'],['Карусель: 5 ошибок в тесте для самсы','Karusel: somsa xamiridagi 5 ta xato','Carousel: 5 mistakes in samsa dough'],['Рилс: рецепт мамы, снимаем её руки','Reels: onamning retsepti, qo‘llarini suratga olamiz','Reel: my mum’s recipe, filming her hands'],['Опрос в сторис: что готовить в понедельник?','Storisda so‘rovnoma: dushanba kuni nima pishiramiz?','Story poll: what should I cook on Monday?']]],
[['Красота','Go‘zallik','Beauty'],[['Рилс: макияж за 7 минут перед работой','Reels: ishdan oldin 7 daqiqalik makiyaj','Reel: 7-minute make-up before work'],['Карусель: что лежит в косметичке мастера','Karusel: ustaning kosmetichkasida nima bor','Carousel: what’s in an artist’s bag'],['Рилс: клиентка до и после, с её согласия','Reels: mijoz oldin va keyin, roziligi bilan','Reel: a client before and after, with her consent'],['Сторис: отвечаю на вопросы об уходе','Storis: parvarish haqidagi savollarga javob','Story: answering skincare questions']]],
[['Магазин','Do‘kon','Shop'],[['Рилс: распаковка новой партии','Reels: yangi kelgan tovarlarni ochamiz','Reel: unpacking a new delivery'],['Карусель: как выбрать размер и не ошибиться','Karusel: o‘lchamni qanday to‘g‘ri tanlash','Carousel: how to pick the right size'],['Рилс: собираем заказ от звонка до пакета','Reels: buyurtma qo‘ng‘iroqdan paketgacha','Reel: an order from call to bag'],['Сторис: две вещи, какую оставить?','Storis: ikki narsa, qaysi biri qolsin?','Story: two items, which one stays?']]],
[['Спорт','Sport','Sport'],[['Рилс: зарядка на пять минут без инвентаря','Reels: jihozsiz besh daqiqalik mashq','Reel: a five-minute workout with no equipment'],['Карусель: 4 ошибки в приседаниях','Karusel: o‘tirib-turishdagi 4 ta xato','Carousel: 4 squat mistakes'],['Рилс: первая и десятая тренировка, что изменилось','Reels: birinchi va o‘ninchi mashg‘ulot, nima o‘zgardi','Reel: workout one and workout ten, what changed'],['Опрос в сторис: тренируетесь утром или вечером?','Storisda so‘rovnoma: ertalab shug‘ullanasizmi yoki kechqurunmi?','Story poll: do you train in the morning or the evening?']]],
[['Отдых','Dam olish','Travel'],[['Рилс: один день в Самарканде за 20 секунд','Reels: Samarqandda bir kun, 20 soniyada','Reel: a day in Samarkand in 20 seconds'],['Карусель: что взять с собой в горы','Karusel: toqqa nimalarni olib borish kerak','Carousel: what to pack for the mountains'],['Рилс: сколько стоили выходные за городом','Reels: shahar tashqarisidagi dam olish kunlari qanchaga tushdi','Reel: what a weekend out of town cost me'],['Опрос в сторис: горы или озеро?','Storisda so‘rovnoma: tog‘mi yoki ko‘lmi?','Story poll: mountains or a lake?']]],
[['Работа','Ish','Work'],[['Рилс: мой рабочий день за 20 секунд','Reels: ish kunim 20 soniyada','Reel: my working day in 20 seconds'],['Карусель: 3 вопроса на собеседовании и что ответить','Karusel: suhbatdagi 3 ta savol va ularga javob','Carousel: 3 interview questions and how to answer'],['Рилс: ошибка новичка в моей профессии','Reels: kasbimdagi yangi boshlovchining xatosi','Reel: a beginner’s mistake in my job'],['Сторис: спросите меня о моей работе','Storis: ishim haqida savol bering','Story: ask me about my job']]],
[['Семья','Oila','Family'],[['Рилс: собираем ребёнка в школу за 10 минут','Reels: bolani 10 daqiqada maktabga tayyorlaymiz','Reel: ready for school in 10 minutes'],['Карусель: 5 игр дома без телефона','Karusel: telefonsiz 5 ta uy o‘yini','Carousel: 5 games to play at home without a phone'],['Рилс: бабушка показывает, как печёт лепёшки','Reels: buvim non yopishni ko‘rsatadi','Reel: grandma shows how she bakes bread'],['Опрос в сторис: во сколько у вас отбой?','Storisda so‘rovnoma: bolalaringiz soat nechada uxlaydi?','Story poll: what time is bedtime at yours?']]]],r:[
{q:['План постов на неделю','Haftalik postlar rejasi','A week of posts'],y:'plan'},
{q:['Сценарий рилс на 20 секунд','20 soniyalik Reels ssenariysi','A 20-second reel script'],y:'sc'},
{q:['Первые фразы для рилс','Reels uchun birinchi jumlalar','Opening lines for reels'],y:'fr'},
{q:['Подпись и хештеги','Matn va xeshteglar','Caption and hashtags'],y:'cap'},
{q:['Сторис на один день','Bir kunlik storis','Stories for one day'],y:'st'},
{q:['Идеи к праздникам','Bayramlar uchun g‘oyalar','Ideas for the holidays'],y:'ho'},
{q:['Почему ролик не зашёл','Nega rolik ketmadi','Why a clip flopped'],y:'why'}]},
photo:{n:['Фото','Surat','Photos'],d:['Снимок с телефона станет светлее и чётче, с другим фоном, цветом или эффектом','Telefondagi surat yorug‘ va tiniq bo‘ladi, foni, rangi yoki effekti o‘zgaradi','Your phone snapshot gets brighter and sharper, with a new background, colour or effect'],r:[
{q:['Чайник на чистом белом фоне для маркетплейса','Marketpleys uchun oq fondagi choynak','A teapot on a clean white background for a marketplace'],p:'pot'},
{q:['Торт в новогодней обстановке','Yangi yil bezagidagi tort','A cake in a New Year setting'],p:'cake'},
{q:['Чашка кофе на деревянном столе','Yog‘och stolda bir chashka kofe','A cup of coffee on a wooden table'],p:'cup'},
{q:['Осветлить тёмный снимок: блинчики','Qorong‘i suratni yoritish: quymoqlar','Brighten a dark shot: pancakes'],p:'pan'},
{q:['Сделать чётким размытое фото: кольцо','Xira suratni tiniq qilish: uzuk','Sharpen a blurry photo: a ring'],p:'ring'},
{q:['Убрать жёлтый оттенок от лампы: букет','Chiroqning sariq tusini olib tashlash: guldasta','Remove the yellow lamp tint: a bouquet'],p:'tulip'},
{q:['Показать товар в другом цвете: диван','Mahsulotni boshqa rangda ko‘rsatish: divan','Show a product in another colour: a sofa'],p:'sofa'},
{q:['Эффект «закат»: горы','«Quyosh botishi» effekti: tog‘lar','Sunset effect: mountains'],p:'mount'},
{q:['Чёрно-белый эффект, как в журнале','Jurnaldagidek oq-qora effekt','Black-and-white magazine effect'],p:'cloth'}]},
design:{n:['Дизайн','Dizayn','Design'],d:['Афиша, баннер, сторис или обложка для рилс с вашим текстом','Matningiz bilan afisha, banner, storis yoki Reels muqovasi','A poster, banner, story or reel cover with your text'],r:[
{q:['Афиша: торты к Новому году','Afisha: Yangi yil tortlari','Poster: New Year cakes'],o:'cake',h:['Торты к Новому году','Yangi yil tortlari','New Year cakes'],e:['Заказы до 29 декабря','Buyurtmalar 29-dekabrgacha','Order by 29 December'],s:['Заказать в Telegram','Telegramda buyurtma','Order on Telegram']},
{q:['Сторис: скидка 20% на посуду','Storis: idishlarga 20% chegirma','Story: 20% off tableware'],o:'pot',h:['−20% на посуду','Idishlarga −20%','−20% on tableware'],e:['Только в эти выходные','Faqat shu dam olish kunlari','This weekend only'],s:['Смотреть каталог','Katalogni ko‘rish','See the catalogue']},
{q:['Баннер: открытие кофейни','Banner: qahvaxona ochilishi','Banner: coffee shop opening'],o:'cup',h:['Мы открылись','Biz ochildik','We are open'],e:['Первый капучино за наш счёт','Birinchi kapuchino bizdan','Your first cappuccino is on us'],s:['Каждый день с 8:00','Har kuni 8:00 dan','Every day from 8:00']},
{q:['Обложка для рилс: завтрак за 10 минут','Reels muqovasi: 10 daqiqada nonushta','Reel cover: breakfast in 10 minutes'],o:'pan',h:['Завтрак за 10 минут','10 daqiqada nonushta','Breakfast in 10 minutes'],e:['Нужны мука, яйцо и молоко','Un, tuxum va sut kerak','You need flour, an egg and milk'],s:['Смотрите рецепт','Retseptni ko‘ring','Watch the recipe']},
{q:['Афиша: букеты к 8 Марта','Afisha: 8-mart guldastalari','Poster: bouquets for 8 March'],o:'tulip',h:['Букеты к 8 Марта','8-mart guldastalari','Bouquets for 8 March'],e:['Заказы принимаем до 6 марта','Buyurtmalar 6-martgacha','Order by 6 March'],s:['Доставка по Ташкенту','Toshkent bo‘ylab yetkazamiz','Delivery in Tashkent']},
{q:['Сторис: новая коллекция одежды','Storis: yangi kiyimlar kolleksiyasi','Story: a new clothing collection'],o:'cloth-raw',h:['Новая коллекция','Yangi kolleksiya','New collection'],e:['Размеры от S до XL','S dan XL gacha o‘lchamlar','Sizes S to XL'],s:['Примерка в магазине','Do‘konda kiyib ko‘ring','Try it on in store']},
{q:['Объявление о работе: ищем бариста','Ish e’loni: barista kerak','Job ad: barista wanted'],o:'cup',h:['Ищем бариста','Barista kerak','Barista wanted'],e:['Научим с нуля, график 2 через 2','Noldan o‘rgatamiz, 2 kunda 2 kun','We’ll train you, two days on, two off'],s:['Напишите в Telegram','Telegramda yozing','Message on Telegram']},
{q:['Подарочный сертификат: украшения','Sovg‘a sertifikati: taqinchoqlar','Gift card: jewellery'],o:'ring',h:['Подарочный сертификат','Sovg‘a sertifikati','Gift card'],e:['На 500 000 сумов','500 000 so‘mlik','Worth 500,000 soum'],s:['Действует 3 месяца','3 oy amal qiladi','Valid for 3 months']}]},
video:{n:['Видео','Video','Video'],d:['Рилс, сторис и реклама: короткий ролик с раскадровкой','Reels, storis va reklama: kadrlarga bo‘lingan qisqa rolik','Reels, stories and ads: a short clip with a storyboard'],r:[
{q:['Ролик для кофейни, 8 секунд','Qahvaxona uchun 8 soniyalik rolik','A clip for a coffee shop, 8 seconds'],v:'cup',c:[['Утро в Ташкенте','Toshkentda tong','Morning in Tashkent'],['Свежая обжарка','Yangi qovurilgan','Freshly roasted'],['Молоко и немного терпения','Sut va biroz sabr','Milk and a little patience'],['Ждём вас с 8:00','Sizni 8:00 dan kutamiz','See you from 8:00']]},
{q:['Новогодний ролик для кондитера','Qandolatchi uchun yangi yil roligi','A New Year clip for a pastry chef'],v:'cake',c:[['До праздника неделя','Bayramga bir hafta qoldi','One week to go'],['Крем и свежая малина','Krem va yangi malina','Cream and fresh raspberries'],['Соберём под ваш стол','Dasturxoningizga moslab','Made to fit your table'],['Напишите, чтобы заказать','Buyurtma uchun yozing','Message us to order']]},
{q:['Ролик о товаре: чайник ручной росписи','Mahsulot roligi: qo‘lda bezatilgan choynak','Product clip: a hand-painted teapot'],v:'pot',c:[['Один чайник','Bitta choynak','One teapot'],['Расписан вручную','Qo‘lda bezatilgan','Painted by hand'],['Двух одинаковых нет','Aynan o‘xshashi yo‘q','No two are alike'],['Есть в наличии','Sotuvda bor','In stock now']]},
{q:['Рилс с рецептом: блинчики','Retseptli Reels: quymoqlar','Recipe reel: pancakes'],v:'pan',c:[['Завтрак за 10 минут','10 daqiqada nonushta','Breakfast in 10 minutes'],['Мука, яйцо, молоко','Un, tuxum, sut','Flour, egg, milk'],['Мёд и банан сверху','Ustiga asal va banan','Honey and banana on top'],['Сохраните рецепт','Retseptni saqlab qo‘ying','Save the recipe']]},
{q:['Сторис для цветочного магазина','Gul do‘koni uchun storis','A story for a flower shop'],v:'tulip',c:[['Привезли тюльпаны','Lolalar keldi','Tulips have arrived'],['Срезаны сегодня утром','Bugun ertalab uzilgan','Cut this morning'],['Соберём букет при вас','Guldastani oldingizda yig‘amiz','We’ll make your bouquet while you wait'],['Ответьте на сторис','Storisga javob yozing','Reply to this story']]},
{q:['Рилс из поездки: горы','Sayohatdan Reels: tog‘lar','Travel reel: mountains'],v:'mount',c:[['Выехали в пять утра','Ertalab beshda yo‘lga chiqdik','We left at five in the morning'],['Связь пропала через час','Bir soatda aloqa uzildi','No signal after an hour'],['И стало очень тихо','Va juda jimjit bo‘ldi','Then it got very quiet'],['А вы любите горы?','Siz tog‘larni yoqtirasizmi?','Do you like the mountains?']]},
{q:['Реклама мебели: диван в двух цветах','Mebel reklamasi: ikki rangdagi divan','Furniture ad: a sofa in two colours'],v:'sofa',c:[['Один диван','Bitta divan','One sofa'],['Два цвета велюра','Velyurning ikki rangi','Two velvet colours'],['Ножки из дерева','Oyoqlari yog‘ochdan','Wooden legs'],['Какой ваш?','Qaysi biri sizniki?','Which one is yours?']]}]},
music:{n:['Музыка и голос','Musiqa va ovoz','Music and voice'],d:['Мелодия под ролик и текст для озвучки','Rolikka kuy va ovoz berish uchun matn','A tune for your clip and a voice-over text'],r:[
{q:['Спокойный фон для влога','Vlog uchun sokin fon','A calm background for a vlog'],m:[72,'sine',[[220,277,330],[185,220,277],[147,185,220],[165,208,247]]]},
{q:['Бодрая мелодия для рекламы','Reklama uchun tetik kuy','A lively tune for an ad'],m:[126,'triangle',[[262,330,392],[196,247,294],[220,262,330],[175,220,262]]]},
{q:['Восточный мотив для ролика о плове','Palov haqidagi rolik uchun sharqona ohang','An Eastern motif for a clip about plov'],m:[100,'triangle',[[294,370,440],[311,392,466],[294,370,440],[262,311,392]]]},
{q:['Нежная мелодия для свадебного видео','To‘y videosi uchun mayin kuy','A gentle tune for a wedding video'],m:[66,'sine',[[262,330,392],[220,262,330],[175,220,262],[196,247,294]]]},
{q:['Праздничная музыка для поздравления','Tabrik uchun bayramona musiqa','Festive music for a greeting'],m:[140,'triangle',[[294,370,440],[196,247,294],[220,277,330],[294,370,440]]]},
{q:['Загадочная заставка для истории','Hikoya uchun sirli kirish','A mysterious intro for a story'],m:[84,'sine',[[165,196,247],[131,165,196],[220,262,330],[247,311,370]]]},
{q:['Текст для озвучки ролика про кофейню','Qahvaxona roligi uchun ovoz matni','A voice-over text for a coffee shop clip'],b:[[['Текст диктора, 8 секунд','Diktor matni, 8 soniya','Narrator’s text, 8 seconds'],['«Утро начинается не с будильника. | Оно начинается с запаха кофе. | Заходите, мы уже открыты».\n\nЧерта означает короткую паузу. Голос тёплый, без спешки.','«Tong budilnikdan emas, | qahva hididan boshlanadi. | Keling, biz ochiqmiz».\n\nChiziq qisqa pauzani bildiradi. Ovoz iliq, shoshilmasdan.','“Morning doesn’t start with an alarm. | It starts with the smell of coffee. | Come in, we’re already open.”\n\nA vertical line marks a short pause. The voice is warm and unhurried.']],[['Озвучка','Ovoz berish','Voice-over'],['В рабочей версии здесь будет готовая аудиозапись на русском, узбекском или английском.','Ishchi versiyada shu yerda rus, o‘zbek yoki ingliz tilidagi tayyor audio bo‘ladi.','In the working version you will get a finished recording here in Russian, Uzbek or English.']]]}]},
text:{n:['Тексты','Matnlar','Texts'],d:['Карточки Uzum, объявления OLX, посты для Instagram и Telegram','Uzum kartochkalari, OLX e’lonlari, Instagram va Telegram postlari','Uzum listings, OLX ads, posts for Instagram and Telegram'],bot:'uzum_yordamchi1_bot',r:[
{q:['Карточка Uzum: керамический чайник, 1 литр','Uzum kartochkasi: sopol choynak, 1 litr','Uzum listing: ceramic teapot, 1 litre'],b:[[['Название','Nomi','Title'],['Чайник заварочный керамический, 1 л, синий, ручная роспись','Sopol choynak, 1 l, ko‘k, qo‘lda bezatilgan','Ceramic teapot, 1 l, blue, hand-painted']],[['Описание','Tavsif','Description'],['Объёма хватает на 4–5 пиал. Плотная керамика держит тепло, крышка сидит без зазора. Мыть вручную, на открытый огонь не ставить.','4–5 piyolaga yetadi. Qalin sopol issiqni saqlaydi, qopqog‘i zich yopiladi. Qo‘lda yuviladi, ochiq olovga qo‘yilmaydi.','Fills 4–5 tea bowls. Thick ceramic keeps the heat in, and the lid fits without a gap. Wash by hand and keep off an open flame.']]]},
{q:['Объявление на OLX: детская коляска, б/у','OLX e’loni: ishlatilgan bolalar aravachasi','OLX ad: a used pram'],bot:'',b:[[['Заголовок','Sarlavha','Title'],['Коляска 2 в 1, люлька и прогулочный блок, после одного ребёнка','Aravacha 2 si 1 da, lyulka va sayr bloki, bitta bola ishlatgan','2-in-1 pram, carrycot and pushchair seat, used by one child']],[['Описание','Tavsif','Description'],['Состояние хорошее, колёса и тормоз исправны. На ручке есть потёртость, она видна на третьем фото.\n\nВ комплекте люлька, прогулочный блок, дождевик и сумка. Складывается, помещается в багажник легкового автомобиля.\n\n900 000 сумов, при осмотре договоримся. Ташкент, Чиланзар, самовывоз. Звоните после 18:00 или напишите здесь.','Holati yaxshi, g‘ildiraklari va tormozi soz. Tutqichida yeyilgan joyi bor, u uchinchi suratda ko‘rinadi.\n\nTo‘plamda lyulka, sayr bloki, yomg‘ir pardasi va sumka bor. Yig‘iladi, yengil mashina yukxonasiga sig‘adi.\n\n900 000 so‘m, ko‘rganda kelishamiz. Toshkent, Chilonzor, o‘zingiz olib ketasiz. Soat 18:00 dan keyin qo‘ng‘iroq qiling yoki shu yerga yozing.','Good condition, the wheels and brake work well. The handle is worn in one spot, you can see it in the third photo.\n\nComes with the carrycot, pushchair seat, rain cover and bag. It folds and fits in the boot of a car.\n\n900,000 soum, open to a fair offer when you come to see it. Tashkent, Chilanzar, pick-up only. Call after 18:00 or message me here.']],[['Почему так','Nega shunday','Why this works'],['О потёртости сказано сразу, поэтому покупатель не разочаруется при встрече. Цена, район и время звонка избавят от лишних вопросов.','Yeyilgan joyi darrov aytilgan, shuning uchun xaridor uchrashuvda hafsalasi pir bo‘lmaydi. Narx, tuman va qo‘ng‘iroq vaqti ortiqcha savollarni kamaytiradi.','The wear is mentioned upfront, so the buyer won’t be let down on meeting. The price, area and call time save you extra questions.']]]},
{q:['Пост в Instagram: чайник ручной росписи','Instagram posti: qo‘lda bezatilgan choynak','Instagram post: a hand-painted teapot'],bot:'marketolog_yordamchi_bot',b:[[['Первая строка','Birinchi qator','First line'],['Этот узор мастер рисует без трафарета.','Bu naqshni usta qolipsiz chizadi.','The artist paints this pattern without a stencil.']],[['Подпись','Matn','Caption'],['Сначала тонкая линия по кругу, потом лепестки, и только в конце синий фон. На один чайник уходит целый вечер.\n\nПоэтому двух одинаковых у нас нет. Листайте, на последнем фото видно, где кисть чуть дрогнула.\n\nКакой узор взяли бы себе, первый или второй? Напишите в комментариях.\n\n#керамика #ручнаяработа #ташкент #посуда','Avval aylana bo‘ylab ingichka chiziq, keyin gulbarglar, eng oxirida ko‘k fon. Bitta choynakka butun oqshom ketadi.\n\nShuning uchun bir xil ikkita choynagimiz yo‘q. Suratlarni suring, oxirgisida mo‘yqalam biroz titragan joy ko‘rinadi.\n\nO‘zingizga qaysi naqshni olardingiz, birinchisinimi yoki ikkinchisini? Izohda yozing.\n\n#sopol #qolmehnati #toshkent #idishlar','First a thin line all the way round, then the petals, and the blue background last. One teapot takes a whole evening.\n\nThat’s why no two of ours are the same. Swipe through: in the last photo you can see where the brush trembled a little.\n\nWhich pattern would you choose, the first or the second? Tell me in the comments.\n\n#ceramics #handmade #tashkent #tableware']]]},
{q:['Пост в Telegram: новая партия посуды','Telegram posti: yangi idishlar keldi','Telegram post: new tableware has arrived'],bot:'marketolog_yordamchi_bot',b:[[['Пост','Post','Post'],['Распаковали новую партию: чайники, пиалы и блюда для плова.\n\nКаждую вещь расписывали вручную, поэтому узор немного отличается. Фото в комментариях сделаны без обработки.\n\nНапишите «посуда», пришлём цены.','Yangi idishlar keldi: choynaklar, piyolalar va lagan.\n\nHar biri qo‘lda bezatilgan, shuning uchun naqshi biroz farq qiladi. Izohlardagi suratlarga ishlov berilmagan.\n\n«Idish» deb yozing, narxlarini yuboramiz.','We have just unpacked a new batch: teapots, tea bowls and plov dishes.\n\nEach piece is painted by hand, so the pattern varies slightly. The photos in the comments are unedited.\n\nSend us the word “tableware” and we’ll reply with prices.']]]},
{q:['Короткое описание профиля для мастера','Usta uchun qisqa profil tavsifi','A short profile description for a craftsperson'],bot:'marketolog_yordamchi_bot',b:[[['Описание профиля','Profil tavsifi','Profile description'],['Керамика ручной работы. Ташкент.\nПосуда для дома и в подарок.\nДоставка по городу. Заказ в сообщения.','Qo‘lda yasalgan sopol buyumlar. Toshkent.\nUy uchun va sovg‘aga idishlar.\nShahar bo‘ylab yetkazamiz. Buyurtma uchun yozing.','Handmade ceramics. Tashkent.\nTableware for your home and for gifts.\nDelivery in the city. Message to order.']]]},
{q:['Рассылка старым клиентам: мы соскучились','Eski mijozlarga xabar: sizni sog‘indik','A message to past customers: we miss you'],bot:'marketolog_yordamchi_bot',b:[[['Сообщение','Xabar','Message'],['Здравствуйте, [имя]! Вы давно к нам не заходили, а у нас новые узоры и большие блюда для плова.\n\nОтложить для вас что-нибудь до субботы? Просто ответьте на это сообщение.','Assalomu alaykum, [ism]! Bizga kirmaganingizga ancha bo‘ldi, yangi naqshlar va katta laganlar keldi.\n\nShanbagacha sizga biror narsa olib qo‘yaylikmi? Shu xabarga javob yozing.','Hello [name]! It’s been a while, and we have new patterns and large plov dishes.\n\nShall we put something aside for you until Saturday? Just reply to this message.']],[['Как отправлять','Qanday yuboriladi','How to send it'],['Пишите только тем, кто уже покупал, и не чаще раза в месяц.','Faqat avval xarid qilganlarga va oyiga bir martadan ko‘p yozmang.','Write only to people who have bought from you, and no more than once a month.']]]},
{q:['Вакансия: ищем продавца в магазин посуды','Vakansiya: idishlar do‘koniga sotuvchi','Job post: shop assistant for a tableware shop'],bot:'',b:[[['Объявление','E’lon','Job post'],['Ищем продавца в магазин посуды, Ташкент, Юнусабад.\n\nЧто делать: встречать покупателей, помогать с выбором, упаковывать заказы.\nГрафик: с 9:00 до 18:00, воскресенье выходной.\nОпыт не нужен, первую неделю работаете рядом с наставником.\n\nНапишите имя, возраст и где живёте. Зарплату назовём в первом же ответе.','Idishlar do‘koniga sotuvchi kerak, Toshkent, Yunusobod.\n\nVazifasi: xaridorlarni kutib olish, tanlashga yordam berish, buyurtmalarni qadoqlash.\nIsh vaqti: 9:00 dan 18:00 gacha, yakshanba dam olish kuni.\nTajriba shart emas, birinchi hafta ustoz yonida ishlaysiz.\n\nIsmingiz, yoshingiz va qayerda yashashingizni yozing. Maoshni birinchi javobdayoq aytamiz.','Tableware shop in Yunusabad, Tashkent, is looking for a shop assistant.\n\nThe job: welcome customers, help them choose, pack orders.\nHours: 9:00 to 18:00, Sundays off.\nNo experience needed, you’ll spend the first week with a mentor.\n\nSend your name, age and where you live. We’ll tell you the pay in our first reply.']]]}]},
sell:{n:['Продавец','Sotuvchi','Seller'],d:['Ответы покупателям, акции и расчёт цены','Xaridorlarga javob, aksiyalar va narx hisobi','Replies to buyers, promotions and pricing'],bot:'marketolog_yordamchi_bot',r:[
{q:['Покупатель пишет: «Дорого». Что ответить?','Xaridor «Qimmat» deb yozdi. Nima deyman?','A buyer writes: “Too expensive.” What do I say?'],b:[[['Ответ','Javob','Reply'],['Понимаю вас. В цену входит ручная роспись и упаковка, которая защищает от боя. Если нужен вариант дешевле, есть такой же чайник без росписи. Показать оба?','Tushunaman. Narxga qo‘lda bezash va sinishdan saqlaydigan qadoq kiradi. Arzonrog‘i kerak bo‘lsa, xuddi shunday, bezaksiz choynak bor. Ikkalasini ko‘rsataymi?','I understand. The price includes hand painting and packaging that protects against breakage. If you need something cheaper, we have the same teapot without the painting. Shall I show you both?']],[['Почему так','Nega shunday','Why this works'],['Вы не спорите и не снижаете цену сразу, а даёте выбор из двух товаров.','Bahslashmaysiz va narxni darrov tushirmaysiz, ikkita mahsulotdan tanlov berasiz.','You don’t argue or drop the price straight away. You offer a choice of two products.']]]},
{q:['Цена товара: закупка 60 000, комиссия 20%, хочу заработать 25 000','Narx hisobi: tannarx 60 000, komissiya 20%, foyda 25 000','Pricing: cost 60,000, commission 20%, I want to earn 25,000'],b:[[['Расчёт','Hisob','Calculation'],['Нужно получить на руки: 60 000 + 25 000 = 85 000 сумов\nЦена с комиссией: 85 000 ÷ 0,8 = 106 250 сумов\nКомиссия: 21 250 сумов\n\nСтавьте 107 000. Доставку и налог добавьте отдельно, если платите их сами.','Qo‘lga tegishi kerak: 60 000 + 25 000 = 85 000 so‘m\nKomissiya bilan narx: 85 000 ÷ 0,8 = 106 250 so‘m\nKomissiya: 21 250 so‘m\n\n107 000 qo‘ying. Yetkazish va soliqni o‘zingiz to‘lasangiz, alohida qo‘shing.','You need to receive: 60,000 + 25,000 = 85,000 soum\nPrice with commission: 85,000 ÷ 0.8 = 106,250 soum\nCommission: 21,250 soum\n\nSet it at 107,000. Add delivery and tax separately if you pay them yourself.']]]},
{q:['Покупатель спросил цену и пропал','Xaridor narxini so‘radi va jim bo‘lib qoldi','A buyer asked the price and went silent'],b:[[['Через день','Bir kundan keyin','A day later'],['Здравствуйте! Вчера вы спрашивали про синий чайник. Он ещё есть, могу отложить до вечера пятницы. Если смотрели что-то другое, скажите, подберу.','Assalomu alaykum! Kecha ko‘k choynakni so‘ragan edingiz. U hali bor, juma kechgacha olib qo‘yishim mumkin. Boshqa narsa qidirayotgan bo‘lsangiz, ayting, topib beraman.','Hello! Yesterday you asked about the blue teapot. It’s still here and I can hold it until Friday evening. If you were after something else, tell me and I’ll find it.']],[['Почему так','Nega shunday','Why this works'],['Одно сообщение, понятный срок и вопрос. Если ответа нет, больше не пишите.','Bitta xabar, aniq muddat va savol. Javob bo‘lmasa, boshqa yozmang.','One message, a clear deadline and a question. If there’s no reply, leave it there.']]]},
{q:['Плохой отзыв: «Чайник пришёл с трещиной»','Yomon sharh: «Choynak darz ketgan holda keldi»','A bad review: “The teapot arrived cracked”'],b:[[['Ответ под отзывом','Sharhga javob','Reply to the review'],['Здравствуйте! Простите, что так вышло. Заменим чайник или вернём деньги, как вам удобнее. Напишите, пожалуйста, номер заказа в личные сообщения, сегодня же всё решим.','Assalomu alaykum! Shunday bo‘lgani uchun uzr so‘raymiz. Choynakni almashtiramiz yoki pulingizni qaytaramiz, qaysi biri qulay bo‘lsa. Buyurtma raqamini shaxsiy xabarga yozing, bugunoq hal qilamiz.','Hello! We’re sorry this happened. We’ll replace the teapot or refund you, whichever suits you. Please send us the order number in a private message and we’ll sort it out today.']],[['Почему так','Nega shunday','Why this works'],['Отзыв читают и другие покупатели. Они видят не спор, а то, что вопрос решают.','Sharhni boshqa xaridorlar ham o‘qiydi. Ular bahsni emas, masala hal bo‘layotganini ko‘radi.','Other buyers read the review too. They see a problem being solved, not an argument.']]]},
{q:['Просят скидку: «А дешевле отдадите?»','Chegirma so‘rashyapti: «Arzonroq berasizmi?»','They ask for a discount: “Can you go lower?”'],b:[[['Ответ','Javob','Reply'],['На один чайник цена такая. Если возьмёте чайник и две пиалы, упакую в подарочную коробку бесплатно. Оформляем?','Bitta choynakning narxi shu. Choynak va ikkita piyola olsangiz, sovg‘a qutisiga bepul qadoqlab beraman. Rasmiylashtiraylikmi?','That’s the price for one teapot. If you take the teapot and two tea bowls, I’ll gift-wrap them for free. Shall we go ahead?']],[['Почему так','Nega shunday','Why this works'],['Цена остаётся прежней, а покупатель получает приятную мелочь за больший заказ.','Narx o‘zgarmaydi, xaridor esa kattaroq buyurtma uchun yoqimli sovg‘a oladi.','The price stays the same, and the buyer gets something nice for a bigger order.']]]},
{q:['Сообщение после покупки','Xariddan keyingi xabar','A message after the purchase'],b:[[['Сообщение','Xabar','Message'],['Спасибо за покупку! Перед первым чаем ополосните чайник тёплой водой, кипяток лейте не сразу. Если что-то не понравится, напишите мне. А если понравится, пришлите фото, нам будет приятно.','Xaridingiz uchun rahmat! Birinchi choydan oldin choynakni iliq suvda chayib oling, qaynoq suvni birdan quymang. Biror narsa yoqmasa, menga yozing. Yoqsa, suratini yuboring, xursand bo‘lamiz.','Thank you for your purchase! Before the first tea, rinse the teapot with warm water and don’t pour boiling water straight in. If anything is wrong, message me. If you like it, send a photo, we’d love to see it.']]]},
{q:['Идея акции к Новому году','Yangi yil aksiyasi uchun g‘oya','A New Year promotion idea'],b:[[['Акция','Aksiya','Promotion'],['«Подарок уже упакован». К чайнику и двум пиалам бесплатная праздничная упаковка и открытка с именем.','«Sovg‘a tayyor». Choynak va ikki piyolaga bepul bayram qadog‘i va ismli otkritka.','“The gift is already wrapped.” A teapot with two tea bowls comes with free festive wrapping and a card with a name on it.']],[['Как провести','Qanday o‘tkaziladi','How to run it'],['Срок до 30 декабря. Покажите упаковку в сторис, в конце задайте вопрос: «Кому подарите?»','Muddat 30-dekabrgacha. Qadoqni storisda ko‘rsating, oxirida so‘rang: «Kimga sovg‘a qilasiz?»','Run it until 30 December. Show the wrapping in a story and end with a question: “Who will you give it to?”']]]}]},
study:{n:['Курсы','Kurslar','Courses'],d:['Уроки с примерами, после каждого практика прямо в лаборатории','Misollar bilan darslar, har biridan keyin laboratoriyada amaliyot','Lessons with examples, each followed by practice right in the lab'],bot:'ingliz_yordamchi_bot',r:[]}
};
/* ---------- courses. practice kinds: pick (options, right index), write (rules), order (items in the right order), num (answer) ---------- */
const words=x=>x.trim().split(/\s+/).filter(Boolean).length,lines=x=>x.split('\n').map(l=>l.trim()).filter(Boolean);
const rule={
w:(a,b)=>[[`От ${a} до ${b} слов`,`${a} tadan ${b} tagacha so‘z`,`${a} to ${b} words`],x=>words(x)>=a&&words(x)<=b],
nohi:[['Без приветствия','Salomlashishsiz','No greeting'],x=>words(x)>0&&!/(привет|здравствуй|добрый (день|вечер)|\sвсем |^всем |salom|assalom|hello|\bhi\b|hey)/i.test(x)],
hook:[['Есть число или вопрос','Raqam yoki savol bor','Has a number or a question'],x=>/[\d?]/.test(x)],
num:[['Указан размер или объём цифрой','O‘lcham yoki hajm raqamda yozilgan','Gives a size or volume as a number'],x=>/\d/.test(x)],
nohype:[['Без «лучший», «топ» и «акция»','«Eng yaxshi», «top» va «aksiya» so‘zlarisiz','No “best”, “top” or “sale”'],x=>words(x)>0&&!/(лучш|топ(?![а-яё])|акци|eng yaxshi|\btop\b|aksiya|\bbest\b|\bsale\b)/i.test(x)],
l:n=>[[`Не меньше ${n} строк`,`Kamida ${n} ta qator`,`At least ${n} lines`],x=>lines(x).length>=n],
lw:[['В каждой строке хотя бы три слова','Har qatorda kamida uchta so‘z','At least three words in every line'],x=>lines(x).length>0&&lines(x).every(l=>words(l)>2)],
age:[['Указан возраст цифрой','Yoshi raqamda yozilgan','Gives the age as a number'],x=>/\d/.test(x)],
ask:[['Есть вопрос к зрителю','Tomoshabinga savol bor','Asks the viewer a question'],x=>/\?/.test(x)],
maxw:n=>[[`В каждой строке не больше ${n} слов`,`Har qatorda ko‘pi bilan ${n} ta so‘z`,`No more than ${n} words in a line`],x=>lines(x).length>0&&lines(x).every(l=>words(l)<=n)],
close:[['Есть крупный план','Yaqin plan bor','Includes a close-up'],x=>/(крупн|yaqin|close)/i.test(x)]};
const K=COURSES(rule);
let cur=0,les=0,done={},draft={},ord=[];try{done=JSON.parse(localStorage.kl_d||'{}');draft=JSON.parse(localStorage.kl_t||'{}')}catch(e){}
const keep=()=>{try{localStorage.kl_d=JSON.stringify(done);localStorage.kl_t=JSON.stringify(draft)}catch(e){}},lid=(c,l)=>K[c].l[l].id,cnt=c=>K[c].l.filter((_,i)=>done[lid(c,i)]).length;
const ids=['study',...D.map(d=>d[0]).filter(i=>C[i])];let page='home',sel=0,stop=()=>{};

const ic=['s-phone','s-board','s-medal'];
/* ---------- course windows: frozen until touched, a minute later frozen again ---------- */
const REFREEZE=60000;
let warm={};try{warm=JSON.parse(localStorage.kl_w||'{}')}catch(e){}
const isWarm=i=>Math.abs(Date.now()-(warm[K[i].id]||0))<REFREEZE,open1=i=>isWarm(i)?t('Открыть курс','Kursni ochish','Open the course'):t('Нажмите, чтобы разморозить','Muzni eritish uchun bosing','Tap to thaw');
const notes=i=>`<div class="nt na"><b>${t('Памятка','Eslatma','To do')}</b><ol>${[['Читаете урок','Darsni o‘qiysiz','Read the lesson'],['Делаете задание','Topshiriqni bajarasiz','Do the task'],['После 8 уроков сертификат!','8 darsdan keyin sertifikat!','8 lessons and a certificate!']].map(x=>`<li>${T(x)}</li>`).join('')}</ol></div><div class="nt nb">${T([['С каждым уроком колба наполняется','Har darsda kolba to‘lib boradi','Each lesson fills the flask'],['Хватит телефона, даже недорогого','Telefon kifoya, arzoni ham bo‘ladi','Any phone will do, even a cheap one'],['Можно и без компьютера','Kompyutersiz ham bo‘ladi','No computer needed'] ][i])}</div>`;
function windows(){const all=[...document.querySelectorAll('.win')],still=matchMedia('(prefers-reduced-motion:reduce)').matches;let live=true;stop=()=>{live=false};
const go=a=>{if(!live)return;a.classList.add('in_');setTimeout(()=>{if(live)location.href=a.href},still?0:380)};
all.forEach(async a=>{const i=+a.dataset.w,cv=a.querySelector('canvas');let set,at=isWarm(i)?1:0,x=.5,y=.5,busy=false,icing=0;if(!at)a.classList.add('cold');
const say=()=>a.querySelector('.hint').textContent=open1(i),later=()=>setTimeout(ice,Math.max(0,REFREEZE-(Date.now()-warm[K[i].id])));
const ice=()=>{if(!live||busy||!set)return;const me=++icing,t0=performance.now(),f=n=>{if(!live||busy||me!=icing)return;at=still?0:Math.max(0,1-(n-t0)/7000);set(at,.5,.5,0);if(at<.3){a.classList.remove('tear');a.classList.add('cold')}at>0&&requestAnimationFrame(f)};warm[K[i].id]=0;say();requestAnimationFrame(f)};
a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;if(at==1||busy||!set){if(busy){e.preventDefault();go(a)}return}
e.preventDefault();busy=true;const b=cv.getBoundingClientRect();if(e.detail){x=(e.clientX-b.left)/b.width;y=(e.clientY-b.top)/b.height}
icing++;warm[K[i].id]=Date.now();try{localStorage.kl_w=JSON.stringify(warm)}catch(e){}a.classList.remove('cold');a.classList.add('tear');say();
if(still){at=1;set(1);return go(a)}frostSound();const from=at,t0=performance.now(),f=n=>{if(!live)return;at=Math.min(1,from+Math.max(0,n-t0-350)/2600);set(at,x,y);at<1?requestAnimationFrame(f):setTimeout(()=>go(a),700)};requestAnimationFrame(f)};
try{const s=await frost(cv,i+1,A+'frost-img.js');if(!live)return;s(at);set=s;if(at)later();new ResizeObserver(()=>{if(!busy)s(at)}).observe(cv)}catch(e){a.classList.remove('cold')}})}
addEventListener('pageshow',e=>{if(e.persisted)draw()});
function home(){const go=Math.max(0,K.findIndex((k,i)=>cnt(i)<k.l.length));return `
<section class="band hero"><div class="in"><div><h1>${t('Научитесь создавать контент с нуля','Kontent yaratishni noldan o‘rganing','Learn to make content from scratch')}</h1><p>${t('Понятные уроки для начинающих: как вести блог, снимать на телефон и монтировать ролики. Хватит телефона и десяти минут в день.','Yangi boshlovchilar uchun tushunarli darslar: blog yuritish, telefonda suratga olish va rolik montaji. Telefon va kuniga o‘n daqiqa kifoya.','Clear lessons for beginners: running a blog, filming on your phone and editing your clips. A phone and ten minutes a day are enough.')}</p></div><nav class="shelf three">${K.map((k,i)=>`<a href="${U('study-'+k.id)}">${flask(k.id,fill(i))}<i></i><span>${T(k.n)}</span><small>${cnt(i)+t(' из ',' / ',' of ')+k.l.length+t(' уроков',' dars',' lessons')}</small></a>`).join('')}</nav></div></section>
<section class="band blue"><div class="in"><p class="fls">${t('<b>1</b> этаж, курсы','<b>1</b>-qavat, kurslar','Floor <b>1</b>, courses')}</p><h2>${t('Что внутри курсов','Kurslar ichida nima bor','What is in the courses')}</h2><p style="margin-top:12px;font-size:17px">${t('Новичкам советуем идти по порядку: сначала понять, о чём снимать, потом научиться снимать, потом монтировать. Но начать можно с любого курса.','Yangi boshlovchilarga tartib bilan borishni maslahat beramiz: avval nima haqida suratga olishni aniqlang, keyin suratga olishni, so‘ng montajni o‘rganing. Lekin istalgan kursdan boshlash mumkin.','If you are new, we suggest going in order: first decide what to film, then learn to film, then to edit. But you can start with any course.')}</p><div class="ws">${K.map((k,i)=>`<a class="win" href="${U('study-'+k.id)}" data-w="${i}"><h3><span><i>${i+1}</i>${T(k.n)}</span></h3><div class="pane"><div class="room">${flask(k.id,.42+.58*cnt(i)/k.l.length)}<ol>${k.l.map(l=>`<li>${T(l.n)}</li>`).join('')}</ol>${bar(i)}</div><canvas aria-hidden="true"></canvas>${notes(i)}</div><b class="hint">${open1(i)}</b></a>`).join('')}</div></div></section>
<section class="band hero lab_"><div class="in up"><div><h2>${t('Поднимитесь в лабораторию','Laboratoriyaga ko‘tariling','Take the lift to the lab')}</h2><p>${t('Когда основы понятны, лаборатория поможет сделать быстрее: набросать план, оформить фото товара, собрать афишу. Три инструмента уже работают в Telegram, остальные готовим, а пока можно посмотреть примеры.','Asoslarni tushunganingizdan keyin laboratoriya ishni tezlashtiradi: reja tuzish, mahsulot suratini bezash, afisha yasash. Uchta vosita Telegramda ishlayapti, qolganlarini tayyorlayapmiz, hozircha namunalarni ko‘rish mumkin.','Once you know the basics, the lab helps you work faster: sketch a plan, tidy up a product photo, put a poster together. Three tools already work in Telegram. We are preparing the rest, and you can look at samples meanwhile.')}</p><a class="btn" href="${U('hall')}" data-lift>${t('Подняться на второй этаж','Ikkinchi qavatga ko‘tarilish','Go up to the second floor')}</a></div>
${liftbay()}</div></section>
<section class="band"><div class="in two"><div><h2>${t('Курсы сейчас бесплатные','Kurslar hozir bepul','The courses are free for now')}</h2><p style="margin:16px 0 22px">${t('Мы сами только начинаем и растём вместе с первыми учениками. Пройдите курс и напишите нам, чего не хватает.','Biz ham endi boshlayapmiz va birinchi o‘quvchilar bilan birga o‘samiz. Kursni o‘tib, nima yetishmasligini bizga yozing.','We are just starting out too, and growing with our first students. Take a course and write to us about what is missing.')}</p><a class="btn" href="${U('study-'+K[go].id)}">${t('Открыть курс','Kursni ochish','Open the course')}</a></div>
<div>${[[['Нужен ли опыт?','Tajriba kerakmi?','Do I need experience?'],['Нет. Курсы сделаны для тех, кто ещё ничего не снимал и не монтировал.','Yo‘q. Kurslar hali hech narsa suratga olmagan va montaj qilmaganlar uchun.','No. The courses are made for people who have never filmed or edited anything.']],[['Нужна ли регистрация?','Ro‘yxatdan o‘tish kerakmi?','Do I need to register?'],['Нет. Пройденные уроки запоминает ваш браузер, поэтому продолжайте с того же телефона или компьютера.','Yo‘q. O‘tilgan darslarni brauzeringiz eslab qoladi, shuning uchun o‘sha telefon yoki kompyuterdan davom eting.','No. Your browser remembers the lessons you finished, so carry on from the same phone or computer.']],[['Нужен ли компьютер?','Kompyuter kerakmi?','Do I need a computer?'],['Нет. Все уроки можно пройти с одним телефоном, даже недорогим.','Yo‘q. Hamma darslarni bitta telefon bilan, hatto arzoni bilan ham o‘tsa bo‘ladi.','No. Every lesson works with just a phone, even an inexpensive one.']],[['Сертификат официальный?','Sertifikat rasmiymi?','Is the certificate official?'],['Это сертификат нашего курса, а не государственный документ. Он показывает, что вы прошли все уроки и выполнили практику.','Bu kursimiz sertifikati, davlat hujjati emas. U hamma darslarni o‘tib, amaliyotni bajarganingizni ko‘rsatadi.','It is our own course certificate, not a state document. It shows that you finished every lesson and did the practice.']]].map((f,i)=>`<details ${i?'':'open'}><summary>${T(f[0])}</summary><p>${T(f[1])}</p></details>`).join('')}</div></div></section>`}

const st=i=>C[i].bot?t('Работает в Telegram','Telegramda ishlaydi','Works in Telegram'):t('Скоро, есть примеры','Tez orada, namunalar bor','Coming soon, see samples');
const tabs=()=>`<nav class="tabs"><a href="${U('home')}">${page=='hall'||page=='study'&&les<0?'← ':''}${t('Главная','Bosh sahifa','Home')}</a>${page=='study'?(les<0?'':`<a href="${U('study-'+K[cur].id)}">← ${T(K[cur].n)}</a>`):''}${ids.includes(page)&&page!='study'?`<a href="${U('hall')}">← ${t('В коридор','Yo‘lakka','To the corridor')}</a>`:''}</nav>`;
/* ---------- second floor: lift, corridor, doors (pictures: render/hall.py) ---------- */
const hp=n=>`${A}img/h-${n}.webp`,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,mem=(k,v)=>{try{if(v===undefined)return sessionStorage[k]||'';sessionStorage[k]=v}catch(e){return ''}};
const liftbay=(up=1)=>`<a class="bay lift" href="${U(up?'hall':'home')}" ${up?'data-lift':''}><img src="${hp('lift1')}" width="760" height="1216" alt="${t('Лифт','Lift','Lift')}"><span class="shaft"><i style="background-image:url(${hp('lift0')})"></i><i style="background-image:url(${hp('lift0')})"></i></span><b class="num_">${up?'1 ▲':'2 ▼'}</b><u class="call"></u>${up?'':`<em>${t('Вниз, к курсам','Pastga, kurslarga','Down to the courses')}</em>`}</a>`;
function hall(){const svc=ids.filter(i=>i!='study');return tabs()+`<section class="hall"><div class="in htop"><p class="fls">${t('<b>2</b> этаж','<b>2</b>-qavat','Floor <b>2</b>')}</p><h1 class="h">${t('Лаборатория','Laboratoriya','The lab')}</h1><p>${t('За каждой дверью свой инструмент. Идите по коридору и открывайте любую.','Har bir eshik ortida o‘z vositasi bor. Yo‘lak bo‘ylab yurib, istaganingizni oching.','There is a tool behind every door. Walk along the corridor and open any of them.')}</p></div>
<div class="cw"><div class="corr" id="corr"><div class="stop">${liftbay(0)}</div>${svc.map(i=>`<div class="stop"><a class="bay door" href="${U(i)}" data-door="${i}"><img src="${hp('door')}" width="760" height="1216" alt=""><img class="rf" src="${hp('f-'+i)}" alt=""><span class="way" style="background-image:url(${hp('r-'+i)})">${flask(i)}<span class="lf" style="background-image:url(${hp('d-'+i)})"><svg viewBox="22 60 76 76" aria-hidden="true">${mark(i)}</svg><b>${T(C[i].n)}</b></span></span></a><p>${T(C[i].d)}<small class="${C[i].bot?'on':''}">${st(i)}</small></p></div>`).join('')}<div class="stop"><div class="bay"><img src="${hp('wall')}" width="760" height="1216" alt=""></div></div></div>
<button class="go_ l" aria-label="${t('Назад по коридору','Yo‘lak bo‘ylab orqaga','Back along the corridor')}">‹</button><button class="go_ r" aria-label="${t('Дальше по коридору','Yo‘lak bo‘ylab oldinga','Further along the corridor')}">›</button></div></section>`}
const slow=(e,k,d,o={})=>e.animate(k,{duration:d,easing:'cubic-bezier(.55,0,.3,1)',fill:'forwards',...o});
function lifts(){let busy=0;document.querySelectorAll('[data-lift]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();if(busy)return;busy=1;const b=$('.lift'),T_=[];stop=()=>T_.forEach(clearTimeout);mem('kl_ride',1);for(const n of['hall','leaves','wall','inside'])new Image().src=hp(n);
b.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});const w=a==b?250:700,at=(d,f)=>T_.push(setTimeout(f,d));
at(w,()=>{liftSound(0);b.querySelectorAll('.shaft i').forEach((l,i)=>slow(l,{transform:['none',`translateX(${i?101:-101}%)`]},1500))});
at(w+1150,()=>{const v=document.createElement('div');v.className='veil';$('#app').append(v);slow(v,{opacity:[0,1]},1000,{delay:350});if(!calm())slow(b,{transform:['none','scale(2.6)']},1400,{easing:'cubic-bezier(.5,0,.8,.6)'})});at(w+2550,()=>location.href=a.href)})}
function corridor(){const c=$('#corr'),by=n=>c.scrollBy({left:n*c.children[1].offsetWidth,behavior:calm()?'auto':'smooth'}),see=(i,b='auto')=>{const s=c.children[i];c.scrollTo({left:s.offsetLeft-(c.clientWidth-s.offsetWidth)/2,behavior:b})};
$('.go_.l').onclick=()=>by(-1);$('.go_.r').onclick=()=>by(1);
c.querySelectorAll('.door').forEach(a=>a.onclick=e=>{mem('kl_door',a.dataset.door);if(e.ctrlKey||e.metaKey||e.shiftKey||calm())return;e.preventDefault();if(a.classList.contains('open'))return;see([...c.children].indexOf(a.parentNode),'smooth');a.classList.add('open');doorSound();setTimeout(()=>a.classList.add('enter'),1150);setTimeout(()=>location.href=a.href,1800)});
const last=[...c.children].findIndex(s=>s.querySelector('[data-door="'+mem('kl_door')+'"]'));const ride=mem('kl_ride');mem('kl_ride','');
if(!ride)return see(last>0?last:innerWidth>820?2:1);
see(0);journey(()=>see(innerWidth>820?2:1,calm()?'auto':'smooth'))}
/* the ride: inside the cabin the doors close, the lift goes up through sparks, the doors open and we walk down the carpet to the light.
   One function draws any moment n (seconds). With reduced motion nothing zooms, shakes or flies: the doors slide and the pictures fade. */
function journey(done){const r=document.createElement('div'),still=calm(),bg=n=>`style="background-image:url(${hp(n)})"`;r.className='ride';
r.innerHTML=`<img class="far" src="${hp('hall')}" alt=""><div class="glow"></div><div class="cab"><div class="dw"><u ${bg('wall')}></u><i ${bg('leaves')}></i><i ${bg('leaves')}></i><s></s></div><img src="${hp('inside')}" alt=""><span></span><em></em><b>1</b><div class="beam"></div></div><canvas></canvas><p aria-live="polite"></p><button>${t('Пропустить','O‘tkazib yuborish','Skip')}</button>`;document.body.append(r);
const q=x=>r.querySelector(x),far=q('.far'),glow=q('.glow'),cab=q('.cab'),[l1,l2]=r.querySelectorAll('.dw i'),wall=q('.dw u'),gap=q('.dw s'),num=q('b'),beam=q('.beam'),mat_=q('.cab em'),cv=q('canvas'),x=cv.getContext('2d'),say=q('p');
const go=(n,a,b)=>{const k=Math.min(1,Math.max(0,(n-a)/(b-a)));return k*k*(3-2*k)},END=10,lines=[[.2,2.5,t('Вы сделали первый шаг','Siz birinchi qadamni qo‘ydingiz','You have taken the first step')],[2.7,5.3,t('Мечта всё ближе','Orzuingiz tobora yaqin','Your dream is getting closer')],[6.6,9.4,t('Идите к ней!','Unga qarab yuring!','Walk towards it!')]];
const D_=Math.min(2,devicePixelRatio||1),W=cv.width=innerWidth*D_,H=cv.height=innerHeight*D_,sp=document.createElement('canvas');sp.width=sp.height=64;{const c=sp.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.18,'#fff0c0');g.addColorStop(.45,'#ffc65a55');g.addColorStop(1,'#ffb03a00');c.fillStyle=g;c.fillRect(0,0,64,64)}
const rnd=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)},N=still?0:90;
function draw_(n){const shut=go(n,.3,1.7),open=go(n,5.2,7),d=101*(1-shut+open),ride=go(n,1.8,2.6)*(1-go(n,4.4,5)),walk=go(n,6.2,END),R=innerWidth/innerHeight,cw=Math.max(innerWidth,innerHeight*1.6);
l1.style.transform=`translateX(${-d}%)`;l2.style.transform=`translateX(${d}%)`;wall.style.opacity=n<3?1:0;
num.textContent=n<2?'1':n<4.8?(n*2.5%1<.75?'▲':''):'2';gap.style.opacity=go(n,2.2,5)*(1-go(n,5.25,5.9));gap.style.width=.5+go(n,3.6,5.2)*1.1+go(n,5.2,5.9)*14+'%';mat_.style.opacity=.12+go(n,3.4,5.2)*.3+open*.5;
beam.style.opacity=ride*.55;beam.style.transform=`translateY(${still?0:(n*.85%1)*260-130}%)`;
const out=Math.max(innerWidth/(cw*.231),innerHeight/(cw/1.6*.625))*1.25,z=still?1:Math.pow(out,go(n,6.2,8.4)),sh=still?0:ride*Math.sin(n*47)*1.1;cab.style.transform=`translate(-50%,-50%) translateY(${sh}px) scale(${z})`;cab.style.opacity=still?1-go(n,7.2,8.2):1-go(n,7.9,8.5);
far.style.transform=still?'none':`scale(${1+walk*1.5})`;glow.style.opacity=go(n,5.2,6.2)*.55+go(n,8.2,END)*.45;glow.style.transform=still?'none':`scale(${.7+walk*2.2})`;
const ln=lines.find(a=>n>=a[0]&&n<=a[1]);if(ln){if(say.textContent!=ln[2])say.textContent=ln[2];say.style.opacity=Math.min(go(n,ln[0],ln[0]+.5),1-go(n,ln[1]-.4,ln[1]))}else say.style.opacity=0;
x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';const up=go(n,1.8,3.4)*(1-go(n,5,6.2)),fly=go(n,5.6,6.8)*(1-go(n,9.2,END));
for(let i=0;i<N;i++){const a=rnd(i,1),b=rnd(i,2),c=rnd(i,3),tw=.55+.45*Math.sin(n*(3+c*5)+i);
if(up>0){const y=1.1-((b+n*(.16+c*.3))%1)*1.25,sz=(5+c*20)*D_;x.globalAlpha=up*tw*.95;x.drawImage(sp,(a+.02*Math.sin(n*1.6+i))*W-sz/2,y*H-sz/2,sz,sz)}
if(fly>0){const k=(b+n*(.22+c*.2))%1,e=k*k,an=a*6.283,sz=(3+e*46)*D_;x.globalAlpha=fly*tw*Math.min(1,k*3)*(1-k*.6);x.drawImage(sp,W/2+Math.cos(an)*e*W*.75*Math.max(1,1/R*.6)-sz/2,H*.48+Math.sin(an)*e*H*.7-sz/2,sz,sz)}}}
let over=0,t0=0,raf,hush=()=>{};const old=stop,clean=()=>{over=1;cancelAnimationFrame(raf);r.remove()},end=()=>{if(over)return;over=1;cancelAnimationFrame(raf);hush();slow(r,{opacity:[1,0]},800).onfinish=()=>r.remove();setTimeout(done,250)};stop=()=>{old();hush();clean()};r.onclick=end;
const f=now=>{if(over)return;t0=t0||now;const n=(now-t0)/1000;draw_(Math.min(n,END));n<END?raf=requestAnimationFrame(f):end()};
draw_(0);r.seek=n=>{cancelAnimationFrame(raf);over=2;draw_(n)};slow(r,{opacity:[0,1]},1); // seek: lets the check look at one moment
const pics=[...r.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}));Promise.race([Promise.all(pics),new Promise(k=>setTimeout(k,2500))]).then(()=>{if(over)return;slow(q('.cab'),{filter:['brightness(0)','brightness(1)']},500);hush=liftSound(1)||hush;raf=requestAnimationFrame(f)})}
function lab(){const c=C[page];return tabs()+`
<section class="band"><div class="in work"><div><h1 class="h">${T(c.n)}</h1><p style="margin-top:8px">${T(c.d)}.</p><div class="gauge"><div id="big">${flask(page)}</div><div><h3>${st(page)}</h3><p>${c.bot?t('Откройте бота и попробуйте на своём примере. Здесь можно посмотреть, как это выглядит.','Botni ochib, o‘z misolingizda sinab ko‘ring. Bu yerda qanday ko‘rinishini ko‘rasiz.','Open the bot and try it on your own example. Here you can see what it looks like.'):t('Инструмент ещё готовим. Посмотрите, каким будет результат.','Vositani hali tayyorlayapmiz. Natija qanday bo‘lishini ko‘ring.','We are still preparing this tool. See what the result will look like.')}</p></div></div>
${c.w?`<h2 class="stp">${t('1. Ваша тема','1. Mavzuingiz','1. Your topic')}</h2><div class="chips tps">${c.w.map((w,i)=>`<button data-w="${i}" aria-pressed="${i==topic()}">${T(w[0])}</button>`).join('')}</div><h2 class="stp">${t('2. Что подготовить','2. Nima tayyorlaymiz','2. What to prepare')}</h2>`:''}<div class="req">${c.r.map((r,i)=>`<button data-i="${i}" aria-pressed="${i==sel}">${T(r.q)}</button>`).join('')}</div>
${c.bot?'<div class="row" id="tg"></div>':''}</div>
<div class="sheet" id="out" aria-live="polite"></div></div></section>`}

const empty=(h,p,x='')=>`<div class="empty ${x}">${flask(page)}<h3>${h}</h3><p>${p}</p></div>`;

// the blogger's answer to request y for the chosen topic, as [heading, text] blocks
const topic=()=>Math.min(draft.tp||0,BLOG.length-1);
function blogger(y){const i=topic(),x=BLOG[i][L],w=C.blog.w[i][1],tri=a=>[a,a,a],reel=tri(T(w[0])),b=v=>[v,tri(x[y])];
if(y=='sc')return[b(reel)];if(y=='cap')return[b(reel)];if(y=='st')return[b(['Пять экранов','Beshta ekran','Five screens'])];
if(y=='fr')return[b(['Первые фразы','Birinchi jumlalar','Opening lines']),[['Важно','Muhim','Keep in mind'],['Берите только ту фразу, которая правда про вас и ваш ролик.','Faqat o‘zingiz va rolikingiz haqida rost bo‘lgan jumlani oling.','Only use a line that is true of you and your clip.']]];
if(y=='ho')return[[['Календарь','Taqvim','Calendar'],tri(HOL.map((h,k)=>T(h)+': '+x.ho[k]).join('\n'))],[['Когда снимать','Qachon suratga olish kerak','When to film'],['За 7–10 дней до праздника, чтобы успеть выложить заранее.','Bayramdan 7–10 kun oldin, shunda oldindan joylashga ulgurasiz.','7–10 days ahead, so you can post before the day.']]];
return[[['Пример: ролик 34 секунды, до конца досмотрели 18%','Misol: 34 soniyalik rolik, oxirigacha 18% ko‘rgan','Example: a 34-second clip, 18% watched to the end'],['До конца дошёл примерно каждый пятый. Чаще всего так бывает, когда главное появляется слишком поздно. Откройте график удержания: если спад в первые три секунды, дело в начале ролика.','Oxirigacha taxminan har beshinchi odam yetib borgan. Ko‘pincha asosiy narsa kech ko‘rsatilsa shunday bo‘ladi. Ushlab qolish grafigini oching: pasayish dastlabki uch soniyada bo‘lsa, gap rolik boshida.','About one viewer in five reached the end. This often happens when the main point comes too late. Open the retention graph: if it falls in the first three seconds, the opening is the problem.']],b(['Первый кадр для вашей темы','Mavzuingiz uchun birinchi kadr','The first frame for your topic']),[['Что ещё переделать','Yana nimani o‘zgartirish kerak','What else to change'],['1. Уберите приветствие.\n2. Сократите до 18–20 секунд.\n3. Дайте повод сохранить: список, цену или адрес на экране.','1. Salomlashishni olib tashlang.\n2. 18–20 soniyagacha qisqartiring.\n3. Saqlash uchun sabab bering: ekranda ro‘yxat, narx yoki manzil.','1. Cut the greeting.\n2. Shorten it to 18–20 seconds.\n3. Give a reason to save it: a list, a price or an address on screen.']]]}
const PC=[['#ff6a4d','#2a1019'],['#1f3fd6','#ffffff'],['#ffc531','#2a1019']]; // poster: background, text
// copy button: its label, and where the text goes
const copyTo=r=>({sc:[['Скопировать сценарий','Ssenariyni nusxalash','Copy the script'],['Вставьте в заметки телефона и держите перед глазами во время съёмки.','Telefoningizdagi qaydlarga joylang va suratga olishda ko‘z oldingizda tuting.','Paste it into your phone’s notes and keep it in view while filming.']],
fr:[['Скопировать фразы','Jumlalarni nusxalash','Copy the lines'],['Вставьте в заметки телефона. Одну фразу скажите в начале рилс или напишите на первом кадре.','Telefoningizdagi qaydlarga joylang. Bitta jumlani Reels boshida ayting yoki birinchi kadrga yozing.','Paste them into your phone’s notes. Say one line at the start of the reel or write it on the first frame.']],
cap:[['Скопировать подпись','Matnni nusxalash','Copy the caption'],['Вставьте в поле подписи, когда выкладываете ролик в Instagram.','Rolikni Instagramga joylayotganda tavsif maydoniga qo‘ying.','Paste it into the caption field when you post the clip on Instagram.']],
st:[['Скопировать сторис','Storisni nusxalash','Copy the stories'],['Вставьте в заметки телефона и снимайте экраны по порядку.','Telefoningizdagi qaydlarga joylang va ekranlarni tartib bilan oling.','Paste it into your phone’s notes and film the screens in order.']],
ho:[['Скопировать идеи','G‘oyalarni nusxalash','Copy the ideas'],['Вставьте в заметки телефона, чтобы не забыть даты.','Sanalarni unutmaslik uchun telefoningizdagi qaydlarga joylang.','Paste them into your phone’s notes so you don’t miss the dates.']],
why:[['Скопировать разбор','Tahlilni nusxalash','Copy the review'],['Вставьте в заметки телефона и сверьтесь перед следующим роликом.','Telefoningizdagi qaydlarga joylang va keyingi rolikdan oldin qarab chiqing.','Paste it into your phone’s notes and check it before your next clip.']]}[r.y]||[['Скопировать текст','Matnni nusxalash','Copy the text'],['Вставьте туда, где он нужен: в пост, объявление, переписку или заметки.','Kerakli joyga qo‘ying: post, e’lon, yozishma yoki qaydlarga.','Paste it where you need it: a post, a listing, a chat or your notes.']]);
// the modern way is blocked in some embedded pages, so the old one is the reserve
async function copyText(s){try{await navigator.clipboard.writeText(s);return true}catch(e){}const a=document.createElement('textarea');a.value=s;a.readOnly=true;a.style.cssText='position:fixed;left:0;top:0;opacity:0;font-size:16px';document.body.append(a);a.select();a.setSelectionRange(0,s.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
function show(){let r=C[page].r[sel];if(r.y)r=r.y=='plan'?{w:C.blog.w[topic()][1]}:{b:blogger(r.y),y:r.y};const o=$('#out'),bt=r.bot??C[page].bot;
if($('#tg'))$('#tg').innerHTML=bt?`<a class="btn" href="https://t.me/${bt}" target="_blank" rel="noopener">${t('Открыть бота','Botni ochish','Open the bot')}</a>`:`<p>${t('Это пока пример, бот такое ещё не пишет.','Bu hozircha namuna, bot buni hali yozmaydi.','This is a sample for now, the bot doesn’t write these yet.')}</p>`;let h='';
if(r.b)h=r.b.map(b=>`<h3>${T(b[0])}</h3><pre>${T(b[1])}</pre>`).join('')+`<p style="margin-top:20px"><button class="btn alt" id="cp">${T(copyTo(r)[0])}</button></p><p class="cph" id="cph" role="status">${T(copyTo(r)[1])}</p>`;
if(r.w)h=`<h3>${t('План на неделю','Haftalik reja','Plan for the week')}</h3><div class="shots">${r.w.map((x,j)=>`<div><b>${[t('Пн','Du','Mon'),t('Ср','Cho','Wed'),t('Пт','Ju','Fri'),t('Вс','Yak','Sun')][j]}</b><span>${T(x)}</span></div>`).join('')}</div>`;
if(page=='blog')h=`<p class="tm">${t('Тема: ','Mavzu: ','Topic: ')+T(C.blog.w[topic()][0])}</p>`+h;
if(r.p)h=`<div class="ba" id="ba">${pic(r.p,t('До','Oldin','Before'),'-raw')}${pic(r.p,t('После','Keyin','After'))}</div><input type="range" id="sl" min="0" max="100" value="50" aria-label="${t('Сравнить до и после','Oldin va keyin','Compare before and after')}"><div class="lab"><span>${t('До','Oldin','Before')}</span><span>${t('После','Keyin','After')}</span></div>`;
if(r.o)h=`<div class="poster" id="po" style="--a:${PC[sel%3][0]};--b:${PC[sel%3][1]}"><strong>${T(r.h)}</strong><em>${T(r.e)}</em>${pic(r.o)}<small>${T(r.s)}</small></div><div class="sw">${PC.map(s=>`<button data-c="${s}" style="background:${s[0]}" aria-label="${t('Цвет','Rang','Colour')} ${s[0]}"></button>`).join('')}</div>`;
if(r.v)h=`<div class="vid" id="vi">${pic(r.v)}<p></p><u></u></div><p style="text-align:center;margin:14px auto 0"><button class="btn" id="pl"></button></p><div class="shots">${r.c.map((c,i)=>`<div><b>${i*2}–${i*2+2} ${t('с','s','s')}</b><span>${T(c)}</span></div>`).join('')}</div>`;
if(r.m)h=`<h3>${T(r.q)}</h3><div class="wave">${Array.from({length:44},(_,i)=>`<b style="height:${22+Math.abs(Math.sin(i*.7)*Math.cos(i*.23))*78}%;animation-delay:${-i*.07}s"></b>`).join('')}</div><button class="btn" id="mu"></button>`;
if(r.z)h=`<div class="quiz"><h3>${T(r.z.q)}</h3>${r.z.a.map((a,i)=>`<button data-a="${i}">${a}</button>`).join('')}<p id="ex"></p></div>`;
o.innerHTML=h+`<p class="note">${t('Это заранее подготовленный пример.','Bu oldindan tayyorlangan namuna.','This is a sample prepared in advance.')}</p>`;
if(r.b)$('#cp').onclick=async e=>{const b=e.currentTarget,ok=await copyText(r.y=='cap'?T(r.b[0][1]):(r.y&&r.y!='why'?r.b.slice(0,1):r.b).map(x=>T(x[0])+'\n'+T(x[1])).join('\n\n'));
b.textContent=ok?t('Скопировано ✓','Nusxalandi ✓','Copied ✓'):T(copyTo(r)[0]);$('#cph').textContent=ok?T(copyTo(r)[1])+' '+t('Подержите палец на пустом поле и нажмите «Вставить».','Bo‘sh maydonni bosib turing va «Joylashtirish»ni tanlang.','Press and hold the empty field, then tap Paste.'):t('Не скопировалось. Подержите палец на тексте выше и выберите «Копировать».','Nusxalanmadi. Yuqoridagi matnni bosib turing va «Nusxalash»ni tanlang.','That didn’t copy. Press and hold the text above and choose Copy.')};
if(r.p)$('#sl').oninput=e=>$('#ba').style.setProperty('--x',e.target.value+'%');
if(r.o)o.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const[a,c]=b.dataset.c.split(',');$('#po').style.setProperty('--a',a);$('#po').style.setProperty('--b',c)});
if(r.v)film(r);if(r.m)tune(r.m);
if(r.z)o.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const ok=+b.dataset.a==r.z.k;b.className=ok?'ok':'no';$('#ex').textContent=ok?T(r.z.e):t('Не то, попробуйте ещё раз.','Unchalik emas, yana urinib ko‘ring.','Not quite, try again.')})}
function film(r){const v=$('#vi'),b=$('#pl'),z=['scale(1)','scale(1.7) translateY(6%)','scale(1.5) translate(-9%,3%)','scale(1)'];let i=0,h=0;
const f=()=>{v.querySelector('img').style.transform=z[i];v.querySelector('p').textContent=T(r.c[i]);v.querySelector('u').style.width=(i+1)*25+'%'};
const end=()=>{clearInterval(h);h=0;b.textContent=t('Смотреть','Ko‘rish','Watch')};f();end();stop=end;
b.onclick=()=>{if(h)return end();i=0;f();b.textContent=t('Остановить','To‘xtatish','Stop');h=setInterval(()=>{if(i==3)return end();i++;f()},2000)}}
function tune([bpm,type,ch]){const b=$('#mu'),o=$('#out');let ac=null,h=0;
const end=()=>{clearTimeout(h);ac?.close();ac=null;o.classList.remove('playing');b.textContent=t('Слушать','Tinglash','Listen')};end();stop=end;
b.onclick=()=>{if(ac)return end();const A=window.AudioContext||window.webkitAudioContext;if(!A){b.textContent=t('Браузер не играет звук','Brauzer ovoz chiqarmaydi','This browser can’t play sound');return}
ac=new A();ac.resume();const s=60/bpm,t0=ac.currentTime+.05,note=(f,at,d,g,w)=>{const x=ac.createOscillator(),y=ac.createGain();x.type=w;x.frequency.value=f;y.gain.setValueAtTime(0,at);y.gain.linearRampToValueAtTime(g,at+.03);y.gain.exponentialRampToValueAtTime(.0005,at+d);x.connect(y).connect(ac.destination);x.start(at);x.stop(at+d)};
for(let k=0;k<8;k++){const c=ch[k%4],at=t0+k*4*s;c.forEach(f=>note(f,at,4*s,.05,'sine'));note(c[0]/2,at,2*s,.13,'sine');note(c[0]/2,at+2*s,2*s,.1,'sine');[0,1,2,1,2,0,1,2].forEach((q,j)=>note(c[q]*2,at+j*s/2,s*.9,.075,type))}
o.classList.add('playing');b.textContent=t('Остановить','To‘xtatish','Stop');h=setTimeout(end,32*s*1000+300)}}
const fill=c=>.42+.58*cnt(c)/K[c].l.length;
const bar=c=>`<span class="bar"><u style="width:${cnt(c)/K[c].l.length*100}%"></u></span><small>${t('Пройдено ','Bajarildi: ','Done: ')+cnt(c)+t(' из ',' / ',' of ')+K[c].l.length}</small>`;
const card=i=>`<span class="cf">${flask(K[i].id,fill(i))}<span><h3>${T(K[i].n)}</h3>${bar(i)}</span></span>`;
const next=c=>{const i=K[c].l.findIndex((_,i)=>!done[lid(c,i)]);return i<0?'sertifikat':i+1};
function study(){const k=K[cur],id='study-'+k.id;if(les<0)return tabs()+`
<section class="band"><div class="in"><h1 class="h">${T(k.n)}</h1><p style="margin-top:8px">${t('Восемь уроков с примерами и практикой, в конце сертификат. Бесплатно и без регистрации.','Misollar va amaliyot bilan sakkizta dars, oxirida sertifikat. Bepul va ro‘yxatdan o‘tmasdan.','Eight lessons with examples and practice, and a certificate at the end. Free, no sign-up.')}</p>
<div class="ov"><div class="ovf">${flask(k.id,fill(cur))}${bar(cur)}<a class="btn" href="${U(id,next(cur))}">${cnt(cur)==k.l.length?t('К сертификату','Sertifikatga','Get the certificate'):cnt(cur)?t('Продолжить','Davom ettirish','Continue'):t('Начать первый урок','Birinchi darsni boshlash','Start the first lesson')}</a></div>
<ol class="ls big">${k.l.map((l,i)=>`<li><a href="${U(id,i+1)}"><b>${done[lid(cur,i)]?'✓':i+1}</b><span><strong>${T(l.n)}</strong>${T(l.t).split('\n')[0]}</span></a></li>`).join('')}</ol></div></div></section>`;
return tabs()+`<section class="band les"><div class="in"><div class="work"><div class="side"><a class="cc" id="cc" href="${U(id)}">${card(cur)}</a><ol class="ls">${k.l.map((l,i)=>`<li><a href="${U(id,i+1)}" data-l="${i}" ${i==les?'aria-current="page"':''}><b>${done[lid(cur,i)]?'✓':i+1}</b>${T(l.n)}</a></li>`).join('')}<li><a href="${U(id,'sertifikat')}" data-l="99" ${les==99?'aria-current="page"':''}><b>★</b>${t('Сертификат','Sertifikat','Certificate')}</a></li></ol></div><div class="sheet" id="out"></div></div></div></section>`}
function lesson(){if(les<0)return;const o=$('#out'),k=K[cur];if(les==99)return cert(o,k);
const l=k.l[les],p=l.p,id=lid(cur,les),mix=(les%2?[2,0,4,1,3]:[3,1,4,0,2]);
let h=p.pick?p.pick.map((a,i)=>`<button data-a="${i}">${T(a)}</button>`).join(''):p.order?`<div>${mix.filter(i=>i<p.order.length).map(i=>`<button data-o="${i}"><b></b>${T(p.order[i])}</button>`).join('')}</div>`:p.num?`<label for="ans">${T(p.lab)}</label><input id="ans" inputmode="numeric" autocomplete="off">`:`<label for="ans">${t('Ваш ответ','Javobingiz','Your answer')}</label><textarea id="ans" rows="4"></textarea><ul class="ck">${p.write.map(w=>`<li>${T(w[0])}</li>`).join('')}</ul>`;
o.innerHTML=`<small class="num">${t('Урок ','Dars ','Lesson ')+(les+1)+t(' из ',' / ',' of ')+k.l.length}</small><h1>${T(l.n)}</h1><pre>${T(l.t)}</pre><div class="gb"><div><b>${t('Слабо','Kuchsiz','Weak')}</b><p>${T(l.bad)}</p></div><div><b>${t('Сильно','Kuchli','Strong')}</b><p>${T(l.good)}</p></div></div><h3 class="do">${t('Сделайте так','Shunday qiling','Do it like this')}</h3><ol class="do">${T(l.s).split('\n').map(x=>`<li>${x}</li>`).join('')}</ol><div class="pr quiz"><h3>${t('Практика','Amaliyot','Practice')}</h3><p>${T(p.q)}</p>${h}<p id="ex" role="status"></p><div class="row">${p.num||p.write?`<button class="btn" id="ck">${t('Проверить','Tekshirish','Check')}</button>`:''}<a class="btn" id="nx" href="${U('study-'+k.id,les<k.l.length-1?les+2:'sertifikat')}" ${done[id]?'':'hidden'}>${les<k.l.length-1?t('Следующий урок','Keyingi dars','Next lesson'):t('К сертификату','Sertifikatga','Get the certificate')}</a></div></div>`;
const ex=$('#ex'),pass=m=>{if(!done[id])window.csHit?.(cnt(cur)==k.l.length-1?'cert':'lesson');done[id]=1;keep();ex.textContent=m;$('#nx').hidden=false;const b=$(`[data-l="${les}"] b`);b.textContent='✓';$('#cc').innerHTML=card(cur)},a=$('#ans');

if(a){a.value=draft[id]||'';a.oninput=()=>{draft[id]=a.value;keep();if(p.write)marks()}}
const marks=()=>{const li=document.querySelectorAll('.ck li');return p.write.map((w,i)=>{const ok=w[1](a.value);li[i].className=ok?'ok2':'';return ok}).every(Boolean)};if(p.write)marks();
if($('#ck'))$('#ck').onclick=()=>{if(p.num)return +a.value.replace(/\D/g,'')==p.num?pass(T(p.e)):ex.textContent=T(p.h);marks()?pass(t('Готово, всё на месте. Сохраните этот текст, он пригодится для съёмки.','Tayyor, hammasi joyida. Bu matnni saqlab qo‘ying, kerak bo‘ladi.','Done, everything is there. Keep this text, you will need it.')):ex.textContent=t('Почти. Посмотрите, какой пункт ещё не отмечен.','Deyarli. Qaysi band belgilanmaganini ko‘ring.','Almost. See which point is still unticked.')};
if(p.pick)o.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const ok=+b.dataset.a==p.k;b.className=ok?'ok':'no';ok?pass(T(p.e)):ex.textContent=t('Не то, попробуйте ещё раз.','Unchalik emas, yana urinib ko‘ring.','Not quite, try again.')});
if(p.order){let n=0;const bs=o.querySelectorAll('[data-o]');bs.forEach(b=>b.onclick=()=>{if(b.className=='ok')return;if(+b.dataset.o==n){b.className='ok';b.firstChild.textContent=++n+'. ';if(n==p.order.length)pass(t('Верно, порядок собран.','To‘g‘ri, tartib tayyor.','Right, that is the order.'));else ex.textContent=''}else ex.textContent=t('Это идёт позже. Попробуйте другой вариант.','Bu keyinroq keladi. Boshqasini tanlang.','That comes later. Try another.')})}}
function cert(o,k){const left=k.l.length-cnt(cur);if(left){o.innerHTML=`<div class="empty">${flask(k.id,fill(cur))}<h1>${t('Сертификат почти ваш','Sertifikat deyarli sizniki','The certificate is nearly yours')}</h1><p>${t('Осталось пройти уроков: ','Qolgan darslar: ','Lessons left: ')+left}</p><a class="btn" href="${U('study-'+k.id,next(cur))}">${t('Продолжить','Davom ettirish','Continue')}</a></div>`;return}
const d=new Date();o.innerHTML=`<h1>${t('Ваш сертификат','Sertifikatingiz','Your certificate')}</h1><label for="who">${t('Имя для сертификата','Sertifikat uchun ism','Name for the certificate')}</label><input id="who" maxlength="40" autocomplete="name"><div class="cert"><canvas id="cv" width="1240" height="1754" role="img" aria-label="${t('Сертификат','Sertifikat','Certificate')}: ${T(k.n)}"></canvas></div><div id="af"><div class="row"><button class="btn" id="dl">${t('Скачать сертификат','Sertifikatni yuklab olish','Download the certificate')}</button><a class="btn alt" id="hm" href="${U('home')}">${t('На главную','Bosh sahifaga','To the home page')}</a></div><p id="ds" role="status"></p></div><p class="note">${t('Это сертификат нашего курса, не государственный документ.','Bu kursimiz sertifikati, davlat hujjati emas.','This is our own course certificate, not a state document.')}</p>`;
const w=$('#who'),say=m=>{const e=$('#ds');if(e)e.textContent=m},bg=new Image();let ok=0;
const f=()=>{if(ok)certDraw($('#cv'),bg,k,w.value.trim()||t('Ваше имя','Ismingiz','Your name'),d)};
bg.onload=()=>{ok=1;f();Promise.all(['130px "Great Vibes"','96px "Playfair Display"','700 44px Unbounded','32px "Golos Text"'].map(x=>document.fonts.load(x,'Аяўғ Abz'))).then(()=>w.isConnected&&f(),()=>{})};bg.src=A+'img/cert-'+k.id+'.webp';
w.value=draft.who||'';w.oninput=()=>{draft.who=w.value;keep();f()};
$('#dl').onclick=async()=>{if(!w.value.trim()){w.focus();return say(t('Сначала напишите имя, оно появится на сертификате.','Avval ismingizni yozing, u sertifikatda chiqadi.','Type your name first, it goes on the certificate.'))}
if(!ok)return say(t('Картинка ещё загружается, попробуйте через пару секунд.','Rasm hali yuklanmoqda, bir necha soniyadan keyin urinib ko‘ring.','The picture is still loading, try again in a few seconds.'));
f();const b=new Blob([Uint8Array.from(atob($('#cv').toDataURL('image/jpeg',.93).split(',')[1]),x=>x.charCodeAt(0))],{type:'image/jpeg'}),name='crea-studio-'+k.id+'.jpg',url=URL.createObjectURL(b);
try{if(P){const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove()}else{const s=await window.claude?.use?.('downloads');if(!s)throw 0;await s.save({filename:name,data:b})}}catch(e){return say(t('Не скачалось. Сделайте скриншот или попробуйте ещё раз.','Yuklab olinmadi. Skrinshot qiling yoki yana urinib ko‘ring.','It didn’t download. Take a screenshot or try again.'))}
if(!w.isConnected)return;const im=new Image();im.src=url;im.alt=$('#cv').getAttribute('aria-label');$('#cv').replaceWith(im);w.disabled=true;
$('#af').innerHTML=`<h2 class="yay">${t('Поздравляем с пройденным курсом!','Kursni tugatganingiz bilan tabriklaymiz!','Congratulations on finishing the course!')}</h2><p>${t('Сертификат сохраняется в загрузки. Отдохните, порадуйтесь, а сейчас откроем главную.','Sertifikat yuklamalarga saqlanmoqda. Dam oling, quvoning, hozir bosh sahifani ochamiz.','The certificate is on its way to your downloads. Take a rest and enjoy the moment, we are opening the home page now.')}</p><div class="row"><a class="btn" href="${U('home')}">${t('На главную','Bosh sahifaga','To the home page')}</a><button class="btn alt" id="st">${t('Остаться здесь','Shu yerda qolish','Stay here')}</button></div>`;
const h=setTimeout(()=>{if(w.isConnected)location.href=U('home')},7000);stop=()=>clearTimeout(h);$('#st').onclick=()=>{clearTimeout(h);$('#af').querySelector('p').textContent=t('Если файла нет в загрузках, подержите палец на картинке и сохраните её.','Fayl yuklamalarda bo‘lmasa, rasmni bosib turib saqlang.','If the file isn’t in your downloads, press and hold the picture to save it.');$('#st').remove()}}}
// the blank is a picture (render/cert.py), only the words are drawn here
function certDraw(cv,bg,k,who,d){const c=cv.getContext('2d'),X=620,put=(x,y,font,col,max,size)=>{c.fillStyle=col;let z=size;do c.font=font.replace('$',z);while(c.measureText(x).width>max&&(z-=2)>18);c.fillText(x,X,y)};
c.drawImage(bg,0,0,1240,1754);c.textAlign='center';const col=JEWEL[k.id],ink='#3a1626';
put(t('Сертификат','Sertifikat','Certificate'),800,'600 $px "Playfair Display",Georgia,serif',ink,760,98);
let g=c.createLinearGradient(260,880,980,980);[['0','#8a5410'],['.3','#c48a24'],['.5','#a06a14'],['.72','#cf9a35'],['1','#845010']].forEach(([a,b])=>g.addColorStop(a,b));
put(who,955,'400 $px "Great Vibes","Playfair Display",cursive',g,716,138);
put(t('за пройденный курс и выполненную практику','kursni tugatdi va barcha amaliyotni bajardi','completed the course and all its practice'),1040,'400 $px "Golos Text",sans-serif',ink,740,33);
put(T(k.n),1115,'700 $px Unbounded,sans-serif',col,740,48);
put(NAME[L],1312,'600 $px "Playfair Display",Georgia,serif',ink,600,58);
put(`${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`,1372,'400 $px "Golos Text",sans-serif',ink,600,34);
put('creastudio.uz',1424,'400 $px "Golos Text",sans-serif','#7a4a5c',600,28)}

const JEWEL={blogger:'#8a3fd0',phone:'#0d86a0',edit:'#d42a6c',blog:'#3450e6',photo:'#0c877f',design:'#b05f08',video:'#b3249b',music:'#6c42dd',text:'#11815a',sell:'#cf2c46'}; // liquid colours, dark enough for white text
function draw(){stop();document.body.style.setProperty('--ac',JEWEL[page=='study'?K[cur].id:page]||'#c2337a');stop=()=>{};document.documentElement.lang=L;
$('#logo').innerHTML='<svg viewBox="0 0 28 32" aria-hidden="true"><path d="M9 2H19V11L26 26Q27 30 23 30H5Q1 30 2 26L9 11Z" fill="#fff" stroke="#2a1019" stroke-width="2.5"/><path d="M6 20H22L25 27Q25 29 23 29H5Q3 29 3 27Z" fill="#1f3fd6"/></svg><span>'+NAME[L]+'<small>'+t('Учимся создавать контент','Kontent yaratishni o‘rganamiz','Learning to make content')+'</small></span>';
$('#logo').href=U('home');const here=page=='study'?['study-'+K[cur].id,les<0?0:les==99?'sertifikat':les+1]:[page,0];
for(const l of LG){const a=$('#'+l);a.href=U(...here,l);l==L?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}
$('#app').innerHTML=page=='home'?home():page=='study'?study():page=='hall'?hall():lab();
$('#foot').innerHTML=`<div class="in"><b class="logo">${NAME[L]}</b><p>${K.map(k=>`<a href="${U('study-'+k.id)}">${T(k.n)}</a>`).join(' · ')}</p><p>${t('Вопросы и пожелания: ','Savol va takliflar: ','Questions and ideas: ')}<a href="https://t.me/${CONTACT}" target="_blank" rel="noopener">Telegram</a></p></div>`;
if(page=='home')windows(),lifts();if(page=='hall')return corridor();if(page=='study')lesson();else if(page!='home'){document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{draft.tp=+b.dataset.w;keep();draw();$(`[data-w="${draft.tp}"]`).focus({preventScroll:true})});document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw();if(innerWidth<821)$('#out').scrollIntoView({block:'start',behavior:'smooth'})});show()}
const a=$('.tabs [aria-current]');if(a)$('.tabs').scrollLeft=a.offsetLeft-20}
const open_=(p,c,n)=>{const k=K.findIndex(k=>k.id==c);page=k>=0?'study':p=='hall'||ids.includes(p)&&p!='study'?p:'home';if(k>=0)cur=k;les=n=='sertifikat'?99:n>0&&n<9?n-1:-1;sel=0;draw()};
if(P)open_(P.p,P.c,P.n),save();
else{const route=()=>{const h=location.hash.slice(1),m=h.match(/^study-([a-z]+)-?(\w*)$/);open_(h,m&&m[1],m&&m[2]);scrollTo(0,0)};
for(const l of LG)$('#'+l).onclick=()=>{L=l;save();draw();return false};addEventListener('hashchange',route);route()}
}
