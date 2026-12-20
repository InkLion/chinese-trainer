// js/data/readings.js

export const READINGS = [
  {
    id: "shopping",
    titleRu: "Делаем покупки",
    titleZh: "买东西",
    tags: ["HSK1", "История"],
    // Используем заглушку для картинки в стиле сайта
    cover: "https://placehold.co/600x400/2c1533/f4c430?text=买东西",
    text: [
      { speaker: "A", text: "先生，你想买什么？" },
      { speaker: "B", text: "我很渴，有喝的东西吗？" },
      { speaker: "A", text: "有。我们有水、茶、牛奶、咖啡、啤酒，你想喝什么？" },
      { speaker: "B", text: "我要一瓶啤酒。" },
      { speaker: "A", text: "好的，还要什么？" },
      { speaker: "B", text: "我也买些吃的东西吧。" },
      { speaker: "A", text: "没问题。我们有米饭、面条，也有面包，你想要哪个？" },
      { speaker: "B", text: "一个面包。一共多少钱？" },
      { speaker: "A", text: "啤酒三块五，面包十块，一共十三块五。" },
      { speaker: "B", text: "好的，给你钱。" }
    ],
    // Словарь для всплывающих подсказок
    dictionary: {
      "先生": { pinyin: "xiān sheng", ru: "господин" },
      "什么": { pinyin: "shén me", ru: "что" },
      "渴": { pinyin: "kě", ru: "жаждать" },
      "东西": { pinyin: "dōng xi", ru: "вещь" },
      "牛奶": { pinyin: "niú nǎi", ru: "молоко" },
      "咖啡": { pinyin: "kā fēi", ru: "кофе" },
      "啤酒": { pinyin: "pí jiǔ", ru: "пиво" },
      "瓶": { pinyin: "píng", ru: "бутылка" },
      "米饭": { pinyin: "mǐ fàn", ru: "рис" },
      "面条": { pinyin: "miàn tiáo", ru: "лапша" },
      "面包": { pinyin: "miàn bāo", ru: "хлеб" },
      "多少": { pinyin: "duō shao", ru: "сколько" },
      "钱": { pinyin: "qián", ru: "деньги" }
    },
    // Список слов для вкладки "Заметки"
    vocabulary: [
      { word: "渴", pinyin: "kě", translation: "жаждать, хотеть пить" },
      { word: "牛奶", pinyin: "niú nǎi", translation: "молоко" },
      { word: "咖啡", pinyin: "kā fēi", translation: "кофе" },
      { word: "啤酒", pinyin: "pí jiǔ", translation: "пиво" },
      { word: "瓶", pinyin: "píng", translation: "счетное слово для бутылок" },
      { word: "还", pinyin: "hái", translation: "еще, все еще" },
      { word: "也", pinyin: "yě", translation: "тоже, также" },
      { word: "面条", pinyin: "miàn tiáo", translation: "лапша" },
      { word: "面包", pinyin: "miàn bāo", translation: "хлеб" },
      { word: "一共", pinyin: "yī gòng", translation: "всего, итого" }
    ],
    // Перевод для вкладки "Перевод"
    translation: [
      { speaker: "A", text: "Господин, что вы хотите купить?" },
      { speaker: "B", text: "Я очень хочу пить, у вас есть что-нибудь попить?" },
      { speaker: "A", text: "Есть. У нас есть вода, чай, молоко, кофе, пиво, что бы вы хотели выпить?" },
      { speaker: "B", text: "Я хочу бутылку пива." },
      { speaker: "A", text: "Хорошо, что еще вы хотите?" },
      { speaker: "B", text: "Я еще куплю что-нибудь поесть." },
      { speaker: "A", text: "Без проблем. У нас есть рис, лапша, а еще есть хлеб, что бы вы хотели?" },
      { speaker: "B", text: "Хлеб. Сколько стоит?" },
      { speaker: "A", text: "Пиво стоит 3.5 юаня, хлеб — 10 юаней, и всего 13.5 юаней." },
      { speaker: "B", text: "Хорошо, держите деньги." }
    ]
  },

  // === ТЕКСТ 2: Знакомство ===
  {
    id: "meeting",
    titleRu: "Знакомство",
    titleZh: "认识朋友",
    tags: ["HSK1", "Диалог"],
    cover: "https://placehold.co/600x400/2c1533/f4c430?text=认识朋友",
    text: [
      { speaker: "A", text: "你好！你叫什么名字？" },
      { speaker: "B", text: "我叫王玉。你呢？" },
      { speaker: "A", text: "我叫伊万。很高兴认识你！" },
      { speaker: "B", text: "我也很高兴认识你。你几岁？" },
      { speaker: "A", text: "我二十五岁。你呢？" },
      { speaker: "B", text: "我二十三岁。你是中国人吗？" },
      { speaker: "A", text: "不是，我是俄罗斯人。你学中文吗？" },
      { speaker: "B", text: "对，我学中文。你的中文很好！" },
      { speaker: "A", text: "谢谢！" },
      { speaker: "B", text: "哪里哪里！" }
    ],
    dictionary: {
      "叫": { pinyin: "jiào", ru: "звать, называться" },
      "什么": { pinyin: "shénme", ru: "что" },
      "很": { pinyin: "hěn", ru: "очень" },
      "高兴": { pinyin: "gāoxīng", ru: "радостный" },
      "认识": { pinyin: "rènshi", ru: "познакомиться, знать" },
      "也": { pinyin: "yě", ru: "тоже, также" },
      "岁": { pinyin: "suì", ru: "лет (возраст)" },
      "是": { pinyin: "shì", ru: "быть, являться" },
      "中国": { pinyin: "zhōngguó", ru: "Китай" },
      "俄罗斯": { pinyin: "éluósī", ru: "Россия" },
      "学": { pinyin: "xué", ru: "учить, учиться" },
      "中文": { pinyin: "zhōngwén", ru: "китайский язык" },
      "好": { pinyin: "hǎo", ru: "хороший, хорошо" },
      "谢谢": { pinyin: "xièxie", ru: "спасибо" },
      "哪里哪里": { pinyin: "nǎli nǎli", ru: "да ладно тебе (вежл.)" }
    },
    vocabulary: [
      { word: "叫", pinyin: "jiào", translation: "звать, называться" },
      { word: "名字", pinyin: "míngzi", translation: "имя" },
      { word: "高兴", pinyin: "gāoxīng", translation: "радостный, приятный" },
      { word: "认识", pinyin: "rènshi", translation: "познакомиться, знать" },
      { word: "岁", pinyin: "suì", translation: "лет (возраст)" },
      { word: "也", pinyin: "yě", translation: "тоже, также" },
      { word: "中文", pinyin: "zhōngwén", translation: "китайский язык" },
      { word: "好", pinyin: "hǎo", translation: "хороший, хорошо" },
      { word: "谢谢", pinyin: "xièxie", translation: "спасибо" }
    ],
    translation: [
      { speaker: "A", text: "Привет! Как тебя зовут?" },
      { speaker: "B", text: "Меня зовут Ван Юй. А тебя?" },
      { speaker: "A", text: "Меня зовут Иван. Очень рад познакомиться!" },
      { speaker: "B", text: "Я тоже очень рад познакомиться. Сколько тебе лет?" },
      { speaker: "A", text: "Мне двадцать пять лет. А тебе?" },
      { speaker: "B", text: "Мне двадцать три года. Ты китаец?" },
      { speaker: "A", text: "Нет, я русский. Ты учишь китайский?" },
      { speaker: "B", text: "Да, я учу китайский. Твой китайский очень хороший!" },
      { speaker: "A", text: "Спасибо!" },
      { speaker: "B", text: "Да ладно тебе!" }
    ]
  },

  // === ТЕКСТ 3: Обычная жизнь ===
  {
    id: "daily-life",
    titleRu: "Обычная жизнь",
    titleZh: "日常生活",
    tags: ["HSK1", "История"],
    cover: "https://placehold.co/600x400/2c1533/f4c430?text=日常生活",
    text: [
      { speaker: "A", text: "你每天的日常生活是什么？" },
      { speaker: "B", text: "我早上七点起床，八点上学校。" },
      { speaker: "A", text: "你中午在学校吃午饭吗？" },
      { speaker: "B", text: "对，我和朋友一起吃午饭。下午五点放学，回家吃晚饭。" },
      { speaker: "A", text: "你晚上做什么？" },
      { speaker: "B", text: "我六点半做作业，八点钟看电视。" },
      { speaker: "A", text: "你几点睡觉？" },
      { speaker: "B", text: "我十点半睡觉。你呢？" },
      { speaker: "A", text: "我也十点半睡觉。我有两只猫，它们很可爱！" },
      { speaker: "B", text: "真有意思！你也有狗吗？" },
      { speaker: "A", text: "没有，我没有狗，只有猫。" }
    ],
    dictionary: {
      "每天": { pinyin: "měitiān", ru: "каждый день" },
      "日常": { pinyin: "rìcháng", ru: "обычный, повседневный" },
      "生活": { pinyin: "shēnghuó", ru: "жизнь, жизнь (сущ.)" },
      "早上": { pinyin: "zǎoshang", ru: "утро" },
      "点": { pinyin: "diǎn", ru: "час" },
      "起床": { pinyin: "qǐchuáng", ru: "вставать (с постели)" },
      "上学校": { pinyin: "shàng xuéxiào", ru: "идти в школу" },
      "中午": { pinyin: "zhōngwǔ", ru: "полдень" },
      "吃": { pinyin: "chī", ru: "есть, кушать" },
      "朋友": { pinyin: "péngyou", ru: "друг" },
      "和": { pinyin: "hé", ru: "и, с" },
      "下午": { pinyin: "xiàwǔ", ru: "после обеда" },
      "放学": { pinyin: "fàngxué", ru: "окончание уроков" },
      "回家": { pinyin: "huíjiā", ru: "вернуться домой" },
      "晚上": { pinyin: "wǎnshang", ru: "вечер" },
      "做": { pinyin: "zuò", ru: "делать" },
      "作业": { pinyin: "zuòyè", ru: "домашнее задание" },
      "看": { pinyin: "kàn", ru: "смотреть" },
      "电视": { pinyin: "diànshì", ru: "телевизор, ТВ" },
      "睡觉": { pinyin: "shuìjiào", ru: "спать" },
      "猫": { pinyin: "māo", ru: "кот, кошка" },
      "狗": { pinyin: "gǒu", ru: "собака" },
      "只": { pinyin: "zhī", ru: "счетное слово для животных" }
    },
    vocabulary: [
      { word: "日常", pinyin: "rìcháng", translation: "обычный, повседневный" },
      { word: "生活", pinyin: "shēnghuó", translation: "жизнь" },
      { word: "早上", pinyin: "zǎoshang", translation: "утро" },
      { word: "起床", pinyin: "qǐchuáng", translation: "вставать" },
      { word: "中午", pinyin: "zhōngwǔ", translation: "полдень" },
      { word: "吃", pinyin: "chī", translation: "есть, кушать" },
      { word: "朋友", pinyin: "péngyou", translation: "друг" },
      { word: "和", pinyin: "hé", translation: "и, с" },
      { word: "下午", pinyin: "xiàwǔ", translation: "после обеда" },
      { word: "回家", pinyin: "huíjiā", translation: "вернуться домой" },
      { word: "晚上", pinyin: "wǎnshang", translation: "вечер" },
      { word: "作业", pinyin: "zuòyè", translation: "домашнее задание" },
      { word: "电视", pinyin: "diànshì", translation: "телевизор, ТВ" },
      { word: "睡觉", pinyin: "shuìjiào", translation: "спать" },
      { word: "猫", pinyin: "māo", translation: "кот, кошка" },
      { word: "狗", pinyin: "gǒu", translation: "собака" }
    ],
    translation: [
      { speaker: "A", text: "Какова твоя повседневная жизнь каждый день?" },
      { speaker: "B", text: "Я встаю в семь утра, иду в школу в восемь." },
      { speaker: "A", text: "Ты обедаешь в школе в полдень?" },
      { speaker: "B", text: "Да, я ем обед с другом. После обеда в пять заканчиваются уроки, возвращаюсь домой и ужинаю." },
      { speaker: "A", text: "Что ты делаешь вечером?" },
      { speaker: "B", text: "В шесть тридцать я делаю домашнее задание, в восемь смотрю ТВ." },
      { speaker: "A", text: "Во сколько ты спишь?" },
      { speaker: "B", text: "Я сплю в десять тридцать. А ты?" },
      { speaker: "A", text: "Я тоже сплю в десять тридцать. У меня два кота, они очень милые!" },
      { speaker: "B", text: "Очень интересно! У тебя также есть собака?" },
      { speaker: "A", text: "Нет, у меня нет собаки, только коты." }
    ]
  },

  // === ТЕКСТ 4: Работа и учёба ===
  {
    id: "work-study",
    titleRu: "Работа и учёба",
    titleZh: "工作和学习",
    tags: ["HSK1", "Диалог"],
    cover: "https://placehold.co/600x400/2c1533/f4c430?text=工作和学习",
    text: [
      { speaker: "A", text: "你工作吗？" },
      { speaker: "B", text: "不，我是学生。我在大学学习中文和俄语。" },
      { speaker: "A", text: "你的老师是大学老师吗？" },
      { speaker: "B", text: "对，我的老师是大学老师。她教我们中文。" },
      { speaker: "A", text: "你几点上课？" },
      { speaker: "B", text: "我上午九点上课，下午两点下课。" },
      { speaker: "A", text: "这个星期你有几节课？" },
      { speaker: "B", text: "这个星期我有十节课。下个星期有八节。" },
      { speaker: "A", text: "你学习辛苦吗？" },
      { speaker: "B", text: "有点辛苦，但是很有意思。我想去中国工作。" }
    ],
    dictionary: {
      "工作": { pinyin: "gōngzuò", ru: "работа, работать" },
      "学生": { pinyin: "xuésheng", ru: "ученик, студент" },
      "大学": { pinyin: "dàxué", ru: "университет" },
      "学习": { pinyin: "xuéxi", ru: "учить, учиться" },
      "中文": { pinyin: "zhōngwén", ru: "китайский язык" },
      "俄语": { pinyin: "éyǔ", ru: "русский язык" },
      "老师": { pinyin: "lǎoshī", ru: "учитель, преподаватель" },
      "教": { pinyin: "jiāo", ru: "преподавать, учить" },
      "我们": { pinyin: "wǒmen", ru: "мы, нас" },
      "点": { pinyin: "diǎn", ru: "час" },
      "上课": { pinyin: "shàngkè", ru: "начать урок" },
      "下课": { pinyin: "xiàkè", ru: "закончить урок" },
      "星期": { pinyin: "xīngqī", ru: "неделя" },
      "节": { pinyin: "jié", ru: "счетное слово для уроков" },
      "课": { pinyin: "kè", ru: "урок" },
      "辛苦": { pinyin: "xīnkǔ", ru: "тяжёлый, трудный" },
      "意思": { pinyin: "yìsi", ru: "смысл, интерес" },
      "想": { pinyin: "xiǎng", ru: "хотеть" },
      "去": { pinyin: "qù", ru: "идти, ехать" },
      "中国": { pinyin: "zhōngguó", ru: "Китай" }
    },
    vocabulary: [
      { word: "工作", pinyin: "gōngzuò", translation: "работа, работать" },
      { word: "学生", pinyin: "xuésheng", translation: "ученик, студент" },
      { word: "大学", pinyin: "dàxué", translation: "университет" },
      { word: "学习", pinyin: "xuéxi", translation: "учить, учиться" },
      { word: "中文", pinyin: "zhōngwén", translation: "китайский язык" },
      { word: "俄语", pinyin: "éyǔ", translation: "русский язык" },
      { word: "老师", pinyin: "lǎoshī", translation: "учитель, преподаватель" },
      { word: "上课", pinyin: "shàngkè", translation: "начать урок" },
      { word: "下课", pinyin: "xiàkè", translation: "закончить урок" },
      { word: "星期", pinyin: "xīngqī", translation: "неделя" },
      { word: "课", pinyin: "kè", translation: "урок" },
      { word: "去", pinyin: "qù", translation: "идти, ехать" }
    ],
    translation: [
      { speaker: "A", text: "Ты работаешь?" },
      { speaker: "B", text: "Нет, я студент. Я учусь в университете на китайский и русский языки." },
      { speaker: "A", text: "Твой учитель — преподаватель университета?" },
      { speaker: "B", text: "Да, мой учитель — преподаватель университета. Она преподает нам китайский." },
      { speaker: "A", text: "Во сколько у тебя уроки?" },
      { speaker: "B", text: "У меня уроки в девять утра, заканчиваются в два часа дня." },
      { speaker: "A", text: "Сколько уроков у тебя на этой неделе?" },
      { speaker: "B", text: "На этой неделе у меня десять уроков. На следующей — восемь." },
      { speaker: "A", text: "Учиться трудно?" },
      { speaker: "B", text: "Немного тяжело, но очень интересно. Я хочу поехать в Китай работать." }
    ]
  }
];