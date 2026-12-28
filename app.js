
{
const NAME={ru:'Креа Студия',uz:'Crea Studio',en:'Crea Studio'};
const P=window.P||null,A=P?'/':'',CONTACT='Fattrail'; // P = {l,p,c,n} on the built site; none = preview with #addresses
// address of a page: home, study-COURSE (n = lesson 1.. or 'sertifikat'), or a lab tool
const U=(id,n,l=L)=>{const c=id.startsWith('study-')&&id.slice(6);if(!P)return '#'+id+(n?'-'+n:'');if(id=='make'&&n&&l==L)return '#'+n;return (l=='ru'?'/':'/'+l+'/')+(id=='home'?'':id=='hall'?'lab/':id=='game'?'igra/':c?c+'/'+(n?n+'/':''):id=='make'?'lab/studio/'+(n>1?'#'+n:''):'lab/'+id+'/')};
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
edit:'<path d="M28 82H92V124H28Z" fill="#fff"/><path d="M28 70L90 60L92 72L30 82Z" fill="#2a1019"/><path d="M40 68L48 79M56 65.500L64 76.500M72 63L80 74" stroke="#fff" stroke-width="5"/><path d="M53 92L73 103L53 114Z" fill="#ff6a4d"/>',
't-food':'<path d="M40 68V86Q40 95 48 96V130H54V96Q62 95 62 86V68H57V85H53.500V68H48.500V85H45V68Z" fill="#fff"/><path d="M72 130V68Q86 74 86 94V104H78V130Z" fill="#fff"/>',
't-beauty':'<path d="M46 98H74V130H46Z" fill="#fff"/><path d="M50 84H70V98H50Z" fill="#2a1019"/><path d="M52 84V74L68 64V84Z" fill="#ff6a4d"/><path d="M46 106H74" stroke="#2a1019" stroke-width="3"/>',
't-shop':'<path d="M36 84H84L88 128H32Z" fill="#fff"/><path d="M48 94V82A12 12 0 0 1 72 82V94" fill="none" stroke="#2a1019" stroke-width="5"/>',
't-sport':'<path d="M28 88H36V110H28ZM38 80H48V118H38ZM72 80H82V118H72ZM84 88H92V110H84ZM48 94H72V104H48Z" fill="#fff"/>',
't-rest':'<circle cx="76" cy="78" r="9" fill="#ff6a4d"/><path d="M26 124L50 80L64 104L72 94L94 124Z" fill="#fff"/><path d="M50 80L42.500 94L50 99L57 92Z" fill="#2a1019"/>',
't-work':'<path d="M30 82H90V124H30Z" fill="#fff"/><path d="M48 82V72H72V82" fill="none" stroke="#fff" stroke-width="6"/><path d="M30 101H54M66 101H90" stroke="#2a1019" stroke-width="4"/><path d="M54 95H66V107H54Z" fill="#2a1019"/>',
't-family':'<path d="M60 66L94 96H84V128H36V96H26Z" fill="#fff"/><path d="M60 120Q42 108 48 99Q55 92 60 101Q65 92 72 99Q78 108 60 120Z" fill="#ff6a4d"/>'};
const D=[
['blogger',1,'#a45be0'],['phone',0,'#2bb9d0'],['edit',2,'#f4558f'],
['blog',0,'#4a68f5'],['photo',1,'#22b8ac'],['design',2,'#ffb340'],['video',3,'#d844bd'],['music',1,'#8a63f2'],['text',2,'#2fb981'],['sell',0,'#e8455c'],
// topics: the last item is the picture of the same liquid
['t-food',2,'#ffb340','design'],['t-beauty',2,'#f4558f','edit'],['t-shop',0,'#e8455c','sell'],['t-sport',0,'#4a68f5','blog'],['t-rest',1,'#22b8ac','photo'],['t-work',1,'#8a63f2','music'],['t-family',2,'#2fb981','text']];
// Rendered pictures (render/flasks.py): img/gK = empty glass of shape K, img/ID = the same glass full. The page crops the full one at the level.
const im=(n,x='')=>`<image href="${A}img/${n}.webp" y="-34" width="200" height="290" ${x}/>`;
const liquid=(id,p)=>{if(p<=0)return '';const[,k,c,pic=id]=D.find(d=>d[0]==id),y=238-(238-top_[k])*p,h=half[k](y),e=Math.max(1.5,h*.14);
return `<svg y="${y}" width="200" height="${256-y}" viewBox="0 ${y} 200 ${256-y}">${im(pic)}</svg><ellipse cx="100" cy="${y}" rx="${h}" ry="${e}" fill="${c}"/><ellipse cx="100" cy="${y}" rx="${h}" ry="${e}" fill="url(#surf)" stroke="#fffb" stroke-width=".8"/>`};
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
// video room: for each topic (same order as C.blog.w) three clips: button, four photos img/v-TOPICn, four captions
const VID=[['food',[
[['Рилс: ужин из того, что есть дома','Reels: uydagi mahsulotlardan kechki ovqat','Reel: dinner from what’s at home'],[0,1,2,3],[['Что есть в холодильнике','Muzlatkichda nima bor','What’s in the fridge'],['Режем всё подряд','Hammasini to‘g‘raymiz','Chop it all up'],['Десять минут на плите','Plitada o‘n daqiqa','Ten minutes on the stove'],['Ужин готов. Сохраните','Kechki ovqat tayyor. Saqlab qo‘ying','Dinner is ready. Save this']]],
[['Сторис: пицца дома','Storis: uyda pitsa','Story: pizza at home'],[1,0,4,2],[['Сегодня пицца','Bugun pitsa','Pizza today'],['Начинка любая','Ichiga istagan narsangiz','Any topping you like'],['Какой кусок ваш?','Qaysi bo‘lagi sizniki?','Which slice is yours?'],['Рецепт пришлю в ответ','Retseptni javobda yuboraman','Reply and I’ll send the recipe']]],
[['Реклама: обеды с доставкой','Reklama: yetkazib beriladigan tushlik','Ad: lunches delivered'],[5,1,3,4],[['Обед в офис','Ofisga tushlik','Lunch at your desk'],['Готовим утром','Ertalab tayyorlaymiz','Cooked in the morning'],['Меню меняется каждый день','Menyu har kuni o‘zgaradi','A new menu every day'],['Напишите «меню»','«Menyu» deb yozing','Message us “menu”']]]]],
['beauty',[
[['Рилс: макияж за пять минут','Reels: besh daqiqada makiyaj','Reel: make-up in five minutes'],[1,0,4,5],[['Пять минут до выхода','Chiqishga besh daqiqa','Five minutes to go'],['Берём две кисти','Ikkita cho‘tka yetadi','Two brushes will do'],['Один тёплый оттенок','Bitta iliq rang','One warm shade'],['Готово, можно идти','Tayyor, chiqsa bo‘ladi','Done, off you go']]],
[['Сторис: маникюр недели','Storis: hafta manikyuri','Story: manicure of the week'],[3,4,1,3],[['Маникюр недели','Hafta manikyuri','Manicure of the week'],['Чёрный или нюд?','Qorami yoki nyud?','Black or nude?'],['Голосуйте в ответах','Javobda ovoz bering','Vote in the replies'],['Есть окна на субботу','Shanbaga bo‘sh vaqt bor','Slots open on Saturday']]],
[['Реклама: уход за лицом','Reklama: yuz parvarishi','Ad: facial care'],[2,0,2,5],[['Час только для вас','Bir soat faqat siz uchun','One hour just for you'],['Подбираем уход','Parvarishni tanlaymiz','We choose the right care'],['Маска и отдых','Niqob va dam olish','A mask and a rest'],['Запись в сообщениях','Xabarda yoziling','Message us to book']]]]],
['shop',[
[['Рилс: один день магазина','Reels: do‘konning bir kuni','Reel: a day at the shop'],[0,1,4,5],[['Открываемся','Ochilyapmiz','Opening up'],['Раскладываем новинки','Yangi mollarni joylaymiz','Setting out new arrivals'],['Первый покупатель','Birinchi xaridor','First customer'],['Приходите и вы','Siz ham keling','Come and see us']]],
[['Сторис: новое поступление','Storis: yangi mollar keldi','Story: new arrivals'],[2,3,1,0],[['Только приехали','Hozirgina keldi','Just in'],['Примерили за вас','Siz uchun kiyib ko‘rdik','We tried it on for you'],['Уже на полке','Allaqachon peshtaxtada','Already on the shelf'],['Отложить? Напишите','Olib qo‘yaylikmi? Yozing','Want one put aside? Message us']]],
[['Реклама: часы в подарок','Reklama: sovg‘aga soat','Ad: a watch as a gift'],[2,5,4,2],[['Подарок без спешки','Shoshilmasdan sovg‘a','A gift without the rush'],['Упакуем сами','O‘zimiz o‘raymiz','We’ll wrap it for you'],['Оплата с телефона','Telefondan to‘lov','Pay by phone'],['Какой цвет взять?','Qaysi rangni olamiz?','Which colour?']]]]],
['sport',[
[['Рилс: тренировка дома','Reels: uyda mashg‘ulot','Reel: a workout at home'],[1,2,3,4],[['Зал не нужен','Zal kerak emas','No gym needed'],['Планка, 30 секунд','Planka, 30 soniya','Plank, 30 seconds'],['Лестница вместо дорожки','Yugurish yo‘lagi o‘rniga zina','Stairs instead of a treadmill'],['Кто со мной завтра?','Ertaga kim men bilan?','Who’s with me tomorrow?']]],
[['Сторис: утренняя пробежка','Storis: ertalabki yugurish','Story: a morning run'],[3,5,4,1],[['Шнурки и вперёд','Bog‘ichni bog‘lab, oldinga','Laces tied, let’s go'],['Первый круг самый трудный','Birinchi aylana eng qiyini','The first lap is the hardest'],['Вдвоём легче','Ikki kishi bo‘lsa osonroq','Easier with a friend'],['А вы бегаете?','Siz-chi, yugurasizmi?','Do you run?']]],
[['Реклама: набор в группу','Reklama: guruhga qabul','Ad: join the group'],[0,2,1,4],[['Новая группа','Yangi guruh','A new group'],['Для начинающих','Yangi boshlovchilar uchun','For beginners'],['Тренер рядом','Murabbiy yoningizda','A coach by your side'],['Напишите «хочу»','«Xohlayman» deb yozing','Message us “I’m in”']]]]],
['rest',[
[['Рилс: поездка к озеру','Reels: ko‘lga sayohat','Reel: a trip to the lake'],[0,1,3,2],[['Выбрали точку на карте','Xaritadan joy tanladik','We picked a spot on the map'],['Четыре часа дороги','To‘rt soat yo‘l','Four hours on the road'],['Лодка и тишина','Qayiq va sokinlik','A boat and silence'],['Туда хочется вернуться','U yerga yana qaytging keladi','We want to go back']]],
[['Сторис: выходные в горах','Storis: tog‘da dam olish kunlari','Story: a weekend in the mountains'],[5,1,2,5],[['Угадайте, где я','Qayerdaligimni toping','Guess where I am'],['Подсказка: четыре часа пути','Maslahat: to‘rt soatlik yo‘l','Hint: four hours away'],['Вода холодная','Suv sovuq','The water is cold'],['Ответ вечером','Javob kechqurun','Answer tonight']]],
[['Реклама: тур на выходные','Reklama: dam olish kunlariga tur','Ad: a weekend tour'],[2,3,4,0],[['Два дня без телефона','Telefonsiz ikki kun','Two days without a phone'],['Лодки включены','Qayiqlar narxga kiradi','Boats included'],['Рассвет у воды','Suv bo‘yida tong','Sunrise by the water'],['Напишите, пришлём план','Yozing, rejani yuboramiz','Message us for the plan']]]]],
['work',[
[['Рилс: мой рабочий день','Reels: mening ish kunim','Reel: my working day'],[2,4,3,0],[['Девять утра, кофе','Soat to‘qqiz, qahva','Nine a.m., coffee'],['Сначала самое трудное','Avval eng qiyini','Hardest task first'],['Обсудили и решили','Muhokama qilib, hal qildik','Talked it over, sorted it out'],['Шесть вечера, домой','Soat olti, uyga','Six p.m., home time']]],
[['Сторис: спросите меня о работе','Storis: ishim haqida so‘rang','Story: ask me about my job'],[5,4,2,1],[['Спросите о моей работе','Ishim haqida so‘rang','Ask me about my job'],['Как начать с нуля?','Noldan qanday boshlash?','How do you start from zero?'],['Сколько нужно учиться?','Qancha o‘qish kerak?','How long do you study?'],['Отвечу вечером','Kechqurun javob beraman','I’ll answer tonight']]],
[['Реклама: ищем человека в команду','Reklama: jamoaga odam qidiramiz','Ad: we’re hiring'],[0,3,1,5],[['Ищем человека в команду','Jamoaga odam qidiramiz','We’re looking for a teammate'],['Нас немного, и мы дружные','Kamchilikmiz, lekin ahilmiz','A small, friendly team'],['Светлый офис','Yorug‘ ofis','A bright office'],['Пришлите пару слов о себе','O‘zingiz haqingizda yozing','Send a few words about yourself']]]]],
['family',[
[['Рилс: выходной с детьми','Reels: bolalar bilan dam olish kuni','Reel: a day off with the kids'],[0,4,2,3],[['Мультик или гулять?','Multfilmmi yoki sayr?','Cartoons or a walk?'],['Краски были везде','Bo‘yoq hamma yoqda edi','Paint got everywhere'],['Зато сколько смеха','Lekin qancha kulgi','But so much laughter'],['Лучший день недели','Haftaning eng yaxshi kuni','Best day of the week']]],
[['Сторис: готовим вместе','Storis: birga pishiramiz','Story: cooking together'],[1,2,1,0],[['Сегодня готовим вместе','Bugun birga pishiramiz','Cooking together today'],['Помощник уже здесь','Yordamchi shu yerda','My helper is here'],['Салат за десять минут','O‘n daqiqada salat','Salad in ten minutes'],['Что готовят ваши дети?','Bolalaringiz nima pishiradi?','What do your kids cook?']]],
[['Реклама: семейная фотосессия','Reklama: oilaviy fotosessiya','Ad: a family photo shoot'],[3,2,4,5],[['Семейная фотосессия','Oilaviy fotosessiya','A family photo shoot'],['Без скучных поз','Zerikarli pozalarsiz','No stiff poses'],['Дети просто играют','Bolalar shunchaki o‘ynaydi','The kids just play'],['Выберите день','Kunni tanlang','Pick a day']]]]]].map(([k,r])=>r.map(([q,p,c])=>({q,v:p.map(n=>'v-'+k+n),c})));
const KIND={p:[['Афиша','Afisha','Poster'],1080,1350],s:[['Сторис','Storis','Story'],1080,1920],b:[['Баннер','Banner','Banner'],1280,720],r:[['Обложка для рилс','Reels muqovasi','Reel cover'],1080,1920],j:[['Объявление','E’lon','Announcement'],1080,1080]};
const UZUM={n:2,q:['Карточка Uzum: керамический чайник, 1 литр','Uzum kartochkasi: sopol choynak, 1 litr','Uzum listing: ceramic teapot, 1 litre'],b:[[['Название','Nomi','Title'],['Чайник заварочный керамический, 1 л, синий, ручная роспись','Sopol choynak, 1 l, ko‘k, qo‘lda bezatilgan','Ceramic teapot, 1 l, blue, hand-painted']],[['Описание','Tavsif','Description'],['Объёма хватает на 4–5 пиал. Плотная керамика держит тепло, крышка сидит без зазора. Мыть вручную, на открытый огонь не ставить.','4–5 piyolaga yetadi. Qalin sopol issiqni saqlaydi, qopqog‘i zich yopiladi. Qo‘lda yuviladi, ochiq olovga qo‘yilmaydi.','Fills 4–5 tea bowls. Thick ceramic keeps the heat in, and the lid fits without a gap. Wash by hand and keep off an open flame.']]]};
const PRICE={q:['Цена товара: закупка 60 000, комиссия 20%, хочу заработать 25 000','Narx hisobi: tannarx 60 000, komissiya 20%, foyda 25 000','Pricing: cost 60,000, commission 20%, I want to earn 25,000'],b:[[['Расчёт','Hisob','Calculation'],['Нужно получить на руки: 60 000 + 25 000 = 85 000 сумов\nЦена с комиссией: 85 000 ÷ 0,8 = 106 250 сумов\nКомиссия: 21 250 сумов\n\nСтавьте 107 000. Доставку и налог добавьте отдельно, если платите их сами.','Qo‘lga tegishi kerak: 60 000 + 25 000 = 85 000 so‘m\nKomissiya bilan narx: 85 000 ÷ 0,8 = 106 250 so‘m\nKomissiya: 21 250 so‘m\n\n107 000 qo‘ying. Yetkazish va soliqni o‘zingiz to‘lasangiz, alohida qo‘shing.','You need to receive: 60,000 + 25,000 = 85,000 soum\nPrice with commission: 85,000 ÷ 0.8 = 106,250 soum\nCommission: 21,250 soum\n\nSet it at 107,000. Add delivery and tax separately if you pay them yourself.']]]};
const C={
blog:{n:['Блогер','Bloger','Blogger'],d:['Всё для выбранной темы: план, сценарий, подпись, сторис','Tanlangan mavzu uchun hammasi: reja, ssenariy, matn, storis','Everything for the chosen topic: a plan, script, caption and stories'],use:1,w:[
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
photo:{n:['Фото','Surat','Photos'],live:1,d:['Возьмите свой снимок, наложите эффект, выберите размер под Instagram, YouTube или OLX и сохраните','O‘z suratingizni oling, effekt bering, Instagram, YouTube yoki OLX uchun o‘lcham tanlang va saqlang','Take your own photo, add an effect, pick the size for Instagram, YouTube or OLX and save it'],get w(){return C.blog.w},r:[
{q:['Сделать светлее','Yorug‘roq qilish','Make it brighter'],f:'light'},
{q:['Сделать чётче','Tiniqroq qilish','Make it sharper'],f:'sharp'},
{q:['Сочные цвета','Yorqin ranglar','Rich colours'],f:'vivid'},
{q:['Тёплый вечер','Iliq oqshom','Warm evening'],f:'warm'},
{q:['Как в кино','Kinodagidek','Like in a film'],f:'cine'},
{q:['Как на плёнке','Eski plyonkadagidek','Old film look'],f:'film'},
{q:['Чёрно-белое','Oq-qora','Black and white'],f:'bw'}]},
design:{n:['Дизайн','Dizayn','Design'],live:1,d:['Афиша, сторис, баннер или обложка: впишите свой текст, поставьте своё фото и сохраните','Afisha, storis, banner yoki muqova: matningizni yozing, suratingizni qo‘ying va saqlang','A poster, story, banner or cover: type your words, add your photo and save it'],get w(){return C.blog.w},get r(){return DES[topic()].map(([k,n,h,e,s])=>({q:KIND[k][0].map((x,i)=>x+': '+h[i]),o:n,z:KIND[k],h,e,s}))}},
video:{n:['Видео','Video','Video'],live:1,d:['Соберите вертикальный ролик из своих фото или склейте до пяти видео с телефона','Suratlaringizdan tik rolik yig‘ing yoki telefondagi beshtagacha videoni ulang','Make a vertical clip from your photos or join up to five clips from your phone'],get w(){return C.blog.w},get r(){return VID[topic()]}},
music:{n:['Музыка и голос','Musiqa va ovoz','Music and voice'],d:['Мелодия под ролик и текст для озвучки','Rolikka kuy va ovoz berish uchun matn','A tune for your clip and a voice-over text'],get w(){return C.blog.w},get r(){const m=MUS[topic()];return[...m.slice(0,3).map(([q,...a])=>({q,m:a})),{q:['Текст для озвучки','Ovoz berish uchun matn','A voice-over text'],n:1,b:[[['Текст диктора','Diktor matni','Narrator’s text'],m[3]],[['Как читать','Qanday o‘qiladi','How to read it'],['Черта означает короткую паузу. Голос тёплый, без спешки. Читайте сами на телефон, так живее.','Chiziq qisqa pauzani bildiradi. Ovoz iliq, shoshilmasdan. O‘zingiz telefonga o‘qing, shunda jonliroq chiqadi.','A vertical line marks a short pause. Keep the voice warm and unhurried. Record it yourself on your phone, it sounds more alive.']]]}]}},
text:{n:['Тексты','Matnlar','Texts'],d:['Объявления OLX, посты для Telegram, описание профиля и сообщения клиентам','OLX e’lonlari, Telegram postlari, profil tavsifi va mijozlarga xabarlar','OLX ads, Telegram posts, a profile description and messages to customers'],use:1,get w(){return C.blog.w},get r(){const x=TXT[topic()],h=(a,b,c)=>[a,b,c];return[
{q:['Объявление на OLX','OLX e’loni','An OLX ad'],n:2,b:[[['Заголовок','Sarlavha','Title'],x[0]],[['Описание','Tavsif','Description'],x[1]]]},
{q:['Пост в Telegram','Telegram posti','A Telegram post'],n:1,b:[[['Пост','Post','Post'],x[2]]]},
{q:['Описание профиля','Profil tavsifi','A profile description'],n:1,b:[[['Описание профиля','Profil tavsifi','Profile description'],x[3]]]},
{q:['Сообщение старому клиенту','Eski mijozga xabar','A message to a past customer'],n:1,b:[[['Сообщение','Xabar','Message'],x[4]],[['Как отправлять','Qanday yuboriladi','How to send it'],['Пишите только тем, кто уже к вам обращался, и не чаще раза в месяц.','Faqat avval murojaat qilganlarga va oyiga bir martadan ko‘p yozmang.','Write only to people who have already been your customers, and no more than once a month.']]]},
...(topic()==2?[UZUM]:[])]}},
sell:{n:['Продавец','Sotuvchi','Seller'],d:['Что ответить клиенту, как извиниться и какую акцию провести','Mijozga nima deyish, qanday uzr so‘rash va qanday aksiya o‘tkazish','What to tell a customer, how to apologise and which promotion to run'],use:1,get w(){return C.blog.w},get r(){const x=SEL[topic()],A=['Ответ','Javob','Reply'],W=['Почему так','Nega shunday','Why this works'];return[
{q:['Пишут: «Дорого»','«Qimmat» deb yozishdi','They write: “Too expensive”'],n:1,b:[[A,x[0]],[W,['Вы не спорите и не снижаете цену сразу, а даёте выбор.','Bahslashmaysiz va narxni darrov tushirmaysiz, tanlov berasiz.','You don’t argue or drop the price straight away. You offer a choice.']]]},
{q:['Спросили цену и пропали','Narxini so‘radi va jim bo‘ldi','They asked the price and went silent'],n:1,b:[[['Через день','Bir kundan keyin','A day later'],x[1]],[W,['Одно сообщение, понятный срок и вопрос. Если ответа нет, больше не пишите.','Bitta xabar, aniq muddat va savol. Javob bo‘lmasa, boshqa yozmang.','One message, a clear deadline and a question. If there’s no reply, leave it there.']]]},
{q:x[2].map((v,i)=>['Жалоба: «','Shikoyat: «','A complaint: “'][i]+v+['»','»','”'][i]),n:1,b:[[A,x[3]],[W,['Отзыв читают и другие. Они видят не спор, а то, что вопрос решают.','Sharhni boshqalar ham o‘qiydi. Ular bahsni emas, masala hal bo‘layotganini ko‘radi.','Others read the review too. They see a problem being solved, not an argument.']]]},
{q:['Сообщение после заказа','Buyurtmadan keyingi xabar','A message after the order'],n:1,b:[[['Сообщение','Xabar','Message'],x[4]]]},
{q:['Идея акции','Aksiya g‘oyasi','A promotion idea'],n:1,b:[[['Акция','Aksiya','Promotion'],x[5]],[['Как провести','Qanday o‘tkaziladi','How to run it'],['Расскажите о ней в сторис, назовите срок и в конце задайте вопрос.','Storisda ayting, muddatini bildiring va oxirida savol bering.','Tell people in a story, name the deadline and end with a question.']]]},
...(topic()==2?[PRICE]:[])]}},
study:{n:['Курсы','Kurslar','Courses'],d:['Уроки с примерами, после каждого практика прямо в лаборатории','Misollar bilan darslar, har biridan keyin laboratoriyada amaliyot','Lessons with examples, each followed by practice right in the lab'],r:[]}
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
const notes=i=>`<div class="nts"><div class="nt na"><b>${t('Памятка','Eslatma','To do')}</b><ol>${[['Читаете урок','Darsni o‘qiysiz','Read the lesson'],['Делаете задание','Topshiriqni bajarasiz','Do the task'],['После 8 уроков сертификат!','8 darsdan keyin sertifikat!','8 lessons and a certificate!']].map(x=>`<li>${T(x)}</li>`).join('')}</ol></div><div class="nt nb">${T([['С каждым уроком колба наполняется','Har darsda kolba to‘lib boradi','Each lesson fills the flask'],['Хватит телефона, даже недорогого','Telefon kifoya, arzoni ham bo‘ladi','Any phone will do, even a cheap one'],['Можно и без компьютера','Kompyutersiz ham bo‘ladi','No computer needed'] ][i])}</div></div>`;
function windows(){const all=[...document.querySelectorAll('.win')],still=matchMedia('(prefers-reduced-motion:reduce)').matches;let live=true;stop=()=>{live=false};
const go=a=>{if(!live)return;a.classList.add('in_');setTimeout(()=>{if(live)location.href=a.href},still?0:380)};
if(all[1])drop(all[1],()=>live,still);
all.forEach(async a=>{const i=+a.dataset.w,cv=a.querySelector('canvas');let set,at=isWarm(i)?1:0,x=.5,y=.5,busy=false,icing=0,cool;if(!at)a.classList.add('cold');
const say=()=>a.querySelector('.hint').textContent=open1(i),later=()=>setTimeout(ice,Math.max(0,REFREEZE-(Date.now()-warm[K[i].id])));
const ice=()=>{if(!live||busy||!set)return;cool();const me=++icing,t0=performance.now(),f=n=>{if(!live||busy||me!=icing)return;at=still?0:Math.max(0,1-(n-t0)/7000);set(at,.5,.5,0);if(at<.3){a.classList.remove('tear');a.classList.add('cold')}at>0&&requestAnimationFrame(f)};warm[K[i].id]=0;say();requestAnimationFrame(f)};
a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;if(at==1||busy||!set){if(busy){e.preventDefault();go(a)}return}
e.preventDefault();busy=true;const b=cv.getBoundingClientRect();if(e.detail){x=(e.clientX-b.left)/b.width;y=(e.clientY-b.top)/b.height}
icing++;warm[K[i].id]=Date.now();try{localStorage.kl_w=JSON.stringify(warm)}catch(e){}a.classList.remove('cold');a.classList.add('tear');say();
if(still){at=1;set(1);return go(a)}frostSound();const from=at,t0=performance.now(),f=n=>{if(!live)return;at=Math.min(1,from+Math.max(0,n-t0-350)/2600);set(at,x,y);at<1?requestAnimationFrame(f):setTimeout(()=>go(a),700)};requestAnimationFrame(f)};
try{const s=await frost(cv,i+1,A+'frost-img.js');if(!live)return;s(at);set=s;cool=breath(a,cv,s,()=>live&&!busy&&at==0);if(at)later();new ResizeObserver(()=>{if(!busy)s(at)}).observe(cv)}catch(e){a.classList.remove('cold')}})}
/* the yellow note on the middle window: 4 s after the window comes on screen the magnet gives up and the note flutters down */
const DROP=4000;
function drop(a,alive,still){const n=a.querySelector('.nb'),p=a.querySelector('.pane'),now=()=>performance.now();let down=false,since=0;
const y=()=>p.clientHeight-n.parentNode.offsetTop-n.offsetTop-n.offsetHeight-22,lie=()=>{n.style.translate=`26px ${y()}px`;n.style.rotate='-6deg'};
const seen=()=>{const b=n.getBoundingClientRect(),q=p.getBoundingClientRect();return !document.hidden&&b.top>0&&b.bottom+Math.min(260,(q.bottom-b.bottom)*.6)<innerHeight};
const tm=setInterval(()=>{if(!alive())return clearInterval(tm);if(!a.classList.contains('cold')||!seen()){since=0;return}since=since||now();if(now()-since<DROP)return;clearInterval(tm);down=true;const h=y();
if(still){n.animate({opacity:[1,0]},500).onfinish=()=>{lie();n.animate({opacity:[0,1]},500)};return}
const k=(o,x,v,r,s,e)=>({offset:o,translate:`${x}px ${v}px`,rotate:r+'deg',scale:`1 ${s}`,easing:e||'ease-in-out'});
lie();n.animate([k(0,0,0,4,1),k(.07,1,3,13,1),k(.13,0,3,-3,1),k(.19,2,5,10,1,'ease-in'),k(.36,46,h*.2,-19,.86),k(.55,-26,h*.47,17,.9),k(.73,50,h*.72,-15,.86),k(.89,14,h*.95,7,.95,'ease-in'),k(.95,24,h,-8,1),k(1,26,h,-6,1)],{duration:3600})},300);
new ResizeObserver(()=>{if(down)lie()}).observe(p)}
/* a warm cursor or finger melts a light trail in the frost, in a few seconds it freezes again; nothing runs while nobody touches the glass */
function breath(a,cv,set,ok){const W=48,H=72,v=new Float32Array(W*H),out=new Uint8Array(W*H);let on=false,px,py,last=0,was=0,hot=false;
const dab=(x,y,add)=>{const w=cv.clientWidth,h=cv.clientHeight,R=30,cx=W/w,cy=H/h;for(let j=Math.max(0,Math.floor((y-R)*cy));j<Math.min(H,(y+R)*cy);j++)for(let i=Math.max(0,Math.floor((x-R)*cx));i<Math.min(W,(x+R)*cx);i++){
const d=Math.hypot((i+.5)/cx-x,(j+.5)/cy-y)/R;if(d>=1)continue;const f=(1-d*d)*(1-d*d),k=j*W+i;v[k]=add?Math.min(1.25,v[k]+f*add):Math.max(v[k],f*.95)}};
const step=n=>{if(!ok()){on=false;return}const dt=Math.min(.1,(n-last)/1000);last=n;if(hot&&n-was<1500)dab(px,py,dt*1.6);let any=0;for(let k=0;k<v.length;k++)if(v[k]>0){v[k]=Math.max(0,v[k]-dt/5);out[k]=Math.min(255,v[k]*255);any|=out[k]}set.warm(out);any?requestAnimationFrame(step):on=false};
const move=(x,y,first)=>{if(!ok())return;const b=cv.getBoundingClientRect();x-=b.left;y-=b.top;if(x<-9||y<-9||x>b.width+9||y>b.height+9){hot=false;return}
if(hot&&!first){const L=Math.hypot(x-px,y-py),m=Math.ceil(L/12);for(let i=1;i<=m;i++)dab(px+(x-px)*i/m,py+(y-py)*i/m)}else dab(x,y);px=x;py=y;hot=true;was=performance.now();if(!on){on=true;last=was;requestAnimationFrame(step)}};
a.addEventListener('pointermove',e=>{if(e.pointerType!='touch')move(e.clientX,e.clientY)});a.addEventListener('pointerleave',()=>hot=false);
for(const k of['touchstart','touchmove'])a.addEventListener(k,e=>move(e.touches[0].clientX,e.touches[0].clientY,k=='touchstart'),{passive:true});for(const k of['touchend','touchcancel'])a.addEventListener(k,()=>hot=false,{passive:true});
return()=>{v.fill(0);out.fill(0);set.cool()}}
addEventListener('pageshow',e=>{if(e.persisted)draw()});
/* ---------- icon on the phone screen, link to Telegram ---------- */
let ask=null;const alone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
const BOT='crea_studio_uz_bot';
const near=()=>`<section class="band blue" id="near"><div class="in"><h2>${t('Держите студию под рукой','Studiya doim qo‘l ostida bo‘lsin','Keep the studio at hand')}</h2><p style="margin:12px 0 20px;font-size:17px">${t('Поставьте значок на экран телефона, и уроки откроются одним касанием. Или откройте студию в Telegram: она останется в списке чатов, и туда легко вернуться.','Telefon ekraniga belgi qo‘ying, darslar bir bosishda ochiladi. Yoki studiyani Telegramda oching: u chatlar ro‘yxatida qoladi va unga qaytish oson.','Put an icon on your phone screen and the lessons open with one tap. Or open the studio in Telegram: it stays in your chat list, so it is easy to come back.')}</p><p class="nr">${alone()?'':`<button class="btn" id="ins">${t('На главный экран телефона','Telefon ekraniga qo‘yish','Add to phone screen')}</button>`}${window.TG?'':`<a class="btn alt" target="_blank" rel="noopener" href="https://t.me/${BOT}?startapp">${t('Открыть в Telegram','Telegramda ochish','Open in Telegram')}</a>`}</p><div id="how" role="status"></div></div></section>`;
function hand(){const b=$('#ins');if(!b)return;b.onclick=async()=>{const w=window.TG&&TG.app();if(w&&w.isVersionAtLeast('8.0'))return w.addToHomeScreen();const how=$('#how'),ua=navigator.userAgent,ios=/iPhone|iPad/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,droid=/Android/.test(ua),app=/Instagram|FBAN|FBAV|; wv\)/.test(ua)||window.TelegramWebviewProxy||ios&&!/Safari\//.test(ua),ol=(...x)=>`<ol>${x.map(z=>`<li>${T(z)}</li>`).join('')}</ol>`;
if(ask){const e=ask;ask=null;e.prompt();const c=await e.userChoice;how.textContent=c.outcome=='accepted'?t('Готово, значок сейчас появится на экране.','Tayyor, belgi hozir ekranda paydo bo‘ladi.','Done, the icon will appear on your screen.'):t('Хорошо, значок можно поставить и позже.','Yaxshi, belgini keyinroq ham qo‘yish mumkin.','No problem, you can add the icon later.');return}
how.innerHTML=app?ol(ios?['Нажмите на значок компаса или три точки и выберите «Открыть в Safari».','Kompas belgisini yoki uch nuqtani bosing va Safari’da ochishni tanlang.','Tap the compass icon or the three dots and choose “Open in Safari”.']:['Нажмите три точки вверху и выберите «Открыть в Chrome» или «Открыть в браузере».','Yuqoridagi uch nuqtani bosing va Chrome’da yoki brauzerda ochishni tanlang.','Tap the three dots at the top and choose “Open in Chrome” or “Open in browser”.'],['Там снова нажмите эту кнопку.','U yerda shu tugmani yana bosing.','Press this button again there.'])
:ios?(/CriOS/.test(ua)?ol(['Нажмите «Поделиться» справа в строке адреса: квадрат со стрелкой вверх.','Manzil satrining o‘ng tomonidagi ulashish belgisini bosing: strelkali kvadrat.','Tap Share at the right of the address bar: a square with an arrow up.'],['Прокрутите вниз и выберите «На экран „Домой“».','Pastga tushib, bosh ekranga qo‘shishni tanlang («На экран „Домой“»).','Scroll down and choose “Add to Home Screen”.'],['Нажмите «Добавить».','Qo‘shishni bosing («Добавить»).','Tap “Add”.'])
:ol(['Нажмите «Поделиться» внизу экрана: квадрат со стрелкой вверх. Если его нет, сначала нажмите три точки.','Ekran pastidagi ulashish belgisini bosing: strelkali kvadrat. U ko‘rinmasa, avval uch nuqtani bosing.','Tap Share at the bottom: a square with an arrow up. If you don’t see it, tap the three dots first.'],['Прокрутите вниз и выберите «На экран „Домой“».','Pastga tushib, bosh ekranga qo‘shishni tanlang («На экран „Домой“»).','Scroll down and choose “Add to Home Screen”.'],['Нажмите «Добавить».','Qo‘shishni bosing («Добавить»).','Tap “Add”.']))+`<p>${t('На iPhone значок ведёт свой счёт уроков, поэтому лучше поставить его до начала курса.','iPhone’da belgi darslarni alohida hisoblaydi, shuning uchun uni kursni boshlashdan oldin qo‘ygan ma’qul.','On iPhone the icon keeps its own lesson count, so it is best to add it before you start a course.')}</p>`
:droid?ol(['Откройте меню браузера: три точки вверху или три полоски внизу.','Brauzer menyusini oching: yuqorida uch nuqta yoki pastda uch chiziq.','Open the browser menu: three dots at the top or three lines at the bottom.'],['Выберите «Добавить на главный экран» или «Установить».','Bosh ekranga qo‘shishni yoki o‘rnatishni tanlang («Добавить на главный экран»).','Choose “Add to Home screen” or “Install”.'])+`<p>${t('Если значок уже стоит, ищите его среди приложений телефона.','Belgi allaqachon qo‘yilgan bo‘lsa, uni telefon ilovalari orasidan qidiring.','If the icon is already there, look for it among your apps.')}</p>`
:`<p>${t('Откройте creastudio.uz на телефоне и нажмите там эту же кнопку. Или откройте студию в Telegram.','creastudio.uz saytini telefonda ochib, u yerda shu tugmani bosing. Yoki studiyani Telegramda oching.','Open creastudio.uz on your phone and press this button there. Or open the studio in Telegram.')}</p>`}}
function home(){const go=Math.max(0,K.findIndex((k,i)=>cnt(i)<k.l.length));return `
<section class="band hero"><div class="in"><div><h1>${t('Научитесь создавать контент с нуля','Kontent yaratishni noldan o‘rganing','Learn to make content from scratch')}</h1><p>${t('Понятные уроки для начинающих: как вести блог, снимать на телефон и монтировать ролики. Хватит телефона и десяти минут в день.','Yangi boshlovchilar uchun tushunarli darslar: blog yuritish, telefonda suratga olish va rolik montaji. Telefon va kuniga o‘n daqiqa kifoya.','Clear lessons for beginners: running a blog, filming on your phone and editing your clips. A phone and ten minutes a day are enough.')}</p></div><nav class="shelf three">${K.map((k,i)=>`<a href="${U('study-'+k.id)}">${flask(k.id,fill(i))}<i></i><span>${T(k.n)}</span><small>${cnt(i)+t(' из ',' / ',' of ')+k.l.length+t(' уроков',' dars',' lessons')}</small></a>`).join('')}</nav></div></section>
<section class="band blue"><div class="in"><p class="fls">${t('<b>1</b> этаж, курс','<b>1</b>-qavat, kurs','Floor <b>1</b>, the course')}</p><h2>${t('Один курс, три части','Bitta kurs, uch qism','One course, three parts')}</h2><p style="margin-top:12px;font-size:17px">${t('Новичкам советуем идти по порядку: сначала понять, о чём снимать, потом научиться снимать, потом монтировать. Но начать можно с любой части.','Yangi boshlovchilarga tartib bilan borishni maslahat beramiz: avval nima haqida suratga olishni aniqlang, keyin suratga olishni, so‘ng montajni o‘rganing. Lekin istalgan qismdan boshlash mumkin.','If you are new, we suggest going in order: first decide what to film, then learn to film, then to edit. But you can start with any part.')}</p><div class="ws">${K.map((k,i)=>`<a class="win" href="${U('study-'+k.id)}" data-w="${i}"><h3><span><i>${i+1}</i>${T(k.n)}</span></h3><div class="pane"><div class="room">${flask(k.id,.42+.58*cnt(i)/k.l.length)}<ol>${k.l.map(l=>`<li>${T(l.n)}</li>`).join('')}</ol>${bar(i)}</div><canvas aria-hidden="true"></canvas>${notes(i)}</div><b class="hint">${open1(i)}</b></a>`).join('')}</div></div></section>
${play.home()}<section class="band hero lab_"><div class="in up"><div><h2>${t('Поднимитесь в лабораторию','Laboratoriyaga ko‘tariling','Take the lift to the lab')}</h2><p>${t('Когда основы понятны, лаборатория поможет сделать быстрее: набросать план, оформить фото товара, собрать афишу. Фото, видео и дизайн вы делаете прямо здесь, а для постов и сценариев есть готовые тексты по вашей теме.','Asoslarni tushunganingizdan keyin laboratoriya ishni tezlashtiradi: reja tuzish, mahsulot suratini bezash, afisha yasash. Surat, video va dizaynni shu yerning o‘zida qilasiz, postlar va ssenariylar uchun esa mavzuingizga mos tayyor matnlar bor.','Once you know the basics, the lab helps you work faster: sketch a plan, tidy up a product photo, put a poster together. You make photos, video and designs right here, and there are ready texts on your topic for posts and scripts.')}</p><a class="btn" href="${U('hall')}" data-lift>${t('Подняться на второй этаж','Ikkinchi qavatga ko‘tarilish','Go up to the second floor')}</a></div>
${liftbay()}</div></section>
${near()}<section class="band"><div class="in two"><div><h2>${t('Весь курс сейчас бесплатный','Butun kurs hozir bepul','The whole course is free for now')}</h2><p style="margin:16px 0 22px">${t('В курсе три части по восемь уроков. Мы сами только начинаем и растём вместе с первыми учениками. Пройдите его и напишите нам, чего не хватает.','Kursda sakkiztadan darsi bor uch qism bor. Biz ham endi boshlayapmiz va birinchi o‘quvchilar bilan birga o‘samiz. Uni o‘tib, nima yetishmasligini bizga yozing.','The course has three parts of eight lessons each. We are just starting out too, and growing with our first students. Take it and write to us about what is missing.')}</p><a class="btn" href="${U('study-'+K[go].id)}">${t('Открыть курс','Kursni ochish','Open the course')}</a></div>
<div>${[[['Нужен ли опыт?','Tajriba kerakmi?','Do I need experience?'],['Нет. Курс сделан для тех, кто ещё ничего не снимал и не монтировал.','Yo‘q. Kurs hali hech narsa suratga olmagan va montaj qilmaganlar uchun.','No. The course is made for people who have never filmed or edited anything.']],[['Нужна ли регистрация?','Ro‘yxatdan o‘tish kerakmi?','Do I need to register?'],['Нет. Пройденные уроки запоминает ваш браузер, поэтому продолжайте с того же телефона или компьютера.','Yo‘q. O‘tilgan darslarni brauzeringiz eslab qoladi, shuning uchun o‘sha telefon yoki kompyuterdan davom eting.','No. Your browser remembers the lessons you finished, so carry on from the same phone or computer.']],[['Нужен ли компьютер?','Kompyuter kerakmi?','Do I need a computer?'],['Нет. Все уроки можно пройти с одним телефоном, даже недорогим.','Yo‘q. Hamma darslarni bitta telefon bilan, hatto arzoni bilan ham o‘tsa bo‘ladi.','No. Every lesson works with just a phone, even an inexpensive one.']],[['Сертификат официальный?','Sertifikat rasmiymi?','Is the certificate official?'],['Это сертификат нашего курса, а не государственный документ. Он показывает, что вы прошли все уроки и выполнили практику.','Bu kursimiz sertifikati, davlat hujjati emas. U hamma darslarni o‘tib, amaliyotni bajarganingizni ko‘rsatadi.','It is our own course certificate, not a state document. It shows that you finished every lesson and did the practice.']]].map((f,i)=>`<details ${i?'':'open'}><summary>${T(f[0])}</summary><p>${T(f[1])}</p></details>`).join('')}</div></div></section>`}

const st=i=>C[i].live?t('Уже работает, бесплатно','Ishlayapti, bepul','Working now, free'):C[i].use?t('Готовые тексты, бесплатно','Tayyor matnlar, bepul','Ready texts, free'):t('Скоро, есть примеры','Tez orada, namunalar bor','Coming soon, see samples');
const tabs=()=>`<nav class="tabs"><a href="${U('home')}">${page=='hall'||page=='game'||page=='study'&&les<0?'← ':''}${t('Главная','Bosh sahifa','Home')}</a>${page=='study'?(les<0?'':`<a href="${U('study-'+K[cur].id)}">← ${T(K[cur].n)}</a>`):''}${ids.includes(page)&&page!='study'?`<a href="${U('hall')}">← ${t('В коридор','Yo‘lakka','To the corridor')}</a>`:''}</nav>`;
/* ---------- second floor: lift, corridor, doors (pictures: render/hall.py) ---------- */
const hp=n=>`${A}img/h-${n}.webp`,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,mem=(k,v)=>{try{if(v===undefined)return sessionStorage[k]||'';sessionStorage[k]=v}catch(e){return ''}};
const liftbay=(up=1)=>`<a class="bay lift" href="${U(up?'hall':'home')}" ${up?'data-lift':''}><img src="${hp('lift1')}" width="760" height="1216" alt="${t('Лифт','Lift','Lift')}"><span class="shaft"><i style="background-image:url(${hp('lift0')})"></i><i style="background-image:url(${hp('lift0')})"></i></span><b class="num_">${up?'1 ▲':'2 ▼'}</b><u class="call"></u>${up?'':`<em>${t('Вниз, к урокам','Pastga, darslarga','Down to the lessons')}</em>`}</a>`;
const al=i=>i=='make'?'blog':i;
function hall(){const svc=['make','sell'];return tabs()+`<section class="hall"><div class="in htop"><p class="fls">${t('<b>2</b> этаж','<b>2</b>-qavat','Floor <b>2</b>')}</p><h1 class="h">${t('Лаборатория','Laboratoriya','The lab')}</h1><p style="margin-top:14px;font-size:18px">${t('Всё для вашего ролика теперь за одной дверью. Идите по шагам: от темы до готового поста.','Rolikingiz uchun hammasi endi bitta eshik ortida. Qadamma-qadam boring: mavzudan tayyor postgacha.','Everything for your clip is now behind one door. Go step by step: from a topic to a finished post.')}</p></div>
<div class="cw"><div class="corr" id="corr"><div class="stop">${liftbay(0)}</div>${svc.map(i=>`<div class="stop"><a class="bay door" href="${U(i)}" data-door="${i}"><img src="${hp('door')}" width="760" height="1216" alt=""><img class="rf" src="${hp('f-'+al(i))}" alt=""><span class="way" style="background-image:url(${hp('r-'+al(i))})">${flask(al(i))}<span class="lf" style="background-image:url(${hp('d-'+al(i))})"><svg viewBox="22 60 76 76" aria-hidden="true">${mark(al(i))}</svg><b>${T(C[i].n)}</b></span></span></a><p>${T(C[i].d)}<small class="${C[i].use||C[i].live?'on':''}">${st(i)}</small></p></div>`).join('')}<div class="stop"><div class="bay"><img src="${hp('wall')}" width="760" height="1216" alt=""></div></div></div>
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
see(innerWidth>820?2:1);journey(()=>{})}
/* the ride: inside the cabin the doors close, the lift goes up through sparks, the doors open and we walk down the carpet to the light.
   One function draws any moment n (seconds). With reduced motion nothing zooms, shakes or flies: the doors slide and the pictures fade. */
function journey(done){const r=document.createElement('div'),still=calm(),bg=n=>`style="background-image:url(${hp(n)})"`;r.className='ride';
r.innerHTML=`<img class="far" src="${hp('hall')}" alt=""><div class="glow"></div><div class="cab"><div class="dw"><u ${bg('wall')}></u><i ${bg('leaves')}></i><i ${bg('leaves')}></i><s></s></div><img src="${hp('inside')}" alt=""><span></span><em></em><b>1</b><div class="beam"></div></div><canvas></canvas><p aria-live="polite"></p><button>${t('Пропустить','O‘tkazib yuborish','Skip')}</button>`;document.body.append(r);
const q=x=>r.querySelector(x),far=q('.far'),glow=q('.glow'),cab=q('.cab'),[l1,l2]=r.querySelectorAll('.dw i'),wall=q('.dw u'),gap=q('.dw s'),num=q('b'),beam=q('.beam'),mat_=q('.cab em'),cv=q('canvas'),x=cv.getContext('2d'),say=q('p');
const go=(n,a,b)=>{const k=Math.min(1,Math.max(0,(n-a)/(b-a)));return k*k*(3-2*k)},END=10,lines=[[.2,2.5,t('Вы сделали первый шаг','Siz birinchi qadamni qo‘ydingiz','You have taken the first step')],[2.7,5.3,t('чтобы стать блогером','bloger bo‘lish yo‘lida','towards becoming a blogger')],[6.6,9.4,t('Проходите, всё готово','Kiring, hammasi tayyor','Come in, everything is ready')]];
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
function shelf(){let fin=null;const tb=[...document.querySelectorAll('.topics button')];tb.forEach((b,i)=>b.onclick=()=>{fin?.();const old=topic();if(i==old)return;draft.tp=i;keep();forget();tb.forEach(x=>x.setAttribute('aria-pressed',x==b));const m=$('#mv');$('#hn').innerHTML=hintLine();m.hidden=true;fin=flow($('.topics'),tb[old].querySelector('.fl'),b.querySelector('.fl'),old,i,g=>{const o=Math.round(left()*g),f=(x,k)=>x.querySelector('small').textContent=k?k+'%':'\u00a0';f(tb[old],o);f(b,left()-o)},()=>{fin=null;m.textContent=moved();m.hidden=false})})}
/* ---------- the one door: six steps on top of the old rooms ---------- */
C.make={n:['Студия','Studiya','Studio'],live:1,d:['Тема, сценарий, съёмка, монтаж, подпись и отправка: всё в одном месте, шаг за шагом','Mavzu, ssenariy, suratga olish, montaj, matn va yuborish: hammasi bir joyda, qadamma-qadam','Topic, script, filming, editing, caption and sending: all in one place, step by step']};
let step=0,tool=0;const made={},forget=()=>{for(const k in made)delete made[k]};
const STEP=[[['Тема','Mavzu','Topic'],['О чём снимаем?','Nima haqida suratga olamiz?','What are we filming?']],[['Сценарий','Ssenariy','Script'],['Что говорить и показывать','Nima deyish va ko‘rsatish','What to say and show']],[['Съёмка','Suratga olish','Filming'],['Снимаем с подсказками','Ko‘rsatmalar bilan suratga olamiz','Film with hints']],[['Монтаж','Montaj','Editing'],['Фото и видео','Surat va video','Photos and video']],[['Подпись','Matn','Caption'],['Текст к посту','Post matni','Words for the post']],[['Отправить','Yuborish','Send'],['Готово, выкладываем','Tayyor, joylaymiz','Ready, time to post']]];
const TOOL=[['video',1,['Склеить мои видео','Videolarimni ulash','Join my clips']],['video',0,['Ролик из фото','Suratlardan rolik','Clip from photos']],['photo',0,['Улучшить фото','Suratni yaxshilash','Improve a photo']],['design',0,['Афиша с текстом','Matnli afisha','Poster with text']]];
const roomOf=()=>step==4?TOOL[tool][0]:'blog',only=()=>step==2?['sc','fr','plan']:step==5?['cap','st']:null;
function enter(n){step=n;page=roomOf();sel=0;if(n==4&&page=='video')mine.md=TOOL[tool][1];const o=only();if(o)sel=C.blog.r.findIndex(r=>r.y==o[0])}
const stepBar=()=>`<ol class="sb">${STEP.map((x,i)=>`<li><a href="${U('make',i+1)}" ${i+1==step?'aria-current="step"':''} class="${i+1<step?'ok':''}"><b>${i+1<step?'✓':i+1}</b><span>${T(x[0])}</span></a></li>`).join('')}</ol>`;
const stepNav=()=>`<div class="sn">${step>1?`<a class="btn alt" href="${U('make',step-1)}">← ${t('Назад','Orqaga','Back')}</a>`:'<span></span>'}${step<6?`<a class="btn" href="${U('make',step+1)}">${t('Дальше','Keyingi','Next')}: ${T(STEP[step][0]).toLowerCase()} →</a>`:`<a class="btn" id="again" href="${U('make',1)}">${t('Новый ролик','Yangi rolik','New clip')}</a>`}</div>`;
function makePage(){const head=`<p class="mkt">${t('Студия','Studiya','Studio')}${step>1?` · ${tname()}`:''}</p>${stepBar()}<h1 class="h">${step}. ${T(STEP[step-1][1])}</h1>`,wrap=b=>tabs()+`<section class="band mkp"><div class="in">${head}${b}${stepNav()}</div></section>`;
if(step==1)return wrap(`<p>${t('Выберите тему, и всё дальше будет про неё.','Mavzuni tanlang, keyin hammasi shu haqida bo‘ladi.','Choose a topic and everything after this will be about it.')}</p><div class="topics">${C.blog.w.map((w,i)=>`<button data-w="${i}" aria-pressed="${i==topic()}">${flask(tid(i),i==topic()?left()/100:0)}<i></i><span>${T(w[0])}</span><small>${i==topic()?left()+'%':'&nbsp;'}</small></button>`).join('')}</div><p class="mv" id="mv" role="status" hidden></p><p id="hn">${hintLine()}</p><p class="wish">${t('Нет вашей темы?','Mavzuingiz yo‘qmi?','Don’t see your topic?')} <a href="https://t.me/${CONTACT}?text=${encodeURIComponent(t('Здравствуйте! Предлагаю тему для Креа Студии: ','Assalomu alaykum! Crea Studio uchun mavzu taklif qilaman: ','Hello! I suggest a topic for Crea Studio: '))}" target="_blank" rel="noopener">${t('Предложите свою','O‘zingiznikini taklif qiling','Suggest your own')}</a></p>`);
if(step==3||step==6)return wrap(`<div class="sheet one" id="out" aria-live="polite"></div>`);
const d=document.createElement('div');d.innerHTML=lab();const w=d.querySelector('.work');w.querySelector('h1').nextElementSibling.remove();w.querySelector('h1').remove();for(const q of['.chg','.md'])w.querySelector(q)?.remove();
const o=only();if(o){w.querySelectorAll('[data-i]').forEach(b=>o.includes(C.blog.r[+b.dataset.i].y)||b.remove())}
if(step==4)w.firstElementChild.insertAdjacentHTML('afterbegin',(made.film?`<p class="mv">${t('Ролик из съёмки уже готов. Если больше ничего не нужно, идите дальше.','Suratga olingan rolik tayyor. Boshqa hech narsa kerak bo‘lmasa, davom eting.','Your filmed clip is ready. If you need nothing else, go on.')}</p>`:'')+`<h2 class="stp" style="margin-top:0">${t('Что делаем?','Nima qilamiz?','What shall we do?')}</h2><div class="chips tl">${TOOL.map((x,i)=>`<button data-tool="${i}" aria-pressed="${i==tool}">${T(x[2])}</button>`).join('')}</div>`);
return wrap(w.outerHTML)}
const sendCard=(k,f,name,how)=>`<div class="sd" data-k="${k}"><h3>${name}</h3>${f.type.startsWith('video')?'<video controls playsinline></video>':'<img alt="">'}<div class="row"><button class="btn" data-sv>${t('Сохранить','Saqlash','Save')}</button>${canSend(f)?`<button class="btn alt" data-sh>${t('Отправить','Yuborish','Share')}</button>`:''}</div><p class="cm" role="status">${how}</p></div>`;
function makeShow(){const o=$('#out');
if(step==3){const s=blogger('sc')[0],l=scenes(T(s[1]));o.innerHTML=(made.film?`<h3>${t('Ролик снят','Rolik olindi','Your clip is filmed')} ✓</h3><video class="fv" controls playsinline></video>`:`<h3>${t('Ваши сцены','Sahnalaringiz','Your scenes')}</h3><ol class="sc">${l.map(x=>`<li><b>${x.n} ${t('с','s','s')}</b><span>${x.act||''}${x.say?`<i>«${x.say}»</i>`:''}</span></li>`).join('')}</ol>`)+`<div class="shoot"><button class="btn" id="cm">${made.film?t('Снять заново','Qayta olish','Film again'):t('Включить камеру','Kamerani yoqish','Turn on the camera')}</button><p>${t('Подсказки видите только вы, в ролик они не попадут.','Ko‘rsatmalarni faqat siz ko‘rasiz, rolikka tushmaydi.','Only you see the hints, they won’t be in the clip.')}</p></div><p class="note">${t('Уже сняли сами? Тогда сразу дальше, к монтажу.','O‘zingiz suratga olganmisiz? Unda darrov montajga o‘ting.','Already filmed it yourself? Go straight on to editing.')}</p>`;
if(made.film)$('.fv').src=URL.createObjectURL(made.film);$('#cm').onclick=()=>{const off=shoot({list:l,t,save:saveFile,noSave,canSend,name:'crea-studio-'+TK[topic()],done:f=>{made.film=f;if(step==3)makeShow()}}),old=stop;stop=()=>{old();off()}};return}
if(step==6){const N={film:t('Ролик из съёмки','Suratga olingan rolik','Filmed clip'),clip:t('Смонтированный ролик','Montaj qilingan rolik','Edited clip'),photo:t('Фото','Surat','Photo'),poster:t('Афиша','Afisha','Poster')},ks=['film','clip','photo','poster'].filter(k=>made[k]);
o.innerHTML=(ks.length?ks.map(k=>sendCard(k,made[k],N[k],'')).join(''):`<h3>${t('Пока пусто','Hozircha bo‘sh','Nothing here yet')}</h3><p>${t('Снимите ролик на шаге 3 или соберите его на шаге 4, и он появится здесь.','3-qadamda rolik oling yoki 4-qadamda yig‘ing, u shu yerda paydo bo‘ladi.','Film a clip in step 3 or put one together in step 4 and it will appear here.')}</p>`)+`<h3 class="nx">${t('Подпись к посту','Post matni','Caption')}</h3><pre>${T(blogger('cap')[0][1])}</pre><p><button class="btn alt" id="cp">${t('Скопировать подпись','Matnni nusxalash','Copy the caption')}</button></p><h3 class="nx">${t('Куда выложите?','Qayerga joylaysiz?','Where will you post it?')}</h3><div class="chips">${VTO.map((v,i)=>`<button data-t="${i}" aria-pressed="false">${T(v[0])}</button>`).join('')}</div><p class="cph" id="cph" role="status"></p>`;
o.querySelectorAll('.sd').forEach(d=>{const f=made[d.dataset.k],e=d.querySelector('video,img');e.src=URL.createObjectURL(f);d.querySelector('[data-sv]').onclick=async()=>{const m=d.querySelector('.cm');try{await saveFile(f.name,f);m.textContent=t('Сохраняем в загрузки.','Yuklamalarga saqlanmoqda.','Saving to your downloads.')}catch(x){m.textContent=noSave(x)}};const h=d.querySelector('[data-sh]');if(h)h.onclick=()=>navigator.share({files:[f]}).catch(()=>{})});
$('#cp').onclick=async e=>{const b=e.currentTarget,ok=await copyText(T(blogger('cap')[0][1]));b.textContent=ok?t('Скопировано ✓','Nusxalandi ✓','Copied ✓'):t('Не скопировалось','Nusxalanmadi','That didn’t copy')};
o.querySelectorAll('[data-t]').forEach(q=>q.onclick=()=>{o.querySelectorAll('[data-t]').forEach(z=>z.setAttribute('aria-pressed',z==q));$('#cph').textContent=T(VTO[+q.dataset.t][1])})}}
function makeWire(){const ag=$('#again');if(ag)ag.onclick=forget;if(step==1)return shelf();document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw();if(innerWidth<821)$('#out').scrollIntoView({block:'start',behavior:'smooth'})});document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=()=>{tool=+b.dataset.tool;enter(4);draw()});
if(step==3||step==6)return makeShow();show();if(step==2)document.querySelector('.mkp .shoot')?.remove();document.querySelectorAll('.mkp h2.stp,.mkp h3.nx').forEach(h=>h.textContent=h.textContent.replace(/^\d\. /,''))}
function lab(){const c=C[page];sel=Math.min(sel,c.r.length-1);return tabs()+`
<section class="band"><div class="in work"><div><h1 class="h">${T(c.n)}</h1><p style="margin-top:8px">${T(c.d)}.</p><div class="gauge"><div id="big">${flask(c.w?tid():page,c.w?left()/100:1)}</div><div id="lvl"><h3>${st(page)}</h3><p>${c.live?t('Всё происходит прямо здесь. Ваши фото и видео остаются в телефоне, на сайт они не загружаются.','Hammasi shu yerda bo‘ladi. Surat va videolaringiz telefoningizda qoladi, saytga yuklanmaydi.','It all happens right here. Your photos and clips stay on your phone and are not uploaded to the site.'):c.use?t('Выберите, что нужно, скопируйте текст и поправьте под себя.','Keraklisini tanlang, matnni nusxalab, o‘zingizga moslang.','Choose what you need, copy the text and make it your own.')+(page=='blog'?' '+t('Сценарий рилс можно сразу снять на камеру телефона.','Reels ssenariysini darrov telefon kamerasida suratga olsa bo‘ladi.','You can film the reel script straight away with your phone camera.'):''):t('Инструмент ещё готовим. Посмотрите, каким будет результат.','Vositani hali tayyorlayapmiz. Natija qanday bo‘lishini ko‘ring.','We are still preparing this tool. See what the result will look like.')}</p></div></div>
${c.w?`<details class="chg"><summary>${t('Сменить тему','Mavzuni almashtirish','Change the topic')}</summary><div class="chips tps">${c.w.map((w,i)=>`<button data-w="${i}" aria-pressed="${i==topic()}">${T(w[0])}</button>`).join('')}</div></details>${page=='photo'?`<h2 class="stp">${t('1. Возьмите фото','1. Suratni oling','1. Take a photo')}</h2><p class="sm">${T(HOW[topic()])}</p><p style="margin:12px 0">${pickBtn(t('Выбрать своё фото','O‘z suratimni tanlash','Choose my photo'))}</p><div class="ths" id="ths"></div>`:''}${page=='video'?`<div class="chips md">${[t('Из фото','Suratlardan','From photos'),t('Из моих видео','Videolarimdan','From my clips')].map((n,i)=>`<button data-m="${i}" aria-pressed="${i==mine.md}">${n}</button>`).join('')}</div>`:''}<h2 class="stp" id="st2">${page=='photo'?t('2. Выберите эффект','2. Effektni tanlang','2. Choose an effect'):page=='design'?t('1. Что сделать','1. Nima yasaymiz','1. What to make'):page=='music'?t('Какая мелодия','Qanday kuy','Which tune'):page=='sell'?t('Что случилось','Nima bo‘ldi','What happened'):page=='video'?t('1. Какой ролик','1. Qanday rolik','1. Which clip'):t('Что подготовить','Nima tayyorlaymiz','What to prepare')}</h2>`:''}<div class="req">${c.r.map((r,i)=>`<button data-i="${i}" aria-pressed="${i==sel}">${T(r.q)}</button>`).join('')}</div></div>
<div class="sheet" id="out" aria-live="polite"></div></div></section>`}

const empty=(h,p,x='')=>`<div class="empty ${x}">${flask(page)}<h3>${h}</h3><p>${p}</p></div>`;

// the blogger's answer to request y for the chosen topic, as [heading, text] blocks
const topic=()=>Math.min(draft.tp||0,BLOG.length-1);
function blogger(y){const i=topic(),x=BLOG[i][L],w=C.blog.w[i][1],tri=a=>[a,a,a],reel=tri(T(w[0])),b=v=>[v,tri(x[y])];
if(y=='sc')return[b(reel)];if(y=='cap')return[b(reel)];if(y=='st')return[b(['Пять экранов','Beshta ekran','Five screens'])];
if(y=='fr')return[b(['Первые фразы','Birinchi jumlalar','Opening lines']),[['Важно','Muhim','Keep in mind'],['Берите только ту фразу, которая правда про вас и ваш ролик.','Faqat o‘zingiz va rolikingiz haqida rost bo‘lgan jumlani oling.','Only use a line that is true of you and your clip.']]];
if(y=='ho')return[[['Календарь','Taqvim','Calendar'],tri(HOL.map((h,k)=>T(h)+': '+x.ho[k]).join('\n'))],[['Когда снимать','Qachon suratga olish kerak','When to film'],['За 7–10 дней до праздника, чтобы успеть выложить заранее.','Bayramdan 7–10 kun oldin, shunda oldindan joylashga ulgurasiz.','7–10 days ahead, so you can post before the day.']]];
return[[['Пример: ролик 34 секунды, до конца досмотрели 18%','Misol: 34 soniyalik rolik, oxirigacha 18% ko‘rgan','Example: a 34-second clip, 18% watched to the end'],['До конца дошёл примерно каждый пятый. Чаще всего так бывает, когда главное появляется слишком поздно. Откройте график удержания: если спад в первые три секунды, дело в начале ролика.','Oxirigacha taxminan har beshinchi odam yetib borgan. Ko‘pincha asosiy narsa kech ko‘rsatilsa shunday bo‘ladi. Ushlab qolish grafigini oching: pasayish dastlabki uch soniyada bo‘lsa, gap rolik boshida.','About one viewer in five reached the end. This often happens when the main point comes too late. Open the retention graph: if it falls in the first three seconds, the opening is the problem.']],b(['Первый кадр для вашей темы','Mavzuingiz uchun birinchi kadr','The first frame for your topic']),[['Что ещё переделать','Yana nimani o‘zgartirish kerak','What else to change'],['1. Уберите приветствие.\n2. Сократите до 18–20 секунд.\n3. Дайте повод сохранить: список, цену или адрес на экране.','1. Salomlashishni olib tashlang.\n2. 18–20 soniyagacha qisqartiring.\n3. Saqlash uchun sabab bering: ekranda ro‘yxat, narx yoki manzil.','1. Cut the greeting.\n2. Shorten it to 18–20 seconds.\n3. Give a reason to save it: a list, a price or an address on screen.']]]}
const PC=[['#ff6a4d','#2a1019'],['#1f3fd6','#ffffff'],['#ffc531','#2a1019'],['#7a1236','#ffe9bd'],['#fff6ea','#7a1236']]; // poster: background, text
// copy button: its label, and where the text goes
const copyTo=r=>({sc:[['Скопировать сценарий','Ssenariyni nusxalash','Copy the script'],['Вставьте в заметки телефона и держите перед глазами во время съёмки.','Telefoningizdagi qaydlarga joylang va suratga olishda ko‘z oldingizda tuting.','Paste it into your phone’s notes and keep it in view while filming.']],
fr:[['Скопировать фразы','Jumlalarni nusxalash','Copy the lines'],['Вставьте в заметки телефона. Одну фразу скажите в начале рилс или напишите на первом кадре.','Telefoningizdagi qaydlarga joylang. Bitta jumlani Reels boshida ayting yoki birinchi kadrga yozing.','Paste them into your phone’s notes. Say one line at the start of the reel or write it on the first frame.']],
cap:[['Скопировать подпись','Matnni nusxalash','Copy the caption'],['Вставьте в поле подписи, когда выкладываете ролик в Instagram.','Rolikni Instagramga joylayotganda tavsif maydoniga qo‘ying.','Paste it into the caption field when you post the clip on Instagram.']],
st:[['Скопировать сторис','Storisni nusxalash','Copy the stories'],['Вставьте в заметки телефона. Снимите экраны обычной камерой и выкладывайте по одному в течение дня.','Telefoningizdagi qaydlarga joylang. Ekranlarni oddiy kamerada olib, kun davomida bittadan joylang.','Paste it into your phone’s notes. Film the screens with your usual camera and post them one by one during the day.']],
ho:[['Скопировать идеи','G‘oyalarni nusxalash','Copy the ideas'],['Вставьте в заметки телефона, чтобы не забыть даты.','Sanalarni unutmaslik uchun telefoningizdagi qaydlarga joylang.','Paste them into your phone’s notes so you don’t miss the dates.']],
why:[['Скопировать разбор','Tahlilni nusxalash','Copy the review'],['Вставьте в заметки телефона и сверьтесь перед следующим роликом.','Telefoningizdagi qaydlarga joylang va keyingi rolikdan oldin qarab chiqing.','Paste it into your phone’s notes and check it before your next clip.']]}[r.y]||[['Скопировать текст','Matnni nusxalash','Copy the text'],['Вставьте туда, где он нужен: в пост, объявление, переписку или заметки.','Kerakli joyga qo‘ying: post, e’lon, yozishma yoki qaydlarga.','Paste it where you need it: a post, a listing, a chat or your notes.']]);
// the modern way is blocked in some embedded pages, so the old one is the reserve
async function copyText(s){try{await navigator.clipboard.writeText(s);return true}catch(e){}const a=document.createElement('textarea');a.value=s;a.readOnly=true;a.style.cssText='position:fixed;left:0;top:0;opacity:0;font-size:16px';document.body.append(a);a.select();a.setSelectionRange(0,s.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
let endJoin=null;function join(){const vid=page=='video'&&!!mine.md;endJoin?.();endJoin=null;if(page=='video'){$('#st2').hidden=document.querySelector('.req').hidden=vid;document.querySelectorAll('[data-m]').forEach(b=>{b.setAttribute('aria-pressed',+b.dataset.m==mine.md);b.onclick=()=>{if(mine.md==+b.dataset.m)return;mine.md=+b.dataset.m;stop();stop=()=>{};show()}})}if(!vid)return false;
const id=x=>'join'+x,off=endJoin=montage({t,box:$('#out'),list:mine.vids,cost:costLine('clip'),gauge,can:x=>left()>=COST.clip||used.has(topic()+'clip'+id(x))||spend('clip',id(x)),pay:x=>{const was=left();spend('clip',id(x));return left()<was?took('clip'):''},give:giveClip}),old=stop;stop=()=>{old();off();if(endJoin==off)endJoin=null};return true}
function show(){if(join())return;let r=C[page].r[sel];if(r.y)r=r.y=='plan'?{w:C.blog.w[topic()][1]}:{b:blogger(r.y),y:r.y};const o=$('#out');
let h='';
if(r.b)h=r.b.map(b=>`<h3>${T(b[0])}</h3><pre>${T(b[1])}</pre>`).join('')+(r.y=='sc'?`<div class="shoot"><button class="btn" id="cm">${t('Снимать по сценарию','Ssenariy bo‘yicha suratga olish','Film with this script')}</button><p>${t('Откроется камера, а подсказки по сценам будут прямо на экране. В ролик они не попадут, запас не тратится.','Kamera ochiladi, sahnalar bo‘yicha ko‘rsatmalar ekranda turadi. Ular rolikka tushmaydi, zaxira sarflanmaydi.','The camera opens with hints for each scene on the screen. They won’t be in the clip, and your stock isn’t used.')}</p></div>`:'')+costLine('txt')+`<p style="margin-top:20px"><button class="btn alt" id="cp">${T(copyTo(r)[0])}</button></p><p class="cph" id="cph" role="status">${T(copyTo(r)[1])}</p>`;
if(r.w)h=`<h3>${t('План на неделю','Haftalik reja','Plan for the week')}</h3><div class="shots">${r.w.map((x,j)=>`<div><b>${[t('Пн','Du','Mon'),t('Ср','Cho','Wed'),t('Пт','Ju','Fri'),t('Вс','Yak','Sun')][j]}</b><span>${T(x)}</span></div>`).join('')}</div>`;
if(r.p)h=`<div class="ba" id="ba">${pic(r.p,t('До','Oldin','Before'),'-raw')}${pic(r.p,t('После','Keyin','After'))}</div><input type="range" id="sl" min="0" max="100" value="50" aria-label="${t('Сравнить до и после','Oldin va keyin','Compare before and after')}"><div class="lab"><span>${t('До','Oldin','Before')}</span><span>${t('После','Keyin','After')}</span></div>`;
if(r.z?.length)h=posterRoom(r);
if(r.f)h=photoRoom(r);if(r.v)h=videoRoom(r);
if(r.m)h=`<h3>${T(r.q)}</h3><div class="wave">${Array.from({length:44},(_,i)=>`<b style="height:${22+Math.abs(Math.sin(i*.7)*Math.cos(i*.23))*78}%;animation-delay:${-i*.07}s"></b>`).join('')}</div><button class="btn" id="mu"></button>`;
o.innerHTML=h+(C[page].live?'':`<p class="note">${t('Это заранее подготовленный пример.','Bu oldindan tayyorlangan namuna.','This is a sample prepared in advance.')}</p>`);
if(r.y=='sc')$('#cm').onclick=()=>{const off=shoot({list:scenes(T(r.b[0][1])),t,save:saveFile,noSave,canSend,name:'crea-studio-'+TK[topic()]}),old=stop;stop=()=>{old();off()}};
if(r.b)$('#cp').onclick=async e=>{const b=e.currentTarget,was=left();if(!spend('txt',page+sel+L))return;const ok=await copyText(r.n?r.b.slice(0,r.n).map(x=>T(x[1])).join('\n\n'):r.y=='cap'?T(r.b[0][1]):(r.y&&r.y!='why'?r.b.slice(0,1):r.b).map(x=>T(x[0])+'\n'+T(x[1])).join('\n\n'));
b.textContent=ok?t('Скопировано ✓','Nusxalandi ✓','Copied ✓'):T(copyTo(r)[0]);$('#cph').textContent=ok?(left()<was?took('txt'):'')+T(copyTo(r)[1])+' '+t('Подержите палец на пустом поле и нажмите «Вставить».','Bo‘sh maydonni bosib turing va «Joylashtirish»ni tanlang.','Press and hold the empty field, then tap Paste.'):t('Не скопировалось. Подержите палец на тексте выше и выберите «Копировать».','Nusxalanmadi. Yuqoridagi matnni bosib turing va «Nusxalash»ni tanlang.','That didn’t copy. Press and hold the text above and choose Copy.')};
if(C[page].w)gauge();if(r.f)photoWork(r);if(r.p)$('#sl').oninput=e=>$('#ba').style.setProperty('--x',e.target.value+'%');
if(r.z?.length)posterWork(r);
if(r.v)film(r);if(r.m)tune(r.m);
}
// photo room: what to photograph for the topic
const HOW=[['Снимите блюдо у окна, сверху или чуть сбоку. Или попробуйте на нашем фото.','Taomni deraza yonida, tepadan yoki biroz yondan oling. Yoki bizning suratda sinab ko‘ring.','Shoot the dish by a window, from above or slightly to the side. Or try one of our photos.'],
['Снимите работу крупно: ногти, макияж, кисти. Или попробуйте на нашем фото.','Ishingizni yaqindan oling: tirnoq, makiyaj, cho‘tkalar. Yoki bizning suratda sinab ko‘ring.','Shoot your work up close: nails, make-up, brushes. Or try one of our photos.'],
['Положите товар на ровный фон у окна и снимите. Или попробуйте на нашем фото.','Molni tekis fonga, deraza yoniga qo‘yib suratga oling. Yoki bizning suratda sinab ko‘ring.','Put the item on a plain background by a window and shoot it. Or try one of our photos.'],
['Снимите движение: шаг, планку, бег. Или попробуйте на нашем фото.','Harakatni oling: qadam, planka, yugurish. Yoki bizning suratda sinab ko‘ring.','Shoot movement: a step, a plank, a run. Or try one of our photos.'],
['Снимите дорогу, воду или горы утром или вечером. Или попробуйте на нашем фото.','Yo‘l, suv yoki tog‘larni ertalab yoki kechqurun oling. Yoki bizning suratda sinab ko‘ring.','Shoot the road, water or mountains in the morning or evening. Or try one of our photos.'],
['Снимите рабочее место или руки за делом. Или попробуйте на нашем фото.','Ish joyingizni yoki ishlayotgan qo‘llarni oling. Yoki bizning suratda sinab ko‘ring.','Shoot your workplace or hands at work. Or try one of our photos.'],
['Снимите обычный момент: игру, ужин, прогулку. Или попробуйте на нашем фото.','Oddiy lahzani oling: o‘yin, kechki ovqat, sayr. Yoki bizning suratda sinab ko‘ring.','Shoot an ordinary moment: a game, dinner, a walk. Or try one of our photos.']];
/* ---------- topic flasks: one stock for all topics. It stands in the flask of the chosen topic and flows over when the topic changes ---------- */
const TK=['food','beauty','shop','sport','rest','work','family'];
const COST={txt:2,pic:5,clip:15},tid=(i=topic())=>'t-'+TK[i],left=()=>draft.all??100,used=new Set();
const tname=(i=topic())=>T(C.blog.w[i][0]);
// a line next to the action: what it takes from the flask
const costLine=k=>`<div class="cost" data-k="${k}"></div>`;
function gauge(to){const big=$('#big');if(big&&C[page].w){const a=to??left();big.innerHTML=flask(tid(),a/100);$('#lvl').innerHTML=`<h3>${t('Колба','Kolba','Flask')} «${tname()}»</h3><b>${Math.round(a)}%</b>${a<100?`<p><button class="btn alt lite" data-fill>${t('Наполнить','To‘ldirish','Fill it up')}</button></p>`:''}`}
document.querySelectorAll('.cost').forEach(e=>{const k=COST[e.dataset.k],n=left(),ok=n>=k;e.innerHTML=flask(tid(),n/100)+`<p>${ok?t(`Возьмёт ${k}% запаса. Сейчас в колбе «${tname()}» ${n}%.`,`Zaxiradan ${k}% oladi. Hozir «${tname()}» kolbasida ${n}%.`,`Takes ${k}% of your stock. The ${tname()} flask now holds ${n}%.`):t(`В колбе «${tname()}» осталось ${n}%, а нужно ${k}%. Пока мы только открылись, наполняем бесплатно.`,`«${tname()}» kolbasida ${n}% qoldi, ${k}% kerak. Endi ochildik, hozircha bepul to‘ldiramiz.`,`The ${tname()} flask is down to ${n}% and this takes ${k}%. We have only just opened, so refills are free for now.`)}${ok?'':`<br><button class="btn alt" data-fill>${t('Наполнить бесплатно','Bepul to‘ldirish','Fill it up for free')}</button>`}</p>`});
document.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>pour(100))}
function pour(to){const from=left(),i=topic();draft.all=to;keep();gauge();const big=$('#big');if(!big||calm())return;const k=D.find(d=>d[0]==tid(i)),q=[big,...document.querySelectorAll('.cost')].map(e=>e.querySelector('.lq')),t0=performance.now(),f=n=>{const z=Math.min(1,(n-t0)/900),e=z*z*(3-2*z);if(!big.isConnected||topic()!=i||left()!=to)return;q.forEach(g=>g&&(g.innerHTML=liquid(k[0],(from+(to-from)*e)/100)));z<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}
// the stock flows from flask a to flask b (svg elements inside box) along an arc; tick gets 0..1
function flow(box,a,b,ia,ib,tick,done){const v=left()/100,ca=D.find(d=>d[0]==tid(ia))[2],cb=D.find(d=>d[0]==tid(ib))[2],ga=a.querySelector('.lq'),gb=b.querySelector('.lq'),R=box.getBoundingClientRect(),at=e=>{const q=e.getBoundingClientRect();return[q.left-R.left+q.width/2,q.top-R.top+q.height*.2]},[x1,y1]=at(a),[x2,y2]=at(b),still=calm();
const top=Math.max(4,Math.min(y1,y2)-Math.min(90,30+Math.abs(x2-x1)*.22)),w=Math.max(5,a.getBoundingClientRect().width*.075),d=`M${x1} ${y1}C${x1} ${top} ${x2} ${top} ${x2} ${y2}`,s=document.createElement('div');s.className='flow';
s.innerHTML=`<svg width="${R.width}" height="${R.height}"><defs><linearGradient id="fg" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${Math.abs(x2-x1)<1?x1+1:x2}" y2="${y2}"><stop offset=".1" stop-color="${ca}"/><stop offset=".9" stop-color="${cb}"/></linearGradient></defs><path d="${d}" fill="none" stroke="url(#fg)" stroke-width="${w*2.4}" stroke-linecap="round" opacity=".28"/><path d="${d}" fill="none" stroke="url(#fg)" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w*.28}" stroke-linecap="round" opacity=".7"/>${still?'':Array.from({length:16},(_,i)=>`<circle r="${(w*(.18+i%4*.11)).toFixed(1)}" fill="${i%3?'#ffe9bd':'#fff'}"/>`).join('')}</svg>`;box.append(s);
const ps=[...s.querySelectorAll('path')],cs=[...s.querySelectorAll('circle')],len=ps[0].getTotalLength(),go=(n,p,q)=>{const k=Math.min(1,Math.max(0,(n-p)/(q-p)));return k*k*(3-2*k)};let t0=0,over=0;
const set=n=>{const head=go(n,.1,.75),tail=go(n,1.75,2.4),g=1-go(n,.35,1.9),h=go(n,.7,2.3);ga.innerHTML=liquid(tid(ia),v*g);gb.innerHTML=liquid(tid(ib),v*h);tick(g,h);
if(still)s.style.opacity=go(n,.1,.6)*(1-go(n,1.8,2.4));else{ps.forEach(q=>{q.style.strokeDasharray=`${Math.max(0,head-tail)*len} ${len*2}`;q.style.strokeDashoffset=-tail*len;q.style.visibility=head-tail>.01?'':'hidden'});cs.forEach((c,i)=>{const k=(i/16+n*.75)%1,o=k>tail&&k<head,q=ps[0].getPointAtLength(k*len);c.setAttribute('cx',q.x+Math.sin(i*7+n*5)*w*.9);c.setAttribute('cy',q.y+Math.cos(i*5+n*6)*w*.9);c.style.opacity=o?1:0})}};
const end=()=>{if(over)return;over=1;set(2.4);s.remove();done()},f=now=>{if(over)return;if(!box.isConnected){over=1;return}t0=t0||now;const n=(now-t0)/1000;if(n>=2.4)return end();set(n);requestAnimationFrame(f)};set(0);pourSound();requestAnimationFrame(f);return end}
const hintLine=()=>`<b>${tname()}.</b> ${T(HINT[topic()])}.`;
const moved=()=>t(`Запас перелился в колбу «${tname()}». В ней ${left()}%, ничего не потратилось.`,`Zaxira «${tname()}» kolbasiga oqib o‘tdi. Unda ${left()}%, hech narsa sarflanmadi.`,`Your stock flowed into the ${tname()} flask. It holds ${left()}%, nothing was spent.`);
// behind a door: the old flask stands on the left, the new one on the right, then it takes the main place
function changeTopic(i){const old=topic();if(i==old)return;draft.tp=i;keep();draw();$('.chg summary').focus({preventScroll:true});const g=$('.gauge'),big=$('#big'),lvl=$('#lvl');if(!g||!left())return;const a=document.createElement('div');a.className='pair';a.innerHTML=flask(tid(old),left()/100)+flask(tid(),0);g.append(a);big.style.visibility=lvl.style.visibility='hidden';
const q=g.getBoundingClientRect();if(q.top<0)g.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'});flow(a,a.children[0],a.children[1],old,i,()=>{},()=>{const n=a.children[1],o=a.children[0],to=big.getBoundingClientRect(),from=n.getBoundingClientRect(),fin=()=>{a.remove();big.style.visibility=lvl.style.visibility='';const m=document.createElement('p');m.className='mv';m.setAttribute('role','status');m.textContent=moved();g.after(m)};if(calm())return fin();slow(o,{opacity:[1,0]},400);slow(n,{transform:['none',`translate(${to.left+to.width/2-from.left-from.width/2}px,${to.top-from.top}px) scale(${to.width/from.width})`]},700).onfinish=fin})}
// true = go ahead. The same result is never paid for twice
function spend(kind,id){id=topic()+kind+id;if(used.has(id))return true;if(left()<COST[kind]){const c=document.querySelector(`.cost`);c?.classList.remove('nudge');void c?.offsetWidth;c?.classList.add('nudge');return false}used.add(id);pour(left()-COST[kind]);return true}
const took=k=>t(`Из колбы ушло ${COST[k]}%, осталось ${left()}%. `,`Kolbadan ${COST[k]}% ketdi, ${left()}% qoldi. `,`That took ${COST[k]}%, ${left()}% left. `);

/* ---------- photo and video rooms: the visitor's own pictures, kept in memory only (effects and recording: studio.js) ---------- */
const mine={md:0,vids:[],photo:null,clip:[],caps:{},fx:'',size:0,pick:0};
const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
const own=f=>load(URL.createObjectURL(f)),pics_=e=>[...e.target.files].filter(x=>x.type.startsWith('image/'));
async function saveFile(name,b){if(window.TG)throw{code:'host_unavailable'};if(P){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();return}const s=await window.claude?.use?.('downloads');if(!s)throw 0;await s.save({filename:name,data:b})}
const noSave=e=>e?.code=='declined'?t('Сохранение отменено.','Saqlash bekor qilindi.','Saving was cancelled.'):e?.code=='host_unavailable'?t('Это приложение не умеет сохранять файлы. Откройте страницу в браузере, там получится.','Bu ilova fayl saqlay olmaydi. Sahifani brauzerda oching, u yerda bo‘ladi.','This app can’t save files. Open the page in a browser and it will work.'):t('Не сохранилось, попробуйте ещё раз.','Saqlanmadi, yana urinib ko‘ring.','It didn’t save, please try again.');
const canSend=f=>{try{return !!navigator.canShare?.({files:[f]})}catch(e){return false}};
const noPic=()=>t('Фото не загрузилось, проверьте интернет.','Surat yuklanmadi, internetni tekshiring.','The photo didn’t load, please check your connection.');
const pickBtn=(txt,many)=>`<label class="btn alt pick">${txt}<input type="file" id="fl" accept="image/*" ${many?'multiple':''}></label>`;
// where the result goes: [name, width, height, how to post it]
const SIZES=[[['Instagram','Instagram','Instagram'],1080,1350,['Откройте Instagram, нажмите плюс, «Публикация» и выберите это фото.','Instagramni oching, plyusni bosing, «Post»ni tanlab, shu suratni qo‘shing.','Open Instagram, tap the plus, choose Post and pick this photo.']],
[['Сторис','Storis','Stories'],1080,1920,['Откройте Instagram или Telegram, «Добавить историю» и выберите это фото.','Instagram yoki Telegramda yangi storis ochib, shu suratni tanlang.','Open Instagram or Telegram, add a story and pick this photo.']],
[['Обложка YouTube','YouTube muqovasi','YouTube cover'],1280,720,['При загрузке видео на YouTube выберите «Своя обложка» и это фото.','YouTubega video yuklayotganda muqova sifatida shu suratni tanlang.','When you upload a video to YouTube, choose a custom thumbnail and pick this photo.']],
[['OLX, Telegram','OLX, Telegram','OLX, Telegram'],1200,900,['Добавьте это фото в объявление на OLX или в пост вашего канала.','Bu suratni OLX e’loniga yoki kanalingiz postiga qo‘shing.','Add this photo to your OLX listing or a post in your channel.']]];
const badPic=()=>t('Это фото не открылось, выберите другое.','Bu surat ochilmadi, boshqasini tanlang.','That photo didn’t open, please choose another.');
function thumbs(now,set){const ths=$('#ths');ths.innerHTML='';const add=(src,k,name)=>{const b=document.createElement('button'),i=new Image();i.src=src;i.alt='';b.append(i);b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',now===k);b.onclick=()=>set(k);ths.append(b)};if(mine.photo)add(mine.photo.src,'my',t('Моё фото','Mening suratim','My photo'));for(let n=0;n<6;n++)add(`${A}img/v-${TK[topic()]}${n}.webp`,n,t('Фото','Surat','Photo')+' '+(n+1))}
function photoRoom(r){return `<h3>${T(r.q)}</h3><div class="ba" id="ba"><canvas id="c0"></canvas><canvas id="c1"></canvas></div><input type="range" id="sl" min="0" max="100" value="50" aria-label="${t('Сравнить до и после','Oldin va keyin','Compare before and after')}"><div class="lab"><span>${t('До','Oldin','Before')}</span><span>${t('После','Keyin','After')}</span></div>
<h3 class="nx">${t('3. Куда выложите','3. Qayerga joylaysiz','3. Where will it go')}</h3><p>${t('Размер подстроится сам.','O‘lcham o‘zi moslashadi.','The size adjusts itself.')}</p><div class="chips" id="sz" style="margin:12px 0">${SIZES.map((s,i)=>`<button data-s="${i}" aria-pressed="${i==mine.size}">${T(s[0])}</button>`).join('')}</div>
<h3 class="nx">${t('4. Сохраните','4. Saqlang','4. Save it')}</h3>${costLine('pic')}<div class="row"><button class="btn" id="sv">${t('Сохранить фото','Suratni saqlash','Save the photo')}</button><button class="btn alt" id="sh" hidden>${t('Отправить','Yuborish','Share')}</button></div><p class="cph" id="cph" role="status"></p>`}
async function photoWork(r){const ba=$('#ba'),say=$('#cph');$('#sl').oninput=e=>ba.style.setProperty('--x',e.target.value+'%');let file=null,run=0;
const row=()=>thumbs(mine.pick,k=>{mine.pick=k;row();go()});
const go=async()=>{const me=++run,my=mine.pick==='my'&&mine.photo,[,w,h,how]=SIZES[mine.size];const im=my||await load(`${A}img/v-${TK[topic()]}${mine.pick==='my'?0:mine.pick}.webp`).catch(()=>0);if(!im){say.textContent=noPic();return}if(me!=run||!ba.isConnected)return;
// our own pictures are already good, so for "brighter" they start dark
const src=!my&&r.f=='light'?photoFx(im,im.naturalWidth,im.naturalHeight,'dull'):im;for(const[id,f]of[['#c0',''],['#c1',r.f]]){const c=$(id),z=photoFx(src,w,h,f);c.width=w;c.height=h;c.getContext('2d').drawImage(z,0,0)}
ba.style.aspectRatio=w+'/'+h;ba.classList.toggle('tall',h>w);say.textContent=T(how);
const b=new Blob([Uint8Array.from(atob($('#c1').toDataURL('image/jpeg',.92).split(',')[1]),x=>x.charCodeAt(0))],{type:'image/jpeg'});file=new File([b],`crea-studio-${r.f}.jpg`,{type:'image/jpeg'});$('#sh').hidden=!canSend(file)};
$('#fl').onchange=async e=>{const f=pics_(e)[0];if(!f)return;try{mine.photo=await own(f);mine.pick='my';row();await go();(innerWidth<821?$('#st2'):ba).scrollIntoView({block:innerWidth<821?'start':'center',behavior:calm()?'auto':'smooth'})}catch(x){say.textContent=badPic()}};
document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{mine.size=+b.dataset.s;document.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x==b));go()});
const pay=()=>spend('pic',r.f+mine.size+(mine.pick==='my'?mine.photo.src:mine.pick));$('#sv').onclick=async()=>{if(!file)return;const how=T(SIZES[mine.size][3]),was=left();if(!pay())return;made.photo=file;try{await saveFile(file.name,file);say.textContent=t('Сохраняем в загрузки. ','Yuklamalarga saqlanmoqda. ','Saving to your downloads. ')+(left()<was?took('pic'):'')+how}catch(e){say.textContent=noSave(e)}};$('#sh').onclick=()=>pay()&&navigator.share({files:[file]}).catch(()=>{});row();await go()}
// poster room
const pkey=()=>'p'+topic()+'-'+sel+'-'+L;
function posterRoom(r){const c=mine.caps[pkey()]||[r.h,r.e,r.s].map(T),f=[t('Крупно','Yirik','Large'),t('Строка ниже','Pastki qator','Line below'),t('Кнопка','Tugma','Button')];return `<h3>${T(r.q)}</h3><div class="pst"><canvas id="po" role="img" aria-label="${T(r.q)}"></canvas></div>
<h3 class="nx">${t('2. Ваш текст','2. Matningiz','2. Your words')}</h3>${f.map((n,i)=>`<label>${n}<input class="in_" data-p="${i}" maxlength="${[50,80,34][i]}"></label>`).join('')}
<h3 class="nx">${t('3. Ваше фото','3. Suratingiz','3. Your photo')}</h3><p style="margin:12px 0">${pickBtn(t('Выбрать своё фото','O‘z suratimni tanlash','Choose my photo'))}</p><div class="ths" id="ths"></div>
<h3 class="nx">${t('4. Цвет','4. Rang','4. Colour')}</h3><div class="sw" style="justify-content:flex-start">${PC.map((s,i)=>`<button data-c="${i}" aria-pressed="false" style="background:${s[0]}" aria-label="${t('Цвет','Rang','Colour')} ${i+1}"></button>`).join('')}</div>
<h3 class="nx">${t('5. Сохраните','5. Saqlang','5. Save it')}</h3>${costLine('pic')}<div class="row"><button class="btn" id="sv">${t('Сохранить картинку','Rasmni saqlash','Save the picture')}</button><button class="btn alt" id="sh" hidden>${t('Отправить','Yuborish','Share')}</button></div><p class="cph" id="cph" role="status"></p>`}
async function posterWork(r){const cv=$('#po'),say=$('#cph'),inp=[...document.querySelectorAll('[data-p]')];(mine.caps[pkey()]||[r.h,r.e,r.s].map(T)).forEach((v,i)=>inp[i].value=v);let pick=mine.pick==='my'&&mine.photo?'my':r.o,col=sel%PC.length,run=0,file=null,im=null;const[,w,h]=r.z;
const paint=()=>{if(!im||!cv.isConnected)return;posterDraw(cv,w,h,im,{h:inp[0].value,e:inp[1].value,s:inp[2].value,col:PC[col],fy:pick==='my'?.35:FOCUS[TK[topic()]+pick]??.5});file=new File([new Blob([Uint8Array.from(atob(cv.toDataURL('image/jpeg',.92).split(',')[1]),x=>x.charCodeAt(0))],{type:'image/jpeg'})],'crea-studio-poster.jpg',{type:'image/jpeg'});$('#sh').hidden=!canSend(file)};
const go=async()=>{const me=++run,z=pick==='my'?mine.photo:await load(`${A}img/v-${TK[topic()]}${pick}.webp`).catch(()=>0);if(me!=run||!cv.isConnected)return;if(!z)return void(say.textContent=noPic());im=z;paint()};
const row=()=>thumbs(pick,k=>{pick=k;row();go()}),cols=()=>document.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c==col));
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{col=+b.dataset.c;cols();paint()});inp.forEach(q=>q.oninput=()=>{mine.caps[pkey()]=inp.map(z=>z.value);paint()});
$('#fl').onchange=async e=>{const f=pics_(e)[0];if(!f)return;try{mine.photo=await own(f);mine.pick=pick='my';row();await go();cv.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'})}catch(x){say.textContent=badPic()}};
const pay=()=>spend('pic',['d',sel,pick==='my'?mine.photo.src:pick,col,...inp.map(z=>z.value)].join());$('#sv').onclick=async()=>{if(!file)return;const was=left();if(!pay())return;made.poster=file;try{await saveFile(file.name,file);say.textContent=t('Сохраняем в загрузки. ','Yuklamalarga saqlanmoqda. ','Saving to your downloads. ')+(left()<was?took('pic'):'')+t('Теперь выложите картинку в Instagram, Telegram или прикрепите к объявлению.','Endi rasmni Instagram, Telegramga joylang yoki e’longa qo‘shing.','Now post it on Instagram or Telegram, or attach it to a listing.')}catch(e){say.textContent=noSave(e)}};
$('#sh').onclick=()=>pay()&&navigator.share({files:[file]}).catch(()=>{});cols();row();await go();document.fonts?.load('700 60px Unbounded','Аяў').then(()=>document.fonts.load('500 40px "Golos Text"','Аяў')).then(paint,()=>{})}
const VFX=[['',['Без эффекта','Effektsiz','No effect']],['vivid',['Сочные цвета','Yorqin ranglar','Rich colours']],['warm',['Тёплый вечер','Iliq oqshom','Warm evening']],['cine',['Как в кино','Kinodagidek','Like in a film']],['film',['Как на плёнке','Plyonkadagidek','Old film look']],['bw',['Чёрно-белое','Oq-qora','Black and white']]];
const VTO=[[['Instagram Reels','Instagram Reels','Instagram Reels'],['Нажмите плюс, «Reels» и выберите ролик. Музыку лучше добавить уже там, в самом Instagram.','Plyusni bosing, «Reels»ni tanlab, rolikni qo‘shing. Musiqani Instagramning o‘zida qo‘shgan ma’qul.','Tap the plus, choose Reels and pick the clip. It is best to add music there, in Instagram itself.']],
[['YouTube Shorts','YouTube Shorts','YouTube Shorts'],['Нажмите плюс, «Создать Shorts» и выберите ролик из галереи.','Plyusni bosing, Shorts yaratishni tanlab, rolikni galereyadan qo‘shing.','Tap the plus, choose to create a Short and pick the clip from your gallery.']],
[['Telegram','Telegram','Telegram'],['Отправьте ролик в свой канал или выложите как историю.','Rolikni kanalingizga yuboring yoki storis qilib joylang.','Send the clip to your channel or post it as a story.']]];
const key=()=>topic()+'-'+sel+'-'+L;
function videoRoom(r){const c=mine.caps[key()]||r.c.map(T);return `<h3>${T(r.q)}</h3><div class="vid"><canvas id="vi" width="540" height="960" role="img" aria-label="${T(r.q)}"></canvas><u></u></div><p style="text-align:center;margin:14px auto 0"><button class="btn" id="pl"></button></p>
<h3 class="nx">${t('2. Ваши фото','2. Suratlaringiz','2. Your photos')}</h3><p id="own">${t('Сейчас здесь наши фото для примера. Выберите четыре своих, и они встанут в этот ролик.','Hozir bu yerda namuna uchun bizning suratlar. O‘zingizning to‘rtta suratingizni tanlang, ular shu rolikka joylashadi.','These are our sample photos. Choose four of your own and they will go into this clip.')}</p><p style="margin:12px 0" class="row">${pickBtn(t('Выбрать свои фото','O‘z suratlarimni tanlash','Choose my photos'),1)}<button class="btn alt" id="ex_" hidden>${t('Вернуть пример','Namunani qaytarish','Back to the sample')}</button></p>
<h3 class="nx">${t('3. Подписи','3. Yozuvlar','3. Captions')}</h3><p>${t('Каждое фото идёт две секунды. Напишите своё или оставьте так.','Har bir surat ikki soniya turadi. O‘zingiznikini yozing yoki shunday qoldiring.','Each photo stays for two seconds. Write your own words or leave these.')}</p><ol class="cut">${c.map((x,i)=>`<li><canvas width="116" height="184"></canvas><label><b>${i*2}–${i*2+2} ${t('с','s','s')}</b><input maxlength="60" data-c="${i}"></label></li>`).join('')}</ol>
<h3 class="nx">${t('4. Эффект','4. Effekt','4. Effect')}</h3><div class="chips" style="margin-top:12px">${VFX.map(([k,n])=>`<button data-f="${k}" aria-pressed="${k==mine.fx}">${T(n)}</button>`).join('')}</div>
<h3 class="nx">${t('5. Сохранить и выложить','5. Saqlash va joylash','5. Save and post')}</h3><div id="mk"></div><p class="cph" id="cph" role="status"></p>`}
// the finished clip: save, share, where to post. Returns the address to free later
function giveClip(f,mk,say){const ext=f.type.includes('mp4')?'mp4':'webm',file=new File([f],'crea-studio-'+TK[topic()]+'.'+ext,{type:f.type}),url=URL.createObjectURL(f);made.clip=file;say.textContent='';mk.innerHTML=`<p><b>${t('Ролик готов.','Rolik tayyor.','Your clip is ready.')}</b></p><div class="row" style="margin-top:12px"><button class="btn" id="sv">${t('Сохранить ролик','Rolikni saqlash','Save the clip')}</button><button class="btn alt" id="sh" ${canSend(file)?'':'hidden'}>${t('Отправить','Yuborish','Share')}</button></div><p style="margin-top:18px">${t('Куда выложите?','Qayerga joylaysiz?','Where will you post it?')}</p><div class="chips" style="margin-top:8px">${VTO.map((v,i)=>`<button data-t="${i}" aria-pressed="false">${T(v[0])}</button>`).join('')}</div>`;
if(ext=='webm')say.textContent=t('Ваш браузер сохранил ролик в формате webm. YouTube и Telegram его обычно принимают, Instagram может отказать.','Brauzeringiz rolikni webm formatida saqladi. YouTube va Telegram odatda qabul qiladi, Instagram rad etishi mumkin.','Your browser saved the clip as webm. YouTube and Telegram usually accept it, Instagram may not.');
$('#sv').onclick=async()=>{try{await saveFile(file.name,file);say.textContent=t('Сохраняем в загрузки. Теперь выберите, куда выложить, и мы подскажем как.','Yuklamalarga saqlanmoqda. Endi qayerga joylashni tanlang, qanday qilishni aytamiz.','Saving to your downloads. Now choose where to post it and we’ll tell you how.')}catch(e){say.textContent=noSave(e)}};$('#sh').onclick=()=>navigator.share({files:[file]}).catch(()=>{});
mk.querySelectorAll('[data-t]').forEach(q=>q.onclick=()=>{mk.querySelectorAll('[data-t]').forEach(z=>z.setAttribute('aria-pressed',z==q));say.textContent=T(VTO[+q.dataset.t][1])});return url}
async function film(r){const cv=$('#vi'),x=cv.getContext('2d'),b=$('#pl'),bar=document.querySelector('.vid u'),mk=$('#mk'),say=$('#cph'),inp=[...document.querySelectorAll('.cut input')],th=[...document.querySelectorAll('.cut canvas')];let pics=[],raf=0,live=true,rec=0,run=0,url='';
(mine.caps[key()]||r.c.map(T)).forEach((v,i)=>inp[i].value=v);const caps=()=>inp.map(i=>i.value),frame=n=>{clipFrame(x,540,960,pics,caps(),n,calm());bar.style.width=Math.min(100,n/8*100)+'%'};
const end=()=>{cancelAnimationFrame(raf);raf=0;b.textContent=t('Смотреть ролик','Rolikni ko‘rish','Watch the clip')},play=()=>{end();let t0=0;b.textContent=t('Остановить','To‘xtatish','Stop');const f=now=>{t0=t0||now;const n=(now-t0)/1000;if(n>=8){frame(7.99);return end()}frame(n);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
const old=stop;stop=()=>{old();live=false;end();if(url)URL.revokeObjectURL(url)};end();b.onclick=()=>raf?end():play();
const fresh=()=>{say.textContent='';mk.innerHTML=`<p>${t('Соберём ролик в один файл. Это займёт около десяти секунд, не закрывайте страницу.','Rolikni bitta faylga yig‘amiz. Bu taxminan o‘n soniya oladi, sahifani yopmang.','We will put the clip into one file. It takes about ten seconds, please keep the page open.')}</p>${costLine('clip')}<p style="margin-top:12px"><button class="btn" id="go">${t('Собрать ролик','Rolikni yig‘ish','Make the clip')}</button></p>`;$('#go').onclick=make;gauge()};
const mark_=()=>[sel,mine.fx,caps().join('|'),mine.clip.map(i=>i.src).join()].join();
const make=async()=>{if(left()<COST.clip&&!used.has(topic()+'clip'+mark_()))return void spend('clip',mark_());end();rec=1;const g=$('#go');g.disabled=true;try{const f=await clipFile(pics,caps(),k=>{if(!live)return false;g.textContent=t('Собираем: ','Yig‘ilmoqda: ','Working: ')+Math.round(k*100)+'%'});if(!live)return;const was=left();spend('clip',mark_());ready(f);if(left()<was)say.textContent=took('clip')+say.textContent}catch(e){if(!live)return;fresh();say.textContent=e.message=='old'?t('Этот браузер не умеет собирать видео. Откройте страницу в Chrome или Safari посвежее.','Bu brauzer video yig‘a olmaydi. Sahifani yangiroq Chrome yoki Safarida oching.','This browser can’t make videos. Open the page in a newer Chrome or Safari.'):t('Сборка прервалась. Нажмите ещё раз и не сворачивайте страницу.','Yig‘ish to‘xtab qoldi. Yana bosing va sahifani yopmang.','It was interrupted. Tap again and keep the page open.')}rec=0};
const ready=f=>{if(url)URL.revokeObjectURL(url);url=giveClip(f,mk,say)};
const prep=async()=>{const me=++run,my=mine.clip.length;$('#ex_').hidden=!my;const src=my?r.v.map((_,i)=>mine.clip[i%my]):await Promise.all(r.v.map(v=>load(`${A}img/${v}.webp`))).catch(()=>0);if(!src){say.textContent=noPic();return}if(!live||me!=run)return;pics=src.map(i=>photoFx(i,720,1280,mine.fx));th.forEach((c,i)=>c.getContext('2d').drawImage(pics[i],0,0,116,184));frame(raf?0:.9);document.fonts?.load('700 30px "Golos Text"','Аяў').then(()=>live&&!raf&&frame(.9),()=>{})};
inp.forEach((q,j)=>q.oninput=()=>{mine.caps[key()]=caps();end();frame(j*2+.9);if(!rec)fresh()});
document.querySelectorAll('[data-f]').forEach(q=>q.onclick=async()=>{if(rec)return;mine.fx=q.dataset.f;document.querySelectorAll('[data-f]').forEach(z=>z.setAttribute('aria-pressed',z==q));end();fresh();await prep();cv.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});play()});
$('#ex_').onclick=()=>{if(rec)return;mine.clip=[];end();fresh();note();prep()};const first=$('#own').textContent,note=()=>{const n=mine.clip.length;$('#own').textContent=!n?first:n<4?t('Готово, ваши фото в ролике. Их меньше четырёх, поэтому некоторые повторяются.','Tayyor, suratlaringiz rolikda. Ular to‘rttadan kam, shuning uchun ba’zilari takrorlanadi.','Done, your photos are in the clip. There are fewer than four, so some repeat.'):t('Готово, ваши фото в ролике.','Tayyor, suratlaringiz rolikda.','Done, your photos are in the clip.')};
$('#fl').onchange=async e=>{if(rec)return;const l=pics_(e).slice(0,4);if(!l.length)return;const g=(await Promise.allSettled(l.map(own))).filter(z=>z.value).map(z=>z.value);if(!live)return;if(!g.length){$('#own').textContent=t('Эти фото не открылись, выберите другие.','Bu suratlar ochilmadi, boshqalarini tanlang.','Those photos didn’t open, please choose others.');return}mine.clip=g;note();fresh();await prep();cv.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});play()};
fresh();note();await prep()}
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
try{await saveFile(name,b)}catch(e){return say(t('Не скачалось. Сделайте скриншот или попробуйте ещё раз.','Yuklab olinmadi. Skrinshot qiling yoki yana urinib ko‘ring.','It didn’t download. Take a screenshot or try again.'))}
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

