# Atlas UI layout (after the reorganization)

Eleven top-level tabs. Tab order is the creation order in `atlas1.2.lua`.
Folders inside a column are ordered with `LayoutOrder`.
The global feature search sits in the blue header, searches tab, folder and
setting labels, and opens the matching tab and folder from its result list.

```
Atlas
1. Home
   Home (uptime, server uptime, FPS/ping metrics, session honey, honey/hour,
         Stop Everything)
   Next Step (NEW: stage, overall %, next gear, "Open Progress" button)
   Server (status, join link, Copy Join Link, Rejoin)
2. Progress (was Goals; Auto Progress and Session Info merged in)
   left:
     Overview (NEW)             stage, overall bar, snapshot, next gear, branch bars
     Equipment Goals            existing panel + "Task Flow" button
     Materials & Sources        was Material Sources
     Collection (NEW)           hive, gifted, event, nectars, badges, amulets, zones, quests
     Route                      was Toys -> Progression
     Session gains              was Session Info -> Items received
   right:
     Task Flow (was Spiderfoot) view label, scheme canvas (Start, Task dispatcher,
                                algorithm cards with toggles and "+"), note
     Craft Calculator           existing panel
     Node Details (NEW)         status, progress, cost, needs, Goals links
     Progress Settings (NEW)    profile, view, filter, search, history limit, track history
     History (NEW)              progress history, Clear history
     Progress Diagnostics (NEW) nodes, builds, errors, cycles, snapshot, FPS state
3. Hive
   Hive Viewer
   Hive Composition
4. Farming
   Farm Loop (was Farming)
   Tokens & Boosts (was Farm Settings)
   Convert (was Convert Settings)
   Guiding Star (was Guiding Star Settings)
   Sprouts (was Sprout Settings)
   Face Planters (was Face Settings)
   Puffshrooms
   Follow Player
   Auto Badges (was Badges)
   Boost Assist (moved from Debug)
5. Combat
   Combat
   Mob ESP
   Monster Filters (was Monsters)
   Boss Timers
   Boss Fights (was Bosses)
   Vicious Bee
   Windy Bee
   Coconut Crab
   Mondo Chick
   Ant Challenge
   Stump Snail
6. Quests
   Quests
   Quest Filters (was Quest Settings)
   Main Quests (was Main Quest Toggles)
   Repeatable Quests (was Repeatable Quest Toggles)
   Bee Feeding (was Feed Settings)
7. Planters & Nectar (was Planters)
   Planters
   Planter <name> (dynamic per planter)
   Automatic Nectar
   Nectar Status (NEW: read-only nectar percentages)
   Cycle <n> (dynamic)
   Monthly Rewards
8. Toys
   Toys
   Map Loot (was Map Treasure)
   Blender
   Miscellaneous
   Boosters
   Beesmas
   Gummy Beacon
   Dispensers
   Memory Match
   Wind Shrine
   Auto Buy Materials (was Materials)
   Stickers
   Dapper Shop (was Dapper Bear Shop)
   Nectar Condenser
   Auto Moon Amulet
   Auto Star Amulet
   Hive Automation (was Hive)
9. Robo Bear (was RBC)
   Challenge (was Robo Bear Challenge)
   RBC Toys (was Toys)
   RBC Quests (was Quest Settings)
   Upgrades (was Upgrade Settings)
   Equipment (was Equipment Settings)
   Amulet (was Amulet Settings)
10. Integrations (was Webhook)
   Webhook
   Events (was Webhook Settings)
   Graphs (was Graph Settings)
   (Dashboard removed in the legit build; see docs/LEGIT_BUILD.md)
11. Settings (was Config; Debug tab removed)
   left:
     Movement (Use Red Cannon, Use Jump Shortcuts, Use Glider only)
     Interface (was User Interface)
     Advanced (was Debug folder)
     (Experimental removed in the legit build)
   right:
     Performance (was Anti Lag + FPS cap from Progress Settings)
     Presets (was Settings folder)
     Credits
```

## Where things moved

| Before | After | Why |
| --- | --- | --- |
| Tab Goals | Tab Progress (slot 2) | goals are part of progression |
| Tab Auto Progress (folders) | Progress folders | one home for progression |
| Tab Session Info | Progress -> Session gains | session gains are progress history |
| Toys -> Progression | Progress -> Route | route belongs to progression |
| Goals -> Material Sources | Progress -> Materials & Sources | single materials view |
| Debug -> Anti Lag + FPS cap | Settings -> Performance | one performance place |
| Debug -> Detected Features | Settings -> Experimental | risky toggles need a clear label |
| Debug -> Debug folder | Settings -> Advanced | "Advanced" says what it is |
| Debug -> Boost Assist | Farming -> Boost Assist | it is a farming booster |
| Config -> Settings folder | Settings -> Presets | it is the preset manager |
| Config tab | Settings tab | it holds settings, not only presets |
| Tab Webhook | Tab Integrations | it holds alerts, graphs and dashboard |

## Compatibility

- Progress -> Spiderfoot became Progress -> Task Flow (same folder slot,
  new scheme renderer). Progress Settings -> View now defaults to `Flow`
  (`Flow`, `Goal`, `Tree`, `Timeline`, `Compact`); old `Spider` saves are
  read as `Flow`. `progress2.flowDisabled` stores the per-algorithm toggles.
- Legit build removals (docs/LEGIT_BUILD.md): Movement speed controls, Tween
  Speed, Movement dropdown, Settings -> Experimental, Combat -> Kill Method,
  Face Planters -> Face Method, Auto Collect Hidden Stickers, Roll Double
  Passive and Integrations -> Dashboard are gone. Their old preset keys are
  ignored by `v63` because they no longer exist in the defaults.
- No saved key was renamed or moved between tables. All `t12.*` keys,
  processors and widget callbacks stay the same.
- `t12.progress2` was added to the `t12` defaults, so `v63` now loads it.
  `progress2.custom` (an array) is merged by value like `toys.blenderOrders`.
- Old presets load unchanged: missing `progress2` keys fall back to
  defaults. No migration step is needed.
- Tab titles are not referenced by string in code; `t7[...Tab1]` keys are
  not read anywhere.
- Folder objects are local to their blocks, so cross-block moves use
  `t3.tabs.progress = {left, right}`, `t3.tabs.settings`, `t3.tabs.farming`.
- `Debug`, `Session Info`, `Auto Progress` tabs no longer exist; their
  widgets are created in the target tabs instead of being cloned.

## Folder order

`v3816` folders are placed in the column frame that has a `UIListLayout`
sorted by `LayoutOrder`. New code sets `folder.Instance.LayoutOrder`
explicitly for the Progress and Settings columns; other tabs keep
creation order.
