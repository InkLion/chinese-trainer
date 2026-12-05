// js/data/words.js

export const CATEGORIES = {
  numbers: 'Цифры',
  time: 'Время',
  date: 'Дата',
  greetings: 'Приветствия',
  pronouns: 'Местоимения',
  family: 'Семья',
  daily: 'Обычная жизнь',
  colors: 'Цвета',
  vocabulary: 'Общая лексика'
};

export const WORDS = [
  // Цифры
  { hanzi: "零", pinyin: "líng", translation: "Ноль", category: "numbers" },
  { hanzi: "一", pinyin: "yī", translation: "Один", category: "numbers" },
  { hanzi: "二", pinyin: "èr", translation: "Два", category: "numbers" },
  { hanzi: "三", pinyin: "sān", translation: "Три", category: "numbers" },
  { hanzi: "四", pinyin: "sì", translation: "Четыре", category: "numbers" },
  { hanzi: "五", pinyin: "wǔ", translation: "Пять", category: "numbers" },
  { hanzi: "六", pinyin: "liù", translation: "Шесть", category: "numbers" },
  { hanzi: "七", pinyin: "qī", translation: "Семь", category: "numbers" },
  { hanzi: "八", pinyin: "bā", translation: "Восемь", category: "numbers" },
  { hanzi: "九", pinyin: "jiǔ", translation: "Девять", category: "numbers" },
  { hanzi: "十", pinyin: "shí", translation: "Десять", category: "numbers" },
  { hanzi: "百", pinyin: "bǎi", translation: "Сто", category: "numbers" },
  { hanzi: "千", pinyin: "qiān", translation: "Тысяча", category: "numbers" },
  { hanzi: "两", pinyin: "liǎng", translation: "Пара, два (искл.)", category: "numbers" },

    // Время
  { hanzi: "时间", pinyin: "shí jiān", translation: "Время", category: "time" },
  { hanzi: "点", pinyin: "diǎn", translation: "Час", category: "time" },
  { hanzi: "分", pinyin: "fēn", translation: "Минута", category: "time" },
  { hanzi: "半", pinyin: "bàn", translation: "Половина", category: "time" },
  { hanzi: "刻", pinyin: "kè", translation: "Четверть", category: "time" },
  { hanzi: "差", pinyin: "chà", translation: "Без", category: "time" },
  { hanzi: "现在", pinyin: "xiàn zài", translation: "Сейчас", category: "time" },
  { hanzi: "早上", pinyin: "zǎo shang", translation: "Утро (5:00 - 9:00)", category: "time" },
  { hanzi: "上午", pinyin: "shang wǔ", translation: "До обеда (9:00 - 12:00)", category: "time" },
  { hanzi: "中午", pinyin: "zhōng wǔ", translation: "Обед (12:00 - 14:00)", category: "time" },
  { hanzi: "下午", pinyin: "xià wǔ", translation: "Днем (14:00 - 18:00)", category: "time" },
  { hanzi: "晚上", pinyin: "wǎn shang", translation: "Вечер (18:00 - 00:00)", category: "time" },
  { hanzi: "夜里", pinyin: "yè lǐ", translation: "Ночь (00:00 - 5:00", category: "time" },

  // Приветствия
  { hanzi: "你好", pinyin: "nǐ hǎo", translation: "Привет", category: "greetings" },
  { hanzi: "您好", pinyin: "nín hǎo", translation: "Здравствуйте", category: "greetings" },
  { hanzi: "大家好", pinyin: "dà jiā hǎo", translation: "Всем привет", category: "greetings" },
  { hanzi: "早上好", pinyin: "zǎo shang hǎo", translation: "Доброе утро", category: "greetings" },
  { hanzi: "晚上好", pinyin: "wǎn shang hǎo", translation: "Добрый вечер", category: "greetings" },
  { hanzi: "再见", pinyin: "zài jiàn", translation: "До свидания", category: "greetings" },
  { hanzi: "谢谢", pinyin: "xiè xie", translation: "Спасибо", category: "greetings" },
  { hanzi: "不用谢", pinyin: "bù yòng xiè", translation: "Пожалуйста", category: "greetings" },
  { hanzi: "朋友", pinyin: "péng you", translation: "Друг", category: "greetings" },
  { hanzi: "很", pinyin: "hěn", translation: "Очень", category: "greetings" },
  { hanzi: "高兴", pinyin: "gāo xīng", translation: "Радостный, приятный", category: "greetings" },
  { hanzi: "认识", pinyin: "rèn shí", translation: "Познакомиться, знать", category: "greetings" },
  { hanzi: "叫", pinyin: "jiào", translation: "Зваться", category: "greetings" },
  { hanzi: "名字", pinyin: "míng zì", translation: "Имя", category: "greetings" },
  { hanzi: "生日", pinyin: "shēng rì", translation: "День рождения", category: "greetings" },
  { hanzi: "姓", pinyin: "xìng", translation: "Фамилия", category: "greetings" },
  { hanzi: "岁", pinyin: "suì", translation: "Возраст, лет", category: "greetings" },

  // Местоимения
  { hanzi: "我", pinyin: "wǒ", translation: "Я", category: "pronouns" },
  { hanzi: "你", pinyin: "nǐ", translation: "Ты", category: "pronouns" },
  { hanzi: "您", pinyin: "nín", translation: "Вы (вежл.)", category: "pronouns" },
  { hanzi: "他", pinyin: "tā", translation: "Он", category: "pronouns" },
  { hanzi: "她", pinyin: "tā", translation: "Она", category: "pronouns" },
  { hanzi: "我们", pinyin: "wǒ men", translation: "Мы", category: "pronouns" },
  { hanzi: "你们", pinyin: "nǐ men", translation: "Вы", category: "pronouns" },
  { hanzi: "他们", pinyin: "tā men", translation: "Они (м.)", category: "pronouns" },
  { hanzi: "她们", pinyin: "tā men", translation: "Они (ж.)", category: "pronouns" },

  // Семья
  { hanzi: "哥哥", pinyin: "gē ge", translation: "Старший брат", category: "family" },
  { hanzi: "弟弟", pinyin: "dì di", translation: "Младший брат", category: "family" },
  { hanzi: "姐姐", pinyin: "jiě jie", translation: "Старшая сестра", category: "family" },
  { hanzi: "妹妹", pinyin: "mèi mei", translation: "Младшая сестра", category: "family" },
  { hanzi: "宝贝", pinyin: "bǎo bèi", translation: "Ребёнок", category: "family" },

  // Дата
  { hanzi: "日期", pinyin: "rì qī", translation: "Дата", category: "date" },
  { hanzi: "年", pinyin: "nián", translation: "Год", category: "date" },
  { hanzi: "月", pinyin: "yuè", translation: "Месяц", category: "date" },
  { hanzi: "日", pinyin: "rì", translation: "День (солнце)", category: "date" },
  { hanzi: "号", pinyin: "hào", translation: "Число", category: "date" },
  { hanzi: "今天", pinyin: "jīn tiān", translation: "Сегодня", category: "date" },
  { hanzi: "昨天", pinyin: "zuó tiān", translation: "Вчера", category: "date" },
  { hanzi: "明天", pinyin: "míng tiān", translation: "Завтра", category: "date" },
  { hanzi: "星期", pinyin: "xīng qī", translation: "Неделя", category: "date" },

  // Обычная жизнь
  { hanzi: "日常的", pinyin: "rì cháng de", translation: "Обычный", category: "daily" },
  { hanzi: "生活", pinyin: "shēng huó", translation: "Жизнь", category: "daily" },
  { hanzi: "起床", pinyin: "qǐ chuáng", translation: "Вставать", category: "daily" },
  { hanzi: "睡觉", pinyin: "shuì jiào", translation: "Спать", category: "daily" },
  { hanzi: "吃", pinyin: "chī", translation: "Есть", category: "daily" },
  { hanzi: "饭", pinyin: "fàn", translation: "Еда", category: "daily" },
  { hanzi: "吃早饭", pinyin: "chī zǎo fàn", translation: "Завтракать", category: "daily" },
  { hanzi: "做作业", pinyin: "zuò zuò yè", translation: "Делать задание", category: "daily" },
  { hanzi: "看电视", pinyin: "kàn diàn shì", translation: "Смотреть ТВ", category: "daily" },
  { hanzi: "学校", pinyin: "xué xiào", translation: "Школа", category: "daily" },
  { hanzi: "去", pinyin: "qù", translation: "Идти", category: "daily" },
  { hanzi: "在", pinyin: "zài", translation: "Находиться (в)", category: "daily" },
  { hanzi: "猫", pinyin: "māo", translation: "Кот", category: "daily" },
  { hanzi: "狗", pinyin: "gǒu", translation: "Собака", category: "daily" },
  { hanzi: "花", pinyin: "huā", translation: "Цветок", category: "daily" },
  { hanzi: "杯子", pinyin: "bēi zi", translation: "Кружка", category: "daily" },
  { hanzi: "本子", pinyin: "běn zi", translation: "Тетрадь", category: "daily" },

  // Цвета
  { hanzi: "色", pinyin: "sè", translation: "Цвет", category: "colors" },
  { hanzi: "白色", pinyin: "bái sè", translation: "Белый", category: "colors" },
  { hanzi: "灰色", pinyin: "huī sè", translation: "Серый", category: "colors" },
  { hanzi: "米色", pinyin: "mǐ sè", translation: "Бежевый", category: "colors" },
  { hanzi: "黑色", pinyin: "hēi sè", translation: "Черный", category: "colors" },
  { hanzi: "红色", pinyin: "hóng sè", translation: "Красный", category: "colors" },
  { hanzi: "粉红色", pinyin: "fěn hóng sè", translation: "Розовый", category: "colors" },

  // Общая лексика
  { hanzi: "一点一点", pinyin: "yī diǎn yī diǎn", translation: "Чуть-чуть", category: "vocabulary" },
  { hanzi: "一半一半", pinyin: "yī bàn yī bàn", translation: "50 на 50", category: "vocabulary" },
  { hanzi: "几", pinyin: "jǐ", translation: "Сколько (?)", category: "vocabulary" },
  { hanzi: "对", pinyin: "duì", translation: "Правильный, верный", category: "vocabulary" },
  { hanzi: "对了", pinyin: "duì le", translation: "Кстати", category: "vocabulary" },
  { hanzi: "是", pinyin: "shì", translation: "Да, быть, являться", category: "vocabulary" },
  { hanzi: "不", pinyin: "bù", translation: "Нет", category: "vocabulary" },
  { hanzi: "喜欢", pinyin: "xǐ huān", translation: "Нравится", category: "vocabulary" }
];