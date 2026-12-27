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

## Additional fields (23 total, beeswarmsimulatorwiki.com)

Beyond the 17 main-map fields above: **Ant Field** (Ant Challenge),
**Hub Field** (Hive Hub), and 4 Retro Swarm Challenge fields: **Mixed Brick**,
**Blue Brick**, **Red Brick**, **White Brick**.

## Field Wind (beeswarmsimulatorwiki.com, 2026-12-27)

- Stacking buff from Wind Shrine donations or codes; lasts **30 minutes**
  (token lifespan 30s). Re-applying adds stacks and resets timer to 30m.
- Max stack: **x15** (scales with item rarity and favor).
- Each stack adds +3% instant conversion starting from a 25% base (shown
  below as exact per-field x1 and x15 wiki values).

| Field | Known Wind Shrine donations | x1 Wind | x15 Wind |
| --- | --- | --- | --- |
| Sunflower | Sunflower Seeds, Moon Charms, Oil, Tropical Drinks | +20% IC, +31% Field, +1% White | +50% IC, +115% Field, +15% White |
| Dandelion | Bitterberries, Moon Charms, Tropical Drinks | +20% IC, +31% Field, +1% White | +50% IC, +115% Field, +15% White |
| Mushroom | Strawberries, Red Extract, Purple Potion | +20% IC, +31% Field, +1% White | +50% IC, +115% Field, +15% White |
| Blue Flower | Blueberries, Blue Extract, Purple Potion | +20% IC, +31% Field, +1% White | +50% IC, +115% Field, +15% White |
| Clover | Unknown | +20% IC, +30% Field, +1% White | +50% IC, +100% Field, +15% White |
| Bamboo | Blueberries, Blue Extracts, Purple Potion | +20% IC, +29% Field, +1% White | +50% IC, +85% Field, +15% White |
| Spider | Bitterberries, Moon Charms, Neonberries, Tropical Drinks | +20% IC, +30% Field, +1% White | +50% IC, +100% Field, +15% White |
| Strawberry | Strawberries, Red Extracts, Purple Potion | +20% IC, +29% Field, +1% White | +50% IC, +85% Field, +15% White |
| Pineapple | Pineapples, Moon Charms, Enzymes, Tropical Drinks | +20% IC, +30% Field, +1% White | +50% IC, +100% Field, +15% White |
| Cactus | Sunflower Seeds | +20% IC, +31% Field, +1% White | +50% IC, +115% Field, +15% White |
| Pumpkin | Unknown | +20% IC, +29% Field, +1% White | +50% IC, +85% Field, +15% White |
| Pine Tree | Blueberries, Blue Extracts, Purple Potion | +20% IC, +29% Field, +1% White | +50% IC, +85% Field, +15% White |
| Rose | Strawberries, Red Extracts, Purple Potion | +20% IC, +29% Field, +1% White | +50% IC, +85% Field, +15% White |
| Mountain Top | Tickets, Basic Eggs | +20% IC, +28% Field, +1% White | +50% IC, +70% Field, +15% White |
| Stump | Gumdrops, Glue, Blue Extracts, Purple Potion | +20% IC, +28% Field, +1% White | +50% IC, +70% Field, +15% White |
| Coconut | Coconuts, Moon Charms, Tropical Drinks, Sunflower Seeds | +20% IC, +28% Field, +1% White | +50% IC, +70% Field, +15% White |
| Pepper | Strawberries, Red Extracts, Purple Potion, Sunflower Seeds | +20% IC, +28% Field, +1% White | +50% IC, +70% Field, +15% White |
| Hub Field | N/A | N/A | +67% IC, +175% Field |

## Unknowns

- Exact per-flower pollen values and field-specific caps: not in the repo.
  Confidence: unknown.
