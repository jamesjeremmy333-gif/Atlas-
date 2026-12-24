# Boosts, marks and field effects

## Buff names known to Atlas

Source: `buff_map` (`atlas1.2.lua` 43847–43871), `graph.buff_values`
(43816–43845) and `graph.static_buff_values` (45321–45331).
Confidence: Confirmed (client).

| Key | Buff name | Read by Atlas |
| --- | --- | --- |
| redboost / blueboost / whiteboost | Red / Blue / White Boost | `GetBuffInfo` |
| bombcombo | Bomb Combo | `GetBuffInfo` |
| balloonaura | Balloon Aura | `GetBuffInfo` |
| jbshare | Jelly Bean Sharing Bonus | `GetBuffInfo` |
| babylove | Baby Love | `GetBuffInfo` |
| pollenmark / honeymark / festivemark | Pollen / Honey / Festive Mark | `GetBuffInfo` |
| popstar / scorchingstar / gummystar | Pop / Scorching / Gummy Star Aura | `GetBuffInfo` |
| guiding | Guiding Star Aura (+ / +) | `GetBuffInfo` |
| reindeerfetch | Reindeer Guidance | `GetBuffInfo` |
| coconutcombo | Coconut Combo | `GetBuffInfo` |
| fieldcorruption | Field Corruption | `GetBuffInfo` |
| flameheat | Flame Heat | `GetBuffTile` + `ResolveModValue` |
| precisemark | Precise Mark | `GetBuffInfo` |
| clock | Wealth Clock | `GetBuffInfo` |
| blessing | Balloon Blessing | `GetBuffInfo` |
| bloat | Bubble Bloat | `GetBuffInfo` |
| tideblessing | Tide Blessing | `GetBuffInfo` |
| mondo | Mondo Chick Blessing | `GetBuffInfo` |

## Value rules

- `BuffTile.GetBuffInfo(name)` returns `(timestamp, value)`. The timestamp is
  the last refresh time (`os.time() − timestamp < 1` means active, 2746–2748).
  Confidence: Confirmed (client).
- Stacks are the second value (e.g. Balloon Blessing x38, 43527).
  Confidence: Confirmed (client).
- Buff multiplier as a rule of thumb (Model): `multiplier = 1 + stacks × per-stack bonus`.
  Per-stack bonus is not stored in the repo. Confidence: unknown.
- Buff time left: not exposed by `GetBuffInfo`. The tile bar
  (`tile.Obj.BG.Bar.Size`) is a visual fraction. Atlas must not treat it as
  time for buffs. Confidence: Model.
- Nectar tile bar is the exception: `scale × 24 h` (43461, 45343).
  Confidence: Confirmed (client).

## Field boost

- Field Boost is a per-field boost token. Confidence: Wiki mechanics index
  (/wiki/field-boost/).
- Atlas reads field boost scale:
  `BuffTile.GetBuffTile(field .. " Boost").Obj.BG.Bar.Size.Y.Scale`
  (49146, 49263). Confidence: Confirmed (client).

## Field winds

- Field Wind is a per-field instant conversion effect. Confidence: Wiki,
  /wiki/instant-conversion/.
- Atlas has `windShrine` logic and `t12.toys.winds*` settings (55127+).
  Confidence: Confirmed (client).

## Flames, bubbles, goo, bombs

- Flame Heat: Atlas reads the tile and resolves its value with
  `t11.StatModifiers.ResolveModValue(flameHeat.ScalingMod)` (45260–45262).
  Confidence: Confirmed (client).
- Bubbles and goo are tracked in `t18` tables during farming
  (`t18.cloud`, `t18.field`, `docs/code.md`). Confidence: Confirmed (client).
- Exact numeric formulas per effect are not in the repo. Confidence: unknown.

## Boosts list used by Atlas settings

`t12.boosters` (`allowed`, `fieldsbl`, `required`, `wanted`, `min`, `dicetime`)
and `buffer` logic at 40781–41916. Confidence: Confirmed (client).
