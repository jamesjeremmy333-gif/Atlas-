# Amulets

## Types and tiers

- Amulet types come from `t11.AmuletTypes` and `t11.Amulets`
  (`ReplicatedStorage.AmuletTypes`, `Amulets.GetTypeDef`).
  Confidence: Confirmed (client).
- Tier from the amulet type string: Bronze, Silver, Gold, Diamond, Supreme
  (`atlas1.2.lua` 44501). Confidence: Confirmed (client).
- Mods text: `Amulets.ModsDescription` / `StatModifiers.Description`
  (44480–44505). Confidence: Confirmed (client).
- Amulet settings: `t12.amulet` (`ant`, `ant2`…, `kb`, `kb2`…, `moon4`,
  `rbc`, `rbc2`…, `sb`, `sb2`…, `snail`, `snail2`…, `star3`, `star4`).
  Confidence: Confirmed (client).

## Known numbers (Wiki)

| Source | Boost |
| --- | --- |
| Moon Amulet | Honey Per Pollen +2–8% |
| Moon Amulet | Bond from treats +10% |
| Moon Amulet | Instant Conversion up to +5% |
| Star Amulet (Bronze…Diamond) | Critical Chance +1% to +5% |
| Supreme Star Amulet | Critical Chance +1% to +7% |
| Ant Amulet (all tiers) | Critical Chance up to +3% |
| Supreme Cog Amulet | Super-Crit Power +25% |

Confidence: Wiki (/wiki/honey-per-pollen/, /wiki/instant-conversion/,
/wiki/critical-hits/).

## Atlas reading

- Amulet mods are read from the rewards popup text when no data object is
  given (39247). Confidence: Confirmed (client).
- Auto Moon / Star Amulet pick mods with `ShouldReplace` and configured
  weights (39208–39300). Confidence: Confirmed (client).
- The amulet comparison calculator must be Model: compare mod lists and user
  entered weights; no game coefficients are stored in the repo.

## Unknowns

- Full mod tables per amulet type and tier: read from `t11.AmuletTypes`.
  Confidence: client data.
