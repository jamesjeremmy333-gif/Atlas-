# Passives and star abilities

## Detection in Atlas

- Active star passive: `popstar` by default, then `scorchingstar`,
  `gummystar` if their `graph.buff_values` row has a value above 0
  (`atlas1.2.lua` 45002–45049). Confidence: Confirmed (client).
- Guiding Star buff names: `Guiding Star Aura`, `Guiding Star Aura+`
  (45213–45219). Confidence: Confirmed (client).
- Buff-name table: see docs/mechanics/boosts.md. Confidence: Confirmed (client).
- Toggle switches exist for Auto Pop Star, Auto Gummy Star, Auto Scorching
  Star, Auto Guiding Star (`t12.autofarm.pop`, `gummy`, `scorching`,
  `guiding`). Confidence: Confirmed (client).

## Star Amulet passives (Wiki, Fandom 2026-12-27)

| Passive | Amulets | Trigger & CD | Permanent bonus | Active effect |
| --- | --- | --- | --- | --- |
| Guiding Star | Diamond, Supreme | 250th Boost token, 5m CD | x1.25 Capacity | 10m star on 1 of 5 least-collected fields (nth chance `(6-n)/15`): x2.5 Pollen, Convert Rate, Capacity (x1.25 others); pollinates 15 (+1/Gifted type) flowers every 15s |
| Star Shower | Diamond, Supreme | 40th Boost or Mark token, 30s CD | x1.25 Capacity | 10 shooting stars collect & IC 30 (+50%/Gifted type) from 5 flowers; catching gives Inspire + IC 1M + 200% Convert Total |
| Pop Star | Supreme | 30th Boost token, 1m CD | x1.25 Blue Field Capacity | 45s: +10% Instant Blue Conv, x2 Blue Pollen (+1% per popped bubble up to x4.5), +2m Bubble Bloat (+4s own bubble, +6s gold, +1s other; up to x6 Blue Cap & Conv At Hive for 2.5h) |
| Gummy Star | Supreme | 2% per Gumdrop or 75th use, 1m CD | x1.25 White Field Capacity | 45s: +10% Instant White & Goo Conv; grows up to x2 White Pollen & Goo; pops into honey tokens (1.5% of goo collected per Gifted Colorless type) + Gumdrops |
| Scorching Star | Supreme | 30th Boost token, 1m CD | x1.25 Red Field Capacity | 45s: +50% Instant Flame Conv, +5 Conv Links, x2 Red Pollen & Convert Rate (flames grow up to x5 and 30 Conv Links); converts bag on end |
| Star Saw | Supreme | 3rd Stinger (refunds 3rd) | — | 30s saw: hits mobs for 15% Total Attack (avg bee lvl accuracy), collects tokens, gathers & IC 3 (+0.5 per 100 Total Attack) from 5 flowers 10x/s (+ bonus IC equal to gather) |

- Buff values in Atlas come from `BuffTile.GetBuffInfo`. Confidence: Confirmed (client).
- Supreme Star double passive: 1/50 chance naturally, or spend 500B honey to guarantee two passives.

## Accessory passives (Wiki, Fandom 2026-12-27)

| Passive | Item(s) | Trigger & CD | Effect |
| --- | --- | --- | --- |
| Haste Pulser | Cobalt Guard | 30th Haste token | Blue pulse hopping to Blue bees |
| Focus Pulser | Crimson Guard | 30th Focus token | Red pulse hopping to Red bees |
| Bubble Bombs | Bubble Mask, Diamond Mask (if Bubble owned) | 25th Bomb token, 2m CD | Spawns 25 bubbles in field |
| Diamond Drain | Diamond Mask | 30th Blue token, 45s CD | IC 5M + Convert Total (+10%/Blue bee, +50%/Gifted Blue type); pollinates 10 (+3/Blue bee) blue flowers |
| Ignite | Fire Mask, Demon Mask (if Fire owned) | 15th Red token | Spawns 5 flames in `+` shape |
| X-Flame | Demon Mask | 25th Battle token, 20s CD | Spawns 29 flames in `X` shape |
| Coin Scatter | Honey Mask, Gummy Mask (if Honey owned) | 20th Mark token, 2m CD | Converts 300% Convert Total into 24 honey tokens (1m life; Triangulate grabs, Token Link does not) |
| Gummy Morph | Gummy Mask | 30 Gumdrops or 10 Gummy Bee tokens | +75% Goo, +100% Instant Goo Conv, +24 Movespeed, +60 Jump Power; glowing Gummy Bee gets +1000% Gather, +300 Attack, +200% Speed (10s) |
| Coconut Haste | Coconut Clogs, Gummy Boots | Hit by falling Coconut | 1 Haste + 2s Coconut Surge (x1.5 Bee Speed, +10 Player Speed) |
| Goo Trail | Gummy Boots | Always active | Covers 5 surrounding flowers in goo while walking |
| Emergency Coconut Shield | Coconut Canister | Direct mob damage, 5m CD | 5 falling Coconuts, 100% Defense, x1.25 Bee Attack (10s); does not block instant-kill hazards unless pre-triggered |
| Inspire Coconuts | Coconut Canister | 5th Inspire / Star Shower / Beesmas Light | Summons 5 falling Coconuts |
| Petal Storm | Petal Belt, Coconut Belt (if Petal owned) | 30th Boost token, 30s CD | 30 spiral Petal Shurikens; each bee hit IC 10,000 + 7% Convert Amount |
| Combo Coconuts | Coconut Belt | 40th dropped Coconut | Kickable coconut grants Coconut Combo stacks (max 50 kicks; 25–75% Unique IC, x1.2–2 Pollen, +1–50% color/attack/HFT) |

## Balloon, Bubble, Tide, Mondo

- Balloon Blessing: Atlas shows `x<stacks>` (43527–43542). Confidence: Confirmed (client).
- Bubble Bloat: read via `BuffTile.GetBuffTile("Bubble Bloat")` (56626, 56681).
  Confidence: Confirmed (client).
- Tide Blessing: static buff value read via `GetBuffInfo("Tide Blessing")`
  (45321–45331). Confidence: Confirmed (client).
- Mondo Chick Blessing: static buff value via `GetBuffInfo`. Confidence: Confirmed (client).

## Super-Crit

- Super-Crits instantly convert all pollen they collect.
  Confidence: Wiki, /wiki/instant-conversion/.
- Super-Crit attacks get boosted by 33% of Super-Crit Power (regular crits use
  full Critical Power). Confidence: **Wiki (Fandom, 2026-12-27)**.
- Highest super-crit chance on wiki: 63% (65% in Beesmas); highest power
  2,190% (2,228% in Beesmas). Confidence: Wiki, /wiki/critical-hits/.

## Unknowns

- Exact Tide Blessing and Mondo Chick Blessing stack-to-multiplier tables:
  read from `GetBuffInfo` or `t11.Buffs` in game.
