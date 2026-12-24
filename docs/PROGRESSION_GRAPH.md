# Progression graph

The graph model built by `ap.build(snapshot)` in `atlas1.2.lua`.
One item or value is one node, even when two branches point at it
(`endgame:` reuses the gear node, craft ingredients reuse `mat:` nodes).

## Node ids

| Pattern | Kind | Source |
| --- | --- | --- |
| `branch:<name>` | branch | Fixed list in `ap.build` |
| `track:<t21.items key>` | track | `t21.items` categories |
| `gear:<category>:<item>` | goal | `t21.items` entries |
| `mat:<key>` | material | `sources` table in Goals (also recipe ingredients) |
| `craft:<key>` | goal | `t3.blender.names` + `t11.GetBlenderRecipe` |
| `hive:bees`, `hive:slots`, `hive:level`, `hive:gifted`, `hive:mythic`, `hive:event` | goal | Snapshot numbers |
| `gifted:count`, `bee:gifted:<Bee>` | goal | `stats.Honeycomb` traits |
| `event:count`, `bee:event:<Bee>` | goal | `t11.BeeTypes[type].Rarity == "Event"` |
| `nectar:<Name>` | goal | `BuffTile.GetBuffTile(Name .. " Nectar")` bar scale |
| `planter:<item>` | goal | `t21.items.planters`, held count |
| `badges:total` | goal | Sum of `stats.Badges` tiers |
| `amulet:<name>` | goal | `stats.Amulets` keys, plus common names |
| `quest:<NPC>` | goal | Fixed NPC list, always `Unknown` |
| `gate:<Gate>` | goal | `t2.gates` (`RedHQ`, `BlueHQ`, `DapperShop`, `BadgeGuild`, `AceRoom`) |

## Branches

`Gear Progression`, `Material Progression`, `Crafting`, `Hive Progression`,
`Gifted Collection`, `Event Bees`, `Nectars`, `Planters`, `Badges`,
`Amulets`, `Quests`, `Zones`, `Endgame Goals`.

Gear tracks follow `TRACK_ORDER`: tools, Container, Hat, Right Shoulder,
Left Shoulder, Boots, Belt, sprinklers, gliders, planters. Titles come
from `TRACK_TITLES`.

Endgame branch children (reused gear nodes): Tide Popper, Dark Scythe,
Gummyballer, Petal Wand, Coconut Canister, Gummy Boots, Coconut Belt,
Petal Belt, Diamond Mask, Gummy Mask, Demon Mask, The Supreme Saturator.

## Status rules

Gear (`gear:*`):

1. `owns` true: `Completed`.
2. Stats missing: `Unknown`.
3. `GetCost` returns a price and honey is known: `Available` when honey
   covers it, else `MissingMaterials`.
4. Otherwise `Unknown`.

Materials (`mat:*`): count unknown `Unknown`; count > 0 `InProgress`;
count 0 `Available`.

Craft (`craft:*`): held > 0 `Completed`, else `Unknown`.

Nectars: 100% `Completed`, above 0 `InProgress`, zero `Available`,
unread `Unknown`.

Zones: gate true `Completed`, nil `Unknown`, false `Locked`.

Numeric goals with a target (bees / 50, slots / 50, average level / 25,
gifted types / 40): at or above target `Completed`, else `InProgress`.
Without a target: `Available` when known, else `Unknown`.

Branch or track rollup: all leaves done `Completed`; some done
`InProgress`; none done takes the first of `InProgress`,
`MissingMaterials`, `Available`, `Locked`, else `Unknown`.

Targets used: 50 bees, 50 hive slots, level 25, 40 gifted types. Stage
gates 5/10/15/25/35 bee counts come from the game gate checks already
used by `t3.progression`; 40/45/50 are milestones only.

## Edges

- Tree edges: `parent -> children` (branch -> track -> gear,
  branch -> goal, material branch -> material).
- Dependency edges: `craft:<key> -> deps[]`, one `mat:<Ingredient>` per
  key in `GetBlenderRecipe(key).Ingredients`. `renderGoal` also shows the
  reverse direction for a material.
- Cycle check: DFS with colours over `deps`; cycles listed in the
  `cycles` array and in Diagnostics.

## Stages and milestones

Stages by bee count (`STAGES`): Early 0, Early Mid 5, Mid 10,
Late Mid 15, Early Late 25, Late 35, End 40, Post End 50.

Milestones (`MILESTONES`): First Hive 1, 10, 15, 25, 35, 40, 45, 50.

## Snapshots

`ap.snapshot()` fields: `stats`, `unknown`, `bees`, `items`, `slots`,
`gifted`, `giftedList`, `eventList`, `avgLevel`, `mythic`, `event`,
`honey`, `badgeTotal`, `amulets`, `nectar[name]`, `gates[name]`.

Missing data is kept as `nil` and becomes `Unknown`, never 0.
