# Pollen

## Sources

- Pollen comes from flowers with the tool and from bees (gather), ability
  pollen (bombs, marks, goo), tokens and events. Confidence: `docs/game.md`.
- Colors: Red, Blue, White. Confidence: `docs/game.md`.
- Atlas reads `LocalPlayer.CoreStats.Pollen.Value` and `.Capacity.Value`
  (43413–43414). Confidence: Confirmed (client).
- HUD per-second values: `ScreenGui.MeterHUD.PollenMeter.Bar.PerSecLabel.Text`
  (43416). Confidence: Confirmed (client).

## Gather

- Formula (Model):
  `Pollen = GatherAmount × flowerSizeMultiplier × fieldBoost × colorBonus × critMultiplier`
- Variables: gather amount per action, flower size factor, field boost,
  color bonus, critical factor.
- Flower sizes: Single, Double, Triple, Large, Star. Bigger flowers give more
  pollen; base depends on tool and stats. Confidence: `docs/game.md`.
- Exact per-size multipliers are not captured here. Confidence: unknown.

## Critical hits

- Base critical damage: doubled at base power. Confidence: Wiki,
  /wiki/critical-hits/.
- Critical Chance raises the chance; Critical Power raises the multiplier.
  Confidence: Wiki.
- Super-Crit: separate chance and power stats. Confidence: Wiki.
- Super-Crits instantly convert all pollen they collect.
  Confidence: Wiki, /wiki/instant-conversion/.
- Critical sources seen on wiki: Focus (+3%/token, cap +30%), Precise Mark
  (+7%/token, cap +21%), Tabby Blessing (+1%), stats/guards/amulets/beequips.
  Confidence: Wiki.
- Atlas model (Model):
  `Expected = Base × (1 + critChance × (critPower − 1) + superChance × (superPower − 1))`
  with chance and power as fractions; double counting is possible, so keep it
  as an estimate.

## Field capacity

- Field Capacity limits pollen held per field before it must be collected.
  Confidence: Wiki mechanics index (/wiki/field-capacity/).
- Exact cap formula is not captured. Confidence: unknown.

## Bonuses that multiply pollen

- Instant conversion does not add pollen; it converts part of it to honey.
  Confidence: Wiki, /wiki/instant-conversion/.
- Nectar buffs add up to ×2 to certain color pollen. Confidence: Wiki,
  /wiki/nectar/.
- Gifted Basic Bee: ×1.2 pollen. Confidence: Wiki, /wiki/gifted-bee/.

## Atlas usage

- Backpack fill: `floor(Pollen / Capacity × 100)`, clamped to 100
  (`atlas1.2.lua` 45188–45192). Confidence: Confirmed (client).
- Pollen per second for analytics: delta of `CoreStats.Pollen` over elapsed
  seconds, or the HUD per-second text. Confidence: Confirmed (client).
