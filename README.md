# ITC Analytics Dashboard

Дашборд аналитики социальных сетей для ITC Алматы.

## Структура проекта

```
itc-analytics/
├── index.html              # Главная страница — Обзор
├── instagram.html          # Instagram аналитика
├── gis.html                # 2GIS отзывы и рейтинг
├── sentiment.html          # Тональность комментариев
├── competitors.html        # Сравнение с конкурентами
├── recommendations.html    # Рекомендации
│
├── css/
│   ├── variables.css       # CSS переменные (цвета, шрифты, размеры)
│   ├── base.css            # Сброс стилей и типографика
│   ├── layout.css          # Сайдбар, сетка, топбар, адаптив
│   ├── components.css      # Карточки, таблицы, бейджи
│   ├── charts.css          # Стили для canvas/графиков
│   └── animations.css      # Анимации (fadeUp, countUp, reveal)
│
├── js/
│   ├── charts.js           # Все графики Chart.js (главная страница)
│   ├── tables.js           # Генерация таблиц из данных
│   └── ui.js               # Scroll reveal, count-up, hamburger меню
│
├── data/
│   └── mockData.js         # Имитационные данные (DATA объект)
│
└── itc-analytics.code-workspace  # VSCode workspace файл
```

## Запуск

### Через VSCode Live Server (рекомендуется)
1. Открой `itc-analytics.code-workspace` в VSCode
2. Установи расширение **Live Server** (если нет)
3. Нажми **Go Live** в правом нижнем углу
4. Откроется `http://localhost:5500`

### Через браузер напрямую
Просто открой `index.html` в браузере (некоторые шрифты могут не загрузиться без сервера).

## Технологии

- **HTML5** — семантическая разметка
- **CSS3** — переменные, Grid, Flexbox, анимации
- **Vanilla JS** — без фреймворков
- **Chart.js** — графики и диаграммы
- **Google Fonts** — Syne + DM Sans

## Дизайн

Тёмная тема с акцентами на синий/голубой. Каждая страница имеет свой цветовой акцент:
- Instagram → розово-красный `#e1306c`
- 2GIS → зелёный `#38a169`
- Общий акцент → голубой `#63b3ed`
