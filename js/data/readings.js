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
  }
];