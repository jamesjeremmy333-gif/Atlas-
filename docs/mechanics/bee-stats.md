# Bee stats

## Per level bonuses

Formula, level L above 1:

| Stat | Bonus per level | Result |
| --- | --- | --- |
| Gather Amount | +5% | Base × (1 + 0.05 × (L − 1)) |
| Convert Amount | +10% | Base × (1 + 0.10 × (L − 1)) |
| Energy | +5% | Base × (1 + 0.05 × (L − 1)) |
| Movespeed | +3% | Base × (1 + 0.03 × (L − 1)) |

- Source: Wiki, /wiki/bond/. Confidence: Wiki.
- Limit: max bee level is 25. Confidence: Wiki.
- Rules: bonuses are additive fractions before other multipliers.

Atlas uses the movespeed form directly (`docs/code.md`, Hive Composition):
`Speed = Base × (1 + 0.03 × (Level − 1)) × (1 + Gifted Ninja + Playtime Badge)`.
Confidence: Confirmed (client), `atlas1.2.lua` 65861+.

## Gifted bee

- Formula: ×1.5 Gather Amount, ×1.5 Convert Rate, ×1.5 Attack.
  Source: Wiki, /wiki/gifted-bee/. Confidence: Wiki.
- Gifted also adds a per-type hive bonus. Duplicates of the same gifted type
  do not stack; different types stack. Confidence: Wiki.
- Gifted adds Inspire tokens and a gifted ability token for some types.
  Confidence: Wiki.
- Atlas attack form (`docs/code.md`, `atlas1.2.lua` 65986):
  `damage = (base + buffs) × multiplier × (gifted and 1.5 or 1)`.
  Confidence: Confirmed (client).

## Attack

- Formula used by Atlas: `(Base + additive buffs) × attack multiplier × 1.5 if gifted`.
  Confidence: Confirmed (client), 65984–65987.
- Level adds no damage per hit. Level affects hit chance.
  Confidence: Atlas docs and Wiki.
- Hit chance: `1 / 2^(mobLevel − beeLevel)` when the bee is lower level; 100%
  when bee level ≥ mob level. Confidence: Wiki, /wiki/bond/.

## Energy

- Each gather action, nectar sip and attack costs 1 energy. Spawning tokens
  costs none. Confidence: Wiki, /wiki/energy/.
- Rest at hive: 30 s. Shocked Bee: 15 s. Exhausted Bee and Photon Bee: no rest.
  Death or reset sends all bees to rest for 30 s (Shocked 15 s).
  Confidence: Wiki.
- Sources of extra energy: Polar Power stacks, energy mutations, beequips,
  level bonus. Confidence: Wiki.
- Atlas reads Polar Power via `BuffTile.GetBuffInfo("Polar Power")` (40359).
  Confidence: Confirmed (client).

## Base stats per bee type

- The authoritative table is `ReplicatedStorage.BeeTypes[name]`
  (`t11.BeeTypes`, `atlas1.2.lua` 577). Fields used by Atlas include
  `Rarity`, `Movespeed`, ability and gift data. Confidence: Confirmed (client).
- Bee type names known to Atlas: the `standard` ability table
  (`atlas1.2.lua` 65877–65898), 60+ types from Basic to Windy.
  Confidence: Confirmed (client).
- Full 46-bee base stats (color, energy, speed, attack), gifted hive
  bonuses, gifted odds, and bee passives: see `docs/mechanics/bees-catalog.md`.
  Confidence: **Wiki (Fandom, 2026-12-27)**.
- Base gather/convert values per type are not copied here. Read them in game
  from `t11.BeeTypes[name]`. Confidence: client data.
- Atlas already derives base stats with `baseStat(t11.BeeTypes[cell.Type], name)`
  (65861). Confidence: Confirmed (client).

## Summation rules

- Additive percent bonuses first (level, tokens, guards, amulets), then
  multiplicative bonuses (gifted, mutations with `%`, buffs).
  Confidence: Wiki, /wiki/mutation/ ("multiplied directly ... after every
  other modifiers are applied" for `%` mutations; whole numbers are added
  before multipliers).
- Atlas model applies: base + additive, then multiply, then gifted ×1.5.
  Confidence: Confirmed (client).

## Example

Bee: level 5, gifted, Gather Amount base 50, one +10% bonus:

- Level: 50 × (1 + 0.05 × 4) = 50 × 1.2 = 60
- Bonus: 60 × 1.1 = 66
- Gifted: 66 × 1.5 = 99

Confidence: Model (arithmetic from the rules above).

## Unknowns

- Exact base table values: read from client, not stored in the repo.
- Exact effect of emoticons on movespeed: Wiki mentions it, no coefficient
  captured. Confidence: unknown.
