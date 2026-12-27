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

## Mob stats & respawns (BSSMeta / BSS Wiki, 2026-12-27)

| Mob | Kind | Level | HP | Respawn | w/ Gifted Vicious (-15%) | Location |
| --- | --- | --- | --- | --- | --- | --- |
| Ladybug | Field | 1–3 | 12 / 20 / 28 | 5m | 4m 15s | Mushroom, Clover, Strawberry |
| Rhino Beetle | Field | 1–3, 5 | 10 / 16 / 22 / 34 | 5m | 4m 15s | Clover, Blue Flower, Bamboo, Pineapple |
| Spider | Field | 4 | 100 | 30m | 25m 30s | Spider |
| Mantis | Field | 4–6 | 115 / 140 / 165 | 20m | 17m | Pineapple, Pine Tree |
| Scorpion | Field | 5–6 | 170 / 200 | 20m | 17m | Rose |
| Werewolf | Field | 7 | 250 | 1h | 51m | Cactus, Pumpkin, Pine Tree |
| Cave Monster | Field | 11 | 400 (1-shot) | 30m | — | Werewolf's Cave |
| Aphid | Field | 1–20 | Varies (Rage/Armored/Diamond) | 0.93% (1/107) from leaves | — | Most fields (not Ant, Hub, Stump) |
| King Beetle | Boss | 7 | 2,500 | 24h | 20h 24m | King Beetle's Lair |
| Tunnel Bear | Boss | 9 | 10,000 (1-shot) | 48h | 40h 48m | White Tunnel |
| Stump Snail | Mini-boss | 6 | 30,000,000 (HP saves) | 96h (4d) | 81h 36m | Stump |
| Coconut Crab | Boss | 12 | 250,000 | 36h | 30h 36m | Coconut |
| Commando Chick | Mini-boss | 3–25+ | 150 → 10M (HP saves) | 30m | 25m 30s | Commando Chick's Hideout |
| Mondo Chick | Boss | 8 | 300,000 (-333 HP/s) | 45m–1h | — | Mountain Top |
| Rogue Vicious Bee | Mini-boss | 1–12 | Scales (higher if Gifted) | 10–30m (higher at night) | — | Clover, Spider, Cactus, Rose, Mountain Top, Pepper |
| Wild Windy Bee | Mini-boss | 1–20+ | 500 base (scales) | ~2 day/night cycles or Wind Shrine | — | Main fields except Stump & Ant |
| Stick Bug | Boss | 1–25+ | Scales | 36h (or 50 Tickets) | — | Tallest Mushroom (Mushroom Field) |

- Notable non-field / challenge mobs: **Snowbear** (Spider Field, 1m timer,
  1h 30m CD, Beesmas), **Army/Fire/Flying Ant** (Ant Challenge, Lvl 1–16),
  **Escaped Ant** (Lvl 5–7, guards Puffy Gift Box), **Cogmower** (RBC Lvl 6–22,
  50% crit damage), **Cogturret** (RBC Lvl 11–22, invulnerable while submerged),
  **Festive Nymph** (Beesmas Stick Bug), passive **Bean Bug** & **Firefly**.
- **Loot Luck** affects mob drop quantity/quality, not honey drops (scaled by
  Honey From Tokens).

## Unknowns

- Exact damage per hit for each mob and full Aphid/Stick Bug HP curves: read
  from `t11.MonsterTypes`. Confidence: client data.
