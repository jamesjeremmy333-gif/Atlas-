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

## All 7 amulet types (Wiki, Fandom 2026-12-27)

| Amulet | Source & cost | Tiers & requirements | Max quality cap | Always boosts |
| --- | --- | --- | --- | --- |
| Moon Amulet | Moon Amulet Generator, 100 Moon Charms | Single tier; unlocks walking on moon platforms at night | 40 generated | Capacity: `25,000 + 225,000 * min(1, quality / 0.24875)` rounded to nearest 25,000 (skips 7th step) |
| King Beetle Amulet | King Beetle drop (1/7 chance) | Single tier (random buffs) | 100 defeats | Field pollen, Convert Rate, and/or Bee Attack |
| Ant Amulet | Ant Challenge | Bronze 0–24, Silver 25–49, Gold 50–99, Diamond 100–149, Supreme 150+ points | 400 score | Convert Rate |
| Stick Bug Amulet | Stick Bug Challenge | Bronze L5 / 1M, Silver L8 / 8M, Gold L11 / 20M, Diamond L13 / 50M (no Supreme tier) | 200M score | Capacity, Convert Rate, Tool Pollen |
| Shell Amulet | Stump Snail defeat | Bronze 1+, Silver 1+, Gold 5+, Diamond 7+, Supreme 15+ defeats | Unknown | Goo, Stump Field pollen |
| Cog Amulet | Robo Bear Challenge | Bronze R5+, Silver R10+, Gold R15+ (Glitched Drive), Diamond R20+ (Digital Bee), Supreme R25 (Robo Cub) | 1,000 cogs | Capacity, Attack |
| Star Amulet | Star Hall (1s CD) | Bronze 5 types (25M), Silver 10 (50M), Gold 20 (250M), Diamond 30 (1B), Supreme 40 (10B, or 500B for guaranteed double passive) | 45 types (non-Supreme), 50 types (Supreme; 46 exist) | Capacity + buffs; Diamond 1/100 passive (Guiding/Star Shower only); Supreme 1/6 each passive, 1/50 chance for 2nd passive |

## Atlas reading

- Amulet mods are read from the rewards popup text when no data object is
  given (39247). Confidence: Confirmed (client).
- Auto Moon / Star Amulet pick mods with `ShouldReplace` and configured
  weights (39208–39300). Confidence: Confirmed (client).
- The amulet comparison calculator must be Model: compare mod lists and user
  entered weights; no game coefficients are stored in the repo.

## Unknowns

- Full per-tier mod min/max roll tables: read from `t11.AmuletTypes`.
  Confidence: client data.
- Shell Amulet max quality defeat count: unknown on Fandom wiki.
