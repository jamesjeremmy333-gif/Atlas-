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

Thresholds from the wiki table (bond needed to reach the level):

| Level | Bond |
| --- | --- |
| 1 | 0 |
| 2 | 10 |
| 3 | 40 |
| 4 | 200 |
| 5 | 750 |
| 6 | 4,000 |
| 7 | 15,000 |
| 8 | 60,000 |
| ... | middle rows were cut by the fetch |
| 25 | 9,000,000,000,000,000 |

- Confidence: Wiki for the rows shown. Middle rows: unknown here.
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
