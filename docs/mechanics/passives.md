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

## Starburst abilities

| Ability | Effect shape (Model) | Numbers |
| --- | --- | --- |
| Pop Star | Pollen multiplier while active | read from buff value |
| Scorching Star | Field heat and pollen bonus | read from buff value |
| Gummy Star | Goo and goo conversion bonus | read from buff value |
| Guiding Star | Points to a field and boosts it | read from buff aura |
| Star Saw | Converts pollen to honey while converting | not in repo |
| Star Shower | Pollen burst on gather | not in repo |

- Buff values come from `BuffTile.GetBuffInfo`; Atlas stores them, it does not
  compute them. Confidence: Confirmed (client).
- Effect formulas and coefficients per ability: not in the repo.
  Confidence: unknown.

## Balloon, Bubble, Tide, Mondo

- Balloon Blessing: Atlas shows `x<stacks>` (43527–43542). Confidence: Confirmed (client).
- Bubble Bloat: read via `BuffTile.GetBuffTile("Bubble Bloat")` (56626, 56681).
  Confidence: Confirmed (client).
- Tide Blessing: static buff value read via `GetBuffInfo("Tide Blessing")`
  (45321–45331). Confidence: Confirmed (client).
- Mondo Chick Blessing: static buff value via `GetBuffInfo`. Confidence: Confirmed (client).
- Numeric effects: unknown here. Use `GetBuffInfo` values or `t11.Buffs`.

## Super-Crit

- Super-Crits instantly convert all pollen they collect.
  Confidence: Wiki, /wiki/instant-conversion/.
- Highest super-crit chance on wiki: 63% (65% in Beesmas); highest power
  2,190% (2,228% in Beesmas). Confidence: Wiki, /wiki/critical-hits/.

## Unknowns

- Star Saw and Star Shower formulas: not captured. Confidence: unknown.
- Stacks to multiplier mapping per ability: not in the repo.
