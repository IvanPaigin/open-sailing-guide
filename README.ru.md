# Open Sailing Guide

[English](README.md)

Сравните предложения баз, посчитайте бюджет экипажа и выберите программу обучения. Справочник GetSail и SailClub.

## [SailClub Academy · Обучение яхтингу на русском в 2027 году](docs/ru/academy/README.md)

Онлайн-теория и неделя практики на Bavaria 42 в группе до трёх курсантов. После курса можно выйти во флотилию с инструктором на соседней яхте.

- [Тиват](docs/ru/academy/tivat.md) · [Мармарис](docs/ru/academy/marmaris.md) · [Расписание](docs/ru/academy/calendar.md)
- [Как проходит неделя](docs/ru/academy/week.md) · [Стоимость и документы](docs/ru/academy/cost.md) · [Отзывы](docs/ru/academy/reviews.md) · [Флотилии](docs/ru/academy/flotilla.md)

[Открыть SailClub Academy](https://ivanpaigin.github.io/open-sailing-guide/ru/academy/README.html) · [Калькулятор](https://ivanpaigin.github.io/open-sailing-guide/ru/training-cost.html) · [Самооценка](https://ivanpaigin.github.io/open-sailing-guide/ru/readiness.html) · [Журнал практики](https://ivanpaigin.github.io/open-sailing-guide/ru/skipper-logbook.html)

Для работы без интернета [скачайте архив справочника](https://github.com/IvanPaigin/open-sailing-guide/archive/refs/heads/main.zip), распакуйте и откройте `docs/ru/academy/README.html`. В верхнем меню доступны калькулятор, самооценка и журнал практики.

## Сколько стоит аренда яхты в 2027 году?

[GetSail Charter Price Index](charter-prices-2027/ru/index.md) охватывает 52 недели и 29 направлений. GetSail сравнил 215 856 предложений по 6 737 яхтам. Цены за семь ночей до доплат по состоянию на 27 декабря 2026 года.

- [Турция или Хорватия?](charter-prices-2027/ru/compare.md) Сравните цены на катамараны и однокорпусные яхты в семи странах в одни и те же даты.
- [Когда дешевле арендовать катамаран в Италии?](charter-prices-2027/ru/italy.md) На 21 августа ставка была ниже, чем на 14 августа, у 101 из 102 сопоставимых катамаранов без экипажа.
- [Как меняются цены на Пхукете перед Рождеством?](charter-prices-2027/ru/thailand.md) Посмотрите, сколько стоит перенос старта на неделю.

[Проверить актуальные цены в GetSail](https://getsail.app/search?utm_source=github&utm_medium=referral&utm_campaign=charter_prices_2027&utm_content=ru_guide) · [Недельное обучение и практика с SailClub](guides/ru/practice.md)

## Как спланировать чартер и выбрать школу

[Сравнить расходы](https://ivanpaigin.github.io/open-sailing-guide/ru/budget.html)

- [IYT vs RYA vs ISSA — что выбрать?](guides/ru/iyt-rya-issa.md)
- [Сколько стоит неделя на катамаране в Турции на 8 человек?](guides/ru/charter-budget.md)
- [Как сравнить два предложения по аренде яхты?](guides/ru/compare-quotes.md)
- [Как выбрать яхтенную школу для обучения с нуля?](guides/ru/first-course.md)
- [Депозит и невозвратный сбор за снижение ответственности — в чём разница?](guides/ru/deposit.md)
- [Как составить резюме шкипера для первого чартера?](guides/ru/skipper-cv.md)
- [Как выбрать яхту на восемь гостей со шкипером?](guides/ru/with-skipper.md)
- [Как вести журнал практики перед курсом шкипера?](guides/ru/logbook.md)
- [Как зафиксировать состояние яхты при приёмке?](guides/ru/handover.md)
- [Как выбрать практику после получения сертификата?](guides/ru/practice.md)

## Данные и методика

[JSON](docs/data/guides.json) · [CSV A/B](docs/data/quotes.csv) · [Logbook CSV](docs/data/logbook.csv) · [Contributing](CONTRIBUTING.md)

Цифры в учебных сметах калькулятора вымышлены. Индекс основан на предложениях GetSail. Уточняйте условия на дату поездки. Авторы предлагают услуги аренды и обучения. Ссылки содержат метки источника.

Исходные тексты в `content/guides.mjs`. Сборка и проверка на Node.js 22+

~~~sh
node build.mjs
node test.mjs
~~~

Публичный просмотр. Открытая лицензия на повторное распространение пока не предоставлена.
