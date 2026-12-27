# Equipment

## Categories and items known to Atlas

Source: `atlas1.2.lua` 64984–65010 (Goals groups), `t12.rbc` masks and tools
(1210–1260 in defaults), `docs/code.md`.

| Group | Items |
| --- | --- |
| Tools | Petal Wand, Dark Scythe, Tide Popper, Gummyballer |
| Bags | Coconut Canister |
| Planters | Plenty, Petal, Hydroponic, Heat-Treated, Pesticide, Tacky, Red Clay, Blue Clay, Candy, Plastic |
| Belts | Coconut Belt, Petal Belt, Honeycomb Belt |
| Masks (RBC presets) | Diamond Mask (blue), Demon Mask (red), Gummy Mask (white) |
| Boots | Gummy Boots |
| Guards | Cobalt Guard, Crimson Guard |

Confidence: Confirmed (client).

## Costs

- Prices come from `ItemPackages.GetCost` and recipes from
  `BlenderRecipes` (`docs/code.md`, 65408–65757). Confidence: Confirmed (client).
- Calculator rule: `cost × amount`, one current price, no prediction of
  future price changes (`docs/code.md`). Confidence: Confirmed (client).
- Base materials view: use stocked intermediates once, expand the shortfall,
  sum shared ingredients. Confidence: Confirmed (client).

## Equipment requirements

- Equip requirements are checked with `t11.StatReqs(stats, HideRequirements)`
  for the gate toys (39171–39185). Confidence: Confirmed (client).
- Boost from equipment: read from `t11.StatModifiers.Description` and the
  System Page stats. Confidence: Confirmed (client).

## Core equipment stats & costs (Wiki, Fandom 2026-12-27)

