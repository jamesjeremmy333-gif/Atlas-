# Auto Progress 2.0

An information panel in `atlas1.2.lua`: stage tracker, gear goals, the
Task Flow scheme (formerly Spiderfoot), local history and a few tuning
switches. It reads local game data only. It does not move the player, farm,
buy or claim anything.

Code: one block in `atlas1.2.lua` starting at the comment
`Auto Progress 2.0: local information model`. The block is wrapped in
`pcall`, so a failure disables the tab and warns instead of stopping the
rest of the script. Public handle: `t3.progress2`.

## Tab layout

Auto Progress is not a tab. It lives inside the `Progress` tab (former
`Goals`). Folder order is set with `LayoutOrder`.

| Folder | Column | What it shows |
| --- | --- | --- |
| Overview | Progress left, slot 0 | Stage, overall bar, snapshot line, next gear, one bar per branch |
| Collection | Progress left, slot 3 | Hive, gifted, event, nectars, badges, amulets, zones, quests note |
| Task Flow (was Spiderfoot) | Progress right, slot 0 | Scheme canvas: Start, Task dispatcher, algorithm cards with toggles; view label and truncation note |
| Node Details | Progress right, slot 2 | Selected node: status, kind, progress, cost, needs, Goals link |
| Progress Settings | Progress right, slot 3 | Profile, view, status filter, history limit, search, custom items |
| History | Progress right, slot 4 | Newest local history entries, `Clear history` button |
| Progress Diagnostics | Progress right, slot 5 | Node count, build time, errors, cycles, FPS state |

The FPS cap moved to `Settings -> Performance` (with the Anti Lag
toggles). `Home -> Next Step` shows the stage, overall % and next gear
and links to Progress. `Planters & Nectar -> Nectar Status` shows the
nectar bars from the same snapshot.

Overview branch bars are clickable. A click selects the branch, switches
the view to `Flow` and expands the Task Flow folder.

## Settings

Stored in `t12.progress2` (preset file `atlas1/<preset>.json`):

| Key | Default | Values | Notes |
| --- | --- | --- | --- |
| `profile` | `Blue` | `Blue`, `Mixed`, `Red`, `White`, `Custom` | Gear track order |
| `view` | `Flow` | `Flow`, `Goal`, `Tree`, `Timeline`, `Compact` | Task Flow view; old `Spider` saves are read as `Flow` |
| `flowDisabled` | `{}` | map `nodeId -> true` | Algorithms switched off in Task Flow; excluded from rollups |
| `showLocked` | `true` | boolean | Hide `Locked` nodes |
| `showUnknown` | `true` | boolean | Hide `Unknown` nodes |
| `statusFilter` | `All` | status name | Keep one status only |
| `search` | `""` | text | Title substring, case-insensitive |
| `history` | `true` | boolean | Write local history |
| `historyLimit` | `30` | `10`..`100` in UI, clamped 5..200 in code | Entries kept |
| `fpsCap` | `0` | `Off`, `30`, `45`, `60`, `90`, `120`, `165`, `240` | Calls executor `setfpscap` |
| `custom` | `{}` | item names | Used by the `Custom` profile |

Profile meaning:

- `Blue`: gear items inside a track are sorted by a Blue route reference
  order (`BLUE_ORDER`). Items missing from the list go last.
- `Mixed`, `Red`, `White`: the default `t21.items` order. Red and White
  have no confirmed order in the repo, so they reuse it.
- `Custom`: items written in the `Custom items` box go first, in that
  order.

FPS cap:

- `Off` restores the previous cap when `getfpscap` exists, else sets 60.
- Any other value calls `setfpscap(value)` inside `pcall`.
- When the executor has no `setfpscap`, Diagnostics shows
  `(setfpscap unavailable)`.

## Views

