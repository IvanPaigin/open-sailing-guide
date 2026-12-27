# Open Sailing Guide

[Русский](README.ru.md) · [SailClub Academy — обучение яхтингу на русском, 2027](docs/ru/academy/README.md)

Compare charter offers, split costs with your crew and choose a sailing course. A field guide by GetSail and SailClub.

## How much does a yacht charter cost in 2027?

The [GetSail Charter Price Index](charter-prices-2027/en/index.md) covers 52 weeks and 29 destinations. GetSail analysed 215,856 quotes for 6,737 yachts. Rates are for seven nights before extras, collected on 27 December 2026.

- [Turkey or Croatia?](charter-prices-2027/en/compare.md) Compare catamarans and monohulls in seven countries on the same dates.
- [When is a catamaran cheaper in Italy?](charter-prices-2027/en/italy.md) Of 102 matched bareboat catamarans, 101 cost less for 21 August than for 14 August.
- [How much do Phuket charter rates change before Christmas?](charter-prices-2027/en/thailand.md) See what a one-week shift could cost.

[Check current rates on GetSail](https://getsail.app/search?utm_source=github&utm_medium=referral&utm_campaign=charter_prices_2027&utm_content=en_guide) · [One-week training and graduate flotillas with SailClub](guides/en/practice.md)

## Planning a charter and choosing a sailing school

Download and extract the repository ZIP. Open `docs/en/budget.html` to compare two offers locally. Inputs stay on your device.

- [IYT vs RYA vs ISSA — which sailing course should I choose?](guides/en/iyt-rya-issa.md)
- [How much is a week on a catamaran in Turkey for eight?](guides/en/charter-budget.md)
- [How do I compare two yacht charter quotes?](guides/en/compare-quotes.md)
- [How should a beginner choose a sailing school?](guides/en/first-course.md)
- [Refundable deposit or damage waiver — how do they differ?](guides/en/deposit.md)
- [How do I write a skipper CV for a first bareboat charter?](guides/en/skipper-cv.md)
- [Which yacht fits eight guests plus a skipper?](guides/en/with-skipper.md)
- [What should I put in a sailing logbook before skipper training?](guides/en/logbook.md)
- [How do I document a yacht at charter handover?](guides/en/handover.md)
- [How do I choose additional practice after certification?](guides/en/practice.md)

## Data and method

[JSON](docs/data/guides.json) · [CSV A/B](docs/data/quotes.csv) · [Logbook CSV](docs/data/logbook.csv) · [Contributing](CONTRIBUTING.md)

Calculator examples are fictional. The index uses GetSail listings. Confirm terms for your dates. The publishers offer booking and training services. Outbound links include campaign tags.

Source copy lives in `content/guides.mjs`. Build and test with Node.js 22+

~~~sh
node build.mjs
node test.mjs
~~~

Publicly readable. No open licence for redistribution has been granted.
