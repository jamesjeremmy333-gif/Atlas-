# Bond and levels

## Bond

- Bond is the leveling currency. A bee levels up when bond reaches the
  threshold for the next level. Confidence: Wiki, /wiki/bond/.
- Bond is gained from collecting pollen (more if the bee likes the field),
  from mob kills, Puppy Love tokens and treats. Confidence: Wiki.
- Rarity does not change the threshold. Confidence: Wiki.
- Bond does not reset on level up; the window shows bond to the next level
  only. Confidence: Wiki.
- Royal Jelly or an egg keeps bond. Confidence: Wiki.

## Level thresholds

Thresholds from the Fandom wiki table (bond needed to reach each level,
honey cost assumes 10,000 honey per treat at 10 bond each).
Confidence: **Wiki (Fandom, 2026-12-27)**.

| Level | Bond | Base (1 bee) | +10% Moon | +20% Gifted Puppy | +30% Both | Base (50 bees) | 50 bees (+20%) | 50 bees (+30%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2 | 10 | 10K | 9.09K | 8.33K | 7.69K | 500K | 416.7K | 384.6K |
| 3 | 40 | 40K | 36.4K | 33.3K | 30.8K | 2M | 1.667M | 1.538M |
| 4 | 200 | 200K | 182K | 167K | 154K | 10M | 8.333M | 7.692M |
| 5 | 750 | 750K | 682K | 625K | 577K | 37.5M | 31.25M | 28.846M |
| 6 | 4,000 | 4M | 3.64M | 3.33M | 3.08M | 200M | 166.667M | 153.846M |
| 7 | 15,000 | 15M | 13.6M | 12.5M | 11.5M | 750M | 625M | 576.923M |
| 8 | 60,000 | 60M | 54.5M | 50M | 46.2M | 3B | 2.5B | 2.308B |
| 9 | 270,000 | 270M | 245M | 225M | 208M | 13.5B | 11.25B | 10.385B |
| 10 | 450,000 | 450M | 409M | 375M | 346M | 22.5B | 18.75B | 17.308B |
| 11 | 1,200,000 | 1.2B | 1.09B | 1B | 923M | 60B | 50B | 46.154B |
| 12 | 2,000,000 | 2B | 1.82B | 1.67B | 1.54B | 100B | 83.333B | 76.923B |
| 13 | 4,000,000 | 4B | 3.64B | 3.33B | 3.08B | 200B | 166.667B | 153.846B |
| 14 | 7,000,000 | 7B | 6.36B | 5.83B | 5.38B | 350B | 291.667B | 269.231B |
| 15 | 15,000,000 | 15B | 13.6B | 12.5B | 11.5B | 750B | 625B | 576.923B |
| 16 | 120,000,000 | 120B | 109B | 100B | 92.3B | 6T | 5T | 4.615T |
| 17 | 450,000,000 | 450B | 409B | 375B | 346B | 22.5T | 18.75T | 17.308T |
| 18 | 1,900,000,000 | 1.9T | 1.72T | 1.58T | 1.46T | 95T | 79.167T | 73.077T |
| 19 | 7,500,000,000 | 7.5T | 6.82T | 6.25T | 5.77T | 375T | 312.5T | 288.462T |
| 20 | 15,000,000,000 | 15T | 13.6T | 12.5T | 11.5T | 750T | 625T | 576.923T |
| 21 | 475,000,000,000 | 475T | 432T | 396T | 365T | 23.75Qd | 19.792Qd | 18.27Qd |
| 22 | 4,500,000,000,000 | 4.5Qd | 4.09Qd | 3.75Qd | 3.46Qd | 225Qd | 187.5Qd | 173.1Qd |
| 23 | 95,000,000,000,000 | 95Qd | 86.4Qd | 79.2Qd | 73.1Qd | 4.75Qn | 3.958Qn | 3.654Qn |
| 24 | 900,000,000,000,000 | 900Qd | 818Qd | 750Qd | 692Qd | 45Qn | 37.5Qn | 34.62Qn |
| 25 | 9,000,000,000,000,000 | 9Qn | 8.18Qn | 7.5Qn | 6.92Qn | 450Qn | 375Qn | 346.2Qn |

- Authoritative table in the client: `ReplicatedStorage.BeeStats`
  `LvlToTotalBond`; Atlas reads it as `t11.LvlToBond` (see
  `docs/PROJECT_CONTEXT.md`). Confidence: Confirmed (client).
- Max level: 25. Confidence: Wiki.

## Level bonuses

See docs/mechanics/bee-stats.md: +5% gather amount, +10% convert amount,
+5% energy, +3% movespeed per level above 1. Confidence: Wiki.

## Level cost in treats

- Wiki formula:
  `Cost = (10 × BondForNextLevel × NumberOfBees / BondFromTreats − TreatsInInventory) × 10000`
  where 10,000 honey is the assumed treat price and treats give 10 bond each
  at base. Confidence: Wiki, /wiki/bond/.
- Bond from treats: base 100%, Gifted Puppy Bee +20%, Moon Amulet +10%,
  Reindeer Antlers beequip +3%. Max total 133%. Confidence: Wiki, /wiki/bond/.
- Treat bond values: 10, 25, 50, 100, 250, 500, 1000 depending on treat type.
  Confidence: Wiki.
- Example: level 2 needs 10 bond; 50 bees: `10 × 10 × 50 / 1.0 = 5,000`
  treats = 50,000,000 honey at 10k each. Confidence: Model (from the formula).
- Example: with Gifted Puppy (+20%) the same costs `5,000 / 1.2 ≈ 4,167`
  treats. Confidence: Model.

## Level display in Atlas

- Hive Composition uses level, gifted flag and mutations per cell
  (65900–66000). Confidence: Confirmed (client).
- Auto Level Up Hive uses level thresholds and ignores progress inside a level
  (`docs/code.md`, 192–195). Confidence: Confirmed (client).

## Unknowns

- Full level threshold table and treat tables: read from the client
  (`t11.LvlToBond`, `t11.EggTypes`). Confidence: client data.
