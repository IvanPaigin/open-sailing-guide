# Open Sailing Guide

[Русский](README.ru.md)

Compare charter offers, split costs with your crew and choose a sailing course. A field guide by GetSail and SailClub.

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

Figures are fictional. Confirm terms for your dates. The publishers offer booking and training services. Outbound links include campaign tags.

Source copy lives in `content/guides.mjs`. Build and test with Node.js 22+

~~~sh
node build.mjs
node test.mjs
~~~

Publicly readable. No open licence for redistribution has been granted.
