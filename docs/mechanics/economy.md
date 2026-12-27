# Economy

## Honey sinks

| Sink | Cost source |
| --- | --- |
| Treats (bee levels) | Wiki formula, see docs/mechanics/bond-levels.md |
| Shop items and equipment | `ItemPackages.GetCost` (65408–65757) |
| Hive slots, eggs, jelly | `ItemPackages.GetCost` |
| Planters | `ItemPackages.GetCost` |

Confidence: Confirmed (client) for the price source; Wiki for the treat rule.

## Price check rule

- `cost × amount` with one current price; no forecast (docs/code.md).
  Confidence: Confirmed (client).
- Cost list can hold honey and item costs
  (`gameApi.CanBuy`, main.lua 1216–1242). Confidence: Confirmed (client).

## Treat cost formula

`Cost = (10 × BondForNextLevel × NumberOfBees / BondFromTreats − Treats) × 10000`

- 10 bond per treat, 10,000 honey per treat by default.
  Confidence: Wiki, /wiki/bond/.
- BondFromTreats: 1.00 base, up to 1.33 with bonuses. Confidence: Wiki.

## Session economy (Atlas)

| Metric | Formula | Confidence |
| --- | --- | --- |
| Session Honey | `HoneyNow − HoneyAtStart` | Confirmed (client), 71438, 71453 |
| Net Honey | `Gained − Spent` | Model |
| Honey per Hour | `SessionHoney / Hours` | Confirmed (client), 44448, 71458 |
| Average HPH | Running mean of HPH snapshots | Model |

See docs/mechanics/analytics.md.

## Hive slot costs, slots 26–50 (BSSTools, 2026-12-27)

Slots 1–25 come from Basic Eggs (~50.9M honey total). Slots 26–50 are bought
at the Mountain Top Shop (**3,420,672,653,548** honey total from 25 to 50).

| Slot | Exact honey cost | Cumulative (from 25) | Milestone |
| --- | --- | --- | --- |
| 26 | 13,000,000 | 13M | First Mountain Top slot |
| 27 | 17,750,000 | 30.75M | — |
| 28 | 24,562,500 | 55.31M | — |
| 29 | 34,057,292 | 89.37M | — |
| 30 | 47,085,938 | 136.46M | 30 Bee Zone (Onett, Diamond Cave, Moon Gen) |
| 31 | 64,774,609 | 201.23M | — |
| 32 | 88,597,363 | 289.83M | — |
| 33 | 120,474,899 | 410.3M | — |
| 34 | 162,902,986 | 573.21M | — |
| 35 | 219,117,953 | 792.32M | 35 Bee Zone (Spirit Bear, Wind Shrine, Coconut Crab) |
| 36 | 293,309,237 | 1.09B | — |
| 37 | 390,891,931 | 1.48B | — |
| 38 | 518,855,908 | 2B | — |
| 39 | 686,212,647 | 2.68B | — |
| 40 | 904,566,712 | 3.59B | Practical min for SSA / RBC |
| 41 | 1,337,768,458 | 4.92B | — |
| 42 | 2,385,844,017 | 7.31B | — |
| 43 | 4,564,611,273 | 11.87B | — |
| 44 | 9,306,140,310 | 21.18B | — |
| 45 | 20,142,877,003 | 41.32B | Early endgame specialized hive |
| 46 | 46,164,052,716 | 87.49B | — |
| 47 | 111,785,127,496 | 199.27B | — |
| 48 | 285,466,003,884 | 484.74B | — |
| 49 | 767,513,162,196 | 1.25T | — |
| 50 | 2,169,213,229,760 | 3.42T | Max 50-slot hive |

## Unknowns

- Full item price tables: read from `ItemPackages` in the client.
  Confidence: client data.