- `Flow` (default, replaces the old `Spider`): Task Flow scheme. A Start
  card shows overall progress, the Task dispatcher card shows profile,
  stage and active algorithms, and arrows lead to five group cards:
  Farming: setup (Hive, Nectars, Planters), Primary algorithms (Gear,
  Materials, Crafting), Secondary (Badges, Amulets, Zones), Collection
  (Gifted, Event bees) and Collect / defeat (Quests, Endgame). Each row is
  an algorithm with a status dot, status/progress line and a green toggle;
  the toggle stores the id in `progress2.flowDisabled`, excludes it from
  done/total and marks it `Disabled`. `+` expands a card to its first six
  child algorithms (the rest are counted in the note under the canvas).
  Clicking a row selects it for Node Details.
- `Goal`: the selected node in the center, its dependencies (recipe
  ingredients), its children and its parent around it. For a material the
  ring also holds recipes that use it.
- `Tree`: branch rows with `+` / `-`, expanded branch shows its nodes, gear
  tracks show their items.
- `Timeline`: bee milestones and stage rows for the current bee count.
- `Compact`: flat list of goal and material nodes that pass the filters.

Ring views show the first 12 nodes and print how many were hidden. Use
`Tree` or `Compact` for the full list.

## Status colours

| Status | Colour | Meaning |
| --- | --- | --- |
| `Completed` | green | Owned, reached or crafted |
| `InProgress` | blue | Partial (counts, nectar bar, branch rollup) |
| `Available` | yellow | Price known and honey covers it |
| `MissingMaterials` | orange | Price known, honey is short |
| `Locked` | red | Gate closed |
| `Unknown` | grey | Local data missing |
| `Disabled` | dark grey | Reserved |

## History

File: `atlas1/progress_history.json`, array of `{t = os.time(), text}`
newest last. Written only when `history` is on. Events recorded:

- bee count, hive slots, gifted bees and mythic bees changes;
- stage change;
- crossed bee milestones;
- any goal node that turns `Completed` after the first model build.

The history file is local. Nothing is sent anywhere.

## Data sources

All read through `ClientStatCache.Get` (via `u60`) and existing helpers:
`u108` bee count, `t11.StatTools.CountBees` fallback, `stats.Honeycomb`
cells (`Type`, `Lvl`, `Traits`), `stats.Eggs` inventory counts,
`stats.Accessories`, `stats.EquippedAccessories`, `stats.EquippedCollector`,
`stats.EquippedSprinkler`, `stats.EquippedParachute`, `stats.Badges`,
`stats.Amulets`, `BuffTile.GetBuffTile` for nectars, `t2.gates`,
`t21.items`, `t3.blender.names`, `t11.GetBlenderRecipe`,
`t11.ItemPackages.GetCost`, `LocalPlayer.CoreStats.Honey`.

## Limits

- Quest progress is not in the local snapshot, so quest nodes stay
  `Unknown`.
- Gear price uses `ItemPackages.GetCost` with `Collector`, `Sprinkler`,
  `Parachute`, `Planter` or `Accessory`. A missing price leaves the node
  `Unknown`.
- Amulet nodes list common names and mark equipped ones `Completed`.
- Profile order for Red and White is not confirmed by the repo.
- Model rebuild happens at most every 2.5 s, only while the Progress tab
  is visible and one of the Progress folders is open. The canvas redraws
  on change, at most every 4 s, and only while `Task Flow` is open.

## Storage and cost (post-reorg)

- Settings live in `t12.progress2`, now part of the `t12` defaults, so the
  preset loader (`v63`) copies them on start and on `Load Config`. Without
  the defaults entry they were silently dropped on every launch.
- `ap.syncControls()` re-reads `cfg` into the widgets; it runs at start and
  after `Load Config` through `ap.applyConfig()`.
- `ItemPackages.GetCost` is called directly (plain Lua, takes stats) and
  cached per item for 30 s. `GetBlenderRecipe` reads `t11.BlenderRecipes`
  first. No `u60` calls per item any more.
- Buff tile reading (`BuffTile.GetBuffTile`) still needs `u60` but is cached
  for 15 s and shared by Collection and `Planters & Nectar -> Nectar Status`.
- History stays local in `atlas1/progress_history.json`.
