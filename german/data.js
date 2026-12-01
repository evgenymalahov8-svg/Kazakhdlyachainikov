/* Немецкий для чайников: данные курса. Формат — как в английском и испанском курсах.
   Слово: [немецкий (существительное — с артиклем), IPA Германия (DE), IPA Австрия (AT; "" если совпадает), перевод, пример, перевод примера]
   Задание грамматики: ["c", вопрос, "вар1|вар2|вар3", индекс верного, почему] · ["t", по-русски, "ответ1|ответ2", почему] · ["b", предложение, перевод, почему]
   Предложение практики: [немецкий, перевод, "другие верные варианты|…"]
   Внутренние ключи произношения: uk = DE (Германия), us = AT (Австрия).
   Порядок тем и грамматики — по учебнику DaF kompakt A1–B1 (Klett); тексты, слова и задания написаны для курса. */
window.DE = window.DE || { lessons: [] };
(function (DE) {
  var ACC = { uk: "DE", us: "AT" };
  function say(w, acc) { return "<button class='btn sm teal' type='button' data-say=\"" + w + "\"" + (acc ? " data-acc='" + acc + "'" : "") + ">▶ " + (acc ? ACC[acc] + " " : "") + w + "</button>"; }
  DE.say = say;
  DE.packs = [];

  DE.worlds = [
    { name: "Деревня Hallo", sub: "Уровни 1–6: приветствия, sein и правильные глаголы, числа, артикли der / die / das, время, месяцы.",
      plan: [[6, "Monate und Musik"]] },
    { name: "Рынок у ратуши", sub: "Уровни 7–12: семья и mein / dein, покупки и цены, können и müssen, хобби, спорт, «вчера я был…».",
      plan: [[7, "Meine Familie"], [8, "Im Supermarkt"], [9, "Ich kann, ich muss"], [10, "Hobbys"], [11, "Sport im Verein"], [12, "Gestern war ich…"]] },
    { name: "Квартал фахверка", sub: "Уровни 13–18: прошедшее Perfekt, поиск комнаты и мебель, выходные, одежда и цвета, просьбы и предложения.",
      plan: [[13, "Ich habe gemacht"], [14, "Ein Zimmer suchen"], [15, "Mein Wochenende"], [16, "Kleidung und Farben"], [17, "Mach mal!"], [18, "Sollen wir…?"]] },
    { name: "Альпийская дорога", sub: "Уровни 19–24: дорога по городу, где что находится, билеты, приглашения, искусство и планы.",
      plan: [[19, "Wo ist der Bahnhof?"], [20, "In der Stadt"], [21, "Am Automaten"], [22, "Eine Einladung"], [23, "Bilder und Kunst"], [24, "Was machst du morgen?"]] },
    { name: "Замок пира", sub: "Уровни 25–30: еда и напитки, ресторан, бронирование, вечеринка, согласие и отказ и финальный босс A1.",
      plan: [[25, "Essen und Trinken"], [26, "Im Restaurant"], [27, "Einen Tisch reservieren"], [28, "Eine kleine Party"], [29, "Zusagen und absagen"], [30, "Großes Finale!"]] }
  ];

  DE.sounds = [
    { t: "Гласные и умлауты", note: "Долгие и короткие гласные различают слова. Умлауты ä, ö, ü — отдельные звуки.", items: [
      ["aː", "Staat", "долгое «а»"], ["a", "Stadt", "короткое «а»"], ["ɛː", "spät", "ä — долгое открытое «э»"], ["øː", "schön", "ö — губы как для «о», язык как для «э»"],
      ["yː", "Tür", "ü — губы как для «у», язык как для «и»"], ["ə", "bitte", "безударное -e: короткое неясное «э»"]] },
    { t: "Сочетания гласных", note: "Читаются не по буквам: запомните их один раз.", items: [
      ["aɪ̯", "mein", "ei — «ай»"], ["iː", "Wien", "ie — долгое «и»"], ["ɔɪ̯", "heute", "eu и äu — «ой»"], ["aʊ̯", "Haus", "au — «ау»"]] },
    { t: "Согласные", note: "Этих правил хватит, чтобы прочитать почти любое слово.", items: [
      ["ç", "ich", "ch после e, i, ä, ö, ü, ei — мягкое «хь»"], ["x", "Buch", "ch после a, o, u, au — твёрдое «х»"], ["ʃ", "Schule", "sch — «ш»; st- и sp- в начале — «шт», «шп»"],
      ["ts", "Zeit", "z — «ц»"], ["v", "Wien", "w — «в»"], ["f", "Vater", "v — обычно «ф»"], ["ʁ", "rot", "r — горловое, как картавое «р»"], ["h", "Haus", "h в начале — выдох; после гласной не читается"]] },
    { t: "Оглушение на конце", note: "Звонкие согласные в конце слова и слога звучат глухо.", items: [
      ["t", "Tag", "g на конце — «к»: Tag — «так»"], ["p", "halb", "b на конце — «п»"], ["t", "Hund", "d на конце — «т»"]] }
  ];

  DE.soundTopics = [
    { t: "Германия (DE) и Австрия (AT)", html:
      "<p>В курсе у каждого слова транскрипция Германии, а где Австрия говорит иначе — вторая транскрипция. Литературный немецкий одинаково понимают в Германии, Австрии и Швейцарии.</p>" +
      "<table><tr><th>Что</th><th>Германия</th><th>Австрия (и юг Германии)</th></tr>" +
      "<tr><td>-ig в конце слова</td><td>/ɪç/: zwanzig /ˈtsvantsɪç/</td><td>/ɪk/: zwanzig /ˈtsvantsɪk/</td></tr>" +
      "<tr><td>China, Chemie</td><td>/ç/: /ˈçiːna/</td><td>/k/: /ˈkiːna/</td></tr>" +
      "<tr><td>Приветствие</td><td>Hallo, Guten Tag, Moin (север)</td><td>Grüß Gott, Servus, Grüß dich</td></tr>" +
      "<tr><td>Прощание</td><td>Tschüss</td><td>Baba, Servus, Pfiat di</td></tr>" +
      "<tr><td>Слова</td><td>Januar, Kartoffel, Tomate, Sahne</td><td>Jänner, Erdapfel, Paradeiser, Schlagobers</td></tr></table>" +
      "<p>Послушайте разницу: " + say("zwanzig", "uk") + " " + say("zwanzig", "us") + " " + say("Guten Tag", "uk") + " " + say("Grüß Gott", "us") + "</p>" +
      "<p class='brk'>В Швейцарии пишут без ß (Strasse вместо Straße) и говорят Grüezi, Velo (велосипед), Merci. Между собой швейцарцы говорят на диалектах, но литературный немецкий понимают все.</p>" },
    { t: "Ударение", html:
      "<p>В исконно немецких словах ударение почти всегда на <b>первом</b> слоге корня: <i>HEU-te, MOR-gen, AR-bei-ten</i>.</p>" +
      "<p>Приставки <b>be-, ge-, er-, ver-, zer-, ent-, emp-</b> ударения не берут: <i>be-SU-chen, ver-STE-hen</i>. Отделяемые приставки, наоборот, ударные: <i>AN-ru-fen, AUF-ste-hen</i>.</p>" +
      "<div class='why'><b>Заимствованные слова</b> часто ударны в конце: <i>Stu-DENT, Ter-MIN, Uni-ver-si-TÄT</i>. " + say("Student") + " " + say("Termin") + "</div>" },
    { t: "Интонация и порядок слов", html:
      "<p><b>↘ Утверждение и вопрос с вопросительным словом</b> — голос падает: <i>Woher kommst du↘?</i> " + say("Woher kommst du?") + "</p>" +
      "<p><b>↗ Вопрос «да/нет»</b> — глагол первым, голос в конце поднимается: <i>Kommst du aus Wien↗?</i> " + say("Kommst du aus Wien?") + "</p>" +
      "<p class='brk'>Существительные в немецком всегда пишутся с большой буквы. В ответах курса регистр букв не проверяется, но в письме он важен.</p>" }
  ];

  DE.about =
    "<h3>Что это</h3><p>«Немецкий для чайников» — бесплатный курс немецкого с нуля: основной курс из 30 уровней — до уровня <b>A1</b>, продолжение 31–180 — до <b>B1</b>. Он входит в проект «Языки для чайников» вместе с казахским, английским и испанским курсами.</p>" +
    "<h3>Какой немецкий</h3><p>Основа — литературный немецкий Германии. Где в Австрии говорят иначе, это отмечено: вторая транскрипция (AT), озвучка и пометки о словах (Januar — Jänner) и приветствиях (Grüß Gott). Про Швейцарию — в разделе «Звуки и чтение».</p>" +
    "<h3>Программа</h3><p>Порядок тем и грамматики сверен с учебником DaF kompakt A1–B1: уровни 1–30 — его ступень A1, уровни 31–90 — A2, уровни 91–180 — B1. Тексты, слова и задания составлены для этого курса.</p>" +
    "<h3>Как устроен уровень</h3><p>Каждый уровень: <b>разминка</b> (повторение через 1, 3, 7 и 14 дней) → <b>диалог на слух</b> → <b>слова</b> (10 новых, существительные — с артиклем) → <b>звуки</b> → <b>грамматика</b> с объяснением «почему» → <b>практика</b> (сборка и перевод предложений, ответы вслух, задача урока) → <b>босс-тест</b> (нужно 80%). Уровень занимает 30–45 минут, блоки сохраняются.</p>" +
    "<h3>Что готово</h3><p>Уровни 1–5 уже открыты: это пилот курса. Остальные пишутся и будут появляться по очереди.</p>" +
    "<h3>Как набирать ä, ö, ü, ß</h3><p>На телефоне — долгим нажатием на a, o, u, s. Можно писать и ae, oe, ue, ss: ответ засчитается. Если умлаут забыт совсем (schon вместо schön), курс засчитает ответ, но покажет правильное написание.</p>" +
    "<h3>Озвучка и микрофон</h3><p>Слова и диалоги озвучивает голос вашего браузера или телефона. Немецкий голос Германии есть почти везде, австрийский — не на всех устройствах. Проверка «Повторить вслух» сравнивает распознанный текст, а не звуки, — это ориентир.</p>" +
    "<h3>Прогресс</h3><p>Хранится только в этом браузере, отдельно от других курсов. Перенести его можно кодом в «Профиле и настройках».</p>" +
    "<h3>Кто сделал</h3><p>Сайт создан студенткой, которая поступила учиться в Республику Казахстан и сама не казашка. Немецкий для автора не родной, поэтому в текстах возможны ошибки — если заметите, напишите в поддержку. Сайт не заменяет учителя и не выдаёт сертификатов.</p>" +
    "<p><b>Не для коммерческого использования:</b> только для развлекательных и познавательных целей. Здесь нет рекламы, платных разделов и продаж.</p><p>Автор: Сулустанова Анжелина.</p>";

  var A = DE.lessons;

  // ===================== МИР 1 =====================
  A.push({ id: 1, world: 1, en: "Hallo!", ru: "Привет и знакомство", topic: "Приветствия",
    goal: "Поздороваться и попрощаться, представиться, спросить имя на «ты» и на «вы», поблагодарить.",
    w: [
      ["hallo", "ˈhalo", "", "привет; здравствуйте", "Hallo, Anna!", "Привет, Анна!"],
      ["guten Tag", "ˈɡuːtn̩ ˈtaːk", "", "добрый день; здравствуйте", "Guten Tag, Frau Müller!", "Добрый день, госпожа Мюллер!"],
      ["guten Morgen", "ˈɡuːtn̩ ˈmɔʁɡn̩", "", "доброе утро", "Guten Morgen! Wie geht's?", "Доброе утро! Как дела?"],
      ["tschüss", "tʃʏs", "", "пока", "Tschüss, bis morgen!", "Пока, до завтра!"],
      ["auf Wiedersehen", "aʊ̯f ˈviːdɐˌzeːən", "", "до свидания", "Auf Wiedersehen, Herr Klein!", "До свидания, господин Кляйн!"],
      ["danke", "ˈdaŋkə", "", "спасибо", "Danke schön!", "Большое спасибо!"],
      ["bitte", "ˈbɪtə", "", "пожалуйста (и в просьбе, и в ответ на «спасибо»)", "Ein Wasser, bitte.", "Воды, пожалуйста."],
      ["Entschuldigung", "ɛntˈʃʊldɪɡʊŋ", "", "извините", "Entschuldigung, wie heißen Sie?", "Извините, как вас зовут?"],
      ["ich heiße", "ɪç ˈhaɪ̯sə", "", "меня зовут", "Ich heiße Anna.", "Меня зовут Анна."],
      ["freut mich", "ˈfʁɔɪ̯t mɪç", "", "очень приятно", "Freut mich, Tom!", "Очень приятно, Том!"]
    ],
    p: { t: "ei, ie и eu: читаются не по буквам", ipa: "/aɪ̯/ /iː/ /ɔɪ̯/",
      html: "<p><b>ei</b> читается как «ай»: <i>heiße, mein, zwei</i>. <b>ie</b> — как долгое «и»: <i>Wien, Wiedersehen, Lied</i>. " + say("heiße") + " " + say("Wiedersehen") + "</p>" +
        "<p><b>eu</b> (и <b>äu</b>) — как «ой»: <i>freut, heute, Deutschland</i>. " + say("freut mich") + " " + say("Deutschland") + "</p>" +
        "<div class='why'><b>Как не перепутать ei и ie?</b> Читайте <b>вторую</b> букву: ei → «ай» (как в английском my), ie → «и». <b>Wein</b> (вино) и <b>Wien</b> (Вена) отличаются только этим.</div>" +
        "<h3>ß и ss</h3><p>Буква <b>ß</b> («эсцет») всегда читается как глухое «с»: <i>heißen</i> — «хайсэн». Одна s перед гласной звучит звонко, как «з»: <i>Sie</i> — «зи». В Швейцарии вместо ß пишут ss.</p>",
      ukus: "звуки одинаковые. В Австрии и на юге Германии вместо Guten Tag часто говорят Grüß Gott, а вместо Tschüss — Servus или Baba. " + say("Grüß Gott", "us") + " " + say("Servus", "us"),
      pairs: [["Wein", "Wien"], ["Leid", "Lied"], ["Reise", "Riese"]], drill: ["heiße", "Wiedersehen", "freut", "tschüss", "bitte"] },
    g: { t: "Знакомство: ich heiße… / ich bin…, du и Sie",
      html: "<p><b>Ich heiße Anna.</b> — Меня зовут Анна. Дословно: «Я зовусь Анна». Можно и короче: <b>Ich bin Anna.</b> — Я Анна.</p>" +
        "<table><tr><th>Кто</th><th>heißen</th><th>Вопрос</th></tr>" +
        "<tr><td>ich (я)</td><td>heiß<b>e</b></td><td>—</td></tr>" +
        "<tr><td>du (ты)</td><td>heiß<b>t</b></td><td>Wie heißt du?</td></tr>" +
        "<tr><td>Sie (вы, вежливо)</td><td>heiß<b>en</b></td><td>Wie heißen Sie?</td></tr></table>" +
        "<div class='why'><b>Почему окончание меняется?</b> Немецкий глагол показывает, кто действует: <b>-e</b> — я, <b>-st</b> — ты (у heißen просто -t, потому что корень уже кончается на ß), <b>-en</b> — вы (вежливо). Но местоимение всё равно нужно: «Heiße Anna» без ich — ошибка.</div>" +
        "<div class='why'><b>du или Sie?</b> <b>du</b> — с друзьями, детьми, родственниками, одногруппниками. <b>Sie</b> (всегда с большой буквы) — со взрослыми незнакомыми людьми, преподавателем, в магазине и офисе. Не знаете, что выбрать, — говорите Sie: на «ты» вам предложат перейти сами.</div>" +
        "<div class='why'><b>bitte — два значения.</b> В просьбе: <i>Ein Wasser, bitte</i> — «воды, пожалуйста». В ответ на «спасибо»: <i>—Danke! —Bitte!</i> — «не за что». В отличие от английского и испанского, слово одно.</div>" +
        "<p class='brk'>Guten Morgen — до 10–11 часов, Guten Tag — днём, Guten Abend — вечером, Gute Nacht — перед сном.</p>",
      tasks: [
        ["c", "Ich ___ Anna.", "heiße|heißt|heißen", 0, "С <b>ich</b> окончание <b>-e</b>: ich heiß<b>e</b>."],
        ["c", "Wie ___ du?", "heißt|heiße|heißen", 0, "С <b>du</b> — heiß<b>t</b>."],
        ["c", "Wie heißen ___? (вежливо, к преподавателю)", "Sie|du|ich", 0, "Вежливое «вы» — <b>Sie</b>, с большой буквы."],
        ["c", "—Danke! —___", "Bitte!|Tschüss!|Hallo!", 0, "В ответ на «спасибо» — <b>bitte</b> (не за что)."],
        ["c", "Вы встречаете преподавателя в 8 утра:", "Guten Morgen!|Tschüss!|Gute Nacht!", 0, "Утром — <b>Guten Morgen</b>."],
        ["c", "Как попрощаться с другом?", "Tschüss!|Guten Tag!|Freut mich!", 0, "С друзьями — <b>tschüss</b>. Официально — auf Wiedersehen."],
        ["c", "Как правильно: «Я Том»?", "Ich bin Tom.|Bin Tom.|Ich Tom.", 0, "В немецком нужны и местоимение, и глагол: <b>Ich bin</b> Tom."],
        ["t", "Меня зовут Анна.", "Ich heiße Anna.|Ich bin Anna.", "Ich heiße… или Ich bin…"],
        ["t", "Как вас зовут?", "Wie heißen Sie?", "Вежливо: Sie + heißen."],
        ["b", "Guten Tag, ich heiße Tom.", "Добрый день, меня зовут Том.", "Приветствие, потом ich heiße…"]
      ] },
    d: { t: "Первый день на курсе",
      l: [["A", "Hallo! Ich heiße Jonas. Und wie heißt du?", "Привет! Меня зовут Йонас. А как тебя зовут?"], ["B", "Hallo, Jonas. Ich bin Aigerim.", "Привет, Йонас. Я Айгерим."], ["A", "Freut mich, Aigerim. Wie schreibt man das?", "Очень приятно, Айгерим. Как это пишется?"],
        ["B", "A, I, G, E, R, I, M.", "А, И, Гэ, Е, Эр, И, Эм."], ["A", "Danke!", "Спасибо!"], ["B", "Bitte! Bis morgen!", "Не за что! До завтра!"], ["A", "Tschüss!", "Пока!"]],
      q: [["Как зовут девушку?", "Айгерим|Йонас|Анна", 0, "B: Ich bin Aigerim."], ["О чём спрашивает Йонас?", "Как пишется её имя|Откуда она|Сколько ей лет", 0, "Wie schreibt man das? — как это пишется?"], ["Что Айгерим отвечает на «Danke»?", "Bitte|Danke|Hallo", 0, "На «спасибо» отвечают bitte."]] },
    s: [["Hallo, ich heiße Anna.", "Привет, меня зовут Анна.", "Hallo, ich bin Anna."], ["Freut mich.", "Очень приятно."], ["Danke, tschüss!", "Спасибо, пока!", "Danke und tschüss!"]]
  });

  A.push({ id: 2, world: 1, en: "Woher kommst du?", ru: "Откуда ты: sein и правильные глаголы", topic: "Люди и страны",
    goal: "Сказать, откуда вы и где живёте, спросить об этом собеседника, задать вопрос «да/нет».",
    w: [
      ["kommen", "ˈkɔmən", "", "приходить; быть родом (kommen aus — быть из)", "Ich komme aus Kasachstan.", "Я из Казахстана."],
      ["wohnen", "ˈvoːnən", "", "жить (где-то)", "Wo wohnst du?", "Где ты живёшь?"],
      ["aus", "aʊ̯s", "", "из (откуда)", "Sie kommt aus Wien.", "Она из Вены."],
      ["in", "ɪn", "", "в", "Ich wohne in Almaty.", "Я живу в Алматы."],
      ["das Land", "das lant", "", "страна", "Kasachstan ist ein großes Land.", "Казахстан — большая страна."],
      ["die Stadt", "diː ʃtat", "", "город", "Berlin ist eine Stadt.", "Берлин — это город."],
      ["Deutschland", "ˈdɔɪ̯tʃlant", "", "Германия", "Jonas wohnt in Deutschland.", "Йонас живёт в Германии."],
      ["Österreich", "ˈøːstəʁaɪ̯ç", "", "Австрия", "Wien liegt in Österreich.", "Вена находится в Австрии."],
      ["der Student", "deːɐ̯ ʃtuˈdɛnt", "", "студент", "Er ist Student.", "Он студент."],
      ["die Studentin", "diː ʃtuˈdɛntɪn", "", "студентка", "Ich bin Studentin.", "Я студентка."]
    ],
    p: { t: "ch, sch: три разных звука", ipa: "/ç/ /x/ /ʃ/",
      html: "<p><b>ch</b> после e, i, ä, ö, ü, ei, eu и согласных — мягкое <b>/ç/</b>: как будто шёпотом говорите «хь» с улыбкой. <i>ich, mich, Österreich</i>. " + say("ich") + " " + say("Österreich") + "</p>" +
        "<p><b>ch</b> после a, o, u, au — твёрдое <b>/x/</b>, как русское «х»: <i>Buch, acht, auch</i>. " + say("Buch") + " " + say("auch") + "</p>" +
        "<p><b>sch</b> — <b>/ʃ/</b>, как «ш»: <i>Deutschland, schön</i>. А <b>st</b> и <b>sp</b> в начале слова читаются как «шт» и «шп»: <i>Student, Stadt, sprechen</i>. " + say("Student") + " " + say("Stadt") + "</p>" +
        "<div class='why'><b>Почему важно:</b> «ich» с твёрдым «х» звучит грубо, а с «ш» — как другое слово. <b>Kirche</b> (церковь) и <b>Kirsche</b> (вишня), <b>mich</b> (меня) и <b>misch</b> (смешивай) различаются именно /ç/ и /ʃ/.</div>",
      ukus: "ich и ach звучат одинаково. Но в Австрии и на юге Германии ch в начале слов звучит как «к»: China — «кина», Chemie — «кеми». " + say("China", "uk") + " " + say("China", "us"),
      pairs: [["Kirche", "Kirsche"], ["mich", "misch"], ["Fläche", "Flasche"]], drill: ["ich", "Österreich", "Buch", "Deutschland", "Student"] },
    g: { t: "sein и правильные глаголы; порядок слов",
      html: "<table><tr><th>Кто</th><th>sein (быть)</th><th>wohnen</th><th>kommen</th></tr>" +
        "<tr><td>ich (я)</td><td>bin</td><td>wohn<b>e</b></td><td>komm<b>e</b></td></tr>" +
        "<tr><td>du (ты)</td><td>bist</td><td>wohn<b>st</b></td><td>komm<b>st</b></td></tr>" +
        "<tr><td>er, sie, es (он, она, оно)</td><td>ist</td><td>wohn<b>t</b></td><td>komm<b>t</b></td></tr>" +
        "<tr><td>wir (мы)</td><td>sind</td><td>wohn<b>en</b></td><td>komm<b>en</b></td></tr>" +
        "<tr><td>ihr (вы, друзья)</td><td>seid</td><td>wohn<b>t</b></td><td>komm<b>t</b></td></tr>" +
        "<tr><td>sie, Sie (они; вы вежливо)</td><td>sind</td><td>wohn<b>en</b></td><td>komm<b>en</b></td></tr></table>" +
        "<div class='why'><b>Как образуются формы?</b> Отбросьте <b>-en</b> от словарной формы (wohn-en) и добавьте окончание лица. Глагол <b>sein</b> неправильный — его формы нужно просто запомнить, как русские «есть, был».</div>" +
        "<h3>Глагол — на втором месте</h3><p>В утверждении и в вопросе с вопросительным словом спрягаемый глагол всегда <b>второй</b>: <i>Ich <b>komme</b> aus Almaty. Woher <b>kommst</b> du? Heute <b>wohne</b> ich in Berlin.</i></p>" +
        "<div class='why'><b>Почему «Heute wohne ich», а не «Heute ich wohne»?</b> Второе место занимает глагол, а не подлежащее. Если первым стоит другое слово (heute — сегодня), подлежащее уходит за глагол.</div>" +
        "<h3>Вопрос «да/нет» — глагол первым</h3><p><i>Du wohnst in Wien.</i> → <i><b>Wohnst</b> du in Wien?</i> Ответ: <i>Ja. / Nein, ich wohne in Graz.</i></p>" +
        "<p class='brk'>Перед профессией и национальностью артикль не нужен: Ich bin Student. Woher? — aus + страна или город: aus Kasachstan, aus Wien.</p>",
      tasks: [
        ["c", "Ich ___ aus Kasachstan.", "komme|kommst|kommt", 0, "С <b>ich</b> — окончание <b>-e</b>."],
        ["c", "Woher ___ du?", "kommst|komme|kommen", 0, "С <b>du</b> — <b>-st</b>: kommst."],
        ["c", "Er ___ in Berlin.", "wohnt|wohnst|wohne", 0, "<b>er</b> → окончание <b>-t</b>."],
        ["c", "Wir ___ Studenten.", "sind|seid|ist", 0, "<b>wir</b> → <b>sind</b>."],
        ["c", "___ du Student?", "Bist|Ist|Sind", 0, "Вопрос «да/нет»: глагол первым; du → <b>bist</b>."],
        ["c", "Ihr ___ aus Wien?", "seid|sind|seit", 0, "<b>ihr</b> → <b>seid</b>. (seit — другое слово, «с тех пор как».)"],
        ["c", "Какой порядок слов верный?", "Heute wohne ich in Graz.|Heute ich wohne in Graz.|Heute in Graz ich wohne.", 0, "Глагол — второй, подлежащее — после него."],
        ["t", "Я живу в Алматы.", "Ich wohne in Almaty.", "ich + wohne + in."],
        ["t", "Откуда вы? (вежливо)", "Woher kommen Sie?", "Woher + глагол + Sie."],
        ["b", "Sie kommt aus Österreich.", "Она из Австрии.", "sie (она) + kommt + aus."]
      ] },
    d: { t: "Откуда ты?",
      l: [["A", "Woher kommst du, Aigerim?", "Откуда ты, Айгерим?"], ["B", "Ich komme aus Kasachstan, aus Almaty. Und du?", "Я из Казахстана, из Алматы. А ты?"], ["A", "Ich komme aus Österreich, aus Wien.", "Я из Австрии, из Вены."],
        ["B", "Wohnst du jetzt in Berlin?", "Ты сейчас живёшь в Берлине?"], ["A", "Ja, ich wohne in Berlin. Ich bin Student.", "Да, я живу в Берлине. Я студент."], ["B", "Ich bin auch Studentin!", "Я тоже студентка!"]],
      q: [["Откуда Йонас?", "Из Вены|Из Берлина|Из Алматы", 0, "Ich komme aus Österreich, aus Wien."], ["Где он живёт сейчас?", "В Берлине|В Вене|Не сказано", 0, "Ja, ich wohne in Berlin."], ["Кто Айгерим?", "Студентка|Преподавательница|Не сказано", 0, "Ich bin auch Studentin."]] },
    s: [["Ich komme aus Kasachstan.", "Я из Казахстана."], ["Wo wohnst du?", "Где ты живёшь?"], ["Wir sind Studenten.", "Мы студенты."]]
  });

  A.push({ id: 3, world: 1, en: "Zahlen", ru: "Числа, возраст и телефон", topic: "Числа",
    goal: "Считать до ста, назвать возраст и номер телефона, продиктовать имя по буквам.",
    w: [
      ["null", "nʊl", "", "ноль", "Null, eins, zwei…", "Ноль, один, два…"],
      ["eins", "aɪ̯ns", "", "один (при счёте)", "Eins, zwei, drei!", "Раз, два, три!"],
      ["zwei", "tsvaɪ̯", "", "два", "Ich habe zwei Brüder.", "У меня два брата."],
      ["drei", "dʁaɪ̯", "", "три", "Es ist drei Uhr.", "Сейчас три часа."],
      ["zehn", "tseːn", "", "десять", "Das kostet zehn Euro.", "Это стоит десять евро."],
      ["zwölf", "tsvœlf", "", "двенадцать", "Er ist zwölf Jahre alt.", "Ему двенадцать лет."],
      ["zwanzig", "ˈtsvantsɪç", "ˈtsvantsɪk", "двадцать", "Ich bin zwanzig Jahre alt.", "Мне двадцать лет."],
      ["einundzwanzig", "ˈaɪ̯nʊntˌtsvantsɪç", "ˈaɪ̯nʊntˌtsvantsɪk", "двадцать один", "Sie ist einundzwanzig.", "Ей двадцать один год."],
      ["hundert", "ˈhʊndɐt", "", "сто", "Das kostet hundert Euro.", "Это стоит сто евро."],
      ["die Telefonnummer", "diː teleˈfoːnˌnʊmɐ", "", "номер телефона", "Wie ist deine Telefonnummer?", "Какой у тебя номер телефона?"]
    ],
    p: { t: "Z, W и V", ipa: "/ts/ /v/ /f/",
      html: "<p><b>z</b> читается как <b>«ц»</b>: <i>zwei, zehn, zwölf</i>. " + say("zwei") + " " + say("zehn") + "</p>" +
        "<p><b>w</b> — как русское <b>«в»</b>: <i>Wien, wohnen</i>. А <b>v</b> — чаще как <b>«ф»</b>: <i>vier, Vater</i>. " + say("Wien") + " " + say("vier") + "</p>" +
        "<div class='why'><b>Почему важно:</b> <b>Zeit</b> (время) и <b>seit</b> (с тех пор), <b>Zoo</b> (зоопарк) и <b>so</b> (так), <b>Wein</b> (вино) и <b>Bein</b> (нога) различаются этими звуками. Буква s перед гласной звучит звонко, как «з».</div>",
      ukus: "это главное различие в числах: в Германии -ig в конце звучит как мягкое «ихь» (zwanzig — «цванцихь»), в Австрии и на юге — как «ик» («цванцик»). " + say("zwanzig", "uk") + " " + say("zwanzig", "us"),
      pairs: [["Zeit", "seit"], ["Zoo", "so"], ["Wein", "Bein"]], drill: ["zwei", "zehn", "zwölf", "zwanzig", "vier"] },
    g: { t: "Числа 0–100, возраст и телефон",
      html: "<table><tr><th>0–12</th><th>13–19</th><th>Десятки</th></tr>" +
        "<tr><td>0 null, 1 eins, 2 zwei, 3 drei</td><td>13 dreizehn, 14 vierzehn</td><td>20 zwanzig, 30 <b>dreißig</b></td></tr>" +
        "<tr><td>4 vier, 5 fünf, 6 sechs</td><td>15 fünfzehn, 16 <b>sechzehn</b></td><td>40 vierzig, 50 fünfzig</td></tr>" +
        "<tr><td>7 sieben, 8 acht, 9 neun</td><td>17 <b>siebzehn</b>, 18 achtzehn</td><td>60 <b>sechzig</b>, 70 <b>siebzig</b></td></tr>" +
        "<tr><td>10 zehn, 11 elf, 12 zwölf</td><td>19 neunzehn</td><td>80 achtzig, 90 neunzig, 100 hundert</td></tr></table>" +
        "<div class='why'><b>Как читать 21–99?</b> Сначала единицы, потом десятки, через <b>und</b> («и»), одним словом: 21 = <b>ein-und-zwanzig</b> («один-и-двадцать»), 47 = <b>sieben-und-vierzig</b>. Поэтому, услышав число, записывайте цифры справа налево: сначала 7, потом 4.</div>" +
        "<p>Выделены неправильные формы: в 16, 17, 60, 70 «теряется» часть слова (sechs → sech-, sieben → sieb-), а 30 пишется через ß.</p>" +
        "<h3>Возраст — через sein</h3><p><b>Ich bin zwanzig Jahre alt.</b> — Мне двадцать лет. Дословно: «Я двадцать лет старый». Можно короче: <i>Ich bin zwanzig.</i> Вопрос: <b>Wie alt bist du?</b> / <b>Wie alt sind Sie?</b></p>" +
        "<h3>Телефон</h3><p><b>Wie ist deine Telefonnummer?</b> Номер диктуют по одной цифре или парами: <i>null – eins – sieben…</i>. По телефону вместо zwei часто говорят <b>zwo</b>, чтобы не спутать с drei.</p>" +
        "<p class='brk'>При счёте «один» — eins, а перед существительным — ein / eine: ein Bruder, eine Schwester.</p>",
      tasks: [
        ["c", "21 —", "einundzwanzig|zwanzigeins|zweiundzwanzig", 0, "Сначала единицы, потом десятки: <b>ein-und-zwanzig</b>."],
        ["c", "30 —", "dreißig|dreizig|dreizehn", 0, "30 — неправильная форма: <b>dreißig</b> с ß. dreizehn — это 13."],
        ["c", "13 —", "dreizehn|dreißig|zehndrei", 0, "13–19: единицы + zehn: <b>drei-zehn</b>."],
        ["c", "Ich ___ neunzehn Jahre alt.", "bin|habe|heiße", 0, "Возраст в немецком — через <b>sein</b>: ich bin … Jahre alt."],
        ["c", "Wie alt ___ du?", "bist|hast|ist", 0, "du → <b>bist</b>."],
        ["c", "17 —", "siebzehn|siebenzehn|siebzig", 0, "В 17 sieben сокращается: <b>sieb-zehn</b>. siebzig — 70."],
        ["c", "Вы слышите «sechsundvierzig». Это…", "46|64|406", 0, "Единицы первыми: sechs (6) und vierzig (40) = <b>46</b>."],
        ["t", "Мне двадцать лет.", "Ich bin zwanzig Jahre alt.|Ich bin zwanzig.|Ich bin 20 Jahre alt.|Ich bin 20.", "ich bin + число + Jahre alt."],
        ["t", "Какой у тебя номер телефона?", "Wie ist deine Telefonnummer?|Wie ist deine Nummer?", "Wie ist deine Telefonnummer?"],
        ["b", "Sie ist zweiundzwanzig Jahre alt.", "Ей двадцать два года.", "sein + число + Jahre alt."]
      ] },
    d: { t: "Запись на языковой курс",
      l: [["A", "Guten Tag! Wie ist Ihr Name, bitte?", "Добрый день! Как ваше имя, пожалуйста?"], ["B", "Ich heiße Aigerim Sadykova.", "Меня зовут Айгерим Садыкова."], ["A", "Wie schreibt man Sadykova?", "Как пишется «Садыкова»?"],
        ["B", "S, A, D, Y, K, O, V, A.", "Эс, А, Дэ, Ипсилон, Ка, О, Фау, А."], ["A", "Danke. Wie alt sind Sie?", "Спасибо. Сколько вам лет?"], ["B", "Ich bin neunzehn Jahre alt.", "Мне девятнадцать лет."], ["A", "Und Ihre Telefonnummer?", "А ваш номер телефона?"], ["B", "Null, eins, sieben, sechs, drei, vier, fünf.", "Ноль, один, семь, шесть, три, четыре, пять."], ["A", "Danke schön!", "Большое спасибо!"]],
      q: [["Сколько лет Айгерим?", "19|90|9", 0, "Ich bin neunzehn Jahre alt."], ["Где происходит разговор?", "На записи в языковой курс|В кафе|На вокзале", 0, "Спрашивают имя, возраст и телефон — это анкета."], ["Что она диктует в конце?", "Номер телефона|Адрес|Дату рождения", 0, "Und Ihre Telefonnummer?"]] },
    s: [["Ich bin zwanzig Jahre alt.", "Мне двадцать лет.", "Ich bin 20 Jahre alt."], ["Wie alt bist du?", "Сколько тебе лет?"], ["Meine Telefonnummer ist null, eins, zwei.", "Мой номер телефона: ноль, один, два.", "Meine Nummer ist null, eins, zwei."]]
  });

  A.push({ id: 4, world: 1, en: "Der, die, das", ru: "Артикли, множественное число, nicht и kein", topic: "Вещи вокруг",
    goal: "Назвать вещь с правильным артиклем, сказать «два, три…» во множественном числе и ответить «нет, это не…».",
    w: [
      ["der Tisch", "deːɐ̯ tɪʃ", "", "стол", "Der Tisch ist neu.", "Стол новый."],
      ["der Stuhl", "deːɐ̯ ʃtuːl", "", "стул", "Das ist ein Stuhl.", "Это стул."],
      ["der Schlüssel", "deːɐ̯ ˈʃlʏsl̩", "", "ключ", "Wo ist der Schlüssel?", "Где ключ?"],
      ["der Kuli", "deːɐ̯ ˈkuːli", "", "ручка (шариковая)", "Hast du einen Kuli?", "У тебя есть ручка?"],
      ["die Lampe", "diː ˈlampə", "", "лампа", "Die Lampe ist kaputt.", "Лампа сломана."],
      ["die Tasche", "diː ˈtaʃə", "", "сумка", "Das ist meine Tasche.", "Это моя сумка."],
      ["die Uhr", "diː uːɐ̯", "", "часы", "Die Uhr ist alt.", "Часы старые."],
      ["das Buch", "das buːx", "", "книга", "Das Buch ist gut.", "Книга хорошая."],
      ["das Heft", "das hɛft", "", "тетрадь", "Ich brauche ein Heft.", "Мне нужна тетрадь."],
      ["das Handy", "das ˈhɛndi", "", "мобильный телефон", "Das Handy ist neu.", "Телефон новый."]
    ],
    p: { t: "Умлауты ü и ö", ipa: "/yː/ /ʏ/ /øː/",
      html: "<p><b>ü</b>: скажите «и», не двигая языком, вытяните губы трубочкой, как для «у». Получится <b>/yː/</b>: <i>Tür, für, Schlüssel</i>. " + say("Tür") + " " + say("Schlüssel") + "</p>" +
        "<p><b>ö</b>: скажите «э» и округлите губы, как для «о»: <b>/øː/</b> — <i>schön, Österreich</i>. " + say("schön") + "</p>" +
        "<div class='why'><b>Почему важно:</b> умлаут меняет слово. <b>Tür</b> (дверь) — <b>Tier</b> (животное), <b>schön</b> (красивый) — <b>schon</b> (уже), <b>Mütter</b> (матери) — <b>Mutter</b> (мать). Множественное число часто образуется именно умлаутом: Buch — Bücher.</div>",
      ukus: "умлауты одинаковые. Различаются слова: в Германии das Handy, в Швейцарии das Natel; в Германии die Tüte (пакет), в Австрии das Sackerl.",
      pairs: [["Tür", "Tier"], ["schön", "schon"], ["Mütter", "Mutter"]], drill: ["Schlüssel", "Tür", "schön", "Bücher", "Österreich"] },
    g: { t: "der, die, das; ein, eine; множественное; nicht и kein",
      html: "<p>У каждого немецкого существительного свой род: мужской (<b>der</b>), женский (<b>die</b>) или средний (<b>das</b>). Род часто не совпадает с русским: <i>die Uhr</i> (часы), <i>das Buch</i> (книга), <i>der Tisch</i> (стол).</p>" +
        "<div class='why'><b>Как запомнить род?</b> Учите слово только вместе с артиклем: не «Tisch», а «der Tisch». Есть подсказки: слова на <b>-e</b> чаще die (die Lampe, die Tasche), на <b>-ung, -heit, -keit</b> — всегда die, на <b>-chen</b> — всегда das (das Mädchen — девочка).</div>" +
        "<table><tr><th></th><th>der</th><th>die</th><th>das</th><th>множественное</th></tr>" +
        "<tr><td>«этот самый»</td><td>der Tisch</td><td>die Lampe</td><td>das Buch</td><td><b>die</b> Tische, Lampen, Bücher</td></tr>" +
        "<tr><td>«какой-то, один»</td><td>ein Tisch</td><td>eine Lampe</td><td>ein Buch</td><td>— Tische (без артикля)</td></tr>" +
        "<tr><td>«ни одного, не»</td><td>kein Tisch</td><td>keine Lampe</td><td>kein Buch</td><td>keine Tische</td></tr></table>" +
        "<div class='why'><b>Множественное число</b> во всех родах — с артиклем <b>die</b>. Но окончание у каждого слова своё: Tisch → Tisch<b>e</b>, Lampe → Lampe<b>n</b>, Buch → B<b>ü</b>ch<b>er</b>, Handy → Handy<b>s</b>. Его тоже учат вместе со словом.</div>" +
        "<h3>nicht или kein?</h3><p><b>kein</b> отрицает существительное, перед которым стояло бы ein или ничего: <i>Das ist ein Handy. → Das ist <b>kein</b> Handy.</i> <b>nicht</b> отрицает всё остальное — глагол, прилагательное, слово с der/die/das: <i>Das Buch ist <b>nicht</b> neu. Ich wohne <b>nicht</b> hier.</i></p>" +
        "<p class='brk'>Существительные в немецком всегда с большой буквы: der Tisch, das Buch. В ответах курса это не проверяется, но в письме важно.</p>",
      tasks: [
        ["c", "___ Lampe", "die|der|das", 0, "Слова на <b>-e</b> чаще женского рода: <b>die</b> Lampe."],
        ["c", "___ Buch", "das|der|die", 0, "Buch — средний род: <b>das</b> Buch. Это нужно запомнить."],
        ["c", "Das ist ___ Tisch. (впервые, «какой-то»)", "ein|eine|einen", 0, "der Tisch → <b>ein</b> Tisch."],
        ["c", "Das ist ___ Tasche.", "eine|ein|einer", 0, "die Tasche → <b>eine</b> Tasche."],
        ["c", "das Buch → zwei ___", "Bücher|Buchs|Buche", 0, "Множественное от Buch — <b>Bücher</b>: с умлаутом и -er."],
        ["c", "Das ist ___ Handy, das ist ein Buch.", "kein|nicht|keine", 0, "Отрицаем существительное с ein → <b>kein</b>. das Handy → kein Handy."],
        ["c", "Das Buch ist ___ neu.", "nicht|kein|keine", 0, "Отрицаем прилагательное neu → <b>nicht</b>."],
        ["t", "Это не стол.", "Das ist kein Tisch.", "ein Tisch → kein Tisch."],
        ["t", "Где ключ?", "Wo ist der Schlüssel?|Wo ist mein Schlüssel?", "Wo ist + der Schlüssel?"],
        ["b", "Die Uhr ist nicht neu.", "Часы не новые.", "nicht — перед прилагательным."]
      ] },
    d: { t: "Что это?",
      l: [["A", "Was ist das?", "Что это?"], ["B", "Das ist ein Kuli.", "Это ручка."], ["A", "Und das? Ist das ein Handy?", "А это? Это телефон?"],
        ["B", "Nein, das ist kein Handy. Das ist eine Uhr.", "Нет, это не телефон. Это часы."], ["A", "Ach so! Wo ist meine Tasche?", "А, понятно! Где моя сумка?"], ["B", "Die Tasche ist dort. Und das Buch ist auch dort.", "Сумка там. И книга тоже там."]],
      q: [["Что за второй предмет?", "Часы|Телефон|Ручка", 0, "Das ist kein Handy. Das ist eine Uhr."], ["Где сумка?", "Там|На столе|Дома", 0, "Die Tasche ist dort."], ["Что за первый предмет?", "Ручка|Книга|Часы", 0, "Das ist ein Kuli."]] },
    s: [["Das ist ein Tisch.", "Это стол."], ["Das ist kein Handy.", "Это не телефон."], ["Die Lampe ist nicht neu.", "Лампа не новая."]]
  });

  A.push({ id: 5, world: 1, en: "Wie spät ist es?", ru: "Время, дни недели и встречи", topic: "Время и расписание",
    goal: "Спросить и назвать время официально и разговорно, договориться о встрече на день и час.",
    w: [
      ["spät", "ʃpɛːt", "", "поздно; поздний", "Wie spät ist es?", "Который час?"],
      ["halb", "halp", "", "половина", "Es ist halb drei.", "Половина третьего (2:30)."],
      ["das Viertel", "das ˈfɪʁtl̩", "", "четверть", "Es ist Viertel nach zehn.", "Четверть одиннадцатого (10:15)."],
      ["nach", "naːx", "", "после (о времени)", "Es ist fünf nach acht.", "Пять минут девятого (8:05)."],
      ["vor", "foːɐ̯", "", "до, без (о времени)", "Es ist zehn vor neun.", "Без десяти девять (8:50)."],
      ["um", "ʊm", "", "в (о времени)", "Der Kurs beginnt um neun Uhr.", "Курс начинается в девять."],
      ["heute", "ˈhɔɪ̯tə", "", "сегодня", "Heute habe ich Zeit.", "Сегодня у меня есть время."],
      ["morgen", "ˈmɔʁɡn̩", "", "завтра", "Bis morgen!", "До завтра!"],
      ["der Termin", "deːɐ̯ tɛʁˈmiːn", "", "встреча, запись (на приём)", "Ich habe um vier einen Termin.", "У меня в четыре встреча."],
      ["der Montag", "deːɐ̯ ˈmoːntaːk", "", "понедельник", "Am Montag habe ich Zeit.", "В понедельник у меня есть время."]
    ],
    p: { t: "Долгие и короткие гласные", ipa: "ː",
      html: "<p>В немецком гласная бывает <b>долгой</b> или <b>короткой</b>, и это различает слова. Долгая — когда после неё одна согласная, буква <b>h</b>, сдвоенная гласная или <b>ie</b>: <i>Staat, Uhr, wohnen, spät</i>. Короткая — перед двумя согласными: <i>Stadt, Mitte, offen, halb</i>.</p>" +
        "<p>" + say("Staat") + " " + say("Stadt") + " " + say("Miete") + " " + say("Mitte") + "</p>" +
        "<div class='why'><b>Почему важно:</b> <b>Staat</b> (государство) и <b>Stadt</b> (город), <b>Miete</b> (квартплата) и <b>Mitte</b> (середина), <b>Ofen</b> (печь) и <b>offen</b> (открытый) отличаются только длиной гласной. Буква h после гласной не читается — она только «растягивает» звук: Uhr — «у-ур».</div>",
      ukus: "длина гласных одинаковая. А время называют по-разному: в Австрии и на востоке Германии 10:15 — «Viertel elf» (четверть одиннадцатого), а на западе и севере — «Viertel nach zehn». Halb работает везде одинаково.",
      pairs: [["Staat", "Stadt"], ["Miete", "Mitte"], ["Ofen", "offen"]], drill: ["Staat", "Stadt", "heute", "Viertel", "Termin"] },
    g: { t: "Который час: официально и разговорно; um и am",
      html: "<p>Вопрос: <b>Wie spät ist es?</b> или <b>Wie viel Uhr ist es?</b> — Который час?</p>" +
        "<table><tr><th>Время</th><th>Официально (вокзал, радио)</th><th>Разговорно</th></tr>" +
        "<tr><td>8:05</td><td>acht Uhr fünf</td><td>fünf nach acht</td></tr>" +
        "<tr><td>10:15</td><td>zehn Uhr fünfzehn</td><td>Viertel nach zehn</td></tr>" +
        "<tr><td>14:30</td><td>vierzehn Uhr dreißig</td><td><b>halb drei</b></td></tr>" +
        "<tr><td>8:45</td><td>acht Uhr fünfundvierzig</td><td>Viertel vor neun</td></tr>" +
        "<tr><td>18:50</td><td>achtzehn Uhr fünfzig</td><td>zehn vor sieben</td></tr></table>" +
        "<div class='why'><b>Почему «halb drei» — это 2:30, а не 3:30?</b> Немцы считают, как и русские: «половина <b>третьего</b>» — половина пути <b>к трём</b>. Поэтому halb всегда «смотрит» на следующий час: halb acht = 7:30.</div>" +
        "<div class='why'><b>um или am?</b> <b>um</b> — с часами: <i>um neun Uhr, um halb sieben</i>. <b>am</b> — с днями и частями дня: <i>am Montag, am Abend</i>. Исключение: <i>in der Nacht</i> (ночью).</div>" +
        "<p class='brk'><b>morgen</b> с маленькой буквы — «завтра», <b>der Morgen</b> с большой — «утро». Завтра утром — morgen früh. Дни недели: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag (в Австрии и на севере также Sonnabend), Sonntag — все мужского рода.</p>",
      tasks: [
        ["c", "14:30 (разговорно) — Es ist ___ drei.", "halb|Viertel|nach", 0, "2:30 — половина третьего: <b>halb drei</b>."],
        ["c", "9:15 — Es ist Viertel ___ neun.", "nach|vor|halb", 0, "Четверть <b>после</b> девяти: Viertel <b>nach</b> neun."],
        ["c", "8:45 — Es ist Viertel ___ neun.", "vor|nach|halb", 0, "Без четверти девять: Viertel <b>vor</b> neun."],
        ["c", "Der Kurs beginnt ___ zehn Uhr.", "um|am|im", 0, "С часами — <b>um</b>."],
        ["c", "Der Termin ist ___ Montag.", "am|um|im", 0, "С днями недели — <b>am</b>."],
        ["c", "Официально 18:20 —", "achtzehn Uhr zwanzig|zwanzig nach achtzehn Uhr|halb achtzehn", 0, "Официально: часы + Uhr + минуты: <b>achtzehn Uhr zwanzig</b>."],
        ["c", "«Завтра» —", "morgen|der Morgen|heute", 0, "<b>morgen</b> — завтра; der Morgen — утро; heute — сегодня."],
        ["t", "Который час?", "Wie spät ist es?|Wie viel Uhr ist es?", "Wie spät ist es? или Wie viel Uhr ist es?"],
        ["t", "Встреча в понедельник.", "Der Termin ist am Montag.", "am + день недели."],
        ["b", "Es ist halb acht.", "Сейчас половина восьмого (7:30).", "halb смотрит на следующий час."]
      ] },
    d: { t: "Договариваемся о встрече",
      l: [["A", "Hast du heute Zeit?", "У тебя сегодня есть время?"], ["B", "Heute nicht. Ich habe um vier einen Termin.", "Сегодня нет. У меня в четыре встреча."], ["A", "Und morgen?", "А завтра?"],
        ["B", "Morgen ist Montag. Am Montag habe ich Zeit.", "Завтра понедельник. В понедельник у меня есть время."], ["A", "Super! Um halb sieben?", "Отлично! В половине седьмого?"], ["B", "Um halb sieben, gut. Bis morgen!", "В половине седьмого, хорошо. До завтра!"]],
      q: [["Почему сегодня не получится?", "У неё встреча в четыре|Она болеет|Она уезжает", 0, "Ich habe um vier einen Termin."], ["Когда они встретятся?", "Завтра в 18:30|Сегодня в 16:00|Завтра в 7:30", 0, "Morgen, um halb sieben — половина седьмого, вечером."], ["Какой день завтра?", "Понедельник|Вторник|Воскресенье", 0, "Morgen ist Montag."]] },
    s: [["Es ist halb drei.", "Сейчас половина третьего (2:30)."], ["Der Kurs beginnt um neun Uhr.", "Курс начинается в девять часов.", "Der Kurs beginnt um neun."], ["Am Montag habe ich Zeit.", "В понедельник у меня есть время.", "Ich habe am Montag Zeit."]]
  });

  // ---------- Новая методика: задача урока, «я умею», ответы вслух, письмо ----------
  DE.v2 = {
    1: { task: "Поздороваться с новым человеком, представиться, спросить его имя и попрощаться — на «ты» и на «вы».",
      can: ["Могу поздороваться и попрощаться: Hallo, Guten Tag, Tschüss, Auf Wiedersehen", "Могу представиться и спросить имя: Ich heiße… Wie heißt du? Wie heißen Sie?", "Могу выбрать du или Sie"],
      speak: [["Hallo! Wie heißt du?", "Привет! Как тебя зовут?", "Hallo! Ich heiße Aigerim."], ["Guten Tag! Wie heißen Sie?", "Добрый день! Как вас зовут?", "Guten Tag! Ich heiße Aigerim Sadykova."], ["Freut mich!", "Очень приятно!", "Freut mich auch!"]],
      write: "Напишите два коротких диалога знакомства: с одногруппником (du) и с преподавателем (Sie)." },
    2: { task: "Рассказать, откуда вы и где живёте, и спросить об этом собеседника.",
      can: ["Могу сказать, откуда я: Ich komme aus…", "Могу сказать, где живу: Ich wohne in…", "Могу задать вопрос «да/нет»: Wohnst du in Berlin?"],
      speak: [["Woher kommst du?", "Откуда ты?", "Ich komme aus Kasachstan, aus Almaty."], ["Wo wohnst du?", "Где ты живёшь?", "Ich wohne in Astana."], ["Bist du Student?", "Ты студент?", "Ja, ich bin Studentin."]],
      write: "Напишите о себе и о друге: как вас зовут, откуда вы, где живёте и кто вы." },
    3: { task: "Назвать возраст и номер телефона и продиктовать имя по буквам.",
      can: ["Могу считать до ста и понимать числа на слух", "Могу назвать возраст: Ich bin … Jahre alt", "Могу продиктовать номер телефона и имя"],
      speak: [["Wie alt bist du?", "Сколько тебе лет?", "Ich bin neunzehn Jahre alt."], ["Wie ist deine Telefonnummer?", "Какой у тебя номер телефона?", "Null, sieben, null, eins, zwei, drei."], ["Wie schreibt man das?", "Как это пишется?", "A, I, G, E, R, I, M."]],
      write: "Заполните анкету о себе словами: имя, откуда вы, где живёте, возраст и номер телефона (можно придуманный)." },
    4: { task: "Назвать вещи вокруг с правильным артиклем и ответить «нет, это не…».",
      can: ["Могу назвать вещь с артиклем: der Tisch, die Lampe, das Buch", "Могу сказать множественное число: zwei Bücher", "Могу отрицать: kein Handy, nicht neu"],
      speak: [["Was ist das?", "Что это?", "Das ist ein Kuli."], ["Ist das ein Handy?", "Это телефон?", "Nein, das ist kein Handy. Das ist eine Uhr."], ["Ist das Buch neu?", "Книга новая?", "Nein, das Buch ist nicht neu."]],
      write: "Опишите 5 вещей на вашем столе: что это (с артиклем), сколько их и какие они — с nicht или kein хотя бы один раз." },
    5: { task: "Сказать, который час, и договориться о встрече на конкретный день и время.",
      can: ["Могу спросить и назвать время: Wie spät ist es? Es ist halb drei", "Могу понять официальное время: vierzehn Uhr dreißig", "Могу договориться о встрече: am Montag um sieben"],
      speak: [["Wie spät ist es?", "Который час?", "Es ist Viertel nach zehn."], ["Hast du am Montag Zeit?", "У тебя есть время в понедельник?", "Ja, am Montag habe ich Zeit."], ["Um wie viel Uhr?", "Во сколько?", "Um halb sieben."]],
      write: "Напишите сообщение другу: предложите встретиться, назовите день и время, ответьте, если у него нет времени." }
  };

  // ---------- Разговорная речь и сленг: [фраза, значение, пример, регион uk=Германия / us=Австрия / "" — везде] ----------
  DE.slang = [
    ["Wie geht's?", "как дела? (разговорно, везде)", "Hallo, Tom! Wie geht's?", ""],
    ["Alles klar!", "всё ясно!, понял!, окей", "—Wir treffen uns um acht. —Alles klar!", ""],
    ["Kein Problem!", "без проблем!", "—Danke! —Kein Problem!", ""],
    ["Na?", "ну?, как ты? (короткое приветствие)", "Na, alles gut?", ""],
    ["Krass!", "ничего себе!, жесть! (и хорошее, и плохое)", "Du warst in Japan? Krass!", ""],
    ["Geil!", "круто! (молодёжное, грубоватое)", "Das Konzert war geil!", "uk"],
    ["Moin!", "привет! (север Германии, весь день)", "Moin, Leute!", "uk"],
    ["Digga", "братан, чувак (молодёжное, Германия)", "Digga, wo bist du?", "uk"],
    ["Bock haben", "хотеть, быть в настроении", "Ich habe keinen Bock auf Hausaufgaben.", "uk"],
    ["Servus!", "привет! и пока! (Австрия, Бавария)", "Servus, Lukas!", "us"],
    ["Baba!", "пока! (Австрия)", "Baba, bis morgen!", "us"],
    ["Leiwand!", "классно! (Австрия, Вена)", "Das Wetter ist heute leiwand!", "us"],
    ["Oida", "чувак!, ну ты даёшь! (Австрия)", "Oida, das ist teuer!", "us"],
    ["Passt!", "подходит!, договорились! (Австрия, юг)", "—Um sieben? —Passt!", "us"],
    ["Grüezi!", "здравствуйте! (Швейцария)", "Grüezi mitenand!", ""],
    ["Quatsch!", "ерунда!", "Das ist doch Quatsch!", ""],
    ["Mahlzeit!", "приятного аппетита! (на работе в обед — и как приветствие)", "Mahlzeit, Kollegen!", ""],
    ["Feierabend", "конец рабочего дня; «всё, отдыхаем»", "Endlich Feierabend!", ""]
  ];

  // ---------- Вежливый немецкий: [с другом (du), вежливо (Sie), "перевод — пояснение"] ----------
  DE.registerPairs = [
    ["Wie geht's dir?", "Wie geht es Ihnen?", "Как дела? / Как вы поживаете? — dir → Ihnen"],
    ["Wie heißt du?", "Wie heißen Sie?", "Как тебя / вас зовут? — du heißt → Sie heißen"],
    ["Woher kommst du?", "Woher kommen Sie?", "Откуда ты / вы? — kommst → kommen"],
    ["Hast du einen Kuli?", "Haben Sie einen Kuli?", "У тебя / у вас есть ручка? — hast → haben"],
    ["Ich will einen Kaffee.", "Ich möchte einen Kaffee, bitte.", "Я хочу кофе / Я бы хотел кофе — möchte мягче, чем will"],
    ["Kannst du mir helfen?", "Könnten Sie mir bitte helfen?", "Можешь помочь? / Не могли бы вы помочь? — könnten"],
    ["Sorry!", "Entschuldigung! / Entschuldigen Sie!", "Извини / Извините"],
    ["Komm!", "Kommen Sie bitte!", "Иди сюда / Подойдите, пожалуйста — повелительное для Sie"],
    ["Danke für deine Hilfe.", "Vielen Dank für Ihre Hilfe.", "Спасибо за помощь — dein (твой) → Ihr (ваш)"],
    ["Hallo! Na?", "Guten Tag! Wie geht es Ihnen?", "Привет / Здравствуйте — с незнакомыми лучше Guten Tag"]
  ];
  DE.formalPhrases = [
    ["Sehr geehrte Frau Müller,", "Уважаемая госпожа Мюллер, (начало письма)"],
    ["Sehr geehrte Damen und Herren,", "Уважаемые дамы и господа, (если не знаете имени)"],
    ["Ich schreibe Ihnen, weil…", "Я пишу вам, потому что…"],
    ["Ich möchte gern wissen, ob…", "Я хотел(а) бы узнать, …ли"],
    ["Könnten Sie mir bitte … schicken?", "Не могли бы вы прислать мне…?"],
    ["Vielen Dank im Voraus.", "Заранее большое спасибо."],
    ["Ich freue mich auf Ihre Antwort.", "Жду вашего ответа."],
    ["Mit freundlichen Grüßen", "С уважением, (официально, без запятой в конце)"],
    ["Viele Grüße", "С приветом, (нейтрально)"],
    ["Entschuldigen Sie die Störung.", "Извините за беспокойство."]
  ];
  DE.formalNote = "<p>Вежливость в немецком держится на трёх приёмах:</p>" +
    "<p><b>1. Sie вместо du.</b> С незнакомыми взрослыми, преподавателем, врачом, в офисе и магазине говорят <b>Sie</b> — всегда с большой буквы. Глагол стоит в форме «они»: <i>Woher <b>kommen</b> Sie?</i>, а «твой» превращается в <b>Ihr</b> («ваш»). На «ты» обычно предлагает перейти старший: <i>Wollen wir uns duzen?</i></p>" +
    "<p><b>2. Смягчение: möchte, könnten, würden.</b> <i>Ich will</i> («я хочу») звучит резко. <i>Ich möchte</i> («я бы хотел») и <i>Könnten Sie…?</i> («не могли бы вы…») — вежливо.</p>" +
    "<p><b>3. Обращение.</b> <i>Frau / Herr + фамилия</i> (не имя!), в письме — <i>Sehr geehrte Frau…, Sehr geehrter Herr…</i>. Титулы важны: <i>Frau Doktor Weber</i>.</p>" +
    "<div class='why'><b>Германия, Австрия, Швейцария.</b> В немецкоязычных странах на «вы» остаются дольше, чем в России. В Австрии особенно любят титулы (Frau Magister, Herr Ingenieur). На работе в стартапах и среди студентов почти сразу говорят du.</div>";

  // ---------- Подготовка к экзаменам (структура раздела как у IELTS в английском курсе) ----------
  DE.ielts = {
    intro: "<p>Чаще всего сдают <b>Goethe-Zertifikat</b> (Гёте-институт, уровни A1–C2), <b>telc</b> и австрийский <b>ÖSD</b>. Для учёбы в немецком вузе нужен уровень B2–C1 — экзамены <b>TestDaF</b>, <b>DSH</b> или Goethe C1. Для воссоединения семьи в Германии обычно нужен сертификат <b>A1</b> (Start Deutsch 1 или аналог).</p>" +
      "<p>Сам сертификат бессрочный, но многие организации просят свежий — например, не старше года или двух. После основного курса можно готовиться к <b>Goethe A1</b>, после уровня 90 — к <b>A2</b>, после уровня 180 — к <b>B1</b>.</p>" +
      "<p class='brk'>Точный формат, даты и цены смотрите на официальных сайтах goethe.de, telc.net и osd.at — они меняются. Ниже — формат Goethe-Zertifikat A1 (Start Deutsch 1).</p>",
    format: [
      ["Hören — аудирование", "около 20 мин", "Короткие диалоги, объявления, сообщения на автоответчике"],
      ["Lesen — чтение", "около 25 мин", "Короткие письма, объявления, вывески"],
      ["Schreiben — письмо", "около 20 мин", "Заполнить анкету и написать короткое сообщение"],
      ["Sprechen — устная часть (в группе)", "около 15 мин", "Рассказать о себе, задать вопросы и ответить, попросить о чём-то"]
    ],
    bands: [
      ["100 баллов", "Максимум на Goethe A1."],
      ["60 баллов", "Минимум, чтобы сдать (60%)."],
      ["Письменная часть", "Hören, Lesen и Schreiben сдаются в один день."],
      ["Устная часть", "Проходит в группе из нескольких человек, часто в тот же день."],
      ["B1 и выше", "Экзамен модульный: каждую часть можно сдать и пересдать отдельно."]
    ],
    tips: [
      ["Hören. ", "Сначала прочитайте задание и варианты. Записи звучат один или два раза — следите за числами, временем и днями недели."],
      ["Lesen. ", "Не переводите каждое слово: ищите в тексте ответ на конкретный вопрос — время, цену, место."],
      ["Schreiben. ", "Ответьте на все пункты задания, иначе потеряете баллы. Не забудьте обращение и подпись."],
      ["Sprechen. ", "Говорите полными предложениями. Не поняли — переспросите: Wie bitte? Können Sie das wiederholen? Это не ошибка."]
    ],
    linking: [
      ["und", "и", "соединить две мысли"],
      ["aber", "но", "противопоставить"],
      ["oder", "или", "выбор"],
      ["denn", "потому что (порядок слов не меняется)", "объяснить причину"],
      ["zuerst… dann… zum Schluss", "сначала… потом… в конце", "рассказ по порядку"],
      ["ich finde…", "я считаю…", "высказать мнение"],
      ["zum Beispiel", "например", "привести пример"],
      ["leider", "к сожалению", "вежливо отказать"]
    ],
    speaking: [
      ["Wie heißen Sie und woher kommen Sie?", "Ich heiße Aigerim und ich komme aus Kasachstan."],
      ["Wo wohnen Sie?", "Ich wohne in Almaty."],
      ["Was sind Sie von Beruf?", "Ich bin Studentin. Ich studiere Medizin."],
      ["Welche Sprachen sprechen Sie?", "Ich spreche Russisch, Kasachisch und ein bisschen Deutsch."],
      ["Was ist Ihr Hobby?", "Mein Hobby ist Musik. Ich höre gern Musik und tanze."]
    ],
    essay: "<p>На уровне A1 письмо очень короткое: заполнить анкету (имя, адрес, дата) и написать сообщение примерно на 30 слов — например, другу или в языковую школу.</p>" +
      "<p><b>Схема сообщения:</b> обращение (<i>Liebe Anna,</i> / <i>Sehr geehrte Damen und Herren,</i>) → зачем пишете (<i>ich habe eine Frage.</i>) → 2–3 пункта задания → прощание (<i>Viele Grüße, Aigerim</i>).</p>" +
      "<div class='why'><b>Что проверяют:</b> выполнили ли вы все пункты задания и понятно ли написано. Мелкие ошибки на A1 допустимы, если смысл ясен.</div>",
    quiz: [
      ["Кто проводит экзамен Goethe-Zertifikat?", "Гёте-институт|Университет Вены|Министерство Казахстана", 0, "Goethe-Zertifikat проводит <b>Гёте-институт</b>; ÖSD — австрийская организация."],
      ["Сколько процентов нужно набрать на Goethe A1?", "60%|50%|80%", 0, "Минимум — <b>60 из 100</b> баллов."],
      ["Какой экзамен — австрийский?", "ÖSD|TestDaF|DSH", 0, "<b>ÖSD</b> — Österreichisches Sprachdiplom. TestDaF и DSH — для учёбы в Германии."],
      ["Как вежливо переспросить на экзамене?", "Wie bitte?|Was?|Hä?", 0, "<b>Wie bitte?</b> — «простите, что?». Was? и Hä? звучат грубо."],
      ["Какая связка значит «но»?", "aber|oder|denn", 0, "<b>aber</b> — но, <b>oder</b> — или, <b>denn</b> — потому что."],
      ["Как закончить официальное письмо?", "Mit freundlichen Grüßen|Tschüss|Bis bald, Digga", 0, "Официально — <b>Mit freundlichen Grüßen</b>."],
      ["Для учёбы в немецком вузе обычно нужен уровень…", "B2–C1|A1|A2", 0, "Вузы обычно требуют <b>B2–C1</b> (TestDaF, DSH, Goethe C1)."]
    ]
  };

  // ---------- Программа: основной курс (1–30, A1) и продолжение до B1 (31–180) по DaF kompakt ----------
  DE.b1 = [
    ["Основной курс: знакомство и время", "A0 → A1", "Поздороваться и представиться, назвать числа и время, договориться о встрече.", "sein и правильные глаголы, порядок слов, W-вопросы, артикли и множественное, nicht и kein, время, винительный падеж (einen)",
      ["Hallo! Знакомство", "Woher kommst du? sein и глаголы", "Zahlen: числа, возраст, телефон", "Der, die, das: артикли", "Wie spät ist es? Время и встречи", "Monate und Musik: даты, einen / keinen", "Meine Familie: mein, dein", "Im Supermarkt: продукты и цены", "Ich kann, ich muss: модальные глаголы", "Hobbys: глаголы со сменой гласной, gern"]],
    ["Основной курс: свободное время и дом", "A1", "Рассказать о хобби и спорте, о прошлых выходных, найти комнату, описать одежду, попросить и предложить.", "wollen, dürfen, mögen; denn / oder / aber; war и hatte; Perfekt; отделяемые приставки; Imperativ; doch, mal",
      ["Sport im Verein: wollen, dürfen", "Gestern war ich… : war, hatte", "Ich habe gemacht: Perfekt", "Ein Zimmer suchen: мебель, отделяемые приставки", "Mein Wochenende: Perfekt неправильных глаголов", "Kleidung und Farben", "Mach mal! Повелительное", "Sollen wir…? Предложения", "Wo ist der Bahnhof? Дорога", "In der Stadt: где что находится"]],
    ["Основной курс: город, гости и еда", "A1", "Купить билет, понять приглашение, сказать, что нравится, заказать в ресторане, согласиться и отказаться.", "места с Akkusativ и Dativ, etwas / nichts / man, Präsens для будущего, сложные существительные, прилагательные после ein / kein / mein",
      ["Am Automaten: билеты", "Eine Einladung: etwas, nichts, man", "Bilder und Kunst: gefallen", "Was machst du morgen? Будущее через Präsens", "Essen und Trinken: сложные слова", "Im Restaurant: прилагательные", "Einen Tisch reservieren", "Eine kleine Party", "Zusagen und absagen", "Großes Finale! Экзамен A1"]],
    // ---- Ступень A1 → A2 (уровни 31–90) ----
    ["Праздники и квартира", "A1+", "Приглашать, дарить подарки, рассказывать о праздниках, снять и обставить квартиру.", "Dativ: мне, тебе, ему; порядок Dativ и Akkusativ; n-склонение; прилагательные без артикля; притяжательные местоимения; предлоги места (Wechselpräpositionen)", ["Кого пригласить?", "Кому что подарить: Dativ", "Праздники в Германии и у нас", "Ihm, ihr, ihnen", "Квартира: объявление", "Хороший район: прилагательные", "Stell das dorthin! Wechselpräpositionen", "Meins, deins", "Повторение", "Проверка модуля"]],
    ["Новый город, учёба за границей", "A2", "Устроиться в новом городе и общежитии, рассказать о первых днях, объяснить причины.", "придаточные с weil и dass; возвратные глаголы; предлоги времени; прилагательные после der и ein", ["Переезд в новый город", "Правила общежития (WG)", "Weil и dass", "Sich freuen, sich treffen", "Vor, nach, seit, ab", "Учёба за границей", "Чужой город — чужой язык", "Письмо о первых днях", "Повторение", "Проверка модуля"]],
    ["Банк, полиция, сказки", "A2", "Справиться в банке и бюро находок, рассказать, что случилось, пересказать сказку.", "придаточные с wenn и als; Präteritum правильных и неправильных глаголов; глаголы с Dativ (helfen, gehören)", ["В банке", "В бюро находок", "Что случилось? Заявление", "Wenn или als?", "Präteritum: es war einmal…", "Сказки братьев Гримм", "Сказка моей страны", "Благодарственное письмо", "Повторение", "Проверка модуля"]],
    ["Здоровье, погода, покупки", "A2", "Описать симптомы, понять врача и инструкцию к лекарству, поговорить о погоде и одежде в магазине.", "seit и bis; значения модальных глаголов; brauchen … zu; darum, deshalb, deswegen; уменьшительные -chen; welch-, dies-, jed-, all-", ["У врача: что болит", "Инструкция к лекарству", "Seit wann? Bis wann?", "Du brauchst nicht zu…", "Deshalb, darum", "Прогноз погоды", "В магазине одежды: welcher?", "Октоберфест и народные праздники", "Повторение", "Проверка модуля"]],
    ["Путешествие и профессия", "A2+", "Спланировать поездку, понять дорогу и экскурсию, выбрать профессию и рассказать о планах.", "косвенные вопросы (ob, wo, wann); предлоги места bei, zu, entlang; вежливый Konjunktiv II: hätte, könnte, würde, sollte; Genitiv; относительные придаточные", ["Подготовка к поездке", "Können Sie mir sagen, wo…?", "Дорога на машине", "Экскурсия по Вене", "Кем стать?", "Консультация по профессии: Konjunktiv II", "Genitiv: das Auto meines Vaters", "Der Beruf, der mir gefällt", "Повторение", "Проверка модуля"]],
    ["Практика и отпуск: итог A2", "A2+", "Написать резюме и сопроводительное письмо, пройти собеседование, рассказать об отпуске и сравнить.", "Passiv в Präsens и Präteritum; порядок слов в предложении; Komparativ и Superlativ; so … wie, als; придаточные wenn и als", ["Резюме (Lebenslauf)", "Сопроводительное письмо", "Собеседование", "Первый день на практике: Passiv", "Куда поехать в отпуск?", "Größer, am größten", "So schön wie…", "Рассказ об отпуске", "Пробный экзамен A2", "Проверка: уровень A2"]],
    // ---- Ступень A2 → B1 (уровни 91–180) ----
    ["Поездка и стажировка", "B1", "Объясняться на вокзале и в аэропорту, жаловаться на потерянный багаж, давать советы.", "Konjunktiv II от sein: wäre; Komparativ и Superlativ перед существительным; относительные придаточные с wo", ["Объявления в аэропорту", "Справка о поездах", "Потерянный багаж", "Письмо авиакомпании", "An deiner Stelle wäre ich…", "Der schnellste Zug", "Die Stadt, wo ich wohne", "Первые дни на стажировке", "Повторение", "Проверка модуля"]],
    ["Происшествия и страховка", "B1", "Рассказать о ДТП или происшествии, заполнить заявление в страховую, выразить удивление и злость.", "Passiv в Perfekt; Passiv с модальными глаголами; Zustandspassiv (sein-Passiv); причастие как прилагательное", ["Что случилось?", "Газетная заметка", "Es ist repariert worden", "Muss operiert werden", "Die Tür ist geschlossen", "Заявление о страховом случае", "Das reparierte Auto", "Удивление и злость", "Повторение", "Проверка модуля"]],
    ["Культура и досуг", "B1", "Предлагать совместные планы, соглашаться и отказываться, рассказывать о спектакле или фильме.", "прилагательные в Genitiv; инфинитив с zu; entweder … oder", ["Что посмотреть в городе?", "Hast du Lust, … zu …?", "Entweder Kino oder Theater", "Театр: краткое содержание", "Интервью о городе", "Gutes Wetter vorausgesetzt", "Афиша и объявления", "Мой культурный выходной", "Повторение", "Проверка модуля"]],
    ["Почта и жалобы", "B1", "Отправить посылку, пожаловаться устно и письменно, дать совет на форуме.", "irgend-; Konjunktiv II всех глаголов; нереальные условия с wenn и без", ["На почте", "Irgendwo, irgendwann", "Жалоба: посылка не пришла", "Wenn ich du wäre…", "Hätte ich das gewusst…", "Совет на форуме", "Письмо-жалоба", "История о почте", "Повторение", "Проверка модуля"]],
    ["Учёба в Германии", "B1", "Разобраться в системе вузов, обосновать выбор, рассказать необычную биографию.", "wegen и nämlich; trotzdem, dennoch, zwar … aber, obwohl; Konjunktiv II: нереальные желания", ["Какие бывают вузы", "Wegen des Studiums", "Obwohl es schwer ist…", "Zwar … aber", "Wenn ich doch … hätte!", "Необычный путь", "Совет другу: какой вуз выбрать", "Краткая биография", "Повторение", "Проверка модуля"]],
    ["Работа на природе и волонтёрство", "B1", "Найти волонтёрскую программу, написать письмо с вопросами и мотивационное письмо.", "damit, um … zu; вопросительные wo(r)-: worauf, wofür; da(r)-: darauf, dafür; Partizip I как прилагательное", ["Волонтёрство: где?", "Um … zu / damit", "Worauf freust du dich?", "Ich freue mich darauf", "Ферма в Альпах", "Письмо с вопросами", "Мотивационное письмо", "Опыт волонтёра", "Повторение", "Проверка модуля"]],
    ["Этикет и работа", "B1", "Понимать правила small talk, du и Sie, обращений и стиля писем; разобраться в трудовом договоре.", "взаимные возвратные (sich kennen); also, folglich, sodass, so … dass; (sich) lassen; модальные глаголы в Perfekt", ["Приветствия в разных странах", "Duzen oder siezen?", "Small Talk", "Sich kennen, sich helfen", "So müde, dass…", "Трудовой договор", "Ich lasse mein Fahrrad reparieren", "Ich habe arbeiten müssen", "Повторение", "Проверка модуля"]],
    ["История, переезд, будущее", "B1", "Рассказать историю города, понять, почему люди уезжают, описать свои планы и мечты.", "Plusquamperfekt; nachdem, bevor, während; Futur I; brauchen … nur zu; sowohl … als auch, nicht nur … sondern auch, weder … noch", ["История Берлина", "Nachdem ich gegessen hatte…", "Bevor, während", "Почему люди уезжают?", "Информация для переселенцев", "Ich werde … : Futur I", "Sowohl … als auch", "Мои мечты", "Повторение", "Проверка модуля"]],
    ["Общество и язык: итог B1", "B1", "Обсудить политическую систему и выборы, рассказать о вариантах немецкого языка, сдать B1.", "je … desto / umso; относительные с was и wo(r)-; manch-, einig-; относительные местоимения в Genitiv", ["Политическая система", "Выборы", "Je mehr, desto besser", "Alles, was ich weiß", "Немецкий в Германии, Австрии и Швейцарии", "Диалекты", "Как учить язык", "Пробный экзамен B1", "Повторение", "Проверка: уровень B1"]]
  ];
  DE.b2 = [
    ["Konjunktiv I и косвенная речь", "B2", "Передавать чужие слова в новостях и официальных текстах.", "Konjunktiv I; косвенная речь; согласование времён", ["Konjunktiv I", "Новости: er sagte, er sei…", "Косвенные вопросы", "Цитаты и пересказ", "Практика"]],
    ["Сложные придаточные", "B2", "Строить длинные связные предложения без ошибок в порядке слов.", "je nachdem, sofern, falls, indem, ohne dass, anstatt dass", ["Indem и dadurch, dass", "Ohne dass / anstatt dass", "Falls, sofern", "Порядок слов", "Практика"]],
    ["Аргументы и дискуссия", "B2", "Аргументированно спорить, уступать и возражать.", "связки уступки и противопоставления; модальные частицы", ["Структура аргумента", "Einerseits … andererseits", "Уступка и возражение", "Частицы: ja, eben, halt", "Практика"]],
    ["Академический немецкий", "B2", "Понимать лекции и писать реферат.", "номинализация; Passiv-Ersatz; причастные обороты", ["Лекция: конспект", "Реферат", "Номинализация", "Цитаты и источники", "Практика"]],
    ["Деловой немецкий", "B2", "Вести переговоры, переписку и созвоны.", "вежливый Konjunktiv II, официальный стиль", ["Переговоры", "Деловая переписка", "Созвон и презентация", "Жалоба и ответ", "Практика"]],
    ["Идиомы и разговорная речь", "B2", "Понимать живую речь, сериалы и шутки.", "идиомы и устойчивые выражения", ["Идиомы Германии", "Австрийский немецкий", "Швейцарский немецкий", "Сериалы и подкасты", "Практика"]],
    ["Медиа и критика", "B2", "Анализировать статьи, рекламу и фейки.", "модальные глаголы в значении предположения: muss gewesen sein", ["Как устроена статья", "Предположения", "Реклама", "Фейки и факты", "Практика"]],
    ["Наука и технологии", "B2", "Объяснять сложные процессы простыми словами.", "распространённое определение, Passiv в сложных временах", ["Как это работает", "Технологии будущего", "Медицина", "Экология", "Практика"]],
    ["Итог: уровень B2", "B2", "Свободно говорить на абстрактные темы; готовность к Goethe B2 и TestDaF.", "повторение грамматики B2", ["Пробное чтение", "Пробное аудирование", "Пробное письмо", "Пробная устная часть", "Итоговый тест"]]
  ];
})(window.DE);

