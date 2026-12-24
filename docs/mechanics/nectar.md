# Nectar

## Types and buffs (Wiki)

| Nectar | Buffs | Fields |
| --- | --- | --- |
| Comforting | ×1.2–2 Colorless Bee Convert Rate, ×1.1–1.5 Blue Pollen, ×1.1–2 Convert Rate At Hive | Dandelion, Bamboo, Pine Tree Forest |
| Motivating | ×1.1–1.5 Convert Rate, ×1.1–1.5 Blue Pollen, +1–5% Bee Ability Rate | Mushroom, Spider, Stump, Rose |
| Satisfying | ×1.2–2 Red Convert Rate, ×1.2–2 White Pollen, ×1.05–1.5 Honey at Hive | Sunflower, Pineapple, Pumpkin |
| Refreshing | ×1.2–2 Blue Convert Rate, ×1.1–1.5 Red Pollen, +5–20% Unique Instant Conversion | Blue Flower, Strawberry, Coconut |
| Invigorating | ×1.1–1.5 Convert Rate, ×1.1–1.5 Red Pollen, ×1.02–1.10 Bee Attack | Clover, Cactus, Mountain Top, Pepper |

- Every nectar also gives ×1.01–1.05 Honey Per Pollen. Confidence: Wiki, /wiki/nectar/.
- Atlas field-to-nectar list: `planterInfo` (see docs/mechanics/planters.md).
  Confidence: Confirmed (client).

## Scaling formula

`Buff = min + (max − min) × (t / 86400)^0.7`, rounded to 0.001

- t = seconds left, 86400 = 24 h cap. Confidence: Wiki, /wiki/nectar/.
- Example: 18 h = 64800 s; Comforting Blue Pollen min 1.1, max 1.5:
  `1.1 + 0.4 × (64800/86400)^0.7 = 1.1 + 0.4 × 0.803 ≈ 1.421`.
  Confidence: Model (arithmetic).
- Limit: buff lasts up to 24 h. Confidence: Wiki.

## Planter nectar multipliers (Wiki)

| Planter | Multiplier |
| --- | --- |
| Paper Planter | ×0.75 |
| Ticket Planter, Sticker Planter | ×2 |
| The Planter Of Plenty | ×1.5 |
| Festive Planter | ×3 |
| Blue Clay | ×1.2 Comforting |
| Tacky | ×1.25 Comforting and Satisfying |
| Hydroponic | ×1.4 Comforting |
| Petal | ×1.5 Comforting and Satisfying |
| Candy | ×1.2 Motivating |
| Pesticide | ×1.3 Motivating and Satisfying |
| Heat-Treated | ×1.4 Motivating |
| Red Clay | ×1.2 Satisfying |

Confidence: Wiki, /wiki/nectar/.

## Storage and items

- Nectar Condenser turns 12 h of nectar into a vial.
  Confidence: Wiki, /wiki/nectar/.
- Nectar Pot stores any nectar for 5 tickets; stored nectar does not deplete.
  Confidence: Wiki.
- Nectar depletes over time, also offline. Confidence: Wiki.
- A bee sip gives nectar based on its gather amount; planter growth from sips
  scales with bee energy. Confidence: Wiki.

## Atlas reading

- Percent: `floor(BG.Bar.Size.Y.Scale * 100)` from
  `BuffTile.GetBuffTile(name .. " Nectar").Obj.BG`.
  Confidence: Confirmed (client), 45343.
- Seconds left in the webhook code: `scale * 24 * 60 * 60`.
  Confidence: Confirmed (client), 43461.
- Tile name: `<Type> Nectar`, e.g. `Comforting Nectar` (43369).
  Confidence: Confirmed (client).
- Missing tile or missing bar means unknown, not zero. Confidence: Model.
