# Open Sailing Guide

[English](README.md)

Сравните предложения баз, посчитайте бюджет экипажа и выберите программу обучения. Справочник GetSail и SailClub.

Скачайте архив репозитория, распакуйте и откройте `docs/ru/budget.html` для сравнения двух смет без отправки данных.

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

Примеры вымышлены. Уточняйте условия на дату поездки. Авторы предлагают услуги аренды и обучения. Ссылки содержат метки источника.

Исходные тексты в `content/guides.mjs`. Сборка и проверка на Node.js 22+

~~~sh
node build.mjs
node test.mjs
~~~

Публичный просмотр. Открытая лицензия на повторное распространение пока не предоставлена.