/* ==== placement-de ==== */
/* Входной тест: немецкий. [навык, этап, вариант, вопрос, "верный|…", тема, озвучка]. Пока один этап — уровни 1–5. */
window.PLACE_DE = {
  stages: [
    { name: "Основы (уровни 1–5)", label: "A1 (начало)", from: 1, to: 5 }
  ],
  zeroLabel: "с нуля",
  bank: [
    ["v", 0, 0, "Что значит <b lang='de'>danke</b>?", "спасибо|пожалуйста|привет|извините", "приветствия"],
    ["v", 0, 0, "Что значит <b lang='de'>zwanzig</b>?", "20|12|2|200", "числа"],
    ["v", 0, 0, "Что значит <b lang='de'>der Schlüssel</b>?", "ключ|стол|сумка|часы", "вещи"],
    ["g", 0, 0, "<span lang='de'>Ich ___ aus Kasachstan.</span>", "komme|kommst|kommt|kommen", "правильные глаголы"],
    ["g", 0, 0, "<span lang='de'>Wie ___ Sie?</span>", "heißen|heißt|heiße|heiß", "du и Sie"],
    ["g", 0, 0, "<span lang='de'>___ Lampe</span>", "die|der|das|ein", "артикли"],
    ["g", 0, 0, "<span lang='de'>Das ist ___ Handy, das ist ein Buch.</span>", "kein|nicht|keine|nein", "nicht и kein"],
    ["r", 0, 0, "<p lang='de'>Hallo! Ich heiße Lukas. Ich bin zweiundzwanzig Jahre alt und wohne in Graz.</p>Сколько лет Лукасу?", "22|20|12|не сказано", "о себе"],
    ["l", 0, 0, "", "Очень приятно.|До свидания.|Как дела?|Спасибо.", "приветствия", "Freut mich."],
    ["l", 0, 0, "", "2:30|3:30|2:15|3:15", "время", "Es ist halb drei."],
    ["v", 0, 1, "Что значит <b lang='de'>tschüss</b>?", "пока|привет|спасибо|пожалуйста", "приветствия"],
    ["v", 0, 1, "Что значит <b lang='de'>heute</b>?", "сегодня|завтра|вчера|сейчас", "время"],
    ["v", 0, 1, "Что значит <b lang='de'>das Buch</b>?", "книга|тетрадь|ручка|часы", "вещи"],
    ["g", 0, 1, "<span lang='de'>Wir ___ Studenten.</span>", "sind|seid|ist|bin", "sein"],
    ["g", 0, 1, "<span lang='de'>Ich ___ neunzehn Jahre alt.</span>", "bin|habe|heiße|ist", "возраст"],
    ["g", 0, 1, "<span lang='de'>Der Kurs beginnt ___ neun Uhr.</span>", "um|am|im|an", "время: um и am"],
    ["g", 0, 1, "<span lang='de'>das Buch → zwei ___</span>", "Bücher|Buchs|Buche|Büche", "множественное число"],
    ["r", 0, 1, "<p lang='de'>Morgen ist Montag. Am Montag habe ich um vier einen Termin.</p>Когда встреча?", "в понедельник в 16:00|сегодня в 16:00|в понедельник в 4 утра|не сказано", "встречи"],
    ["l", 0, 1, "", "Откуда ты?|Где ты живёшь?|Как тебя зовут?|Сколько тебе лет?", "вопросы", "Woher kommst du?"],
    ["l", 0, 1, "", "47|74|407|57", "числа", "siebenundvierzig"]
  ]
};

