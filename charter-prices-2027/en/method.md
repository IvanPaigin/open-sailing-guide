# How GetSail compares charter weeks

## What the index measures

Source: GetSail’s own catalogue. On 27 December 2026 between 10:56 and 15:33 Moscow time, 217,314 results were collected. Hull type, exact dates, availability, capacity and rate checks left 215,856 quotes for 6,737 yachts. These are one service’s asking prices at different lead times. They cannot establish sales, occupancy, weather or market-wide rates.

## What counts as a week

We compare 52 Saturday starts from 2 January to 25 December 2027. The final return is 1 January 2028. One observation represents one boat for seven nights. The median is the middle ordered rate, or the mean of the two middle rates for an even sample. One boat can contribute multiple dates.

## How the examples were chosen

We separate hull and charter types and specify the minimum listed berths. Most examples require eight, while the US Virgin Islands, Brazil and the Netherlands use six. We match boat ID, catalogue market, departure base, hull, service and length. All 764 comparisons with at least five matches in the chosen segments appear in matched.csv.

## Why this is not a guaranteed discount

The editorial selection highlights changes visible in the data. Most pages show the largest median euro drop subject to the stated 30, 10 or 5 match minimum. Thailand, the Bahamas, the US Virgin Islands and Brazil illustrate December increases. These are selected examples. Thresholds are editorial rules, with no significance test. Consecutive comparisons overlap and cannot predict a traveller’s probability of saving.

## How to check a number

Look up the GS27 reference in markets.csv. For each boat we calculate later minus earlier and 100 × (later / earlier − 1). The eur and pct fields are separate medians of these changes. The first and second fields are the rate medians for that same group on each date. The down and up counts refer to individual boats. The base field names the largest matched base. In weekly.csv, all_quotes covers the market and segment_quotes covers the selected subset. Thin-sample medians are suppressed. The bases.csv file retains catalogue base names.

## What is included

Rates in EUR reflect discounts. The fee_delta comparison uses only pairs with verifiable charges on both dates. Included fees are counted once. Eligible compulsory extras are single EUR charges with quantity 1 and unit codes 1 or 54. Missing charges are never imputed as zero. Fuel, food and moorings may still be extra.

## Coverage

The snapshot includes all 29 catalogue markets on the collection date. Of these, 26 had quotes and 17 had at least one valid boat on every Saturday. Regions and territories follow GetSail filters. The Caribbean entry is not a sum of the island entries. Albania appeared on 26 December but was absent from the 27 December list.

[markets.csv](../data/markets.csv) · [weekly.csv](../data/weekly.csv) · [matched.csv](../data/matched.csv) · [bases.csv](../data/bases.csv)

[All destinations](index.md) · [Русский](../ru/method.md) · [Open Sailing Guide](../../README.md)
