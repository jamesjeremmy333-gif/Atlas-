# BSS mechanics reference

Formula notes for Atlas calculators and analytics. Read this folder before
touching a calculator or a stat display.

## Confidence tags

- **Confirmed (client)**: Atlas reads this from the game client. The table or
  field is named in the text.
- **Wiki**: from the public Bee Swarm Simulator Wiki
  (beeswarmsimulatorwiki.com, fetched 2026-12-25) and Fandom Wiki API
  (bee-swarm-simulator.fandom.com/api.php, fetched 2026-12-27).
- **Model**: an Atlas analytic model. Not a game fact.

Never invent a coefficient. When a number is unknown, the file says so and
points to the client table that holds it.

## Symbols

| Symbol | Meaning |
| --- | --- |
| Base | Stat at level 1 without bonuses |
| Level | Bee level, 1 to 25 |
| t | Buff time left in seconds |
| p | Probability, 0 to 1 |
| N | Number of independent tries |
| B | Bonus multiplier, 1 + sum of bonuses as fractions |

## Files

| File | Topic |
| --- | --- |
| hive-combos.md | All 204 Hive Combos (shapes, mutations, rewards, effects) |
| anomalies.md | Beesmas 2026 Anomalies, runes, Rune Shards, rank rewards |
| meta-and-optimization.md | Color hive meta, progression, boosting, optimizer formulas, sticker farming |
| bees-catalog.md | All 46 bees, base stats, gifted bonuses, bee passives |
| bee-stats.md | Bee stats, gifted, levels, mutations |
| bee-abilities.md | Ability tokens, ability rate, ability list |
| pollen.md | Pollen sources and critical hits |
| honey.md | Honey per pollen, conversion, capacity |
| combat.md | Attack, hit chance, mobs |
| bond-levels.md | Bond, level thresholds, treat cost |
| probabilities.md | Try counts and expected cost |
| nectar.md | Five nectars and scaling |
| planters.md | Planter types, growth, nectar, drops |
| boosts.md | Field boosts, winds, marks |
| passives.md | Pop, Scorching, Gummy, Guiding, Star Saw, Star Shower, gear passives |
| balloons.md | Hive balloon, balloon blessing |
| amulets.md | Amulets, tiers, unlock rules, formulas |
| equipment.md | Tools, bags, masks, belts, boots, guards |
| beequips.md | Beequips, storage, waxes, generation, meta priority |
| crafting.md | Blender recipes |
| economy.md | Honey sinks, costs, Hive Slots 26–50 |
| analytics.md | Session and rate formulas used by Atlas |
| fields.md | Fields, flower sizes, Field Wind |
| badges.md | Badge sets and tiers |
| stickers.md | Stickers and stacks |
| mutations.md | Mutation odds and scaling |
| mobs.md | Mobs, HP, levels, respawns |

## Sources

- Wiki index: https://beeswarmsimulatorwiki.com/wiki/mechanics/ (plus /wiki/anomaly/,
  /wiki/hive-combos/, /wiki/fields/, /wiki/field-wind/, /wiki/mobs/,
  /wiki/beequip/generation/, fetched 2026-12-27).
- Fandom Wiki API (2026-12-27): https://bee-swarm-simulator.fandom.com/api.php
  (Bees, Gifted Bee, Planter + 14 individual planters, Bond, Mutation,
  Waxes + 5 wax pages, Beequip, Passive Abilities, Critical Hits,
  all 7 Amulet pages, 20 core equipment pages).
- BSSMeta (2026-12-27): https://bssmeta.org/ (guides + `/data/hive-combos.json`,
  `/data/beequips.json`, `/data/mobs.json`).
- BSSOptimizer (2026-12-27): https://bssoptimizer.github.io/ (SSA Rater,
  Beesmas Feast, Odds, Ticket calculators).
- BSSTools (2026-12-27): https://bsstools.org/ (Hive Slot Calculator,
  Rare Stickers Farming, Hive Combos & Beequips cross-check).
- Wiki pages used: /wiki/bond/, /wiki/energy/, /wiki/gifted-bee/,
  /wiki/mutation/, /wiki/honey-per-pollen/, /wiki/instant-conversion/,
  /wiki/critical-hits/, /wiki/nectar/
- Atlas client tables: `ReplicatedStorage.BeeTypes`, `EggTypes`,
  `BeeStats`, `StatTools`, `StatModifiers`, `PlanterTypes`, `MonsterTypes`,
  `BlenderRecipes`, `ItemPackages`, `Badges`, `BuffTile` (see
  `docs/PROJECT_CONTEXT.md`).
- Game summary: `docs/game.md`.
