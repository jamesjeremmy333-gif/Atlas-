# BSS mechanics reference

Formula notes for Atlas calculators and analytics. Read this folder before
touching a calculator or a stat display.

## Confidence tags

- **Confirmed (client)**: Atlas reads this from the game client. The table or
  field is named in the text.
- **Wiki**: from the public Bee Swarm Simulator Wiki
  (beeswarmsimulatorwiki.com), fetched 2026-12-25.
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
| bee-stats.md | Bee stats, gifted, levels, mutations |
| bee-abilities.md | Ability tokens, ability rate, ability list |
| pollen.md | Pollen sources and critical hits |
| honey.md | Honey per pollen, conversion, capacity |
| combat.md | Attack, hit chance, mobs |
| bond-levels.md | Bond, level thresholds, treat cost |
| probabilities.md | Try counts and expected cost |
| nectar.md | Five nectars and scaling |
| planters.md | Planter types, growth, nectar |
| boosts.md | Field boosts, winds, marks |
| passives.md | Pop, Scorching, Gummy, Guiding, Star Saw |
| balloons.md | Hive balloon, balloon blessing |
| amulets.md | Amulets and tiers |
| equipment.md | Tools, bags, masks, belts, boots |
| beequips.md | Beequips and waxes |
| crafting.md | Blender recipes |
| economy.md | Honey sinks and costs |
| analytics.md | Session and rate formulas used by Atlas |
| fields.md | Fields and flower sizes |
| badges.md | Badge sets and tiers |
| stickers.md | Stickers and stacks |
| mutations.md | Mutation odds and scaling |
| mobs.md | Mobs, levels, respawns |

## Sources

- Wiki index: https://beeswarmsimulatorwiki.com/wiki/mechanics/
- Wiki pages used: /wiki/bond/, /wiki/energy/, /wiki/gifted-bee/,
  /wiki/mutation/, /wiki/honey-per-pollen/, /wiki/instant-conversion/,
  /wiki/critical-hits/, /wiki/nectar/
- Atlas client tables: `ReplicatedStorage.BeeTypes`, `EggTypes`,
  `BeeStats`, `StatTools`, `StatModifiers`, `PlanterTypes`, `MonsterTypes`,
  `BlenderRecipes`, `ItemPackages`, `Badges`, `BuffTile` (see
  `docs/PROJECT_CONTEXT.md`).
- Game summary: `docs/game.md`.
