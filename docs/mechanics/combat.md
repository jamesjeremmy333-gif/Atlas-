# Combat

## Attack per hit

- Atlas formula (`atlas1.2.lua` 65984–65987):
  `damage = (Base + additive buffs) × attack multiplier × (gifted and 1.5 or 1)`.
  Confidence: Confirmed (client).
- Missing values are shown with a `~` prefix as estimates. Confidence: Confirmed (client).
- Level does not add damage. Confidence: Atlas docs.

## Hit chance

- Formula: `1 / 2^(mobLevel − beeLevel)` when bee level < mob level; 100% when
  bee level ≥ mob level. Confidence: Wiki, /wiki/bond/.
- Example: level 5 bee vs level 7 mob: 1/4 = 25%. Confidence: Model (arithmetic).

## Critical hits in combat

- Critical hits also apply to attack damage. Confidence: Wiki,
  /wiki/critical-hits/.
- Critical Chance and Power are player stats shared with pollen.
  Confidence: Wiki.

## Mobs and respawns

- Boss/mob kill times come from `ClientStatCache.MonsterTimes[name]`; respawn
  length from `t11.MonsterTypes[type].Stats.RespawnCooldown` and
  `ClientMonsterTools.GetSpawnerCooldown` (atlas1.2.lua 39370–39387,
  48223–48236). Confidence: Confirmed (client).
- Atlas boss timers show time left every 5 s (67244–67255).
  Confidence: Confirmed (client).

## Buffs Atlas reads for combat

- `BuffTile.GetBuffInfo("Balloon Blessing")`, `"Polar Power"`, `"Rage"`,
  morph buffs via `t19.morphs` (43527, 40359, 45235–45252).
  Confidence: Confirmed (client).
- Auto Coconut Shield needs an equipped Coconut Canister (45442–45453).
  Confidence: Confirmed (client).

## Unknowns

- Per-mob base damage and level tables: read from `t11.MonsterTypes` in the
  client. Not copied here. Confidence: client data.
