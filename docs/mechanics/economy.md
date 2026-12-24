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

## Unknowns

- Full price tables: read from `ItemPackages` in the client.
  Confidence: client data.
