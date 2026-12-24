# Mobs

## Types

- The wiki counts 34 kinds of mobs. Confidence: Wiki mechanics index.
- Atlas reads `t11.MonsterTypes` (`MonsterTypes.GetTypes`) and spawners from
  `workspace.MonsterSpawners`. Confidence: Confirmed (client).

## Kill times and respawns

- `ClientStatCache.MonsterTimes[name]` holds the last kill timestamp.
  Confidence: Confirmed (client), 39377–39380, 48226.
- Respawn length: `t11.MonsterTypes[type].Stats.RespawnCooldown`, reduced by
  `ClientMonsterTools.GetMonsterCooldownReduction` (48224–48230).
  Confidence: Confirmed (client).
- `v137(name)` returns true when the mob is alive or ready: cooldown passed or
  no timestamp (39370–39387). Confidence: Confirmed (client).
- Boss timers shown for Commando Chick, Coconut Crab, Tunnel Bear, King Beetle,
  Stump Snail (67244–67255). Confidence: Confirmed (client).
- Expected kill time: `E = RespawnCooldown × (1 − reduction)`.
  Confidence: confirmed by 48230; Model as a formula.

## Levels and hit chance

- Hit chance: `1 / 2^(mobLevel − beeLevel)` if bee level is lower; 100%
  otherwise. Confidence: Wiki, /wiki/bond/.
- Confirmed boss level names in Atlas: Coconut Crab (Lvl 12), King Beetle
  (Lvl 7), Stump Snail (Lvl 6), Tunnel Bear (Lvl 9) (40617–40620).
  Confidence: Confirmed (client).

## Atlas markers

- Mob ESP bounds and markers: `docs/code.md` (Combat > Mob ESP).
- `t18.cococrab`, `t18.kingbeetle`, `t18.stumpsnail`, `t18.tunnelbear` track
  live spawns and deaths (39641, 40616–40621). Confidence: Confirmed (client).

## Unknowns

- Per-mob HP, damage, level table: read from `t11.MonsterTypes`.
  Confidence: client data.
