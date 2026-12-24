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

## Unknowns

- Exact stat tables per item: read from `ItemPackages` in the client.
  Confidence: client data.
