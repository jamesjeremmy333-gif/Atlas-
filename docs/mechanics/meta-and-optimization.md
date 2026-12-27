# Meta, progression, and optimizer formulas

Non-duplicate strategic guides and exact calculator formulas extracted from:
- `bssmeta.org` (Hive Meta, Progression, Boosting)
- `bssoptimizer.github.io` (SSA Amulet Rater, Beesmas Feast, Odds, Ticket calc)
- `bsstools.org` (Rare Stickers Farming, Hive Colors Meta)

Fetched 2026-12-27. Confidence: **Community tools / meta guides**.

## Hive color meta builds (BSSMeta)

| Color | Best for | Typical core bees (50 slots) | Key gear & SSA | Switch requirements |
| --- | --- | --- | --- | --- |
| Blue | Cheapest, consistent, low-effort / macro | 15–18 Buoyant, 7–10 Tadpole, 3 Music, 4–13 Diamond (scales with Balloon Blessing) + 1 each support (Ninja, Bubble, Bucko, Commander) | Diamond Mask, Tide Popper later; Pop Star (Pop Shower > Pop Guiding) | First color after SSA |
| Red | Active boosting & boss fights | ~11 Precise, ~11 Spicy, ~9–12 Vector, 1–3 Carpenter, 2 Tadpole, 2 Baby, 2 Riley + support | Demon Mask, Dark Scythe; 5/5 Scorching + Star Saw | Lv 20, ~1.5 Qd honey, Coconut Belt, Digital Bee (500 Red & 500 White drives), 1–4 Fuzzy alts |
| White | Largest endgame boost bursts | 18–19 Vector, 7 Precise (8 while learning), 4–5 Baby + support (no Ninja; Fuzzy on alts) | Gummyballer, Coconut Belt; 5/5 Gummy + Star Saw | Lv 20, 2–3 Qd honey, Dark Scythe + Gummyballer, Digital Bee (500 White & 250+ Glitched drives), 2+ alts & gumdroppers |

## Progression order (BSSMeta)

1. **10–25 bees**: Hatch all eggs except Diamond Eggs. Redeem codes, aim for
   Backpack, Bubble Wand, Hiking Boots, Propeller Hat.
2. **25–35 bees**: Early Blue if macroing. Prioritize Bear Bee & 2x Convert Rate.
   Ticket order: Festive -> Cobalt -> Tabby. Keep 5–6 Music, 4–5 Baby, 2–3 Shocked.
   Buy Candy & Red Clay Planters, Porcelain gear.
3. **35–45 bees**: Stingers order: Cobalt Guard -> Vicious Bee -> Crimson Guard
   (skip to Crimson before Vicious if Coconut Crab takes ~5m). Save 25 Star
   Jellies (Petal Belt) and 5 Diamond Eggs (Diamond Mask).
4. **45+ bees (road to SSA)**: Fill hive with gifted Rare/Epic/Legendary before
   opening Star Eggs (guarantees 2 gifted mythics). First Star Treats: Tabby,
   Festive, Cobalt. Any Pop Star SSA is enough to start.
5. **Post-SSA Blue**: Fill 50 slots with mythics before leveling. Upgrade order:
   5/5 solo Pop SSA -> Lv 17 hive (Lv 18 Diamonds) -> Movespeed Music Bees ->
   Lv 18 hive (Lv 19 Diamonds) -> 4/5 or 5/5 double passive SSA -> Lv 20 hive.
   Grab Hydroponic, Coconut Belt, Petal Planter before Tide Popper if staying
   Blue past Lv 20 (Gummy Boots skippable).
