/* Всё, что меняется на сайте, лежит здесь. Оформление и код трогать не нужно.
   Новая улитка: скопировать блок в residents. Новая запись: добавить строку в diary.
   Готовая картинка: положить файл в папку pic и вписать путь в pics.

   Языки. Почти каждый текст записан четыре раза: ru, uk, en, tr. Если перевода нет, показывается русский.
   Можно написать и просто строкой, например text: "Привет!", тогда она одинакова во всех языках.
   Подписи кнопок и заголовки лежат рядом, в файле words.js. */
window.SITE = {
  shop: "Snaily Shop",
  child: { ru: "Даня", uk: "Даня", en: "Danya", tr: "Danya" },

  /* На каком языке сайт открывается в первый раз. "auto" — на языке телефона или компьютера гостя.
     Потом сайт помнит последний выбор. Ссылка с ?lang=tr в конце сразу открывает турецкий. */
  start: "ru",

  /* Картинки от художника. Пока строки нет, показывается временный рисунок из art.js.
     Пример: "gold": "pic/gold.webp" */
  pics: {
    "gold": "pic/gold.webp",
    "gold-hidden": "pic/gold-hidden.webp",
    "light": "pic/light.webp",
    "amp1": "pic/amp1.webp",
    "amp2": "pic/amp2.webp",
    "babies": "pic/babies.webp",
    "graduate": "pic/graduate.webp",
    "anatomy-land": "pic/anatomy-land.webp",
    "anatomy-water": "pic/anatomy-water.webp",
    "home": "pic/home.webp",
    "garden": "pic/garden.webp",
    "garden-tall": "pic/garden-tall.webp",
    "night": "pic/night.webp",
    "clutch-1": "pic/clutch-1.webp",
    "clutch-2": "pic/clutch-2.webp",
    "clutch-3": "pic/clutch-3.webp",
    "clutch-4": "pic/clutch-4.webp",
    "food-cucumber": "pic/food-cucumber.webp",
    "food-zucchini": "pic/food-zucchini.webp",
    "food-lettuce": "pic/food-lettuce.webp",
    "food-apple": "pic/food-apple.webp",
    "food-banana": "pic/food-banana.webp",
    "food-melon": "pic/food-melon.webp",
    "food-dandelion": "pic/food-dandelion.webp",
    "food-eggshell": "pic/food-eggshell.webp",
    "food-pickle": "pic/food-pickle.webp",
    "food-chips": "pic/food-chips.webp",
    "food-lemon": "pic/food-lemon.webp",
    "food-pasta": "pic/food-pasta.webp",
    "guest-beaver": "pic/guest-beaver.webp",
    "guest-bear": "pic/guest-bear.webp",
    "guest-owl": "pic/guest-owl.webp",
    "guest-frog": "pic/guest-frog.webp",
    "guest-fox": "pic/guest-fox.webp",
    "guest-squirrel": "pic/guest-squirrel.webp",
    "guest-penguin": "pic/guest-penguin.webp",
    "guest-hedgehog": "pic/guest-hedgehog.webp",
    "shop": "pic/shop.webp"
  },

  /* Настоящие фото лежат в папке photo. Они маленькие, как наклейки, а главным остаётся рисунок.
     Новое фото: положить файл в папку, описать здесь и вписать его имя в photos у улитки
     или в photo у точки и у записи в дневнике. alt — что на фото, text — подпись под ним. */
  photos: {
    "ulyana-1": {
      alt: { ru: "Уляна сидит на ладони: медовая раковина и белая нога", uk: "Уляна сидить на долоні: медова мушля й біла нога", en: "Ulyana sitting on a palm: honey-coloured shell and white foot", tr: "Ulyana bir avucun içinde: bal rengi kabuk ve beyaz ayak" },
      text: { ru: "Сижу на ладошке. Сможешь сосчитать, сколько у меня завитков?", uk: "Сиджу на долоньці. Зможеш порахувати, скільки в мене завитків?", en: "Sitting in a warm hand. Can you count all the swirls on my shell?", tr: "Bir avucun içinde oturuyorum. Kabuğumda kaç kıvrım var, sayabilir misin?" }
    },
    "ulyana-2": {
      alt: { ru: "Уляна ползёт по ладони, раковина торчит вверх", uk: "Уляна повзе по долоні, мушля стирчить угору", en: "Ulyana crawling across a palm with her shell pointing up", tr: "Ulyana avuçta ilerliyor, kabuğu yukarı bakıyor" },
      text: { ru: "Один глаз смотрит вверх, а другой вперёд. А ты так умеешь?", uk: "Одне око дивиться вгору, а друге вперед. А ти так умієш?", en: "One eye looks up and the other looks ahead. Can you do that?", tr: "Bir gözüm yukarı bakıyor, öteki ileri. Sen de yapabilir misin?" }
    },
    "ulyana-3": {
      alt: { ru: "Уляна рядом с листом салата, видны длинные рожки", uk: "Уляна біля листка салату, видно довгі ріжки", en: "Ulyana next to a lettuce leaf, her long tentacles stretched out", tr: "Ulyana bir marul yaprağının yanında, uzun antenleri görünüyor" },
      text: { ru: "Рожки вытянула, салат рядом. Жизнь хороша!", uk: "Ріжки витягнула, салат поруч. Життя чудове!", en: "Tentacles out, lettuce close by. Life is good!", tr: "Antenlerimi uzattım, marul yanımda. Hayat güzel!" }
    },
    "snailik-1": {
      alt: { ru: "Снейлик сидит на руке в перчатке: тёмная раковина с узором, рожки подняты", uk: "Снейлик сидить на руці в рукавичці: темна мушля з візерунком, ріжки підняті", en: "Snailik on a gloved hand: dark patterned shell, tentacles up", tr: "Snailik eldivenli bir elin üzerinde: koyu ve desenli kabuk, havada antenler" },
      text: { ru: "Привет! Узор на раковине у меня свой собственный. А чёрные крошки — это просто земля.", uk: "Привіт! Візерунок на мушлі в мене власний. А чорні крихти — це просто земля.", en: "Hi! The pattern on my shell is all my own. And the black crumbs are just soil.", tr: "Merhaba! Kabuğumdaki desen yalnızca bana ait. Siyah kırıntılar ise sadece toprak." }
    },
    "snailik-2": {
      alt: { ru: "Снейлик тянет голову вверх", uk: "Снейлик тягне голову вгору", en: "Snailik stretching his head up", tr: "Snailik başını yukarı uzatıyor" },
      text: { ru: "Тянусь повыше: вдруг там что-нибудь интересное?", uk: "Тягнуся вище: а що, як там щось цікаве?", en: "Stretching up high: what if there’s something interesting there?", tr: "Yukarı uzanıyorum: Belki orada ilginç bir şey vardır!" }
    },
    "amp-1": {
      alt: { ru: "Ампулярия в аквариуме возле зелёного листика", uk: "Ампулярія в акваріумі біля зеленого листочка", en: "An apple snail in the tank beside a green leaf", tr: "Akvaryumda, yeşil bir yaprağın yanında bir elma salyangozu" },
      text: { ru: "Я за листиком. А кто я, Ампуля или Пулька, не скажу!", uk: "Я за листочком. А хто я, Ампуля чи Пулька, не скажу!", en: "I’m behind the leaf. Am I Ampulya or Pulka? I’m not telling!", tr: "Yaprağın arkasındayım. Ampulya mıyım, Pulka mı? Söylemem!" }
    },
    "amp-2": {
      alt: { ru: "Ампулярия висит на фильтре у самой воды", uk: "Ампулярія висить на фільтрі біля самої поверхні води", en: "An apple snail holding on to the filter near the top of the water", tr: "Su yüzeyinin hemen yanında filtreye tutunmuş bir elma salyangozu" },
      text: { ru: "Прицепилась к фильтру и отдыхаю. Угадай, кто я?", uk: "Причепилася до фільтра й відпочиваю. Вгадай, хто я?", en: "I’m hanging on to the filter and having a rest. Guess who I am!", tr: "Filtreye tutundum, dinleniyorum. Bil bakalım ben kimim?" }
    },
    "eyes": {
      alt: { ru: "Голова Уляны крупно, рожки вытянуты", uk: "Голова Уляни зблизька, ріжки витягнуті", en: "Close-up of Ulyana’s head with her tentacles stretched out", tr: "Ulyana’nın başı yakından, antenleri uzanmış" },
      text: { ru: "Видишь на кончиках рожек шарики? Там и сидят глаза.", uk: "Бачиш кульки на кінчиках ріжків? Там і сидять очі.", en: "See the little balls at the tips? That’s where the eyes are.", tr: "Antenlerin ucundaki topçukları görüyor musun? Gözler işte orada." }
    },
    "nose": {
      alt: { ru: "Голова Снейлика крупно, видны большие и маленькие рожки", uk: "Голова Снейлика зблизька, видно великі й маленькі ріжки", en: "Close-up of Snailik’s head with its long and short tentacles", tr: "Snailik’in başı yakından, uzun ve kısa antenleri görünüyor" },
      text: { ru: "У Снейлика видны все четыре рожка: два длинных с глазами и два маленьких, чтобы нюхать.", uk: "У Снейлика видно всі чотири ріжки: два довгі з очима і два маленькі, щоб нюхати.", en: "You can see all four of Snailik’s tentacles: two long ones with eyes and two short ones for sniffing.", tr: "Snailik’in dört anteni de görünüyor: İki uzun antenin ucunda gözler var, iki kısa anten ise koklamak için." }
    },
    "whorls": {
      alt: { ru: "Завитки раковины Уляны крупно", uk: "Завитки мушлі Уляни зблизька", en: "Close-up of the swirls on Ulyana’s shell", tr: "Ulyana’nın kabuğundaki kıvrımlar yakından" },
      text: { ru: "Самый маленький завиток на кончике самый старый. С него всё началось.", uk: "Найменший завиток на кінчику найстаріший. З нього все почалося.", en: "The tiniest swirl at the tip is the oldest. That’s where it all began.", tr: "Uçtaki en küçük kıvrım en eskisi. Her şey onunla başladı." }
    },
    "rim": {
      alt: { ru: "Край раковины Снейлика крупно, он оранжевый", uk: "Край мушлі Снейлика зблизька, він помаранчевий", en: "Close-up of the orange edge of Snailik’s shell", tr: "Snailik’in kabuğunun turuncu kenarı yakından" },
      text: { ru: "У Снейлика край роста оранжевый, его легко найти.", uk: "У Снейлика край росту помаранчевий, його легко знайти.", en: "Snailik’s growing edge is orange, so it’s easy to spot.", tr: "Snailik’in büyüme kenarı turuncu, bulması çok kolay." }
    },
    "foot": {
      alt: { ru: "Нога Уляны крупно, вся в складочках", uk: "Нога Уляни зблизька, уся в складочках", en: "Close-up of Ulyana’s foot, covered in little wrinkles", tr: "Ulyana’nın ayağı yakından, her yeri kırışık" },
      text: { ru: "Нога Уляны вся в складочках, как мятая простынка.", uk: "Нога Уляни вся в складочках, як зім’яте простирадло.", en: "Ulyana’s foot is all wrinkles, like a crumpled bed sheet.", tr: "Ulyana’nın ayağı ütülenmemiş çarşaf gibi kırış kırış." }
    },
    "amp-shell": {
      alt: { ru: "Раковина ампулярии крупно", uk: "Мушля ампулярії зблизька", en: "Close-up of an apple snail’s shell", tr: "Bir elma salyangozunun kabuğu yakından" },
      text: { ru: "Настоящая раковина в аквариуме. По полоскам видно, как она росла.", uk: "Справжня мушля в акваріумі. По смужках видно, як вона росла.", en: "A real shell in the tank. The stripes show how it grew.", tr: "Akvaryumdaki gerçek bir kabuk. Çizgilerden nasıl büyüdüğü anlaşılıyor." }
    },
    "aqua": {
      alt: { ru: "Аквариум: растение, а рядом с ним ампулярия", uk: "Акваріум: рослина, а поруч із нею ампулярія", en: "The tank: a plant with an apple snail next to it", tr: "Akvaryum: bir bitki, yanında da bir elma salyangozu" },
      text: { ru: "Аквариум Дани. Найди улитку!", uk: "Акваріум Дані. Знайди равлика!", en: "Danya’s tank. Find the snail!", tr: "Danya’nın akvaryumu. Salyangozu bul!" }
    }
  },

  /* Что говорит Уляна на первом экране, когда её трогают. Первая фраза звучит из домика. */
  lines: [
    { ru: "Ой! Я в домике.", uk: "Ой! Я в хатинці.", en: "Eek! I’m inside my house.", tr: "Ay! Evime saklandım." },
    { ru: "Привет! Я Уляна.", uk: "Привіт! Я Уляна.", en: "Hi! I’m Ulyana.", tr: "Merhaba! Ben Ulyana." },
    { ru: "Тсс… Зимой я сплю. А на сайте гуляю!", uk: "Цс-с… Узимку я сплю. А на сайті гуляю!", en: "Shh… I sleep all winter. But here I’m wide awake!", tr: "Şşş… Kışın uyurum. Ama bu sayfada geziyorum!" },
    { ru: "Щекотно!", uk: "Лоскотно!", en: "That tickles!", tr: "Gıdıklanıyorum!" },
    { ru: "А огурец есть?", uk: "А огірок є?", en: "Got any cucumber?", tr: "Salatalık var mı?" },
    { ru: "Я не медленная. Я никуда не спешу.", uk: "Я не повільна. Я нікуди не поспішаю.", en: "I’m not slow. I’m just not in a hurry.", tr: "Yavaş değilim. Sadece acelem yok." }
  ],

  /* asleep: true — на карточке висит табличка «Спит до весны». Проснётся: поставить false.
     measure — как улитка называется в списке, когда записывают мерку.
     twin — похожая улитка: на карточке появится кнопка «А вдруг наоборот?», она меняет имена местами.
     {me} и {other} в тексте — имя этой улитки и её двойника.
     Пустое имя (name: "") включает на карточке кнопку «Дать имя». */
  residents: [
    {
      id: "gold", art: "gold", size: "big", asleep: true, photos: ["ulyana-1", "ulyana-2", "ulyana-3"],
      kind: { ru: "Ахатина", uk: "Ахатина", en: "Giant African land snail", tr: "Afrika dev salyangozu" },
      name: { ru: "Уляна", uk: "Уляна", en: "Ulyana", tr: "Ulyana" },
      measure: { ru: "Уляна", uk: "Уляна", en: "Ulyana", tr: "Ulyana" },
      came: { ru: "Живёт с нами с 30 июля", uk: "Живе з нами з 30 липня", en: "With us since 30 July", tr: "30 Temmuz’dan beri bizimle" },
      text: {
        ru: "Даня сам выбрал её по фотографии: она сидела верхом на другой улитке. Ехала к нам целую ночь в коробке с дырочками, а в дорогу ей дали мох и лист салата.",
        uk: "Даня сам вибрав її за фотографією: вона сиділа верхи на іншому равлику. Їхала до нас цілу ніч у коробці з дірочками, а в дорогу їй дали мох і листок салату.",
        en: "Danya picked her himself from a photo: she was riding on another snail’s back. She travelled to us all night in a box with air holes, with some moss and a lettuce leaf for the trip.",
        tr: "Danya onu bir fotoğraftan kendisi seçti: Başka bir salyangozun sırtına binmişti. Delikli bir kutuda bütün gece yol geldi. Yol için yanına yosun ve bir marul yaprağı koymuşlardı."
      },
      facts: [
        { ru: "Любимая еда: огурцы", uk: "Улюблена їжа: огірки", en: "Favourite food: cucumber", tr: "En sevdiği yiyecek: salatalık" },
        { ru: "Раковина медовая, блестит как карамель", uk: "Мушля медова, блищить, як карамель", en: "Honey-coloured shell, shiny as caramel", tr: "Kabuğu bal renginde, karamel gibi parlak" },
        { ru: "Тело белое, как сливки", uk: "Тіло біле, як вершки", en: "Body as white as cream", tr: "Gövdesi krema gibi beyaz" }
      ]
    },
    {
      id: "light", art: "light", size: "big", asleep: true, photos: ["snailik-1", "snailik-2"],
      kind: { ru: "Ахатина", uk: "Ахатина", en: "Giant African land snail", tr: "Afrika dev salyangozu" },
      name: { ru: "Снейлик", uk: "Снейлик", en: "Snailik", tr: "Snailik" },
      measure: { ru: "Снейлик", uk: "Снейлик", en: "Snailik", tr: "Snailik" },
      came: { ru: "Живёт с нами с 22 сентября", uk: "Живе з нами з 22 вересня", en: "With us since 22 September", tr: "22 Eylül’den beri bizimle" },
      text: {
        ru: "Улитка-сюрприз. Мы ждали серебристую с тёмным телом, а из коробки выглянул светлый Снейлик. Он так понравился, что меняться мы не стали.",
        uk: "Равлик-сюрприз. Ми чекали на сріблястого з темним тілом, а з коробки визирнув світлий Снейлик. Він так сподобався, що мінятися ми не стали.",
        en: "The surprise snail. We were expecting a silvery one with a dark body, but pale Snailik peeked out of the box. We liked him so much that we didn’t swap.",
        tr: "Sürpriz salyangoz. Koyu gövdeli, gümüş renkli birini bekliyorduk, ama kutudan açık renkli Snailik çıktı. Onu o kadar sevdik ki değiştirmedik."
      },
      facts: [
        { ru: "Раковина тёмная, как шоколад", uk: "Мушля темна, як шоколад", en: "Shell as dark as chocolate", tr: "Kabuğu çikolata gibi koyu" },
        { ru: "На старых завитках узор, похожий на языки пламени", uk: "На старих завитках візерунок, схожий на язики полум’я", en: "A pattern like flames on the old swirls", tr: "Eski kıvrımlarında alev gibi desenler var" },
        { ru: "Край раковины оранжевый", uk: "Край мушлі помаранчевий", en: "Orange edge on the shell", tr: "Kabuğunun kenarı turuncu" }
      ]
    },
    {
      id: "amp1", art: "amp1", twin: "amp2", photos: ["amp-1", "amp-2"],
      kind: { ru: "Ампулярия", uk: "Ампулярія", en: "Apple snail", tr: "Elma salyangozu" },
      name: { ru: "Ампуля", uk: "Ампуля", en: "Ampulya", tr: "Ampulya" },
      measure: { ru: "Ампуля или Пулька", uk: "Ампуля чи Пулька", en: "Ampulya or Pulka", tr: "Ampulya ya da Pulka" },
      came: { ru: "Кажется, это {me}", uk: "Здається, це {me}", en: "We think this is {me}", tr: "Galiba bu {me}" },
      text: {
        ru: "Или всё-таки {other}? Они так похожи, что мы сами их путаем. Обе умеют дышать через длинную трубочку, как подводная лодка с перископом.",
        uk: "Чи все-таки {other}? Вони такі схожі, що ми самі їх плутаємо. Обидві вміють дихати через довгу трубочку, як підводний човен із перископом.",
        en: "Or is it {other}? They look so alike that even we mix them up. Both can breathe through a long tube, like a submarine with a periscope.",
        tr: "Yoksa {other} mı? Birbirlerine o kadar benziyorlar ki biz bile karıştırıyoruz. İkisi de uzun bir borudan nefes alabilir, tıpkı periskoplu bir denizaltı gibi."
      }
    },
    {
      id: "amp2", art: "amp2", photos: ["amp-2", "amp-1"],
      kind: { ru: "Ампулярия", uk: "Ампулярія", en: "Apple snail", tr: "Elma salyangozu" },
      name: { ru: "Пулька", uk: "Пулька", en: "Pulka", tr: "Pulka" },
      came: { ru: "А это, наверное, {me}", uk: "А це, мабуть, {me}", en: "And this must be {me}", tr: "Bu da herhâlde {me}" },
      text: {
        ru: "Хотя кто их разберёт. Обе носят с собой собственную дверь: спряталась, закрыла крышечку, и никого нет дома.",
        uk: "Хоча хто їх розбере. Обидві носять із собою власні двері: сховалася, закрила кришечку, і нікого немає вдома.",
        en: "Although who can tell? Both carry their own front door: pop inside, shut the lid, and nobody’s home.",
        tr: "Gerçi kim ayırt edebilir ki? İkisi de kendi kapısını yanında taşır: İçeri gir, kapağı kapat, evde kimse yok!"
      }
    },
    {
      id: "babies", art: "babies", name: null,
      kind: { ru: "Малыши ампулярии", uk: "Малюки ампулярії", en: "Baby apple snails", tr: "Elma salyangozu yavruları" },
      came: { ru: "Вылупились в декабре", uk: "Вилупилися в грудні", en: "Hatched in December", tr: "Aralıkta yumurtadan çıktılar" },
      text: {
        ru: "Их почти сто! Каждый меньше горошины, но уже со своей раковиной. Вот кого точно не различить.",
        uk: "Їх майже сто! Кожен менший за горошину, але вже зі своєю мушлею. Оцих уже точно не розрізнити.",
        en: "There are almost a hundred! Each one is smaller than a pea but already has its own shell. Nobody can tell these ones apart.",
        tr: "Neredeyse yüz taneler! Her biri bezelyeden küçük ama şimdiden kendi kabuğu var. İşte bunları kimse ayırt edemez."
      }
    }
  ],

  /* Точки на картинках: x и y в процентах от ширины и высоты рисунка */
  explore: [
    {
      id: "land", art: "anatomy-land", tab: { ru: "Ахатина", uk: "Ахатина", en: "Land snail", tr: "Dev salyangoz" }, points: [
        {
          x: 74, y: 29.5, photo: "eyes", t: { ru: "Глаза", uk: "Очі", en: "Eyes", tr: "Gözler" },
          d: {
            ru: "Они на кончиках длинных рожек. Видит улитка плохо: где светло, а где темно. Если тронуть рожок, глаз спрячется внутрь, как палец перчатки, если его вывернуть.",
            uk: "Вони на кінчиках довгих ріжків. Бачить равлик погано: де світло, а де темно. Якщо торкнутися ріжка, око сховається всередину, як палець рукавички, коли його вивертаєш.",
            en: "They sit at the tips of the long tentacles. A snail doesn’t see much, just where it’s light and where it’s dark. Touch a tentacle and the eye slips inside, like the finger of a glove turned inside out.",
            tr: "Uzun antenlerin ucundadır. Salyangoz pek iyi görmez, yalnızca aydınlıkla karanlığı ayırır. Antenine dokunursan gözü içeri kaçar, tıpkı tersine çevrilen bir eldiven parmağı gibi."
          }
        },
        {
          x: 93, y: 61, photo: "nose", t: { ru: "Нос", uk: "Ніс", en: "Nose", tr: "Burun" },
          d: {
            ru: "Маленькие рожки внизу нюхают и пробуют дорогу на вкус. Огурец улитка находит именно ими.",
            uk: "Маленькі ріжки внизу нюхають і пробують дорогу на смак. Огірок равлик знаходить саме ними.",
            en: "The short tentacles below sniff and taste the way ahead. That’s how a snail finds a cucumber.",
            tr: "Alttaki kısa antenler yolu koklar ve tadına bakar. Salyangoz salatalığı işte bunlarla bulur."
          }
        },
        {
          x: 92.8, y: 37.5, t: { ru: "Рот с тёркой", uk: "Рот із тертушкою", en: "A mouth like a grater", tr: "Rende gibi ağız" },
          d: {
            ru: "Во рту язычок, а на нём тысячи крошечных зубов. Улитка не кусает, а трёт еду, как сыр на тёрке. Если сидеть тихо, иногда слышно, как она хрустит.",
            uk: "У роті язичок, а на ньому тисячі крихітних зубів. Равлик не кусає, а тре їжу, як сир на тертушці. Якщо сидіти тихо, іноді чути, як він хрумтить.",
            en: "Inside is a little tongue with thousands of tiny teeth. A snail doesn’t bite, it grates its food like cheese. Sit quietly and you may hear it crunching.",
            tr: "Ağzında küçük bir dil, dilin üstünde de binlerce minicik diş var. Salyangoz ısırmaz, yiyeceğini peynir gibi rendeler. Sessizce oturursan bazen çıtırtısını duyarsın."
          }
        },
        {
          x: 46, y: 50, photo: "whorls", t: { ru: "Раковина", uk: "Мушля", en: "Shell", tr: "Kabuk" },
          d: {
            ru: "Она растёт вместе с улиткой, и потерять её нельзя: внутри спрятано почти всё тело. У взрослой ахатины 7–9 завитков.",
            uk: "Вона росте разом із равликом, і загубити її не можна: усередині заховане майже все тіло. У дорослої ахатини 7–9 завитків.",
            en: "It grows together with the snail and can’t be lost: almost the whole body is tucked inside. A grown-up giant snail has 7–9 swirls.",
            tr: "Salyangozla birlikte büyür ve kaybolmaz, çünkü gövdenin neredeyse tamamı onun içindedir. Yetişkin bir dev salyangozun 7–9 kıvrımı olur."
          }
        },
        {
          x: 48.5, y: 76.8, photo: "rim", t: { ru: "Край роста", uk: "Край росту", en: "Growing edge", tr: "Büyüme kenarı" },
          d: {
            ru: "Светлая полоска у входа самая новая. Здесь раковина прирастает. Край тонкий и хрупкий, за него улитку не берут.",
            uk: "Світла смужка біля входу найновіша. Тут мушля приростає. Край тонкий і крихкий, за нього равлика не беруть.",
            en: "The pale strip by the opening is the newest part. This is where the shell grows. The edge is thin and fragile, so never pick a snail up by it.",
            tr: "Girişteki açık renkli şerit en yeni kısımdır. Kabuk buradan büyür. Kenarı ince ve kırılgandır, salyangozu oradan tutma."
          }
        },
        {
          x: 68.8, y: 75.2, t: { ru: "Дырочка для дыхания", uk: "Дірочка для дихання", en: "Breathing hole", tr: "Nefes deliği" },
          d: {
            ru: "Она то открывается, то закрывается. Так ахатина дышит воздухом. Попробуй поймать этот момент!",
            uk: "Вона то відкривається, то закривається. Так ахатина дихає повітрям. Спробуй упіймати цю мить!",
            en: "It opens and closes. That’s how a land snail breathes air. Try to catch the moment!",
            tr: "Bir açılır, bir kapanır. Dev salyangoz havayı böyle solur. O anı yakalamaya çalış!"
          }
        },
        {
          x: 27.5, y: 83.5, photo: "foot", t: { ru: "Нога", uk: "Нога", en: "Foot", tr: "Ayak" },
          d: {
            ru: "Вся нижняя часть улитки — это одна большая нога. Она скользит по слизи, как санки по снегу, поэтому за улиткой остаётся блестящая дорожка.",
            uk: "Уся нижня частина равлика — це одна велика нога. Вона ковзає по слизу, як санчата по снігу, тому за равликом лишається блискуча доріжка.",
            en: "The whole underside of a snail is one big foot. It slides on slime like a sledge on snow, so the snail leaves a shiny trail behind.",
            tr: "Salyangozun bütün alt kısmı kocaman bir ayaktır. Kaygan salgısının üstünde, karda giden bir kızak gibi kayar. Bu yüzden arkasında parlak bir iz kalır."
          }
        }
      ]
    },
    {
      id: "water", art: "anatomy-water", tab: { ru: "Ампулярия", uk: "Ампулярія", en: "Apple snail", tr: "Elma salyangozu" }, points: [
        {
          x: 62, y: 20.5, t: { ru: "Трубочка", uk: "Трубочка", en: "Breathing tube", tr: "Hava borusu" },
          d: {
            ru: "Называется сифон. Улитка поднимает её над водой и качает воздух. Поэтому под крышкой аквариума всегда нужно место для воздуха.",
            uk: "Називається сифон. Равлик піднімає її над водою і качає повітря. Тому під кришкою акваріума завжди потрібне місце для повітря.",
            en: "It’s called a siphon. The snail lifts it above the water and pumps in air. That’s why there must always be some air under the tank lid.",
            tr: "Bilim insanları ona sifon der. Salyangoz onu suyun üstüne uzatıp hava çeker. Bu yüzden akvaryum kapağının altında her zaman hava boşluğu olmalı."
          }
        },
        {
          x: 55, y: 62, t: { ru: "Жабры и лёгкое", uk: "Зябра й легеня", en: "Gills and a lung", tr: "Solungaç ve akciğer" },
          d: {
            ru: "У ампулярии есть и то и другое. Под водой она дышит жабрами, а наверху лёгким, как мы.",
            uk: "В ампулярії є і те, й інше. Під водою вона дихає зябрами, а нагорі легенею, як ми.",
            en: "An apple snail has both. Underwater it breathes with gills, and at the top with a lung, like us.",
            tr: "Elma salyangozunda ikisi de var. Su altında solungacıyla, yukarıda ise bizim gibi akciğeriyle nefes alır."
          }
        },
        {
          x: 78.6, y: 42, t: { ru: "Глаза", uk: "Очі", en: "Eyes", tr: "Gözler" },
          d: {
            ru: "Не на кончиках рожек, как у ахатины, а у самого их основания.",
            uk: "Не на кінчиках ріжків, як в ахатини, а біля самої їхньої основи.",
            en: "Not at the tips of the tentacles, like a land snail’s, but right at the bottom of them.",
            tr: "Dev salyangozdaki gibi antenlerin ucunda değil, tam dibindedir."
          }
        },
        {
          x: 86, y: 12, t: { ru: "Длинные усики", uk: "Довгі вусики", en: "Long feelers", tr: "Uzun bıyıklar" },
          d: {
            ru: "Ими ампулярия ощупывает всё вокруг и чувствует запах еды в воде.",
            uk: "Ними ампулярія обмацує все довкола й відчуває запах їжі у воді.",
            en: "An apple snail uses them to feel everything around it and to smell food in the water.",
            tr: "Elma salyangozu bunlarla çevresini yoklar ve sudaki yemeğin kokusunu alır."
          }
        },
        {
          x: 35, y: 50, photo: "amp-shell", t: { ru: "Раковина", uk: "Мушля", en: "Shell", tr: "Kabuk" },
          d: {
            ru: "Круглая, как яблоко. По-английски ампулярию так и зовут: яблочная улитка. Чтобы раковина была крепкой, в воде нужен кальций.",
            uk: "Кругла, як яблуко. Англійською ампулярію так і звуть: яблучний равлик. Щоб мушля була міцною, у воді потрібен кальцій.",
            en: "Round as an apple, and that’s where the name comes from! To keep the shell strong, the water needs calcium.",
            tr: "Elma gibi yuvarlak. Adı da buradan geliyor! Kabuğun sağlam olması için suda kalsiyum bulunmalı."
          }
        },
        {
          x: 12.4, y: 72, t: { ru: "Крышечка", uk: "Кришечка", en: "Trapdoor", tr: "Kapakçık" },
          d: {
            ru: "Твёрдая дверца на ноге. Когда улитка прячется, крышечка закрывает вход. У ахатины такой нет.",
            uk: "Тверді дверцята на нозі. Коли равлик ховається, кришечка закриває вхід. В ахатини такої немає.",
            en: "A hard little door on the foot. When the snail hides, the trapdoor shuts the entrance. Giant land snails don’t have one.",
            tr: "Ayağın üstündeki sert, küçük kapı. Salyangoz saklanınca kapakçık girişi kapatır. Dev salyangozda bu yoktur."
          }
        }
      ]
    },
    {
      id: "home", art: "home", tab: { ru: "Домик ахатины", uk: "Будиночок ахатини", en: "Land snail’s home", tr: "Dev salyangozun evi" }, points: [
        {
          x: 17.5, y: 11, t: { ru: "Крышка с дырочками", uk: "Кришка з дірочками", en: "Lid with holes", tr: "Delikli kapak" },
          d: {
            ru: "Воздух проходит, а улитка не убежит. Ахатины сильные и умеют приподнимать лёгкую крышку.",
            uk: "Повітря проходить, а равлик не втече. Ахатини сильні й уміють піднімати легку кришку.",
            en: "Air gets in, but the snail can’t get out. Giant snails are strong and can lift a light lid.",
            tr: "Hava girer ama salyangoz kaçamaz. Dev salyangozlar güçlüdür, hafif bir kapağı kaldırabilir."
          }
        },
        {
          x: 40, y: 86.5, t: { ru: "Влажная земля", uk: "Волога земля", en: "Damp soil", tr: "Nemli toprak" },
          d: {
            ru: "Слой 5 сантиметров или больше. Улитка закапывается в неё днём. На ощупь земля как отжатая губка: влажная, но без луж.",
            uk: "Шар 5 сантиметрів або більше. Удень равлик у неї закопується. На дотик земля як віджата губка: волога, але без калюж.",
            en: "A layer of 5 centimetres or more. The snail digs into it during the day. The soil should feel like a squeezed-out sponge: damp, but with no puddles.",
            tr: "En az 5 santimetre kalınlığında. Salyangoz gündüzleri içine gömülür. Toprak, sıkılmış bir sünger gibi olmalı: nemli ama vıcık vıcık değil."
          }
        },
        {
          x: 77.5, y: 53, t: { ru: "Блюдце с водой", uk: "Блюдце з водою", en: "Water dish", tr: "Su tabağı" },
          d: {
            ru: "Очень мелкое, не глубже 5 миллиметров. В глубокой воде улитка может утонуть. Воду меняем каждый день.",
            uk: "Дуже мілке, не глибше ніж 5 міліметрів. У глибокій воді равлик може втопитися. Воду міняємо щодня.",
            en: "Very shallow, no deeper than 5 millimetres. A land snail can drown in deep water. We change the water every day.",
            tr: "Çok sığ, en fazla 5 milimetre derinliğinde. Dev salyangoz derin suda boğulabilir. Suyu her gün değiştiririz."
          }
        },
        {
          x: 89.6, y: 88, t: { ru: "Кальций", uk: "Кальцій", en: "Calcium", tr: "Kalsiyum" },
          d: {
            ru: "Сепия, мел или толчёная яичная скорлупа. Из кальция улитка строит раковину, поэтому он лежит в домике всегда.",
            uk: "Сепія, крейда або товчена яєчна шкаралупа. З кальцію равлик будує мушлю, тому він лежить у будиночку завжди.",
            en: "Cuttlebone, chalk or crushed eggshell. A snail builds its shell from calcium, so there’s always some in the house.",
            tr: "Mürekkep balığı kemiği, tebeşir ya da ezilmiş yumurta kabuğu. Salyangoz kabuğunu kalsiyumdan yapar, bu yüzden evinde hep kalsiyum olur."
          }
        },
        {
          x: 80.3, y: 26, t: { ru: "Тепло", uk: "Тепло", en: "Warmth", tr: "Sıcaklık" },
          d: {
            ru: "Лучше всего 21–23 градуса. Если холоднее 18, улитка закрывается в раковине и перестаёт есть и расти.",
            uk: "Найкраще 21–23 градуси. Якщо холодніше за 18, равлик закривається в мушлі й перестає їсти та рости.",
            en: "21–23 °C is best. If it’s colder than 18, the snail shuts itself in its shell and stops eating and growing.",
            tr: "En iyisi 21–23 derece. 18 dereceden soğuksa salyangoz kabuğuna kapanır, yemeyi ve büyümeyi bırakır."
          }
        },
        {
          x: 23.5, y: 45.5, t: { ru: "Укрытие", uk: "Сховок", en: "Hiding place", tr: "Saklanma yeri" },
          d: {
            ru: "Листья, мох или кусочек коры. Ахатина не любит яркий свет, ей нужно место, где темно и спокойно.",
            uk: "Листя, мох або шматочок кори. Ахатина не любить яскравого світла, їй потрібне місце, де темно й спокійно.",
            en: "Leaves, moss or a piece of bark. A land snail doesn’t like bright light, it needs a place that’s dark and quiet.",
            tr: "Yaprak, yosun ya da bir parça ağaç kabuğu. Dev salyangoz parlak ışığı sevmez, karanlık ve sakin bir yer ister."
          }
        }
      ]
    }
  ],

  foods: [
    { id: "cucumber", ok: true, n: { ru: "Огурец", uk: "Огірок", en: "Cucumber", tr: "Salatalık" }, why: { ru: "Да! Уляна любит огурцы больше всего.", uk: "Так! Уляна любить огірки найбільше.", en: "Cucumber is Ulyana’s favourite.", tr: "Ulyana en çok salatalığı sever." } },
    { id: "chips", ok: false, n: { ru: "Чипсы", uk: "Чипси", en: "Crisps", tr: "Cips" }, why: { ru: "Нельзя. Они солёные, а соль для улитки опасна.", uk: "Не можна. Вони солоні, а сіль для равлика небезпечна.", en: "No crisps. They’re salty, and salt is dangerous for snails.", tr: "Cips olmaz. Tuzludur, tuz da salyangoz için tehlikelidir." } },
    { id: "lettuce", ok: true, n: { ru: "Салат", uk: "Салат", en: "Lettuce", tr: "Marul" }, why: { ru: "Можно. Только хорошо вымой листья.", uk: "Можна. Тільки добре вимий листя.", en: "Lettuce is fine. Just wash the leaves well.", tr: "Marul olur. Ama yaprakları iyice yıka." } },
    { id: "pickle", ok: false, n: { ru: "Солёный огурец", uk: "Солоний огірок", en: "Pickled cucumber", tr: "Salatalık turşusu" }, why: { ru: "Хитрый вопрос! Свежий огурец можно, а солёный нельзя: в нём соль.", uk: "Хитре запитання! Свіжий огірок можна, а солоний не можна: у ньому сіль.", en: "A tricky one! Fresh cucumber is fine, but a pickled one isn’t: it’s full of salt.", tr: "Şaşırtmalı soru! Taze salatalık olur, turşusu olmaz: İçinde tuz var." } },
    { id: "eggshell", ok: true, n: { ru: "Яичная скорлупа", uk: "Яєчна шкаралупа", en: "Eggshell", tr: "Yumurta kabuğu" }, why: { ru: "Можно и нужно! Из неё улитка берёт кальций для раковины. Скорлупу моет, кипятит и толчёт взрослый.", uk: "Можна й треба! З неї равлик бере кальцій для мушлі. Шкаралупу миє, кип’ятить і товче дорослий.", en: "Snails even need it! It gives them calcium for their shells. A grown-up washes, boils and crushes the eggshell.", tr: "Olur, hatta gerekli! Salyangoz, kabuğu için kalsiyumu ondan alır. Yumurta kabuğunu bir yetişkin yıkar, kaynatır ve ezer." } },
    { id: "lemon", ok: false, n: { ru: "Лимон", uk: "Лимон", en: "Lemon", tr: "Limon" }, why: { ru: "Нельзя. Кислый сок вредит улитке.", uk: "Не можна. Кислий сік шкодить равликові.", en: "No lemon. Sour juice is bad for snails.", tr: "Limon olmaz. Ekşi suyu salyangoza zarar verir." } },
    { id: "zucchini", ok: true, n: { ru: "Кабачок", uk: "Кабачок", en: "Courgette", tr: "Kabak" }, why: { ru: "Можно. Ампулярии его тоже любят, если обдать кипятком. С кипятком помогает взрослый.", uk: "Можна. Ампулярії його теж люблять, якщо обдати окропом. З окропом допомагає дорослий.", en: "Apple snails love it too, if you pour boiling water over it first. A grown-up does the boiling water part.", tr: "Kabak olur. Önce kabağın üzerine kaynar su dökülürse elma salyangozları da onu sever. Kaynar su işini bir yetişkin yapar." } },
    { id: "pasta", ok: false, n: { ru: "Макароны", uk: "Макарони", en: "Pasta", tr: "Makarna" }, why: { ru: "Нельзя. Макароны и рис улиткам не дают.", uk: "Не можна. Макарони й рис равликам не дають.", en: "No pasta and no rice for snails.", tr: "Salyangozlara makarna ve pirinç verilmez." } },
    { id: "apple", ok: true, n: { ru: "Яблоко", uk: "Яблуко", en: "Apple", tr: "Elma" }, why: { ru: "Можно. Маленький вымытый ломтик.", uk: "Можна. Маленьку вимиту скибочку.", en: "A small slice, washed first.", tr: "Elma olur. Yıkanmış, küçük bir dilim." } },
    { id: "dandelion", ok: true, n: { ru: "Одуванчик", uk: "Кульбаба", en: "Dandelion", tr: "Karahindiba" }, why: { ru: "Можно. Но не с обочины и не с газона: там бывает грязь и яды от сорняков.", uk: "Можна. Але не з узбіччя й не з газону: там буває бруд і отрута від бур’янів.", en: "Dandelions are fine, but not from a roadside or a lawn: there may be dirt and weedkiller there.", tr: "Karahindiba olur. Ama yol kenarından ya da çim alandan toplama: Orada kir ve ot ilacı olabilir." } },
    { id: "banana", ok: true, n: { ru: "Банан", uk: "Банан", en: "Banana", tr: "Muz" }, why: { ru: "Можно понемногу. Уляна ест его без восторга.", uk: "Можна потроху. Уляна їсть його без захвату.", en: "A little is fine. Ulyana isn’t very excited about it.", tr: "Azıcık olur. Ulyana muza pek bayılmıyor." } },
    { id: "melon", ok: true, n: { ru: "Дыня", uk: "Диня", en: "Melon", tr: "Kavun" }, why: { ru: "Можно. Недоеденное убираем в тот же день.", uk: "Можна. Недоїдене прибираємо того ж дня.", en: "Melon is fine. We clear away the leftovers the same day.", tr: "Kavun olur. Artanı aynı gün kaldırırız." } }
  ],

  clutch: [
    {
      when: { ru: "21 октября", uk: "21 жовтня", en: "21 October", tr: "21 Ekim" }, t: { ru: "Розовая кладка", uk: "Рожева кладка", en: "Pink eggs", tr: "Pembe yumurtalar" },
      d: {
        ru: "На крышке аквариума появилась гроздь розовых яиц. Ампулярия нарочно вылезает из воды, чтобы их отложить: яйцам нужен влажный воздух, а под водой они погибнут.",
        uk: "На кришці акваріума з’явилося гроно рожевих яєць. Ампулярія навмисне вилазить із води, щоб їх відкласти: яйцям потрібне вологе повітря, а під водою вони загинуть.",
        en: "A bunch of pink eggs appeared on the tank lid. An apple snail climbs out of the water on purpose to lay them: the eggs need damp air and would die underwater.",
        tr: "Akvaryumun kapağında pembe bir yumurta salkımı belirdi. Elma salyangozu yumurtlamak için bilerek sudan çıkar: Yumurtalara nemli hava gerekir, su altında ölürler."
      }
    },
    {
      when: { ru: "29 октября", uk: "29 жовтня", en: "29 October", tr: "29 Ekim" }, t: { ru: "Кладка темнеет", uk: "Кладка темніє", en: "The eggs get darker", tr: "Yumurtalar koyulaşıyor" },
      d: {
        ru: "Яйца стали тёмными и матовыми. Значит, внутри растут улитки. Обычно ждать нужно две или три недели, в прохладе дольше.",
        uk: "Яйця стали темними й матовими. Отже, усередині ростуть равлики. Зазвичай чекати треба два або три тижні, у прохолоді довше.",
        en: "The eggs turned dark and dull. That means snails are growing inside. It usually takes two or three weeks, and longer when it’s cool.",
        tr: "Yumurtalar koyulaştı ve matlaştı. Demek ki içlerinde salyangozlar büyüyor. Genelde iki üç hafta beklemek gerekir, serin havada daha uzun sürer."
      }
    },
    {
      when: { ru: "Декабрь", uk: "Грудень", en: "December", tr: "Aralık" }, t: { ru: "Малыши выходят", uk: "Малюки виходять", en: "Out they come", tr: "Yavrular çıkıyor" },
      d: {
        ru: "Оболочка становится серой и рыхлой, и малыши выбираются наружу. Из кладки они падают прямо в воду, уже с раковиной на спине.",
        uk: "Оболонка стає сірою й пухкою, і малюки вибираються назовні. З кладки вони падають просто у воду, уже з мушлею на спині.",
        en: "The egg cases turn grey and crumbly, and the babies climb out. They drop straight into the water, already with shells on their backs.",
        tr: "Yumurtaların kabuğu grileşip ufalanır ve yavrular dışarı çıkar. Oradan doğruca suya düşerler, hem de kabukları sırtlarında."
      }
    },
    {
      when: { ru: "Сейчас", uk: "Зараз", en: "Now", tr: "Şimdi" }, t: { ru: "Почти сто улиток", uk: "Майже сто равликів", en: "Almost a hundred snails", tr: "Neredeyse yüz salyangoz" },
      d: {
        ru: "Они едят то же, что и взрослые, только мелко растёртое. На фильтр надевают губку, чтобы малышей не затянуло внутрь.",
        uk: "Вони їдять те саме, що й дорослі, тільки дрібно розтерте. На фільтр надягають губку, щоб малюків не затягнуло всередину.",
        en: "They eat the same food as the grown-ups, only finely mashed. A sponge goes over the filter so that the babies don’t get sucked in.",
        tr: "Yetişkinlerle aynı şeyleri yerler, ama iyice ezilmiş olarak. Yavrular içeri çekilmesin diye filtreye sünger takılır."
      }
    }
  ],

  /* Очередь в магазин: кому доверить малыша */
  guests: [
    {
      id: "beaver", ok: true, n: { ru: "Бобёр", uk: "Бобер", en: "Beaver", tr: "Kunduz" },
      say: { ru: "У меня аквариум на тридцать литров. Вода тёплая, крышка закрывается.", uk: "У мене акваріум на тридцять літрів. Вода тепла, кришка закривається.", en: "I have a thirty-litre tank. The water is warm and the lid shuts.", tr: "Otuz litrelik bir akvaryumum var. Suyu ılık, kapağı da kapanıyor." },
      why: { ru: "Отличный дом! Воды хватает, тепло, и улитка не уползёт.", uk: "Чудовий дім! Води вистачає, тепло, і равлик не втече.", en: "What a great home! Enough water, nice and warm, and the snail can’t crawl away.", tr: "Harika bir ev! Suyu yeterli, içi ılık, salyangoz da kaçamaz." }
    },
    {
      id: "bear", ok: false, n: { ru: "Мишка", uk: "Ведмедик", en: "Bear", tr: "Ayıcık" },
      say: { ru: "Посажу её в трёхлитровую банку. Она же маленькая!", uk: "Посаджу його в трилітрову банку. Він же маленький!", en: "I’ll put it in a three-litre jar. It’s only little!", tr: "Onu üç litrelik bir kavanoza koyacağım. Zaten küçücük!" },
      why: { ru: "Малыш вырастет до пяти сантиметров. В банке тесно, и вода в ней быстро станет грязной.", uk: "Малюк виросте до п’яти сантиметрів. У банці тісно, і вода в ній швидко стане брудною.", en: "The baby will grow to five centimetres. A jar is too cramped, and the water in it soon gets dirty.", tr: "Yavru beş santimetreye kadar büyüyecek. Kavanoz ona dar gelir, suyu da çabuk kirlenir." }
    },
    {
      id: "squirrel", ok: true, n: { ru: "Белка", uk: "Білка", en: "Squirrel", tr: "Sincap" },
      say: { ru: "Аквариум уже стоит. Мама и папа согласны и помогут менять воду.", uk: "Акваріум уже стоїть. Мама й тато згодні й допоможуть міняти воду.", en: "The tank is ready. Mum and Dad said yes and will help me change the water.", tr: "Akvaryum hazır. Annemle babam izin verdi, suyu değiştirmeme de yardım edecekler." },
      why: { ru: "Правильно. О питомце сначала договариваются со взрослыми.", uk: "Про домашнього улюбленця спершу домовляються з дорослими.", en: "Before you get a pet, you always talk to the grown-ups first.", tr: "Evcil hayvan almadan önce büyüklerle konuşulur." }
    },
    {
      id: "frog", ok: false, n: { ru: "Лягушка", uk: "Жабка", en: "Frog", tr: "Kurbağa" },
      say: { ru: "Выпущу её в пруд, пусть гуляет на воле!", uk: "Випущу його в ставок, хай гуляє на волі!", en: "I’ll let it go in the pond, so it can roam free!", tr: "Onu gölete bırakacağım, özgürce gezsin!" },
      why: { ru: "Никогда! Ампулярия чужая в наших прудах. Она или погибнет, или съест чужую еду и растения.", uk: "Ніколи! Ампулярія чужа в наших ставках. Вона або загине, або з’їсть чужу їжу й рослини.", en: "Never! Apple snails don’t belong in our ponds. It would either die or eat up the plants and other animals’ food.", tr: "Asla! Elma salyangozu bizim göletlerin yabancısıdır. Ya ölür ya da bitkileri ve başka hayvanların yiyeceğini yer." }
    },
    {
      id: "owl", ok: true, n: { ru: "Сова", uk: "Сова", en: "Owl", tr: "Baykuş" },
      say: { ru: "Я прочитала про улиток всё. Буду давать кабачок и следить за кальцием.", uk: "Я прочитала про равликів усе. Даватиму кабачок і стежитиму за кальцієм.", en: "I’ve read everything about snails. I’ll feed it courgette and make sure it gets calcium.", tr: "Salyangozlarla ilgili her şeyi okudum. Ona kabak vereceğim, kalsiyumunu da eksik etmeyeceğim." },
      why: { ru: "Вот это хозяйка! Сначала узнала, потом завела.", uk: "Оце господиня! Спершу дізналася, а потім завела.", en: "Now that’s a good owner! Learn first, get a snail later.", tr: "İşte iyi bir sahip! Önce öğrendi, sonra salyangoz almaya geldi." }
    },
    {
      id: "fox", ok: false, n: { ru: "Лиса", uk: "Лисиця", en: "Fox", tr: "Tilki" },
      say: { ru: "Заберу сразу сто штук, денег у меня полно! А куда их девать, придумаю потом.", uk: "Заберу одразу сто штук, грошей у мене повно! А куди їх подіти, придумаю потім.", en: "I’ll take all hundred, I’ve got loads of money! I’ll think about where to put them later.", tr: "Yüz tanesini birden alıyorum, param çok! Nereye koyacağımı sonra düşünürüm." },
      why: { ru: "Здесь платят не деньгами, а заботой. Сначала готовят дом, а потом приходят за улиткой.", uk: "Тут платять не грошима, а турботою. Спершу готують дім, а потім приходять по равлика.", en: "Here you pay with care, not money. First you get a home ready, then you come for a snail.", tr: "Burada para geçmez, ilgi ve sevgi geçer. Önce ev hazırlanır, sonra salyangoz almaya gelinir." }
    },
    {
      id: "penguin", ok: true, n: { ru: "Пингвин", uk: "Пінгвін", en: "Penguin", tr: "Penguen" },
      say: { ru: "Дома у меня холодно. Поэтому я купил для аквариума грелку, и там всегда плюс двадцать четыре.", uk: "Удома в мене холодно. Тому я купив для акваріума обігрівач, і там завжди плюс двадцять чотири.", en: "It’s cold at my place. So I bought a heater for the tank, and it’s always twenty-four degrees in there.", tr: "Benim evim soğuk. O yüzden akvaryuma ısıtıcı aldım, içi hep yirmi dört derece." },
      why: { ru: "Молодец! Ампулярии тепло от 21 до 26 градусов, а пингвин позаботился об этом заранее.", uk: "Молодець! Ампулярії тепло від 21 до 26 градусів, і пінгвін подбав про це заздалегідь.", en: "Clever Penguin! Apple snails like it between 21 and 26 degrees, and he thought of that in advance.", tr: "Aferin penguene! Elma salyangozu 21 ile 26 derece arasını sever, o da bunu önceden düşünmüş." }
    },
    {
      id: "hedgehog", ok: false, n: { ru: "Ёжик", uk: "Їжачок", en: "Hedgehog", tr: "Kirpi" },
      say: { ru: "Обожаю улиток! Особенно на ужин.", uk: "Обожнюю равликів! Особливо на вечерю.", en: "I love snails! Especially for dinner.", tr: "Salyangozlara bayılırım! Hele akşam yemeğinde." },
      why: { ru: "Ой, нет! Наши улитки — друзья, а не ужин.", uk: "Ой, ні! Наші равлики — друзі, а не вечеря.", en: "Oh no! Our snails are friends, not dinner.", tr: "Aman, sakın! Bizim salyangozlar arkadaşımız, akşam yemeğimiz değil." }
    }
  ],

  /* Линейка: сантиметры */
  sizes: [
    { cm: 7.2, who: { ru: "Уляна, 28 июля", uk: "Уляна, 28 липня", en: "Ulyana, 28 July", tr: "Ulyana, 28 Temmuz" }, note: { ru: "первая мерка, ещё до приезда", uk: "перша мірка, ще до приїзду", en: "first measurement, before she arrived", tr: "ilk ölçüm, daha bize gelmeden" } },
    { cm: 5, who: { ru: "Взрослая ампулярия", uk: "Доросла ампулярія", en: "Grown-up apple snail", tr: "Yetişkin elma salyangozu" }, note: { ru: "такими вырастут малыши", uk: "такими виростуть малюки", en: "the babies will get this big", tr: "yavrular bu kadar olacak" } },
    { cm: 20, who: { ru: "Самые большие ахатины", uk: "Найбільші ахатини", en: "The biggest land snails", tr: "En büyük dev salyangozlar" }, note: { ru: "бывают и такие великаны", uk: "бувають і такі велетні", en: "yes, giants like that exist", tr: "böyle devler de var" } }
  ],

  /* Дневник: date в виде ГГГГ-ММ-ДД, when можно написать словами */
  diary: [
    { date: "2026-07-30", icon: "snail", text: { ru: "Приехала Уляна. Раковина семь сантиметров! Бодрая, сразу стала всё разглядывать.", uk: "Приїхала Уляна. Мушля сім сантиметрів! Бадьора, одразу почала все роздивлятися.", en: "Ulyana arrived. Her shell is seven centimetres long! She was wide awake and started looking around at once.", tr: "Ulyana geldi. Kabuğu yedi santimetre! Capcanlıydı, hemen etrafı incelemeye başladı." } },
    { date: "2026-07-31", icon: "heart", text: { ru: "Уляна весь день просидела в земле. Оказывается, ахатины днём спят, а гуляют ночью.", uk: "Уляна цілий день просиділа в землі. Виявляється, ахатини вдень сплять, а гуляють уночі.", en: "Ulyana spent the whole day in the soil. It turns out giant snails sleep by day and go for walks at night.", tr: "Ulyana bütün gün toprağın içinde kaldı. Meğer dev salyangozlar gündüz uyur, gece gezermiş." } },
    { date: "2026-08-22", when: { ru: "Август", uk: "Серпень", en: "August", tr: "Ağustos" }, icon: "tank", photo: "aqua", text: { ru: "Появился аквариум, а в нём Ампуля и Пулька.", uk: "З’явився акваріум, а в ньому Ампуля й Пулька.", en: "We got a tank, with Ampulya and Pulka in it.", tr: "Bir akvaryumumuz oldu, içinde de Ampulya ile Pulka." } },
    { date: "2026-09-22", icon: "snail", photo: "snailik-1", text: { ru: "Приехал Снейлик. Ждали серебристую улитку, а он шоколадный. Оставили!", uk: "Приїхав Снейлик. Чекали на сріблястого равлика, а він шоколадний. Залишили!", en: "Snailik arrived. We expected a silvery snail, but he’s chocolate brown. We kept him!", tr: "Snailik geldi. Gümüş renkli bir salyangoz bekliyorduk, o ise çikolata renkli çıktı. Bizde kaldı!" } },
    { date: "2026-10-21", icon: "egg", text: { ru: "На крышке аквариума розовая кладка! Даня сам купил Ампуле и Пульке отдельный аквариум.", uk: "На кришці акваріума рожева кладка! Даня сам купив Ампулі й Пульці окремий акваріум.", en: "Pink eggs on the tank lid! Danya himself bought Ampulya and Pulka a tank of their own.", tr: "Akvaryumun kapağında pembe yumurtalar var! Danya, Ampulya ile Pulka’ya kendisi ayrı bir akvaryum aldı." } },
    { date: "2026-12-01", when: { ru: "Начало декабря", uk: "Початок грудня", en: "Early December", tr: "Aralık başı" }, icon: "house", text: { ru: "Похолодало. Уляна и Снейлик закрыли вход в раковину плёнкой и уснули на зиму. Мы их не будим.", uk: "Похолоднішало. Уляна і Снейлик закрили вхід у мушлю плівкою й заснули на зиму. Ми їх не будимо.", en: "It got colder. Ulyana and Snailik sealed their shells with a thin film and fell asleep for the winter. We don’t wake them.", tr: "Hava soğudu. Ulyana ile Snailik kabuklarının girişini ince bir zarla kapatıp kış uykusuna yattı. Onları uyandırmıyoruz." } },
    { date: "2026-12-20", when: { ru: "Декабрь", uk: "Грудень", en: "December", tr: "Aralık" }, icon: "egg", text: { ru: "Малыши ампулярии вылупились. Их почти сто!", uk: "Малюки ампулярії вилупилися. Їх майже сто!", en: "The baby apple snails have hatched. There are almost a hundred!", tr: "Elma salyangozu yavruları yumurtadan çıktı. Neredeyse yüz taneler!" } }
  ],

  rules: [
    { icon: "hand", t: { ru: "Берём нежно", uk: "Беремо ніжно", en: "Be gentle", tr: "Nazikçe tutarız" }, d: { ru: "Спящую не будим. Прилипла? Не тяни за раковину: смочи палец и подведи его под ногу.", uk: "Сплячого не будимо. Прилип? Не тягни за мушлю: змочи палець і підведи його під ногу.", en: "Never wake a sleeping snail. Is it stuck? Don’t pull the shell: wet your finger and slide it under the foot.", tr: "Uyuyanı uyandırmayız. Yapıştı mı? Kabuğundan çekme: Parmağını ıslat ve salyangozun ayağının altına kaydır." } },
    { icon: "soap", t: { ru: "Моем руки", uk: "Миємо руки", en: "Wash your hands", tr: "Ellerimizi yıkarız" }, d: { ru: "С мылом, каждый раз после улитки, аквариума и домика.", uk: "З милом, щоразу після равлика, акваріума й будиночка.", en: "With soap, every time you’ve touched a snail, the tank or the snail’s house.", tr: "Salyangoza, akvaryuma ya da salyangozun evine her dokunuştan sonra, sabunla." } },
    { icon: "nosalt", t: { ru: "Никакой соли", uk: "Жодної солі", en: "No salt", tr: "Tuz yasak" }, d: { ru: "Ни в еде, ни на руках, ни рядом с домиком.", uk: "Ні в їжі, ні на руках, ні біля будиночка.", en: "Not in the food, not on your hands, not near the house.", tr: "Salyangozun yemeğinde, ellerimizde ve evinin yakınında tuz olmaz." } },
    { icon: "warm", t: { ru: "Следим за теплом", uk: "Стежимо за теплом", en: "Keep them warm", tr: "Sıcak tutarız" }, d: { ru: "Ахатинам 21–23 градуса. Не на солнце и не на батарее.", uk: "Ахатинам 21–23 градуси. Не на сонці й не на батареї.", en: "21–23 °C for land snails. Not in the sun and not on a radiator.", tr: "Dev salyangozlara 21–23 derece iyi gelir. Güneşe ya da kaloriferin üstüne koymayız." } },
    { icon: "dish", t: { ru: "Вода каждый день", uk: "Вода щодня", en: "Water every day", tr: "Her gün su" }, d: { ru: "Свежая и мелкая. Стенки домика опрыскиваем.", uk: "Свіжа й мілка. Стінки будиночка обприскуємо.", en: "Fresh and shallow. And we spray the walls of the house.", tr: "Taze ve sığ. Salyangoz evinin duvarlarına da su püskürtürüz." } },
    { icon: "bone", t: { ru: "Кальций всегда", uk: "Кальцій завжди", en: "Always calcium", tr: "Kalsiyum hep var" }, d: { ru: "Без него раковина тонкая и ломкая.", uk: "Без нього мушля тонка й ламка.", en: "Without it the shell gets thin and brittle.", tr: "O olmazsa kabuk ince ve kırılgan olur." } },
    { icon: "core", t: { ru: "Убираем остатки", uk: "Прибираємо рештки", en: "Clear the leftovers", tr: "Artıkları toplarız" }, d: { ru: "Вчерашняя еда портится, и в домике заводится плесень.", uk: "Учорашня їжа псується, і в будиночку заводиться пліснява.", en: "Yesterday’s food goes bad, and then mould grows in the house.", tr: "Dünden kalan yemek bozulur, salyangozun evinde küf oluşur." } },
    { icon: "house", t: { ru: "Не выпускаем на улицу", uk: "Не випускаємо надвір", en: "Never set them free outside", tr: "Doğaya bırakmayız" }, d: { ru: "Ни улиток, ни яиц. Они из далёких тёплых стран и навредят здешней природе. Нужен новый дом? Ищем хозяина.", uk: "Ні равликів, ні яєць. Вони з далеких теплих країн і нашкодять тутешній природі. Потрібен новий дім? Шукаємо господаря.", en: "Not the snails and not the eggs. They come from faraway warm countries and would harm nature here. Need a new home? We look for an owner.", tr: "Ne salyangozları ne de yumurtaları. Uzak, sıcak ülkelerden geldiler ve buradaki doğaya zarar verirler. Yeni bir yuva mı gerek? Yeni bir sahip ararız." } }
  ],

  sources: [
    [{ ru: "RSPCA, памятка об ахатинах", uk: "RSPCA, пам’ятка про ахатин", en: "RSPCA, giant African land snails", tr: "RSPCA, Afrika dev salyangozu rehberi" }, "https://www.rspca.org.uk/documents/1494939/7712578/Giant+African+land+snails"],
    [{ ru: "Королевский ветеринарный колледж, памятка об ахатинах (2024)", uk: "Королівський ветеринарний коледж, пам’ятка про ахатин (2024)", en: "Royal Veterinary College, giant African land snail factsheet (2024)", tr: "Royal Veterinary College, Afrika dev salyangozu bilgi notu (2024)" }, "https://rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Giant%20african%20land%20snail%202024%20jh.pdf"],
    [{ ru: "Insect Lore, уход за ахатиной", uk: "Insect Lore, догляд за ахатиною", en: "Insect Lore, giant African land snail care", tr: "Insect Lore, Afrika dev salyangozu bakımı" }, "https://www.insectlore.co.uk/media/wysiwyg/downloads/Giant_African_Land_Snail_Instructions.pdf"],
    [{ ru: "Amateur Entomologists’ Society, ахатины", uk: "Amateur Entomologists’ Society, ахатини", en: "Amateur Entomologists’ Society, giant African land snails", tr: "Amateur Entomologists’ Society, Afrika dev salyangozları" }, "https://www.amentsoc.org/insects/caresheets/giant-african-land-snails.html"],
    ["Animal Diversity Web, Achatina fulica", "https://animaldiversity.org/accounts/Achatina_fulica"],
    [{ ru: "Aquarium Co-Op, уход за ампулярией", uk: "Aquarium Co-Op, догляд за ампулярією", en: "Aquarium Co-Op, mystery snail care", tr: "Aquarium Co-Op, elma salyangozu bakımı" }, "https://aquariumcoop.com/blogs/aquarium/mystery-snail"],
    [{ ru: "OATA, пресноводные улитки", uk: "OATA, прісноводні равлики", en: "OATA, freshwater snails", tr: "OATA, tatlı su salyangozları" }, "https://ornamentalfish.org/wp-content/uploads/Freshwater-shrimp-and-snails.pdf"],
    [{ ru: "Penn State Sea Grant, почему нельзя выпускать", uk: "Penn State Sea Grant, чому не можна випускати", en: "Penn State Sea Grant, why you must never release them", tr: "Penn State Sea Grant, neden doğaya bırakılmaz" }, "https://seagrant.psu.edu/wp-content/uploads/2025/07/Mystery-Snails-AIS-factsheet.pdf"]
  ]
};
