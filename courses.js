/* Courses. Every text is [ru, uz, en].
   Lesson: id (never change it: saved progress uses it), n name, t text, bad/good example, s steps (one per line), p practice.
   Practice: pick (options, k = right index, e = why), order (items in the right order), num (answer, lab = field label, e, h = hint), write (rules). */
window.COURSES=R=>[
{id:'blogger',n:['Как стать блогером','Qanday qilib bloger bo‘lish mumkin','How to become a blogger'],l:[
{id:'blogger0',n:['Выбираем тему','Mavzu tanlaymiz','Choosing a topic'],
t:[`Хорошая тема стоит на трёх опорах: вы в ней разбираетесь или хотите разобраться, можете снимать её каждую неделю, и люди вас о ней спрашивают.

Блог «обо всём» растёт тяжелее. Новый зритель открывает страницу, видит плов, потом машину, потом закат и не понимает, зачем подписываться.

Быть лучшим знатоком необязательно. Можно учиться на глазах у зрителей: «учусь печь хлеб с нуля» это тоже тема, и за таким путём интересно следить.`,
`Yaxshi mavzu uchta tayanchda turadi: uni bilasiz yoki o‘rganmoqchisiz, har hafta suratga ola olasiz va odamlar sizdan shu haqda so‘raydi.

«Hamma narsa haqida» blog qiyinroq o‘sadi. Yangi tomoshabin sahifani ochadi, avval oshni, keyin mashinani, keyin quyosh botishini ko‘radi va nega obuna bo‘lishini tushunmaydi.

Eng zo‘r bilimdon bo‘lish shart emas. Tomoshabin ko‘z o‘ngida o‘rgansa ham bo‘ladi: «non yopishni noldan o‘rganyapman» ham mavzu, bunday yo‘lni kuzatish qiziq.`,
`A good topic rests on three things: you know it or want to learn it, you can film it every week, and people ask you about it.

A blog “about everything” grows more slowly. A new viewer opens the page, sees plov, then a car, then a sunset, and can’t tell why they should follow.

You don’t have to be the greatest expert. You can learn in front of your viewers: “learning to bake bread from scratch” is a topic too, and people like to follow that kind of journey.`],
bad:['Моя жизнь, еда и путешествия','Hayotim, taomlar va sayohatlar','My life, food and travel'],
good:['Готовлю ужин на семью за 50 000 сумов','50 000 so‘mga oilaviy kechki ovqat pishiraman','I cook family dinners for 50,000 soum'],
s:[`Выпишите пять дел, о которых можете говорить час.
Вычеркните те, что не сможете снимать каждую неделю.
К оставшимся придумайте по десять роликов.
Где десять набралось легко, там ваша тема.`,
`Bir soat gapira oladigan beshta ishni yozing.
Har hafta suratga ololmaydiganlarini o‘chiring.
Qolganlariga o‘ntadan rolik o‘ylab toping.
O‘ntasi oson topilgani sizning mavzungiz.`,
`List five things you could talk about for an hour.
Cross out the ones you can’t film every week.
Think of ten clips for each one that is left.
Your topic is where ten came easily.`],
p:{q:['Какое описание блога понятнее новому зрителю?','Qaysi tavsif yangi tomoshabinga tushunarliroq?','Which description is clearer to a new viewer?'],pick:[['Всё самое интересное каждый день','Har kuni eng qiziqarli narsalar','The most interesting things every day'],['Моя жизнь, мысли и путешествия','Hayotim, fikrlarim va sayohatlarim','My life, thoughts and travel'],['Учусь шить платья и показываю каждый шаг','Ko‘ylak tikishni o‘rganyapman va har qadamni ko‘rsataman','I’m learning to sew dresses and show every step']],k:2,e:['Верно: сразу понятно, что будет в блоге и почему за ним следить.','To‘g‘ri: blogda nima bo‘lishi va nega kuzatish kerakligi darrov tushunarli.','Right: you can see at once what the blog offers and why to follow it.']}},

{id:'b-who',n:['Для кого вы снимаете','Kim uchun suratga olasiz','Who you are filming for'],
t:[`Когда ролик «для всех», его трудно сделать точным. Представьте одного человека и говорите с ним: тогда понятно, какие слова выбрать и что ему объяснять.

Маме двоих детей важны быстрые рецепты и цена. Студенту нужна одна сковорода и пять минут. Тема одна, а ролики разные.

Зрителя не обязательно выдумывать. Вспомните знакомого, который уже задавал вам вопросы по вашей теме. Его вопрос и есть готовый ролик.`,
`Rolik «hamma uchun» bo‘lsa, uni aniq qilish qiyin. Bitta odamni tasavvur qiling va u bilan gaplashing: shunda qaysi so‘zlarni tanlash va nimani tushuntirish ayon bo‘ladi.

Ikki bolali onaga tez retsept va narx muhim. Talabaga bitta tova va besh daqiqa kerak. Mavzu bitta, roliklar esa har xil.

Tomoshabinni o‘ylab topish shart emas. Mavzuyingiz bo‘yicha sizga savol bergan tanishingizni eslang. Uning savoli tayyor rolik.`,
`A clip made “for everyone” is hard to get right. Picture one person and talk to them. Then you know which words to use and what needs explaining.

A mother of two cares about quick recipes and the cost. A student needs one pan and five minutes. The topic is the same, the clips are different.

You don’t have to invent this viewer. Think of someone who has already asked you about your topic. Their question is your next clip.`],
bad:['Для всех, кто любит вкусно поесть','Mazali ovqatni yaxshi ko‘radigan hamma uchun','For everyone who loves good food'],
good:['Для Нигоры, 32 года, работает, готовит вечером за полчаса','Nigora uchun, 32 yosh, ishlaydi, kechqurun yarim soatda pishiradi','For Nigora, 32, who works and cooks dinner in half an hour'],
s:[`Вспомните реального человека, похожего на вашего зрителя.
Запишите его возраст и чем он занят днём.
Запишите, чего он хочет и что ему мешает.
Перед съёмкой спросите себя: ему это пригодится?`,
`Tomoshabiningizga o‘xshash haqiqiy odamni eslang.
Yoshini va kunduzi nima qilishini yozing.
Nima xohlashini va nima xalaqit berishini yozing.
Suratga olishdan oldin so‘rang: bu unga kerakmi?`,
`Think of a real person who is like your viewer.
Write down their age and what their day looks like.
Write down what they want and what gets in the way.
Before filming, ask yourself: will this help them?`],
p:{q:['Опишите своего зрителя: возраст, чем занят и чего хочет.','Tomoshabiningizni tasvirlang: yoshi, nima bilan band va nima xohlaydi.','Describe your viewer: age, what they do and what they want.'],write:[R.w(8,50),R.age]}},

{id:'b-profile',n:['Оформляем профиль','Profilni bezaymiz','Setting up your profile'],
t:[`Человеку понравился ролик, и он заходит в профиль. У вас несколько секунд, чтобы он понял: кто вы, что здесь будет и почему стоит остаться.

Имя должно легко читаться и писаться. Лишние точки, цифры и подчёркивания мешают вас найти. В поле имени добавьте тему: «Нигора | ужины за полчаса».

На фото лучше лицо крупно и при хорошем свете. В кружке размером с ноготь фигура в полный рост превращается в точку.`,
`Odamga rolik yoqdi va u profilingizga kirdi. Kimligingiz, bu yerda nima bo‘lishi va nega qolish kerakligini tushuntirish uchun bir necha soniya bor.

Ism oson o‘qilishi va yozilishi kerak. Ortiqcha nuqta, raqam va chiziqchalar sizni topishga xalaqit beradi. Ism maydoniga mavzuni qo‘shing: «Nigora | yarim soatda kechki ovqat».

Suratda yuz yaqindan va yaxshi yorug‘likda bo‘lgani ma’qul. Tirnoqdek doirada butun bo‘y nuqtaga aylanib qoladi.`,
`Someone liked your clip and opens your profile. You have a few seconds to show who you are, what they will find here and why to stay.

Your name should be easy to read and type. Extra dots, digits and underscores make you harder to find. Add the topic to the name field: “Nigora | dinner in half an hour”.

Use a photo with your face close up and well lit. In a circle the size of a fingernail, a full-length figure turns into a dot.`],
bad:['Просто я ✨ Живу, люблю, творю','Shunchaki men ✨ Yashayman, sevaman, yarataman','Just me ✨ Live, love, create'],
good:['Ужины за полчаса для занятых мам. Новый рецепт по вторникам и пятницам','Band onalar uchun yarim soatlik kechki ovqat. Seshanba va juma kunlari yangi retsept','Half-hour dinners for busy mums. A new recipe on Tuesdays and Fridays'],
s:[`Напишите, кому и чем вы полезны.
Добавьте, как часто выходят ролики.
Поставьте фото, где хорошо видно лицо.
Закрепите сверху три лучших ролика.`,
`Kimga va nima bilan foydali ekaningizni yozing.
Roliklar qanchalik tez-tez chiqishini qo‘shing.
Yuzingiz yaxshi ko‘ringan suratni qo‘ying.
Eng yaxshi uchta rolikni tepaga mahkamlang.`,
`Say who you help and how.
Add how often you post.
Use a photo where your face is easy to see.
Pin your three best clips to the top.`],
p:{q:['Напишите описание своего профиля: кому полезно и что будет.','Profilingiz tavsifini yozing: kimga foydali va nima bo‘ladi.','Write your profile description: who it is for and what they will get.'],write:[R.w(6,25),R.nohype]}},

{id:'blogger1',n:['Первые три секунды','Dastlabki uch soniya','The first three seconds'],
t:[`Зритель решает быстро: смотреть или листать дальше. Поэтому самое интересное ставим в начало, а не бережём для конца.

Работают три простых захода. Результат: сразу показать готовое блюдо. Вопрос: назвать проблему, которая знакома зрителю. Число: «три ошибки», «за 15 минут».

Приветствие и рассказ о себе отложите. Кто вы, зритель прочитает в профиле, если ему понравится ролик. И не обещайте того, чего в ролике нет: обманутый зритель больше не вернётся.`,
`Tomoshabin tez qaror qiladi: ko‘rish yoki o‘tkazib yuborish. Shuning uchun eng qizig‘ini oxiriga saqlamay, boshiga qo‘yamiz.

Uchta oddiy usul ishlaydi. Natija: tayyor taomni darrov ko‘rsatish. Savol: tomoshabinga tanish muammoni aytish. Raqam: «uchta xato», «15 daqiqada».

Salomlashish va o‘zingiz haqingizdagi gapni keyinga qoldiring. Rolik yoqsa, kimligingizni profilda o‘qiydi. Rolikda yo‘q narsani va’da qilmang: aldangan tomoshabin qaytib kelmaydi.`,
`Viewers decide quickly whether to watch or scroll on. So put the most interesting part first instead of saving it for the end.

Three simple openings work. The result: show the finished dish straight away. A question: name a problem the viewer knows. A number: “three mistakes”, “in 15 minutes”.

Leave the greeting and the introduction for later. If people like the clip, they will read who you are in your profile. And don’t promise what the clip doesn’t deliver: a viewer who feels tricked won’t come back.`],
bad:['Всем привет, сегодня я расскажу вам про плов','Hammaga salom, bugun sizga osh haqida gapirib beraman','Hello everyone, today I’ll tell you about plov'],
good:['Почему ваш плов слипается? Дело не в рисе','Nega oshingiz yopishib qoladi? Gap guruchda emas','Why does your plov go sticky? It isn’t the rice'],
s:[`Снимите ролик как обычно.
Найдите в нём самый сильный кадр.
Поставьте его первым.
Придумайте к нему фразу до 14 слов.`,
`Rolikni odatdagidek suratga oling.
Undagi eng kuchli kadrni toping.
Uni birinchi qilib qo‘ying.
Unga 14 so‘zgacha gap o‘ylab toping.`,
`Film the clip as usual.
Find its strongest shot.
Put that shot first.
Write a line of up to 14 words to go with it.`],
p:{q:['Напишите первую фразу для своего ролика.','Rolikingiz uchun birinchi gapni yozing.','Write the opening line of your own clip.'],write:[R.w(3,14),R.nohi,R.hook]}},

{id:'blogger2',n:['Сценарий ролика','Rolik ssenariysi','The script'],
t:[`Короткий ролик держится на пяти шагах: зацепка, обещание, процесс, результат и вопрос зрителю.

Сценарий не надо писать красиво. Достаточно таблицы в заметках: слева, что в кадре, справа, что вы говорите. Прочитайте вслух с секундомером: спокойная речь это примерно два слова в секунду, значит, на 20 секунд уходит около 40 слов.

Одна мысль на один ролик. Если хочется рассказать ещё и про соус, это уже второй ролик, и он вам пригодится на следующей неделе.`,
`Qisqa rolik besh qadamga tayanadi: ilgak, va’da, jarayon, natija va tomoshabinga savol.

Ssenariyni chiroyli yozish shart emas. Qaydlardagi jadval yetadi: chapda kadrda nima bor, o‘ngda nima deysiz. Sekundomer bilan ovoz chiqarib o‘qing: xotirjam nutq soniyasiga taxminan ikki so‘z, demak, 20 soniyaga 40 ga yaqin so‘z ketadi.

Bitta rolikda bitta fikr. Sous haqida ham aytgingiz kelsa, bu ikkinchi rolik va u keyingi hafta kerak bo‘ladi.`,
`A short clip rests on five steps: hook, promise, process, result and a question for the viewer.

A script doesn’t need fine writing. A table in your notes is enough: what is in the shot on the left, what you say on the right. Read it aloud with a stopwatch. Calm speech runs at about two words a second, so 20 seconds takes around 40 words.

One idea per clip. If you also want to talk about the sauce, that is a second clip, and you will be glad of it next week.`],
bad:['Рассказать всё про плов в одном ролике','Bitta rolikda osh haqida hamma narsani aytish','Tell everything about plov in one clip'],
good:['Один ролик, один вопрос: когда солить рис','Bitta rolik, bitta savol: guruchga qachon tuz solinadi','One clip, one question: when to salt the rice'],
s:[`Запишите одну мысль ролика одним предложением.
Разбейте её на пять шагов.
К каждому шагу напишите кадр и слова.
Прочитайте вслух и уберите лишнее.`,
`Rolikning bitta fikrini bir gapda yozing.
Uni besh qadamga bo‘ling.
Har qadamga kadr va so‘zlarni yozing.
Ovoz chiqarib o‘qing va ortiqchasini olib tashlang.`,
`Write the idea of the clip in one sentence.
Split it into five steps.
Give each step a shot and the words.
Read it aloud and cut what you don’t need.`],
p:{q:['Нажимайте на кадры в правильном порядке.','Kadrlarni to‘g‘ri tartibda bosing.','Tap the shots in the right order.'],order:[['«Обед на двоих за 30 000?»','«30 000 ga ikki kishilik tushlik?»','“Lunch for two for 30,000?”'],['«Сейчас покажу, что купила»','«Hozir nima olganimni ko‘rsataman»','“Let me show you what I bought”'],['Нарезка, сковорода, пар','To‘g‘rash, tova, bug‘','Chopping, the pan, steam'],['Готовая тарелка крупно','Tayyor taom yaqindan','The finished plate, close up'],['«Сколько потратить завтра?»','«Ertaga qancha sarflay?»','“How much should I spend tomorrow?”']]}},

{id:'b-caption',n:['Обложка и подпись','Muqova va matn','Cover and caption'],
t:[`Обложка нужна тем, кто пришёл в профиль и выбирает, что посмотреть. На ней три–пять крупных слов и один понятный предмет. Проверьте её в размере спичечного коробка: если не читается, уберите половину слов.

Подпись не пересказывает ролик, а добавляет к нему: список продуктов, адрес, размер, цену. Первая строка важнее остальных, потому что дальше текст обычно свёрнут.

Хештеги выбирайте по теме, нескольких точных достаточно. В конце задайте вопрос, на который легко ответить одним словом.`,
`Muqova profilga kirib, nima ko‘rishni tanlayotganlar uchun kerak. Unda uch–beshta yirik so‘z va bitta tushunarli narsa bo‘lsin. Uni gugurt qutisi o‘lchamida tekshiring: o‘qilmasa, so‘zlarning yarmini olib tashlang.

Matn rolikni qayta aytmaydi, unga qo‘shimcha beradi: mahsulotlar ro‘yxati, manzil, o‘lcham, narx. Birinchi qator eng muhimi, chunki qolgani odatda yig‘ilib turadi.

Xeshteglarni mavzuga qarab tanlang, bir nechta aniq xeshteg yetarli. Oxirida bir so‘z bilan javob berish oson bo‘lgan savol bering.`,
`The cover is for people who came to your profile and are choosing what to watch. Give it three to five large words and one clear object. Check it at the size of a matchbox: if you can’t read it, cut half the words.

The caption doesn’t repeat the clip, it adds to it: a shopping list, an address, a size, a price. The first line matters most, because the rest is usually folded away.

Choose hashtags that match the topic; a few precise ones are enough. End with a question people can answer in one word.`],
bad:['Новый видос, зацените 🔥🔥🔥','Yangi video, baholang 🔥🔥🔥','New video, check it out 🔥🔥🔥'],
good:['Самса без разрывов: всё дело в отдыхе теста. С мясом или с тыквой?','Yirtilmaydigan somsa: hamma gap xamirning tinishida. Go‘shtlimi yoki qovoqli?','Samsa that doesn’t tear: let the dough rest. Meat or pumpkin?'],
s:[`Выберите кадр с одним предметом.
Напишите на нём до пяти слов.
В первой строке подписи назовите пользу.
Закончите простым вопросом.`,
`Bitta narsa ko‘ringan kadrni tanlang.
Ustiga beshtagacha so‘z yozing.
Matnning birinchi qatorida foydasini ayting.
Oddiy savol bilan tugating.`,
`Pick a shot with one object in it.
Write up to five words on it.
Name the benefit in the first line of the caption.
End with a simple question.`],
p:{q:['Напишите подпись к своему ролику. Закончите вопросом к зрителю.','Rolikingizga matn yozing. Tomoshabinga savol bilan tugating.','Write a caption for your clip. End with a question for the viewer.'],write:[R.w(8,60),R.ask]}},

{id:'blogger3',n:['План на неделю','Haftalik reja','A plan for the week'],
t:[`Три публикации в одни и те же дни лучше, чем семь подряд и потом тишина. Выберите темп, который выдержите и в тяжёлую неделю.

Чередуйте три вида постов: полезное, личное и о том, что вы делаете или продаёте. Так лента не превращается ни в учебник, ни в рекламу.

Снимайте впрок. За один выходной при хорошем свете реально сделать три–четыре ролика: переоденьтесь, поменяйте угол, и они не будут похожи. Идеи складывайте в одну заметку, чтобы не вспоминать их в день съёмки.`,
`Har hafta bir xil kunlarda uchta post, ketma-ket yettita va keyin jimlikdan yaxshiroq. Og‘ir haftada ham uddalaydigan sur’atni tanlang.

Uch xil postni navbatlang: foydali, shaxsiy va nima qilishingiz yoki sotishingiz haqida. Shunda sahifa darslikka ham, reklamaga ham aylanmaydi.

Oldindan suratga oling. Bir dam olish kunida yaxshi yorug‘likda uch–to‘rtta rolik qilsa bo‘ladi: kiyimni va burchakni almashtiring, ular o‘xshamaydi. G‘oyalarni bitta qaydga yig‘ing, suratga olish kuni eslab o‘tirmaysiz.`,
`Three posts on the same days each week beat seven in a row followed by silence. Pick a pace you can keep even in a hard week.

Alternate three kinds of post: useful, personal, and about what you make or sell. That way the feed is neither a textbook nor an advert.

Film ahead. On one day off with good light you can make three or four clips. Change your clothes and the angle and they won’t look alike. Keep ideas in one note so you don’t have to remember them on filming day.`],
bad:['Буду выкладывать каждый день, когда появится настроение','Kayfiyat bo‘lganda har kuni joylayman','I’ll post every day, when I’m in the mood'],
good:['Вторник рецепт, пятница история, воскресенье ответы на вопросы','Seshanba retsept, juma hikoya, yakshanba savollarga javob','Tuesday a recipe, Friday a story, Sunday answers to questions'],
s:[`Выберите два или три дня.
Назначьте каждому дню вид поста.
Запишите темы на две недели вперёд.
Отметьте один день для съёмки.`,
`Ikki yoki uch kunni tanlang.
Har kunga post turini belgilang.
Ikki hafta oldinga mavzular yozing.
Suratga olish uchun bir kunni belgilang.`,
`Choose two or three days.
Give each day a kind of post.
Write down topics two weeks ahead.
Set aside one day for filming.`],
p:{q:['Запишите три поста на эту неделю, каждый с новой строки.','Shu hafta uchun uchta post yozing, har birini yangi qatordan.','Write three posts for this week, each on its own line.'],write:[R.l(3),R.lw]}},

{id:'b-stats',n:['Читаем статистику','Statistikani o‘qiymiz','Reading your statistics'],
t:[`Просмотры приятно считать, но учат другие цифры. Удержание показывает, на какой секунде уходят. Сохранения говорят, что ролик полезен. Подписки с ролика говорят, что человек хочет ещё.

Просмотры сами по себе мало что значат: ролик увидели тысяча человек, а сохранили двое, значит, польза была неясна. Сравнивайте не с чужими блогами, а со своими прошлыми роликами.

Не делайте выводов по одному ролику и в первый час. Подождите несколько дней, соберите пять–шесть роликов и посмотрите, что общего у двух лучших.`,
`Ko‘rishlarni sanash yoqimli, lekin boshqa raqamlar o‘rgatadi. Ushlab qolish odamlar qaysi soniyada ketishini ko‘rsatadi. Saqlashlar rolik foydali ekanini bildiradi. Rolikdan kelgan obunalar odam yana ko‘rmoqchi ekanini aytadi.

Ko‘rishlarning o‘zi kam narsa bildiradi: rolikni ming kishi ko‘rib, ikkitasi saqlagan bo‘lsa, foydasi tushunarsiz bo‘lgan. Begona bloglar bilan emas, o‘z oldingi roliklaringiz bilan solishtiring.

Bitta rolikdan va birinchi soatda xulosa qilmang. Bir necha kun kuting, besh–oltita rolik yig‘ing va eng yaxshi ikkitasida nima umumiyligini ko‘ring.`,
`Counting views is pleasant, but other numbers teach you more. Retention shows the second at which people leave. Saves tell you the clip is useful. Follows from a clip tell you someone wants more.

Views alone say little. If a thousand people saw a clip and two saved it, its use wasn’t clear. Compare yourself with your own earlier clips, not with other people’s blogs.

Don’t judge by one clip or in the first hour. Wait a few days, collect five or six clips and look at what the best two have in common.`],
bad:['Набрал мало лайков, удаляю','Layk kam yig‘ildi, o‘chiraman','Not many likes, I’m deleting it'],
good:['Уходят на пятой секунде. В следующем ролике уберу вступление','Beshinchi soniyada ketishyapti. Keyingi rolikda kirishni olib tashlayman','They leave at second five. I’ll drop the intro next time'],
s:[`Раз в неделю откройте статистику.
Запишите удержание, сохранения и подписки.
Найдите два лучших ролика и их общее.
Измените в следующем ролике только что-то одно.`,
`Haftada bir marta statistikani oching.
Ushlab qolish, saqlash va obunalarni yozing.
Eng yaxshi ikki rolik va ularning umumiyligini toping.
Keyingi rolikda faqat bitta narsani o‘zgartiring.`,
`Open your statistics once a week.
Write down retention, saves and follows.
Find the best two clips and what they share.
Change just one thing in the next clip.`],
p:{q:['Ролик посмотрели 2 000 раз, сохранили 120 раз. Сколько это процентов?','Rolik 2 000 marta ko‘rilgan, 120 marta saqlangan. Bu necha foiz?','A clip got 2,000 views and 120 saves. What percentage is that?'],lab:['Ответ в процентах','Javob, foizda','Answer in percent'],num:6,e:['Верно: 120 ÷ 2 000 × 100 = 6%. Запишите такой же процент для своих роликов и сравнивайте их между собой.','To‘g‘ri: 120 ÷ 2 000 × 100 = 6%. O‘z roliklaringiz uchun ham shu foizni yozib, ularni o‘zaro solishtiring.','Right: 120 ÷ 2,000 × 100 = 6%. Work out the same figure for your own clips and compare them.'],h:['Разделите сохранения на просмотры и умножьте на 100.','Saqlashlarni ko‘rishlarga bo‘ling va 100 ga ko‘paytiring.','Divide saves by views and multiply by 100.']}}]},

{id:'phone',n:['Съёмка на телефон','Telefonda suratga olish','Filming on your phone'],l:[
{id:'p-setup',n:['Готовим телефон','Telefonni tayyorlaymiz','Getting the phone ready'],
t:[`Половина плохих роликов портится до съёмки: грязный объектив, кончилась память, в кадр выскочил звонок. Подготовка занимает две минуты.

Для роликов держите телефон вертикально и снимайте основной камерой сзади: обычно она лучше передней. Качества Full HD, то есть 1080p, и 30 кадров в секунду хватает для соцсетей, а файлы не забивают память.

Включите в настройках камеры сетку. Она поможет не заваливать горизонт и ставить лицо на правильное место.`,
`Yomon roliklarning yarmi suratga olishdan oldin buziladi: obyektiv kir, xotira tugagan, kadrga qo‘ng‘iroq chiqib qolgan. Tayyorgarlik ikki daqiqa oladi.

Rolik uchun telefonni tik ushlang va orqadagi asosiy kamera bilan oling: odatda u oldingisidan yaxshi. Full HD, ya’ni 1080p sifat va soniyasiga 30 kadr ijtimoiy tarmoqlar uchun yetadi, fayllar ham xotirani to‘ldirmaydi.

Kamera sozlamalarida to‘rni yoqing. U gorizontni qiyshaytirmaslikka va yuzni to‘g‘ri joyga qo‘yishga yordam beradi.`,
`Half of all bad clips are spoiled before filming starts: a dirty lens, no storage left, a call popping up mid-shot. Getting ready takes two minutes.

Hold the phone upright for short clips and use the main camera on the back, which is usually better than the front one. Full HD, or 1080p, at 30 frames a second is enough for social media and doesn’t fill up your storage.

Turn on the grid in your camera settings. It helps you keep the horizon level and put the face in the right place.`],
bad:['Достал телефон и сразу нажал на запись','Telefonni olib, darrov yozishni bosdi','Took out the phone and hit record'],
good:['Протёр объектив, включил авиарежим, проверил память и заряд','Obyektivni artdi, avia rejimni yoqdi, xotira va quvvatni tekshirdi','Wiped the lens, switched on flight mode, checked storage and battery'],
s:[`Протрите объектив мягкой тканью.
Включите авиарежим или «не беспокоить».
Проверьте заряд и свободную память.
Снимите пять секунд на пробу и посмотрите.`,
`Obyektivni yumshoq mato bilan arting.
Avia rejim yoki «bezovta qilmang»ni yoqing.
Quvvat va bo‘sh xotirani tekshiring.
Sinov uchun besh soniya olib, ko‘ring.`,
`Wipe the lens with a soft cloth.
Turn on flight mode or “do not disturb”.
Check the battery and free storage.
Film five seconds as a test and watch it.`],
p:{q:['Расставьте подготовку по порядку.','Tayyorgarlikni tartib bilan joylang.','Put the preparation in order.'],order:[['Проверить заряд и память','Quvvat va xotirani tekshirish','Check battery and storage'],['Протереть объектив','Obyektivni artish','Wipe the lens'],['Поставить телефон и выстроить кадр','Telefonni qo‘yib, kadrni tuzish','Set up the phone and frame the shot'],['Снять пробу и посмотреть','Sinov olib, ko‘rish','Film a test and watch it'],['Снимать ролик','Rolikni suratga olish','Film the clip']]}},

{id:'phone0',n:['Свет от окна','Derazadan yorug‘lik','Window light'],
t:[`Самый простой хороший свет уже есть дома: это окно днём. Встаньте лицом к нему или чуть боком. Чем ближе к окну, тем мягче и ярче свет.

Если солнце бьёт прямо и даёт резкие тени, прикройте окно тонкой белой занавеской. Если одна сторона лица тёмная, поставьте с той стороны белый лист ватмана: он отразит свет.

Лампу под потолком лучше выключить: она даёт тени под глазами. А вечером две одинаковые лампы по бокам лучше, чем одна сверху. Не смешивайте холодный и тёплый свет, лицо станет пятнистым.`,
`Eng oson yaxshi yorug‘lik uyingizda bor: kunduzgi deraza. Unga yuzlanib yoki biroz yonboshlab turing. Derazaga qancha yaqin bo‘lsangiz, yorug‘lik shuncha yumshoq va ravshan.

Quyosh to‘g‘ri tushib, keskin soya bersa, derazani yupqa oq parda bilan yoping. Yuzning bir tomoni qorong‘i bo‘lsa, o‘sha tomonga oq vatman qo‘ying: u yorug‘likni qaytaradi.

Shiftdagi chiroqni o‘chirgan ma’qul: u ko‘z ostida soya beradi. Kechqurun esa ikki yondagi bir xil lampa tepadagi bittadan yaxshi. Sovuq va iliq yorug‘likni aralashtirmang, yuz dog‘-dog‘ chiqadi.`,
`The easiest good light is already at home: a window in the daytime. Face it or turn slightly to the side. The closer you are, the softer and brighter the light.

If direct sun gives harsh shadows, cover the window with a thin white curtain. If one side of your face is dark, stand a sheet of white card on that side to bounce the light back.

Switch off the ceiling lamp, as it puts shadows under your eyes. In the evening, two matching lamps at the sides beat one overhead. Don’t mix cold and warm light, or your face will look patchy.`],
bad:['Сел спиной к окну, лицо тёмное','Derazaga orqa bilan o‘tirdi, yuzi qorong‘i','Sat with my back to the window, face in the dark'],
good:['Сел лицом к окну, лампу на потолке выключил','Derazaga yuzlanib o‘tirdi, shiftdagi chiroqni o‘chirdi','Sat facing the window with the ceiling lamp off'],
s:[`Днём обойдите комнаты и найдите самое светлое окно.
Встаньте лицом к нему в метре–двух.
Медленно повернитесь и следите за тенями на экране.
Запомните место и время, когда свет лучший.`,
`Kunduzi xonalarni aylanib, eng yorug‘ derazani toping.
Bir–ikki metr narida unga yuzlanib turing.
Sekin burilib, ekrandagi soyalarni kuzating.
Yorug‘lik eng yaxshi bo‘lgan joy va vaqtni eslab qoling.`,
`Walk round your home by day and find the brightest window.
Stand facing it, a metre or two away.
Turn slowly and watch the shadows on the screen.
Remember the spot and the time when the light is best.`],
p:{q:['Где встать, чтобы лицо было светлым?','Yuz yorug‘ chiqishi uchun qayerda turish kerak?','Where should you stand to keep your face bright?'],pick:[['Лицом к окну','Derazaga yuzlanib','Facing the window'],['Спиной к окну','Derazaga orqa bilan','With my back to the window'],['Прямо под лампой','To‘g‘ri chiroq ostida','Right under the lamp']],k:0,e:['Верно. Спиной к окну лицо станет тёмным силуэтом.','To‘g‘ri. Derazaga orqa o‘girsangiz, yuz qorong‘i bo‘lib qoladi.','Right. With the window behind you, your face becomes a dark silhouette.']}},

{id:'p-frame',n:['Строим кадр','Kadr tuzamiz','Framing the shot'],
t:[`Сетка делит экран на девять частей. Поставьте глаза на верхнюю линию: так над головой не останется лишней пустоты. Если человек смотрит в сторону, оставьте место там, куда он смотрит.

Держите камеру на уровне глаз. Снизу лицо тяжелеет, а сверху человек кажется маленьким. Еду, наоборот, хорошо снимать сверху или под углом, как её видит сидящий за столом.

Посмотрите на фон. Провода, пакеты и открытая дверь в ванную отвлекают сильнее, чем кажется. Отойдите от стены на пару шагов, и кадр станет глубже.`,
`To‘r ekranni to‘qqiz qismga bo‘ladi. Ko‘zlarni yuqori chiziqqa qo‘ying: bosh ustida ortiqcha bo‘shliq qolmaydi. Odam yon tomonga qarasa, o‘sha tomonda joy qoldiring.

Kamerani ko‘z balandligida tuting. Pastdan yuz og‘ir ko‘rinadi, tepadan esa odam kichkina. Taomni, aksincha, tepadan yoki stolda o‘tirgan odam ko‘radigan burchakdan olish yaxshi.

Fonga qarang. Simlar, paketlar va hammomning ochiq eshigi o‘ylaganingizdan ko‘ra ko‘proq chalg‘itadi. Devordan bir-ikki qadam uzoqlashing, kadr chuqurroq bo‘ladi.`,
`The grid splits the screen into nine parts. Put the eyes on the upper line and you won’t leave empty space above the head. If the person looks to one side, leave room in that direction.

Keep the camera at eye level. From below a face looks heavy, from above a person looks small. Food is the opposite: film it from above, or at the angle someone sitting at the table would see.

Look at the background. Cables, bags and an open bathroom door distract more than you think. Step a couple of paces away from the wall and the shot gains depth.`],
bad:['Лицо внизу экрана, над головой полкадра потолка','Yuz ekran pastida, bosh ustida kadrning yarmi shift','Face at the bottom, half the shot is ceiling'],
good:['Глаза на верхней линии сетки, сзади спокойный фон','Ko‘zlar to‘rning yuqori chizig‘ida, orqada sokin fon','Eyes on the upper grid line, a calm background behind'],
s:[`Включите сетку и поставьте глаза на верхнюю линию.
Поднимите телефон до уровня глаз.
Уберите с фона всё, что не нужно ролику.
Оставьте внизу место для субтитров.`,
`To‘rni yoqing va ko‘zlarni yuqori chiziqqa qo‘ying.
Telefonni ko‘z balandligiga ko‘taring.
Fondan rolikka kerak bo‘lmagan hamma narsani oling.
Pastda subtitr uchun joy qoldiring.`,
`Turn on the grid and put the eyes on the upper line.
Raise the phone to eye level.
Clear everything the clip doesn’t need from the background.
Leave room at the bottom for subtitles.`],
p:{q:['Вы снимаете себя и рассказываете. Где держать камеру?','O‘zingizni suratga olib, gapiryapsiz. Kamera qayerda bo‘lsin?','You are filming yourself talking. Where should the camera be?'],pick:[['На столе, смотрит снизу вверх','Stolda, pastdan yuqoriga qaraydi','On the table, looking up'],['Высоко на шкафу','Balandda, shkaf ustida','High up on a cupboard'],['На уровне глаз','Ko‘z balandligida','At eye level']],k:2,e:['Верно: так зритель будто сидит напротив вас.','To‘g‘ri: tomoshabin go‘yo ro‘parangizda o‘tirgandek bo‘ladi.','Right: the viewer feels as if they are sitting opposite you.']}},

{id:'phone1',n:['Три плана','Uchta plan','Three kinds of shot'],
t:[`Снимите одно действие трижды: общий план, средний и крупный. Общий показывает, где мы. Средний показывает, что человек делает. Крупный показывает самое вкусное: масло, руки, ткань.

Каждый план держите 3–5 секунд и не начинайте двигать камеру сразу. Лишние секунды в начале и в конце спасут вас на монтаже.

К крупному плану подходите ногами, а не пальцами на экране: цифровое увеличение делает картинку мутной. Если телефон не наводится, отодвиньтесь на ладонь и коснитесь предмета на экране.`,
`Bitta harakatni uch marta oling: umumiy, o‘rta va yaqin plan. Umumiy qayerda ekanimizni ko‘rsatadi. O‘rta odam nima qilayotganini. Yaqin esa eng mazali joyini: yog‘, qo‘llar, mato.

Har bir planni 3–5 soniya ushlang va kamerani darrov qimirlatmang. Boshi va oxiridagi ortiqcha soniyalar montajda asqotadi.

Yaqin planga ekrandagi barmoq bilan emas, oyoq bilan yaqinlashing: raqamli kattalashtirish tasvirni xira qiladi. Telefon fokus olmasa, bir kaft uzoqlashing va ekranda narsaga tegining.`,
`Film one action three times: wide, medium and close-up. The wide shot shows where we are. The medium shows what the person is doing. The close-up shows the best bit: the oil, the hands, the fabric.

Hold each shot for 3–5 seconds and don’t start moving the camera at once. Spare seconds at the start and end will save you in the edit.

Get closer with your feet, not by pinching the screen: digital zoom makes the picture muddy. If the phone won’t focus, move back a hand’s width and tap the object on the screen.`],
bad:['Весь ролик снят одним общим планом от двери','Butun rolik eshikdan bitta umumiy planda olingan','The whole clip is one wide shot from the doorway'],
good:['Кухня целиком, руки с ножом, капля масла крупно','Butun oshxona, pichoq ushlagan qo‘llar, yaqindan yog‘ tomchisi','The whole kitchen, hands with a knife, a drop of oil up close'],
s:[`Выберите простое действие, например заварить чай.
Снимите его целиком с двух метров.
Повторите и снимите только руки.
Повторите ещё раз и снимите одну деталь.`,
`Oddiy harakatni tanlang, masalan, choy damlash.
Uni ikki metrdan to‘liq suratga oling.
Takrorlab, faqat qo‘llarni oling.
Yana takrorlab, bitta detalni oling.`,
`Choose a simple action, such as making tea.
Film all of it from two metres away.
Repeat it and film only the hands.
Repeat once more and film a single detail.`],
p:{q:['Соберите историю от общего к крупному.','Hikoyani umumiydan yaqinga qarab tuzing.','Build the story from wide to close.'],order:[['Кухня целиком, человек входит','Butun oshxona, odam kiradi','The whole kitchen, someone walks in'],['Руки режут морковь','Qo‘llar sabzi to‘g‘rayapti','Hands cutting carrots'],['Крупно: морковь падает в масло','Yaqindan: sabzi yog‘ga tushadi','Close-up: carrots drop into the oil']]}},

{id:'p-steady',n:['Ровная картинка','Tekis tasvir','A steady picture'],
t:[`Дрожащий кадр устаёт смотреть глаз. Самое надёжное решение это штатив, но на первых порах подойдёт стопка книг или кружка, к которой прислонён телефон.

Если снимаете с рук, держите телефон двумя руками, прижмите локти к телу и задержите дыхание на несколько секунд. При ходьбе ступайте мягко, чуть согнув колени.

Двигайте камеру, только если это что-то показывает: ведёт за руками, открывает комнату. Одно движение на кадр, медленно и в одну сторону. Метания влево и вправо смотреть тяжело.`,
`Titroq kadrdan ko‘z charchaydi. Eng ishonchlisi shtativ, lekin boshida kitoblar ustuni yoki telefon suyab qo‘yilgan krujka ham bo‘ladi.

Qo‘lda olsangiz, telefonni ikki qo‘llab ushlang, tirsaklarni tanaga qising va bir necha soniya nafasni ushlab turing. Yurganda tizzani biroz bukib, yumshoq qadam tashlang.

Kamerani faqat biror narsani ko‘rsatish uchun harakatlantiring: qo‘llar ortidan yuradi, xonani ochadi. Bitta kadrda bitta harakat, sekin va bir tomonga. Chapga-o‘ngga tashlanishni ko‘rish og‘ir.`,
`A shaky shot tires the eye. A tripod is the safest answer, but to begin with a stack of books will do, or a mug with the phone leaning on it.

If you film by hand, hold the phone with both hands, press your elbows to your body and hold your breath for a few seconds. When walking, step softly with your knees slightly bent.

Move the camera only when the movement shows something: it follows the hands or reveals a room. One movement per shot, slowly and in one direction. Swinging left and right is hard to watch.`],
bad:['Одной рукой мешаю, другой снимаю','Bir qo‘lda aralashtiraman, bir qo‘lda suratga olaman','Stirring with one hand, filming with the other'],
good:['Телефон прислонён к банке, обе руки свободны','Telefon bankaga suyalgan, ikkala qo‘l bo‘sh','Phone propped against a jar, both hands free'],
s:[`Найдите дома опору нужной высоты.
Поставьте телефон и проверьте, что он не скользит.
Запустите запись с таймером, чтобы не толкнуть камеру.
Если нужно движение, отрепетируйте его без записи.`,
`Uydan kerakli balandlikdagi tayanch toping.
Telefonni qo‘yib, sirpanmasligini tekshiring.
Kamerani turtib yubormaslik uchun taymer bilan yozing.
Harakat kerak bo‘lsa, avval yozmasdan mashq qiling.`,
`Find something at home at the right height.
Set the phone up and check it doesn’t slip.
Start with the timer so you don’t knock the camera.
If you need a movement, rehearse it without recording.`],
p:{q:['Штатива нет, а нужно показать, как вы лепите манты. Что сделать?','Shtativ yo‘q, manti tugishni ko‘rsatish kerak. Nima qilasiz?','You have no tripod but want to show how you fold manti. What do you do?'],pick:[['Держать телефон в зубах','Telefonni tishda ushlash','Hold the phone in my teeth'],['Прислонить телефон к банке на столе','Telefonni stoldagi bankaga suyab qo‘yish','Lean the phone against a jar on the table'],['Лепить одной рукой','Bir qo‘lda tugish','Fold with one hand']],k:1,e:['Верно: кадр стоит ровно, а руки свободны.','To‘g‘ri: kadr tekis turadi, qo‘llar esa bo‘sh.','Right: the shot stays still and your hands are free.']}},

{id:'phone2',n:['Чистый звук','Toza ovoz','Clean sound'],
t:[`Среднюю картинку простят, а неразборчивый голос пролистнут. Микрофон телефона хорошо слышит рядом, поэтому держите его не дальше вытянутой руки.

Выбирайте комнату, где много ткани: шторы, ковёр, диван. Они гасят эхо. На кухне и в ванной голос гудит. Выключите вентилятор и отойдите от холодильника: вы его уже не замечаете, а микрофон слышит.

На улице главный враг это ветер. Встаньте спиной к нему или запишите голос дома, а уличный шум оставьте тихим фоном. Если роликов будет много, первой покупкой пусть станет простой микрофон-петличка, а не новый телефон.`,
`O‘rtacha tasvirni kechirishadi, tushunarsiz ovozni o‘tkazib yuborishadi. Telefon mikrofoni yaqindan yaxshi eshitadi, shuning uchun uni qo‘l uzunligidan uzoqqa qo‘ymang.

Matosi ko‘p xonani tanlang: parda, gilam, divan. Ular aks-sadoni yutadi. Oshxona va hammomda ovoz jaranglaydi. Ventilyatorni o‘chiring, muzlatgichdan uzoqlashing: siz uni sezmaysiz, mikrofon esa eshitadi.

Ko‘chada asosiy dushman shamol. Unga orqa o‘girib turing yoki ovozni uyda yozing, ko‘cha shovqinini past fon qilib qoldiring. Roliklar ko‘p bo‘lsa, birinchi xaridingiz yangi telefon emas, oddiy yoqa mikrofoni bo‘lsin.`,
`People forgive an average picture but scroll past a voice they can’t make out. A phone’s microphone hears well up close, so keep it within arm’s reach.

Choose a room with plenty of fabric: curtains, a rug, a sofa. They soak up echo. Voices boom in kitchens and bathrooms. Turn off the fan and move away from the fridge. You no longer notice it, but the microphone does.

Outdoors the main enemy is wind. Stand with your back to it, or record the voice at home and keep the street noise quietly underneath. If you plan many clips, make a simple clip-on microphone your first purchase, not a new phone.`],
bad:['Говорю с трёх метров на кухне с вытяжкой','Havo tortgich ishlayotgan oshxonada uch metrdan gapiraman','Talking from three metres away with the cooker hood on'],
good:['Телефон на расстоянии руки, в комнате ковёр и шторы','Telefon qo‘l uzunligida, xonada gilam va pardalar bor','Phone at arm’s length in a room with a rug and curtains'],
s:[`Постойте минуту в тишине и найдите, что шумит.
Выключите всё, что можно.
Запишите 10 секунд и послушайте в наушниках.
Если слышно эхо, перейдите в комнату с мягкой мебелью.`,
`Bir daqiqa jim turib, nima shovqin qilayotganini toping.
O‘chirsa bo‘ladigan hammasini o‘chiring.
10 soniya yozib, quloqchinda eshiting.
Aks-sado bo‘lsa, yumshoq mebelli xonaga o‘ting.`,
`Stand in silence for a minute and find what is humming.
Switch off everything you can.
Record 10 seconds and listen on headphones.
If you hear echo, move to a room with soft furniture.`],
p:{q:['Вы сняли ролик на шумном базаре, голоса не слышно. Что сделать?','Shovqinli bozorda rolik oldingiz, ovoz eshitilmayapti. Nima qilasiz?','You filmed at a noisy market and your voice is lost. What now?'],pick:[['Сделать громче весь звук','Butun ovozni balandlatish','Turn all the sound up'],['Поставить громкую музыку','Baland musiqa qo‘yish','Add loud music'],['Записать голос дома и наложить','Ovozni uyda yozib, ustiga qo‘yish','Record the voice at home and add it']],k:2,e:['Верно. Шум базара оставьте тихим фоном, с ним ролик живее.','To‘g‘ri. Bozor shovqinini past fon qilib qoldiring, rolik jonliroq chiqadi.','Right. Keep the market noise quietly underneath, it makes the clip feel alive.']}},

{id:'p-fear',n:['Не бояться камеры','Kameradan qo‘rqmaslik','Getting used to the camera'],
t:[`Собственный голос на записи кажется чужим почти всем. Это привычка, а не недостаток: через десяток роликов вы перестанете его замечать.

Не учите текст наизусть. Человек, который вспоминает слова, смотрит в никуда. Запишите три опорных слова и рассказывайте, как другу. Смотрите в объектив, а не на своё изображение: иначе взгляд уходит в сторону.

Сбились? Не выключайте запись. Помолчите секунду и повторите фразу, ошибку вырежете на монтаже. А если показывать лицо совсем не хочется, снимайте руки и говорите за кадром: это тоже полноценный блог.`,
`Yozuvdagi o‘z ovozi deyarli hammaga begona tuyuladi. Bu kamchilik emas, odat masalasi: o‘nta rolikdan keyin sezmay qolasiz.

Matnni yodlamang. So‘z eslayotgan odam bo‘shliqqa qaraydi. Uchta tayanch so‘z yozib oling va do‘stingizga aytgandek gapiring. O‘z tasviringizga emas, obyektivga qarang: aks holda nigoh chetga ketadi.

Adashdingizmi? Yozishni to‘xtatmang. Bir soniya jim turib, gapni takrorlang, xatoni montajda kesib tashlaysiz. Yuzingizni umuman ko‘rsatgingiz kelmasa, qo‘llarni oling va kadr ortidan gapiring: bu ham to‘laqonli blog.`,
`Almost everyone thinks their recorded voice sounds strange. It’s a matter of habit, not a flaw. After ten clips or so you will stop noticing.

Don’t learn a text by heart. Someone searching for words stares into space. Write down three key words and talk as you would to a friend. Look into the lens, not at your own picture, or your gaze drifts off.

Lost your place? Don’t stop recording. Pause for a second and say the line again; you will cut the mistake in the edit. And if you really don’t want to show your face, film your hands and speak off camera. That is a proper blog too.`],
bad:['Читаю текст с листа и не поднимаю глаз','Matnni qog‘ozdan o‘qiyman, ko‘zimni ko‘tarmayman','Reading from a sheet without looking up'],
good:['Три слова на стикере у объектива, рассказываю своими словами','Obyektiv yonidagi stikerda uchta so‘z, o‘z so‘zim bilan aytaman','Three words on a sticky note by the lens, told in my own way'],
s:[`Запишите минуту о том, как прошёл день, и никому не показывайте.
Посмотрите один раз без звука, потом со звуком.
Отметьте одну вещь, которая получилась.
Повторите завтра с другой темой.`,
`Kuningiz qanday o‘tgani haqida bir daqiqa yozing va hech kimga ko‘rsatmang.
Bir marta ovozsiz, keyin ovoz bilan ko‘ring.
Yaxshi chiqqan bitta narsani belgilang.
Ertaga boshqa mavzuda takrorlang.`,
`Record a minute about your day and show it to nobody.
Watch it once without sound, then with sound.
Note one thing that went well.
Do it again tomorrow on another topic.`],
p:{q:['Напишите три опорных слова или коротких фразы для ролика, каждую с новой строки.','Rolik uchun uchta tayanch so‘z yoki qisqa ibora yozing, har birini yangi qatordan.','Write three key words or short phrases for a clip, each on its own line.'],write:[R.l(3),R.maxw(4)]}},

{id:'phone3',n:['Раскадровка и съёмочный день','Raskadrovka va suratga olish kuni','Storyboard and filming day'],
t:[`Раскадровка это список кадров до съёмки. С ней вы снимаете за полчаса, а не за вечер, и не забываете главный кадр.

Пишите просто: что в кадре и как близко. Рисовать не нужно. На ролик в 20 секунд обычно хватает пяти–восьми кадров.

Снимайте не по порядку, а по месту: сначала всё у плиты, потом всё у стола. Кадр с готовым результатом снимите сразу, как только он готов: плов остынет, торт съедят, а ролик без него не собрать.`,
`Raskadrovka bu suratga olishdan oldingi kadrlar ro‘yxati. U bilan butun oqshom emas, yarim soatda ulgurasiz va asosiy kadrni unutmaysiz.

Oddiy yozing: kadrda nima bor va qanchalik yaqin. Chizish shart emas. 20 soniyalik rolikka odatda besh–sakkizta kadr yetadi.

Tartib bilan emas, joyga qarab oling: avval plita yonidagi hammasi, keyin stol yonidagi hammasi. Tayyor natijani tayyor bo‘lishi bilan oling: osh soviydi, tortni yeb qo‘yishadi, usiz esa rolik yig‘ilmaydi.`,
`A storyboard is a list of shots written before you film. With one, filming takes half an hour instead of an evening and you don’t forget the main shot.

Keep it simple: what is in the shot and how close it is. No drawing needed. Five to eight shots are usually enough for a 20-second clip.

Film by place, not in story order: first everything at the stove, then everything at the table. Film the finished result as soon as it is ready. The plov will go cold, someone will eat the cake, and there is no clip without it.`],
bad:['Сниму побольше, потом разберусь','Ko‘proq olaman, keyin bir gap bo‘lar','I’ll film a lot and sort it out later'],
good:['Шесть кадров списком, рядом галочки «снято»','Oltita kadr ro‘yxat bo‘lib, yonida «olindi» belgisi','Six shots in a list with a tick for each one done'],
s:[`Запишите кадры списком в заметках.
Отметьте, где нужен крупный план.
Сгруппируйте кадры по месту съёмки.
Ставьте галочку после каждого и проверьте список до уборки.`,
`Kadrlarni qaydlarga ro‘yxat qilib yozing.
Qayerda yaqin plan kerakligini belgilang.
Kadrlarni suratga olish joyi bo‘yicha guruhlang.
Har biridan keyin belgi qo‘ying va yig‘ishtirishdan oldin tekshiring.`,
`List the shots in your notes.
Mark where you need a close-up.
Group the shots by place.
Tick each one off and check the list before you tidy up.`],
p:{q:['Опишите четыре кадра своего ролика, каждый с новой строки. Хотя бы один крупный план.','Rolikingizning to‘rtta kadrini yozing, har birini yangi qatordan. Kamida bittasi yaqin plan.','Describe four shots of your clip, one per line. Include at least one close-up.'],write:[R.l(4),R.lw,R.close]}}]},

{id:'edit',n:['Монтаж роликов','Rolik montaji','Editing your clips'],l:[
{id:'e-app',n:['Телефон или компьютер','Telefonmi yoki kompyuter','Phone or computer'],
t:[`Для коротких роликов хватает телефона: снял, собрал и выложил, не вставая с дивана. Компьютер нужен, когда ролик длиннее пары минут, кадров много или хочется точнее работать со звуком и цветом.

На телефоне новичку подойдут CapCut или Edits от Instagram. На компьютере есть CapCut для Windows и Mac, а для серьёзной работы DaVinci Resolve: у него сильная бесплатная версия, но нужен мощный компьютер.

Осторожно с платными элементами. В CapCut шаблон или эффект со значком Pro можно поставить бесплатно, а при сохранении программа попросит подписку или оставит водяной знак. Условия меняются, поэтому сначала сохраните короткую пробу.`,
`Qisqa roliklar uchun telefon yetadi: oldingiz, yig‘dingiz va divandan turmay joyladingiz. Rolik bir-ikki daqiqadan uzun, kadr ko‘p bo‘lsa yoki ovoz va rang bilan aniqroq ishlamoqchi bo‘lsangiz, kompyuter kerak.

Telefonda yangi boshlovchiga CapCut yoki Instagramning Edits ilovasi mos keladi. Kompyuterda Windows va Mac uchun CapCut bor, jiddiy ish uchun esa DaVinci Resolve: bepul versiyasi kuchli, lekin kuchli kompyuter talab qiladi.

Pullik elementlardan ehtiyot bo‘ling. CapCutda Pro belgili shablon yoki effektni bepul qo‘yish mumkin, saqlashda esa dastur obuna so‘raydi yoki suv belgisi qoldiradi. Shartlar o‘zgarib turadi, shuning uchun avval qisqa sinov saqlab ko‘ring.`,
`A phone is enough for short clips: film, edit and post without leaving the sofa. You need a computer when a clip runs over a couple of minutes, has many shots, or needs finer work on sound and colour.

On a phone, CapCut or Instagram’s Edits suit a beginner. On a computer there is CapCut for Windows and Mac, and for serious work DaVinci Resolve, which has a strong free version but needs a powerful machine.

Watch out for paid items. In CapCut you can add a template or effect marked Pro for free, but when you save, the app asks for a subscription or leaves a watermark. Terms change, so save a short test first.`],
bad:['Скачал пять программ и ни в одной не собрал ролик','Beshta dastur yuklab, birortasida ham rolik yig‘madi','Downloaded five apps and finished nothing in any of them'],
good:['Выбрал одну и собрал в ней три ролика подряд','Bittasini tanlab, unda ketma-ket uchta rolik yig‘di','Picked one and made three clips in it'],
s:[`Установите одну программу на телефон.
Соберите в ней ролик из трёх кадров.
Сохраните и проверьте, нет ли водяного знака.
Пользуйтесь только ей хотя бы две недели.`,
`Telefonga bitta dastur o‘rnating.
Unda uch kadrdan rolik yig‘ing.
Saqlab, suv belgisi yo‘qligini tekshiring.
Kamida ikki hafta faqat undan foydalaning.`,
`Install one app on your phone.
Make a clip from three shots in it.
Save it and check for a watermark.
Use only that app for at least two weeks.`],
p:{q:['Вы только начали и делаете ролики по 20 секунд. С чего начать монтаж?','Endi boshladingiz, 20 soniyalik roliklar qilyapsiz. Montajni nimadan boshlaysiz?','You are just starting and make 20-second clips. Where do you begin editing?'],pick:[['Купить мощный компьютер','Kuchli kompyuter sotib olish','Buy a powerful computer'],['Освоить одну программу на телефоне','Telefonda bitta dasturni o‘rganish','Learn one app on the phone'],['Сразу оплатить подписку на год','Darrov yillik obunani to‘lash','Pay for a year’s subscription straight away']],k:1,e:['Верно. Компьютер и подписка пригодятся позже, если упрётесь в пределы телефона.','To‘g‘ri. Kompyuter va obuna keyinroq, telefon yetmay qolganda kerak bo‘ladi.','Right. A computer and a subscription can wait until the phone holds you back.']}},

{id:'e-order',n:['Отбираем и собираем','Saralaymiz va yig‘amiz','Choosing and assembling'],
t:[`Монтаж начинается не с эффектов, а с отбора. Просмотрите всё снятое и отметьте только удачное: резкое, светлое, без лишних слов. Обычно в ролик идёт меньшая часть, и это нормально.

Сначала соберите черновик: поставьте кадры по порядку истории и ничего не украшайте. Посмотрите целиком. Если без музыки и надписей понятно, о чём ролик, основа готова.

Самый сильный кадр попробуйте поставить первым, даже если снят он в конце. Готовый торт в начале заставит досмотреть, как его делали.`,
`Montaj effektlardan emas, saralashdan boshlanadi. Olingan hamma narsani ko‘rib chiqing va faqat yaxshisini belgilang: aniq, yorug‘, ortiqcha gapsiz. Odatda rolikka kichik qismi kiradi, bu normal.

Avval qoralama yig‘ing: kadrlarni hikoya tartibida qo‘ying va hech narsani bezamang. Boshidan oxirigacha ko‘ring. Musiqa va yozuvsiz ham rolik nima haqida ekani tushunarli bo‘lsa, asos tayyor.

Eng kuchli kadrni oxirida olingan bo‘lsa ham, birinchi qo‘yib ko‘ring. Boshida ko‘ringan tayyor tort qanday tayyorlanganini oxirigacha ko‘rishga undaydi.`,
`Editing starts with choosing, not with effects. Go through everything you filmed and mark only what works: sharp, bright, no stray words. Usually the smaller part makes it into the clip, and that is normal.

Build a rough cut first. Put the shots in story order and don’t decorate anything. Watch it through. If it makes sense without music or text, the base is ready.

Try putting your strongest shot first, even if you filmed it last. A finished cake at the start makes people stay to see how it was made.`],
bad:['Начал с переходов и шрифтов, кадры ещё не выбраны','O‘tishlar va shriftlardan boshladi, kadrlar hali tanlanmagan','Started with transitions and fonts before choosing the shots'],
good:['Сначала голый черновик, украшения в самом конце','Avval oddiy qoralama, bezaklar eng oxirida','A bare rough cut first, decoration at the very end'],
s:[`Отметьте удачные кадры сердечком в галерее.
Добавьте в программу только их.
Расставьте по порядку истории.
Посмотрите черновик без звука.`,
`Yaxshi kadrlarni galereyada yurakcha bilan belgilang.
Dasturga faqat o‘shalarni qo‘shing.
Hikoya tartibida joylang.
Qoralamani ovozsiz ko‘ring.`,
`Mark the good shots as favourites in your gallery.
Add only those to the app.
Put them in story order.
Watch the rough cut without sound.`],
p:{q:['В каком порядке идёт монтаж?','Montaj qanday tartibda boradi?','What order does editing go in?'],order:[['Отобрать удачные кадры','Yaxshi kadrlarni saralash','Choose the good shots'],['Собрать черновик по порядку','Qoralamani tartib bilan yig‘ish','Put together a rough cut'],['Вырезать паузы и повторы','Pauza va takrorlarni kesish','Cut pauses and repeats'],['Добавить субтитры и музыку','Subtitr va musiqa qo‘shish','Add subtitles and music'],['Проверить и сохранить','Tekshirib, saqlash','Check and save']]}},

{id:'e-cut',n:['Режем лишнее','Ortiqchasini kesamiz','Cutting what you don’t need'],
t:[`Главный приём монтажа это ножницы. Режьте всё, без чего ролик понятен: вдохи, «эээ», поиск ложки, вторую попытку той же фразы.

Обрезайте кадр на движении. Рука тянется к крышке, и сразу следующий кадр, где крышка уже поднята. Глаз не заметит склейки, и ролик пойдёт бодрее.

Но не режьте всё подряд. Одна короткая пауза перед результатом работает лучше любого эффекта: зритель успевает захотеть его увидеть.`,
`Montajning asosiy usuli qaychi. Rolik usiz ham tushunarli bo‘lgan hammasini kesing: nafas, «eee», qoshiq qidirish, o‘sha gapning ikkinchi urinishi.

Kadrni harakat paytida kesing. Qo‘l qopqoqqa cho‘ziladi va darrov keyingi kadr, unda qopqoq ko‘tarilgan. Ko‘z ulanishni sezmaydi, rolik tetikroq ketadi.

Lekin hammasini kesavermang. Natija oldidan bitta qisqa pauza har qanday effektdan yaxshi ishlaydi: tomoshabin uni ko‘rishni xohlab ulguradi.`,
`The main tool in editing is the scissors. Cut everything the clip makes sense without: breaths, “um”, looking for a spoon, the second go at the same sentence.

Cut on movement. A hand reaches for the lid, and the next shot shows the lid already lifted. The eye doesn’t notice the join and the clip feels livelier.

But don’t cut everything. One short pause before the result works better than any effect, because the viewer has time to want it.`],
bad:['Десять секунд ищу соль в шкафу','O‘n soniya shkafdan tuz qidiraman','Ten seconds of looking for the salt'],
good:['Рука тянется к шкафу, и соль уже сыплется','Qo‘l shkafga cho‘ziladi, tuz esa sepilyapti','A hand reaches for the cupboard and the salt is already falling'],
s:[`Пройдите черновик и вырежьте паузы.
Из повторов оставьте лучший.
Сократите каждый кадр на полсекунды с обоих концов.
Посмотрите снова и верните то, без чего непонятно.`,
`Qoralamani ko‘rib, pauzalarni kesing.
Takrorlardan eng yaxshisini qoldiring.
Har kadrni ikki chetidan yarim soniyaga qisqartiring.
Yana ko‘ring va usiz tushunarsiz bo‘lganini qaytaring.`,
`Go through the rough cut and remove the pauses.
Keep the best of any repeats.
Trim half a second from both ends of every shot.
Watch again and put back anything the clip needs.`],
p:{q:['Черновик длится 42 секунды. Вы вырезали паузы на 9 секунд и повтор на 8 секунд. Сколько осталось?','Qoralama 42 soniya. 9 soniyalik pauzalar va 8 soniyalik takrorni kesdingiz. Qancha qoldi?','The rough cut is 42 seconds. You removed 9 seconds of pauses and an 8-second repeat. How long is it now?'],lab:['Ответ в секундах','Javob, soniyada','Answer in seconds'],num:25,e:['Верно: 42 − 9 − 8 = 25. Ролик стал короче почти наполовину и ничего не потерял.','To‘g‘ri: 42 − 9 − 8 = 25. Rolik deyarli yarmiga qisqardi va hech narsa yo‘qotmadi.','Right: 42 − 9 − 8 = 25. The clip is nearly half as long and has lost nothing.'],h:['Вычтите из 42 и паузы, и повтор.','42 dan pauzalarni ham, takrorni ham ayiring.','Take both the pauses and the repeat away from 42.']}},

{id:'e-sub',n:['Субтитры и надписи','Subtitr va yozuvlar','Subtitles and text'],
t:[`Многие смотрят ролики без звука: в автобусе, на работе, рядом со спящим ребёнком. Субтитры дают им понять вас, а остальным помогают не отвлекаться.

Программы умеют делать субтитры сами, но ошибаются, особенно в узбекской речи и именах. Перечитайте каждое слово. Одна строка это до пяти слов, иначе её не успеть прочитать.

Берите один простой жирный шрифт и белые буквы на тёмной подложке. Держите текст ближе к середине: внизу и справа его закроют подпись и кнопки приложения.`,
`Ko‘pchilik roliklarni ovozsiz ko‘radi: avtobusda, ishda, uxlayotgan bola yonida. Subtitr ularga sizni tushunishga, qolganlarga esa chalg‘imaslikka yordam beradi.

Dasturlar subtitrni o‘zi yasay oladi, lekin xato qiladi, ayniqsa o‘zbekcha nutq va ismlarda. Har bir so‘zni o‘qib chiqing. Bir qatorda beshtagacha so‘z bo‘lsin, aks holda o‘qib ulgurilmaydi.

Bitta oddiy qalin shrift va to‘q fonda oq harflarni oling. Matnni o‘rtaga yaqin tuting: past va o‘ng tomonni ilova matni va tugmalari yopib qo‘yadi.`,
`Many people watch without sound: on the bus, at work, next to a sleeping child. Subtitles let them follow you and help everyone else stay focused.

Apps can make subtitles for you, but they get things wrong, especially Uzbek speech and names. Reread every word. Keep a line to five words, or people won’t have time to read it.

Use one simple bold font with white letters on a dark backing. Keep text towards the middle: the app’s own caption and buttons cover the bottom and the right-hand side.`],
bad:['Длинное предложение мелким курсивом внизу экрана','Ekran pastida mayda qiya harflar bilan uzun gap','A long sentence in small italics at the bottom'],
good:['Три–пять крупных слов, белые на тёмном','Uch–beshta yirik so‘z, to‘q fonda oq','Three to five large words, white on dark'],
s:[`Включите автоматические субтитры, если они есть.
Исправьте ошибки и имена.
Разбейте длинные строки.
Посмотрите ролик без звука от начала до конца.`,
`Avtomatik subtitr bo‘lsa, yoqing.
Xatolar va ismlarni to‘g‘rilang.
Uzun qatorlarni bo‘ling.
Rolikni boshidan oxirigacha ovozsiz ko‘ring.`,
`Turn on automatic subtitles if you have them.
Correct the mistakes and names.
Split long lines.
Watch the clip through without sound.`],
p:{q:['Разбейте фразу на строки субтитров, до пяти слов в каждой: «Сегодня покажу, как отмыть сковороду без химии за пять минут».','Gapni subtitr qatorlariga bo‘ling, har birida beshtagacha so‘z: «Bugun tovani kimyosiz besh daqiqada qanday tozalashni ko‘rsataman».','Split this into subtitle lines of up to five words: “Today I’ll show you how to clean a frying pan without chemicals in five minutes”.'],write:[R.l(2),R.maxw(5),R.w(8,20)]}},

{id:'e-music',n:['Музыка и голос','Musiqa va ovoz','Music and voice'],
t:[`Музыка задаёт настроение, но голос важнее. Пока вы говорите, музыка должна быть еле слышна. Проверьте на динамике телефона: если приходится прислушиваться к словам, убавьте ещё.

Меняйте кадры в такт. Найдите в мелодии сильный удар и поставьте на него главный кадр, ролик сразу станет собраннее.

Чужая музыка кому-то принадлежит. Безопаснее брать треки из библиотеки самого приложения, где выкладываете ролик. Для рекламы товара нужна музыка, разрешённая для коммерции, иначе у ролика могут отключить звук.`,
`Musiqa kayfiyat beradi, lekin ovoz muhimroq. Siz gapirayotganda musiqa zo‘rg‘a eshitilsin. Telefon dinamigida tekshiring: so‘zlarga quloq solish kerak bo‘lsa, yana pasaytiring.

Kadrlarni ritmga mos almashtiring. Kuydagi kuchli zarbni topib, asosiy kadrni unga qo‘ying, rolik darrov yig‘iqroq bo‘ladi.

Begona musiqaning egasi bor. Rolik joylaydigan ilovaning o‘z kutubxonasidan trek olish xavfsizroq. Mahsulot reklamasi uchun tijoratga ruxsat berilgan musiqa kerak, aks holda rolik ovozi o‘chirilishi mumkin.`,
`Music sets the mood, but the voice matters more. While you are talking, the music should be barely audible. Check on the phone’s own speaker: if you have to strain to hear the words, turn it down further.

Change shots on the beat. Find a strong beat in the tune and put your main shot on it, and the clip will feel tighter at once.

Other people’s music belongs to someone. It is safer to use tracks from the library of the app you post in. To advertise a product you need music cleared for commercial use, or the clip may be muted.`],
bad:['Модный трек на полную, слов не разобрать','Mashhur trek to‘liq balandlikda, so‘zlar tushunarsiz','A trending track at full volume, words lost'],
good:['Голос чёткий, музыка тихо и громче только в конце','Ovoz aniq, musiqa past, faqat oxirida balandroq','Clear voice, quiet music that rises only at the end'],
s:[`Сначала настройте громкость голоса.
Добавьте музыку и убавьте, пока слова не станут чёткими.
Поставьте главный кадр на сильный удар.
Послушайте на динамике и в наушниках.`,
`Avval ovoz balandligini sozlang.
Musiqa qo‘shing va so‘zlar aniq bo‘lguncha pasaytiring.
Asosiy kadrni kuchli zarbga qo‘ying.
Dinamikda va quloqchinda eshiting.`,
`Set the level of the voice first.
Add music and lower it until the words are clear.
Put the main shot on a strong beat.
Listen on the speaker and on headphones.`],
p:{q:['Вы рекламируете свои торты. Какую музыку взять?','O‘z tortlaringizni reklama qilyapsiz. Qanday musiqa olasiz?','You are advertising your cakes. Which music do you use?'],pick:[['Разрешённую для коммерческих роликов','Tijorat roliklari uchun ruxsat berilganini','Music cleared for commercial clips'],['Любую популярную песню','Istalgan mashhur qo‘shiqni','Any popular song'],['Песню из чужого ролика','Boshqa birovning rolikidagi qo‘shiqni','The song from someone else’s clip']],k:0,e:['Верно: такой ролик не останется без звука из-за жалобы правообладателя.','To‘g‘ri: huquq egasi shikoyati tufayli rolik ovozsiz qolmaydi.','Right: the clip won’t lose its sound over a rights complaint.']}},

{id:'e-color',n:['Цвет и переходы','Rang va o‘tishlar','Colour and transitions'],
t:[`Кадры, снятые в разное время, отличаются по цвету: утром синее, вечером желтее. Задача простая: чтобы в ролике они выглядели как один день.

Начните с яркости, потом поправьте теплоту и только затем контраст. Двигайте ползунки понемногу. Проверка: кожа должна остаться кожей, а рис белым.

Переходы с вращением и вспышками отвлекают и быстро устаревают. В большинстве случаев лучший переход это обычная склейка. Один эффект на ролик, и только если он что-то показывает, например прошедшее время.`,
`Turli vaqtda olingan kadrlar rangi farq qiladi: ertalab ko‘kroq, kechqurun sariqroq. Vazifa oddiy: rolikda ular bir kunda olingandek ko‘rinsin.

Yorqinlikdan boshlang, keyin iliqlikni, faqat shundan so‘ng kontrastni to‘g‘rilang. Surgichlarni oz-ozdan suring. Tekshiruv: teri teridek, guruch oq bo‘lib qolishi kerak.

Aylanadigan va chaqnaydigan o‘tishlar chalg‘itadi va tez eskiradi. Ko‘p hollarda eng yaxshi o‘tish oddiy ulanish. Bitta rolikka bitta effekt, u ham biror narsani, masalan vaqt o‘tganini ko‘rsatsa.`,
`Shots filmed at different times differ in colour: bluer in the morning, yellower in the evening. The aim is simple: in the clip they should look like one day.

Start with brightness, then adjust warmth, and only then contrast. Move the sliders a little at a time. The test: skin should still look like skin, and rice should be white.

Spinning and flashing transitions distract and date quickly. Most of the time the best transition is a plain cut. Use one effect per clip, and only if it shows something, such as time passing.`],
bad:['Фильтр на максимум, лицо оранжевое','Filtr maksimumda, yuz to‘q sariq','Filter at full strength, orange face'],
good:['Чуть светлее, чуть теплее, кожа живая','Biroz yorug‘roq, biroz iliqroq, teri tabiiy','A touch brighter, a touch warmer, natural skin'],
s:[`Найдите лучший по цвету кадр, он будет образцом.
Подгоните остальные под него.
Замените лишние переходы обычной склейкой.
Проверьте ролик на другом телефоне.`,
`Rangi eng yaxshi kadrni toping, u namuna bo‘ladi.
Qolganlarini unga moslang.
Ortiqcha o‘tishlarni oddiy ulanishga almashtiring.
Rolikni boshqa telefonda tekshiring.`,
`Find the shot with the best colour and use it as your model.
Match the others to it.
Replace needless transitions with a plain cut.
Check the clip on another phone.`],
p:{q:['Какой переход лучше между «режу морковь» и «морковь в казане»?','«Sabzi to‘g‘rayapman» va «sabzi qozonda» orasida qaysi o‘tish yaxshi?','Which transition fits between “cutting carrots” and “carrots in the pot”?'],pick:[['Вращение со вспышкой','Chaqnab aylanish','A spin with a flash'],['Разлетающиеся сердечки','Uchib ketayotgan yurakchalar','Flying hearts'],['Обычная склейка','Oddiy ulanish','A plain cut']],k:2,e:['Верно: действие продолжается, и зритель следит за едой, а не за эффектом.','To‘g‘ri: harakat davom etadi, tomoshabin effektni emas, taomni kuzatadi.','Right: the action carries on and the viewer follows the food, not the effect.']}},

{id:'e-pc',n:['Монтаж на телефоне или компьютере','Telefonda yoki kompyuterda montaj','Editing on a phone or a computer'],
t:[`Выбирайте то, что у вас есть. Весь этот курс можно пройти с одним телефоном, даже недорогим. Компьютер удобнее для длинных роликов, но хорошим ролик делает не он.

На телефоне поставьте палец на дорожку и двигайте её: так вы находите нужное место. Коснитесь кадра, нажмите «Разделить» и удалите лишний кусок. Чтобы резать точнее, раздвиньте дорожку двумя пальцами. Если телефон слабый и тормозит, закройте другие программы, освободите память и собирайте ролик короткими частями.

На компьютере дорожка такая же, только шире. Пробел запускает просмотр, Ctrl+Z отменяет ошибку, Ctrl+S сохраняет проект, на Mac вместо Ctrl клавиша Cmd.

И там, и там не удаляйте исходные видео, пока ролик не готов: программа может потерять кадры.`,
`Qo‘lingizda bor narsani tanlang. Bu kursning hammasini bitta telefon bilan, hatto arzoni bilan ham o‘tsa bo‘ladi. Uzun roliklar uchun kompyuter qulayroq, lekin rolikni yaxshi qiladigan narsa u emas.

Telefonda barmog‘ingizni yo‘lakchaga qo‘yib suring: kerakli joyni shunday topasiz. Kadrga tegib, «Bo‘lish»ni bosing va ortiqcha qismini o‘chiring. Aniqroq kesish uchun yo‘lakchani ikki barmoq bilan kattalashtiring. Telefon kuchsiz bo‘lib, qotib qolsa, boshqa dasturlarni yoping, xotirani bo‘shating va rolikni qisqa qismlarga bo‘lib yig‘ing.

Kompyuterda yo‘lakcha xuddi shunday, faqat kengroq. Probel ko‘rishni boshlaydi, Ctrl+Z xatoni bekor qiladi, Ctrl+S loyihani saqlaydi, Macda Ctrl o‘rniga Cmd.

Ikkalasida ham rolik tayyor bo‘lmaguncha asl videolarni o‘chirmang: dastur kadrlarni yo‘qotishi mumkin.`,
`Use whatever you have. You can take this whole course with just a phone, even an inexpensive one. A computer is handier for long clips, but it isn’t what makes a clip good.

On a phone, put your finger on the timeline and drag it to find the right spot. Tap the shot, press “Split” and delete the part you don’t need. For finer cuts, spread the timeline with two fingers. If your phone is slow, close other apps, free up some storage and build the clip in short parts.

On a computer the timeline is the same, only wider. Space plays the clip, Ctrl+Z undoes a mistake and Ctrl+S saves the project. On a Mac use Cmd instead of Ctrl.

Either way, don’t delete the original videos until the clip is finished, or the app may lose the shots.`],
bad:['Компьютера нет, поэтому монтаж пока отложу','Kompyuterim yo‘q, montajni keyinga qoldiraman','I have no computer, so editing can wait'],
good:['Собираю ролик на телефоне по дороге домой','Rolikni uyga ketayotib telefonda yig‘aman','I put the clip together on my phone on the way home'],
s:[`Соберите кадры ролика в один альбом на телефоне или в папку на компьютере.
Создайте вертикальный проект 9:16.
Разделите кадры и удалите лишнее.
Посмотрите ролик целиком и сохраните.`,
`Rolik kadrlarini telefonda bitta albomga yoki kompyuterda papkaga yig‘ing.
9:16 vertikal loyiha yarating.
Kadrlarni bo‘lib, ortiqchasini o‘chiring.
Rolikni to‘liq ko‘ring va saqlang.`,
`Put the shots in one album on your phone or one folder on your computer.
Create a vertical 9:16 project.
Split the shots and delete what you don’t need.
Watch the whole clip and save it.`],
p:{q:['Расставьте шаги по порядку. На телефоне и на компьютере они одинаковые.','Qadamlarni tartib bilan joylang. Telefonda ham, kompyuterda ham ular bir xil.','Put the steps in order. They are the same on a phone and a computer.'],order:[['Собрать кадры в одном месте','Kadrlarni bir joyga yig‘ish','Gather the shots in one place'],['Создать вертикальный проект','Vertikal loyiha yaratish','Create a vertical project'],['Разделить кадры и убрать лишнее','Kadrlarni bo‘lib, ortiqchasini olib tashlash','Split the shots and remove the extra'],['Добавить надписи и музыку','Yozuv va musiqa qo‘shish','Add text and music'],['Сохранить готовый файл','Tayyor faylni saqlash','Save the finished file']]}},

{id:'e-export',n:['Сохраняем и выкладываем','Saqlaymiz va joylaymiz','Saving and posting'],
t:[`Для вертикального ролика подходит размер 1080 на 1920, 30 кадров в секунду, формат MP4. Качество 4K для соцсетей обычно лишнее: файл тяжелее, а разницу на телефоне почти не видно.

Перед публикацией посмотрите ролик дважды. Первый раз со звуком и глазами новичка: всё ли понятно? Второй раз без звука: успеваете ли прочитать надписи?

Выкладывайте исходный файл, а не ролик, скачанный из другой соцсети: на нём останется чужой знак и упадёт качество. Первый час после публикации будьте рядом и отвечайте на комментарии.`,
`Vertikal rolik uchun 1080 ga 1920 o‘lcham, soniyasiga 30 kadr, MP4 format mos. Ijtimoiy tarmoqlar uchun 4K odatda ortiqcha: fayl og‘irroq, farqi esa telefonda deyarli bilinmaydi.

Joylashdan oldin rolikni ikki marta ko‘ring. Birinchi marta ovoz bilan, yangi odam ko‘zi bilan: hammasi tushunarlimi? Ikkinchi marta ovozsiz: yozuvlarni o‘qib ulgurasizmi?

Boshqa tarmoqdan yuklab olingan rolikni emas, asl faylni joylang: unda begona belgi qoladi va sifat tushadi. Joylagandan keyingi birinchi soat yaqin bo‘ling va izohlarga javob bering.`,
`For a vertical clip use 1080 by 1920, 30 frames a second, MP4. 4K is usually more than social media needs: the file is heavier and you can hardly see the difference on a phone.

Watch the clip twice before posting. First with sound, through a newcomer’s eyes: is it all clear? Then without sound: do you have time to read the text?

Post the original file, not a copy downloaded from another network, which carries someone else’s mark and loses quality. Stay around for the first hour and answer comments.`],
bad:['Скачал свой ролик из одной сети и залил в другую','O‘z rolikini bir tarmoqdan yuklab, boshqasiga qo‘ydi','Downloaded my clip from one network and uploaded it to another'],
good:['Один чистый файл из программы, во все сети он же','Dasturdan bitta toza fayl, hamma tarmoqqa o‘sha','One clean file from the app, used everywhere'],
s:[`Сохраните в 1080 на 1920, 30 кадров, MP4.
Посмотрите со звуком и без звука.
Попросите одного человека пересказать, о чём ролик.
Выложите и ответьте на первые комментарии.`,
`1080 ga 1920, 30 kadr, MP4 qilib saqlang.
Ovoz bilan va ovozsiz ko‘ring.
Bir kishidan rolik nima haqidaligini aytib berishni so‘rang.
Joylang va birinchi izohlarga javob bering.`,
`Save at 1080 by 1920, 30 frames, MP4.
Watch with sound and without.
Ask one person to tell you what the clip is about.
Post it and answer the first comments.`],
p:{q:['Напишите три вещи, которые проверите перед публикацией, каждую с новой строки.','Joylashdan oldin tekshiradigan uchta narsani yozing, har birini yangi qatordan.','Write three things you will check before posting, each on its own line.'],write:[R.l(3),R.lw]}}]}
];