6. **Key quests**: Polar Bear (500 fast, 1,500+ goal), Dapper Bear (all 16;
   #10 gives 4th shop slot, 10th beequip slot, Diamond Egg), Science Bear
   (Translators: Bucko -> Riley -> Stick Bug), Spirit Bear (Petals #10/#20/#30:
   Petal Belt -> Windy Bee; Petal Wand often skipped).

## Boosting rules (BSSMeta)

- Full honey boosts before endgame are not cost-efficient; save Glitter,
  Super Smoothies, colored balloons, Marshmallow Bees, Festive Sprouts, and
  codes for Honeyday or Lv 20+.
- **Early game**: use free 45-minute field boosters (Blue HQ, Red HQ, Mountain Top).
- **Midgame Blue macro**: keep Blue Extract + Blue Field Booster on nonstop
  (pause Extracts if saving for Hydroponic/Tide Popper). Sticker Stack is
  worth running mainly with 210+ stickers (50m+ duration) and leaderboard tickets.
- **Midgame Blessing Boost**: push Pine Tree Forest to x3–x4 (Glitter, then
  Loaded Dice ~20s later), Purple Potion + Sticker Stack, 15m in field using
  Micro-Converters -> target **50–60x Balloon Blessing** (only worthwhile if
  you hold the blessing 2–3 days).

## Optimizer formulas (BSSOptimizer)

### Blue Hive SSA Rater weights & stat ranges

- Stat weights (sum = 100): `Blue Pollen 40`, `Convert Rate 38`,
  `Bee Ability Rate 10`, `Pollen 7`, `Critical Chance 5`.
- Bonus stat: `Bee Gather Pollen` adds 1 point at min roll to 2 points at max.
- Roll scaling floor: minimum roll scores `50%` of stat weight; maximum = `100%`.
- Passive score (50 pts, stats = 50% share): `Pop Star solo = 40`,
  `Pop + Guiding = 47.5`, `Pop + Star Shower = 50`.

| SSA stat | Range | Step |
| --- | --- | --- |
| Convert Rate | x1.05 – x1.25 | 0.01 |
| Pollen | +5% – +20% | 1% |
| White / Red / Blue Pollen | +15% – +70% | 1% |
| Bee Ability Rate | +1% – +7% | 1% |
| Critical Chance | +1% – +7% | 1% |
| Bee Gather Pollen | +15% – +70% | 1% |
| Instant Conversion | +3% – +12% | 1% |

### Beesmas Feast scaling (by Polar Power `p`)

```text
a      = p * sqrt(p)
bond   = 100 + floor(a / 10) * 10
treats = 2 * round((25 + round(a)) / 2)
bitter = 2 * round((10 + round(p^0.4)) / 2)
fruit  = 2 * round(15 + round(p^0.6) / 2)
```

### Royal Jelly rarity weights

| Rarity | Probability | Bees in pool |
| --- | --- | --- |
| Rare | 0.69996 (69.996%) | 9 |
| Epic | 0.27 (27.0%) | 11 |
| Legendary | 0.03 (3.0%) | 8 |
| Mythic | 0.00004 (0.004%) | 6 |

### Ticket Shop prices & ticket honey-price curve

- Fixed one-time eggs: Tabby / Photon / Festive / Puppy = **500 Tickets**;
  Cobalt / Crimson = **250 Tickets**.
- Repeatable items: Star Treat **1,000**, Mythic Egg **2,500**, Diamond Egg **400**,
  Gold Egg **100**, Silver Egg **50**, Magic Bean **20**, Ant Pass **10**, Stinger **10**.
- Honey cost of the `n`-th purchased ticket:
  - For `n <= 50,000`: `100,000 + 1,000 * floor(n ^ (1.2 if n < 499 else 1.7))`
  - For `n > 50,000`: `floor(1e11 + 1e7 * (n - 50,000)^1.85)`

## Rare sticker farming (BSSTools)

| Sticker | Primary source | Tip |
| --- | --- | --- |
| Walking Stick Nymph | Stick Nymphs (Stick Bug Challenge) | Lv 12+ hive with friends on cooldown |
| Shining Halo | Mountain Top w/ Sticker-Seeker, Printer, Hidden | High-tier egg Printer rolls also drop it |
| Star Signs (Aries–Pisces) | Sticker Printer (Gifted eggs) & rare Gifted gathering | Main Hive Hub trade currency; avoid stacking dupes early |
| Traffic Light / Simple Sky / Sun | Hidden Stickers & specific collectors | Scan hidden wall/shop spots daily |
| Field Stickers (Mushroom, etc.) | Matching field + exact tool in Sticker Index | Equip Sticker-Seeker for exclusive drops |
| Leaf Stickers | Leaves in matching fields | Keep 2–3 of each before Beesmas |