| Item | Slot | Cost | Key stats & passive |
| --- | --- | --- | --- |
| Porcelain Dipper | Tool | 150M honey | 3 base, 49 patches, 0.7s, x1.5 White (+50% White) |
| Petal Wand | Tool | 1.5B, 1 Spirit Petal, 10 Star Jelly, 25 Glitter, 75 Enzymes | 6 base, 37 patches, 0.7s, x2 all, Petal Shuriken every 3rd swing |
| Tide Popper | Tool | 2.5T, 250 Bucko quests, 1,500 Blue Ext, 150 Stingers, 150 Trop Drinks, 75 Swirled, 50 SS, 3 Comforting Vials | 5 base (12.5 Blue), 22 patches, 1s, x2.5 Blue, x1.25 Blue Pollen |
| Dark Scythe | Tool | 2.5T, 250 Riley quests, 1,500 Red Ext, 150 Stingers, 100 Hard, 50 Caustic, 50 SS, 3 Invigorating Vials | 13 base, 30–36 patches, 0.5s, crescent pattern |
| Gummyballer | Tool | 10T, 1,500 Glue, 2,000 Gumdrops, 50 Caustic, 50 SS, 5 Turp, 3 Satisfying Vials | 9 base, 29 patches, 1s, x2.5 all, goo stack mechanic |
| Porcelain Port-O-Hive | Bag | 250M, 3 Glitter, 3 Soft Wax, 10 Moon Charms | 600K cap, +250% Conv, x1.25 Hive Conv, +10% IC, +50% White |
| Coconut Canister | Bag | 25B, 150 Trop Drinks, 250 Coconuts, 150 Red Ext, 150 Blue Ext, 2 Refreshing Vials | 1M cap, +400% Conv, x1.5 Hive Conv, +10% IC, +10% IWC, +100% White, Inspire Coconuts, Emergency Coconut Shield |
| Bubble Mask | Mask | 100M, 500 Blueberries, 50 Blue Ext, 25 Oil, 15 Glitter | x1.5 Blue, x1.5 Cap, x1.25 Blue Field Cap, x1.25 Bubble, +30% Def, +15% BAR, Bubble Bombs |
| Fire Mask | Mask | 100M, 500 Strawberries, 50 Red Ext, 25 Enzymes, 15 Glue | x1.5 Red, +15% IRC, x1.5 Cap, +50% IFC, +15% Atk, +35% Def, +15% BAR, Ignite |
| Honey Mask | Mask | 100M, 9,999 Treats, 50 Oil, 25 Enzymes, 5 Gold Eggs | +25% Pollen, +25% Bee Gather, x1.25 Cap, +50% HFT, +80 Conv, +30% Def, +15% BAR, Coin Scatter |
| Diamond Mask | Mask | 5B, 250 Blue Ext, 150 Oil, 100 Glitter, 5 Diamond Eggs, 1 Comforting Vial | x1.5 Blue, +15% IBC, +25% Pollen, x3 Cap, x1.5 Bubble, +35% Def, +20% BAR, Bubble Bombs*, Diamond Drain |
| Demon Mask | Mask | 5B, 500 Stingers, 250 Red Ext, 150 Enzymes, 100 Glue, 1 Invigorating Vial | x1.5 Red, +25% Pollen, x1.5 Cap, x1.5 Red Cap, +20% IRC, +50% IFC, x1.25 Flame, +25% Atk, +35% Def, +20% BAR, Ignite*, X-Flame |
| Gummy Mask | Mask | 5B, 250 Glue, 100 Enzymes, 100 Oil, 100 Glitter, 1 Satisfying Vial | +75% Goo, +10% Goo Conv, x1.25 White, +25% Pollen, x1.5 Cap, x1.5 White Cap, +30% Def, +20% BAR, Coin Scatter*, Gummy Morph |
| Honeycomb Belt | Belt | 75M, 50 Enzymes, 50 Glue, 25 Oil | +150K & +25% Cap, +75 Conv, +100% Loot Luck, +20% Buzz Bomb, +50% HFT, +1 Colorless Atk |
| Petal Belt | Belt | 15B, 1 Spirit Petal, 25 Star Jelly, 50 Glitter, 100 Glue | +250K & +50% Cap, +100 Conv, +101% Loot Luck, +75% HFT, +30% Buzz Bomb, +1 Colorless Atk, Petal Storm |
| Coconut Belt | Belt | 7.5T, 500 Coconuts, 1,500 Trop Drinks, 200 Purple Potions, 200 Hard Wax, 3 Turp, 3 Refreshing Vials | +350K & +75% Cap, +120 Conv, +102% Loot Luck, +100% HFT, x1.1 Coconut, +10% Gifted Pollen, +1 Atk, Petal Storm*, Combo Coconuts |
| Cobalt Guard | Guard | 200M, 100 Blue Ext, 100 Stingers, 50 Enzymes, 25 Glitter | +250K Cap, +50% Blue, +20% Blue Bomb, +3 Blue Atk, +10% Def, +100% Crit Power, Haste Pulser |
| Crimson Guard | Guard | 200M, 100 Red Ext, 100 Stingers, 50 Oil, 25 Glitter | +250K Cap, +50% Red, +20% Red Bomb, +3 Red Atk, +10% Def, +10% Crit Chance, Focus Pulser |
| Coconut Clogs | Boots | 10B, 150 Coconuts, 50 Trop Drinks, 100 Glue, 100 Oil, 1 Refreshing Vial | +15% Pollen, x1.15 Coconut, +25% HFT, +2 Atk, +7 Speed, +22 Jump, +14 Move Coll, Coconut Haste |
| Gummy Boots | Boots | 100B, 500 Glue, 250 Glitter, 250 Red Ext, 250 Blue Ext, 1 Motivating Vial, 1 Satisfying Vial | +25% Goo, +20% Pollen, +50% HFT, +3 Atk, +9 Speed, +22 Jump, +16 Move Coll, Coconut Haste, Goo Trail |

## Unknowns

- Early-game gear and full glider/sprinkler lists: read from `ItemPackages`
  in the client. Confidence: client data.
