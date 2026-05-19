// data/mockData.js
const DATA = {
  subscribers: {
    labels: ['Окт', 'Ноя', 'Дек', 'Янв', 'Фев', 'Мар', 'Апр'],
    values: [3900, 4050, 4150, 4300, 4500, 4680, 4821]
  },

  contentTypes: {
    labels: ['Фото', 'Видео', 'Reels', 'Stories'],
    values: [38, 22, 28, 12]
  },

  activity: {
    labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    values: [2.1, 3.4, 2.8, 3.9, 3.2, 1.4, 0.8]
  },

  sentiment: {
    instagram: { pos: 62, neu: 24, neg: 14 },
    gis:       { pos: 74, neu: 15, neg: 11 }
  },

  gisRatings: {
    labels: ['5 ★', '4 ★', '3 ★', '2 ★', '1 ★'],
    values: [98, 52, 21, 10, 6]
  },

  topPosts: [
    { desc: 'День открытых дверей — фоторепортаж', type: 'Фото',   likes: 312, comments: 47, saves: 89, reach: 6200, date: '2025-03-15' },
    { desc: 'Наши выпускники — истории успеха',     type: 'Reels',  likes: 278, comments: 63, saves: 112, reach: 5840, date: '2025-02-28' },
    { desc: 'Лаборатория кибербезопасности — тур',  type: 'Видео',  likes: 241, comments: 38, saves: 74,  reach: 5100, date: '2025-04-02' },
    { desc: 'Хакатон ITC 2025 — итоги',             type: 'Фото',   likes: 198, comments: 55, saves: 67,  reach: 4630, date: '2025-03-22' },
    { desc: 'Поступление 2025 — что нужно знать',   type: 'Stories', likes: 167, comments: 29, saves: 143, reach: 4210, date: '2025-01-10' },
  ],

  competitors: [
    { name: 'ITC Алматы',         subs: 4821, er: 3.8, gis: 4.3, reviews: 187, isItc: true },
    { name: 'Колледж Бизнеса',    subs: 6120, er: 2.1, gis: 3.9, reviews: 124, isItc: false },
    { name: 'Tech Academy KZ',    subs: 3410, er: 4.2, gis: 4.0, reviews: 98,  isItc: false },
    { name: 'IT School Almaty',   subs: 5200, er: 2.9, gis: 4.1, reviews: 211, isItc: false },
    { name: 'Digital College',    subs: 2890, er: 1.8, gis: 3.7, reviews: 67,  isItc: false },
  ]
};
