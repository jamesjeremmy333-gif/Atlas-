# Fields

## Field list known to Atlas

Source: `discord.emojis.fields` (main.lua) and `t13` in `atlas1.2.lua`.
Confidence: Confirmed (client).

| Field | Color |
| --- | --- |
| Dandelion Field | White |
| Sunflower Field | White |
| Mushroom Field | White |
| Blue Flower Field | Blue |
| Clover Field | Blue |
| Bamboo Field | Blue |
| Pine Tree Forest | Blue |
| Stump Field | Blue |
| Strawberry Field | Red |
| Rose Field | Red |
| Cactus Field | Red |
| Pepper Patch | Red |
| Spider Field | Red |
| Pumpkin Patch | Red |
| Pineapple Patch | Red |
| Mountain Top Field | mixed |
| Coconut Field | mixed |

Confidence: `docs/game.md` for colors; client for names.

## Flowers and sizes

| Size | Rank |
| --- | --- |
| Single | 1 |
| Double | 2 |
| Triple | 3 |
| Large | 4 |
| Star | 5 |

- Bigger flowers give more pollen; base depends on tool and stats.
  Confidence: `docs/game.md`.
- Exact size multipliers: not captured. Confidence: unknown.

## Field effects

- Field Boost token: see docs/mechanics/boosts.md.
- Field Wind: instant conversion for that field. Confidence: Wiki,
  /wiki/instant-conversion/.
- Field Capacity: pollen cap per field. Confidence: Wiki mechanics index.
- Planters placed in a field get growth multipliers; fields also map to nectar
  types. Confidence: Confirmed (client); see docs/mechanics/planters.md.
- Field detection in Atlas: `v67(position)` returns the field name
  (used at 43486, 43252). Confidence: Confirmed (client).

## Unknowns

- Exact per-flower pollen values and field-specific caps: not in the repo.
  Confidence: unknown.