const JEWEL={blogger:'#8a3fd0',phone:'#0d86a0',edit:'#d42a6c',blog:'#3450e6',photo:'#0c877f',design:'#b05f08',video:'#b3249b',music:'#6c42dd',text:'#11815a',sell:'#cf2c46',game:'#7a2fc4'}; // liquid colours, dark enough for white text
const play=CLIPGAME({t,T,U,A,$,flask,lesson:(c,n)=>T(K.find(k=>k.id==c).l[n-1].n)});
function draw(){stop();document.body.style.setProperty('--ac',JEWEL[page=='study'?K[cur].id:page]||'#c2337a');stop=()=>{};document.documentElement.lang=L;
$('#logo').innerHTML='<svg viewBox="0 0 28 32" aria-hidden="true"><path d="M9 2H19V11L26 26Q27 30 23 30H5Q1 30 2 26L9 11Z" fill="#fff" stroke="#2a1019" stroke-width="2.5"/><path d="M6 20H22L25 27Q25 29 23 29H5Q3 29 3 27Z" fill="#1f3fd6"/></svg><span>'+NAME[L]+'<small>'+t('Учимся создавать контент','Kontent yaratishni o‘rganamiz','Learning to make content')+'</small></span>';
$('#logo').href=U('home');const here=step?['make',step]:page=='study'?['study-'+K[cur].id,les<0?0:les==99?'sertifikat':les+1]:[page,0];
for(const l of LG){const a=$('#'+l);a.href=U(...here,l);l==L?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')}
$('#app').innerHTML=page=='home'?home():page=='study'?study():page=='hall'?hall():page=='game'?tabs()+play.page():step?makePage():lab();
if(window.TG&&(step?step!=2&&step!=5:['photo','design','video','blog'].includes(page)||page=='study'&&les==99)){const d=document.createElement('div');d.className='tgn';d.innerHTML=`<p>${t('Уроки и темы в Telegram сохраняются. Но скачать готовое фото, видео или сертификат можно только в браузере.','Darslar va mavzular Telegramda saqlanadi. Lekin tayyor surat, video yoki sertifikatni faqat brauzerda yuklab olish mumkin.','Your lessons and topics are kept in Telegram. But a finished photo, video or certificate can only be downloaded in a browser.')}</p><button class="btn">${t('Открыть в браузере','Brauzerda ochish','Open in browser')}</button>`;d.querySelector('button').onclick=()=>TG.out();$('#app .tabs').after(d)}
$('#foot').innerHTML=`<div class="in"><b class="logo">${NAME[L]}</b><p>${K.map(k=>`<a href="${U('study-'+k.id)}">${T(k.n)}</a>`).join(' · ')} · <a href="${U('game')}">${t('Игра','O‘yin','Game')}</a></p><p>${t('Вопросы и пожелания: ','Savol va takliflar: ','Questions and ideas: ')}<a href="https://t.me/${CONTACT}" target="_blank" rel="noopener">Telegram</a></p></div>`;
if(page=='home')windows(),lifts(),hand();if(page=='hall')return corridor();if(page=='game'){stop=play.wire();return}if(step){makeWire();$('.sb [aria-current]')?.scrollIntoView({block:'nearest',inline:'center'});return}if(page=='study')lesson();else if(page!='home'){document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>changeTopic(+b.dataset.w));document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw();if(innerWidth<821)$('#out').scrollIntoView({block:'start',behavior:'smooth'})});show()}
const a=$('.tabs [aria-current]');if(a)$('.tabs').scrollLeft=a.offsetLeft-20}
const open_=(p,c,n)=>{step=0;if(p=='make'){enter(Math.min(6,Math.max(1,+n||1)));return draw()}const k=K.findIndex(k=>k.id==c);page=k>=0?'study':p=='hall'||p=='game'||ids.includes(p)&&p!='study'?p:'home';if(k>=0)cur=k;les=n=='sertifikat'?99:n>0&&n<9?n-1:-1;sel=0;draw()};
if(P){const n=()=>P.p=='make'?location.hash.slice(1):P.n;open_(P.p,P.c,n());save();if(P.p=='make')addEventListener('hashchange',()=>{open_('make',0,n());scrollTo(0,0)})}
else{const route=()=>{const h=location.hash.slice(1),m=h.match(/^study-([a-z]+)-?(\w*)$/);const k=h.match(/^make-?(\d?)$/);k?open_('make',0,k[1]):open_(h,m&&m[1],m&&m[2]);scrollTo(0,0)};
for(const l of LG)$('#'+l).onclick=()=>{L=l;save();draw();return false};addEventListener('hashchange',route);route()}
}