/* ==== dialects-de ==== */
(function (DE) {
  DE.flagId = "de";
  DE.dialects = [
    { id: "uk", flag: "de", name: "Немецкий Германии", short: "вариант Германии", region: "Германия · Берлин, Гамбург, Мюнхен · по нему написаны учебники",
      desc: "<p>-ig в конце — мягкое «ихь»: <b>zwanzig</b> /ˈtsvantsɪç/. Приветствия: <b>Hallo, Guten Tag, Tschüss</b>. Слова: Januar, Kartoffel, Tomate.</p><p class='notice-small'>Подойдёт для учёбы и работы в Германии, экзаменов Goethe и telc. Голос для этого варианта есть почти на всех устройствах.</p>",
      sample: "Guten Tag! Wie geht es Ihnen?", words: ["zwanzig", "China", "tschüss"] },
    { id: "us", flag: "at", name: "Австрийский немецкий", short: "австрийский", region: "Австрия · Вена, Зальцбург, Грац (похоже говорят и в Баварии)",
      desc: "<p>-ig в конце — «ик»: <b>zwanzig</b> /ˈtsvantsɪk/; China — «кина». Приветствия: <b>Grüß Gott, Servus, Baba</b>. Слова: Jänner, Erdapfel, Paradeiser.</p><p class='notice-small'>Подойдёт для жизни и учёбы в Австрии и экзамена ÖSD. Австрийский голос есть не на всех устройствах — тогда прозвучит голос Германии.</p>",
      sample: "Grüß Gott! Wie geht es Ihnen?", words: ["zwanzig", "China", "Servus"] }
  ];
  DE.dialectNote = "<p>Грамматика и письмо в Германии и Австрии почти одинаковые, литературный немецкий понимают везде. В уроках основа — Германия, а австрийские слова и выражения даны с пометкой. О Швейцарии — в разделе «Звуки и чтение».</p>";

  // ---------- Цели обучения для личной программы ----------
  DE.lessonMin = 40;
  DE.courseTotal = 30;
  DE.goalTitles = [];
  DE.b1.slice(0, 3).forEach(function (m, mi) { m[4].forEach(function (t, i) { DE.goalTitles.push([mi * 10 + i + 1, t]); }); });
  DE.goalOrder = ["travel", "study", "work", "life", "people", "exam", "self"];
  DE.goals = {
    travel: { extra: [["#speech", "Разговорная речь и сленг"], ["#listen", "Аудирование"], ["#sounds", "Звуки и чтение"]] },
    study: { hint: "Учёба в Германии или Австрии, языковой курс, вуз", extra: [["#hw", "Домашние задания"], ["#grammar", "Грамматика"], ["#formal", "Du и Sie"]] },
    work: { extra: [["#formal", "Вежливый немецкий: du и Sie"], ["#hw", "Домашние задания"], ["#next", "Модули «Практика» и «Этикет и работа»"]] },
    life: { hint: "Переезд: квартира, врач, банк, документы, ведомства", extra: [["#speech", "Разговорная речь"], ["#listen", "Аудирование"], ["#formal", "Du и Sie"]] },
    people: { extra: [["#speech", "Разговорная речь и сленг"], ["#listen", "Аудирование"], ["#cards", "Карточки"]] },
    exam: { hint: "Goethe-Zertifikat, telc, ÖSD, A1 для визы", extra: [["#ielts", "Подготовка к Goethe-Zertifikat"], ["#hw", "Домашние задания"], ["#grammar", "Грамматика"]] },
    self: { extra: [["#media", "Видео и аудирование"], ["#speech", "Сленг"], ["#cards", "Карточки"]] }
  };
})(window.DE);
