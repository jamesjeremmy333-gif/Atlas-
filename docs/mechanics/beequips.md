# Beequips

## Data used by Atlas

Source: `atlas1.2.lua` 72333–72426 (hive upload) and `t11.BeequipTypes`.

| Field | Meaning |
| --- | --- |
| `v2.T` | Beequip type id, mapped by `t11.BeequipTypes` |
| `v2.Q` | Quality; potential shown as `round(Q × 5 × 1000) / 1000`, capped at 5 |
| `v2.W` | Wax list: `{waxTypeId, success}` with `t11.WaxTypes` |
| `v2.GenerateModifiers(v2)` | Stat mods and hive bonuses |
| `BeequipTypes[t].Requirements.Lvl` | Required bee level |
| `BeequipTypes[t].EquipLimit` | How many of this type fit |
| `BeequipTypes[t].DisplayName` | Display name |

Confidence: Confirmed (client).

## Mod text

- Stats: `t11.BeeStatModsTypes[mod.Stat]` + `Desc`, modifier via
  `u35.getmodifier(text, value, op)`. Confidence: Confirmed (client).
- Hive bonus: `t11.StatModifiers.Description`, same modifier parser
  (72405–72413). Confidence: Confirmed (client).
- Wax entries: `<Wax> Wax` plus success flag (72370–72373).
  Confidence: Confirmed (client).

## Slots

- Equipped beequips: `stats.Beequips.Case`, `.Storage`, `.Inbox`
  (72350–72423). Confidence: Confirmed (client).
- Equipping uses `EquipLimit` per type (72420). Confidence: Confirmed (client).

## Unknowns

- Wax boost percentages and per-beequip stat ranges: read from
  `t11.WaxTypes` and `t11.BeequipTypes`. Confidence: client data.
- Wiki facts captured: Reindeer Antlers +3% bond from treats; Honey Per Pollen
  from beequips up to +76%. Confidence: Wiki, /wiki/bond/ and
  /wiki/honey-per-pollen/.
