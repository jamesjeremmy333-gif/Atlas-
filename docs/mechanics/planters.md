# Planters

## Rules (Wiki)

- Planters are items deployed in fields. Only one of each type can be planted
  at a time. Confidence: Wiki, /wiki/planter/.
- Bees sip nectar from planters and add growth. Confidence: Wiki.
- Harvest gives items and nectar. Confidence: Wiki.

## Planter data used by Atlas

Source: `planterInfo` in `main.lua` (762–901) and `t20.planters` in
`atlas1.2.lua` (42878+). Confidence: Confirmed (client).

| Planter | Nectar multiplier per type | Growth fields |
| --- | --- | --- |
| Plastic Planter | all ×1 | none |
| Ticket Planter | all ×2 | none |
| Sticker Planter | all ×2 | none |
| Festive Planter | all ×3 | none |
| Candy Planter | Motivating ×1.2 | Coconut, Strawberry, Pineapple ×1.25 |
| Red Clay | Invigorating ×1.2, Satisfying ×1.2 | Pepper, Rose, Strawberry, Mushroom ×1.25 |
| Blue Clay | Refreshing ×1.2, Comforting ×1.2 | Blue Flower, Pine Tree, Stump, Bamboo ×1.25 |
| Tacky | Satisfying ×1.25, Comforting ×1.25 | Sunflower, Mushroom, Dandelion, Clover, Blue Flower ×1.25 |
| Pesticide | Motivating ×1.3, Satisfying ×1.3 | Strawberry, Spider, Bamboo ×1.3 |
| Hydroponic | Refreshing ×1.4, Comforting ×1.4 | Blue Flower, Pine Tree, Stump, Bamboo ×1.5 |
| Heat-Treated | Invigorating ×1.4, Motivating ×1.4 | Pepper, Rose, Strawberry, Mushroom ×1.5 |
| Petal | Satisfying ×1.5, Comforting ×1.5 | Sunflower, Dandelion, Spider, Pineapple, Coconut ×1.5 |
| The Planter Of Plenty | all ×1.5 | Mountain Top, Coconut, Pepper, Stump ×1.5 |

## Fields by nectar type (Atlas)

Source: `planterInfo` keys in `main.lua` (777–781).

| Nectar | Fields |
| --- | --- |
| Comforting | Pine Tree Forest, Bamboo, Dandelion |
| Invigorating | Pepper Patch, Mountain Top, Cactus, Clover |
| Refreshing | Coconut, Strawberry, Blue Flower |
| Satisfying | Pumpkin Patch, Pineapple Patch, Sunflower |
| Motivating | Rose, Spider, Stump, Mushroom |

Confidence: Confirmed (client).

## Growth time

- `t20.timer(planter, withName, numeric)` returns percent, `HH:MM:SS left`,
  or the bar text (43240–43299). Confidence: Confirmed (client).
- Growth percent source: `planter.GrowthPercent` and
  `t11.PlanterTypes[type].MaxGrowth` (43253). Confidence: Confirmed (client).
- Atlas list of own planters: upvalue of `CheckForNearbyHarvestablePlanters`
  with `IsMine`, `Pos`, `PotModel.Name`, `GrowthPercent` (43482, 67769).
  Confidence: Confirmed (client).
- Growth multiplier by field: see the table above (1.25, 1.3, 1.5).
  Confidence: Confirmed (client).

## Atlas nectar presets

`t20.nectarPresets` (43302–43306), priority order:

| Preset | Order |
| --- | --- |
| Blue | Comforting, Satisfying, Motivating, Refreshing, Invigorating |
| Red | Refreshing, Invigorating, Motivating, Comforting, Satisfying |
| White | Satisfying, Invigorating, Motivating, Refreshing, Comforting |

Confidence: Confirmed (client).

## Unknowns

- Exact growth formula per second (sips, energy, field): not in the repo.
  Confidence: unknown.
- Base growth time of each planter: read from `t11.PlanterTypes`. Confidence: client data.
