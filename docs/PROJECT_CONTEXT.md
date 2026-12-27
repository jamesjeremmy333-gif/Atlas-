# Atlas project context

Base context for work in this repository. Last review: commit `0331a49`.

Confirmed facts and guesses are kept apart. Guesses are marked **Assumption**.
Ideas and next steps are in [Recommendations](#recommendations).

## Purpose

- Fact: Atlas is a Lua automation script for Roblox Bee Swarm Simulator.
  The target place is `1537690962`.
- Fact: the script runs inside a Roblox executor. It needs executor
  functions such as `loadstring`, `writefile`, `request`, `WebSocket.connect`,
  `queue_on_teleport` and thread identity 8 or higher.
- Fact: a missing executor function or a low thread identity stops the script
  with the "Your executor is not supported." notification
  (`main.lua` 5, 60804; `atlas1.2.lua` 7, 248, 628).
- Fact: the script automates pollen farming, honey conversion, quests,
  planters and nectar, toys and the Blender, mobs and bosses,
  Robo Bear Challenge, amulets, dispensers, memory match and ESP markers.
- Assumption: the large Lua files were decompiled from obfuscated builds.
  Signs: `LPH_CRASH`, the `string.rep(" ", 8)` decoy code, and names like
  `u27`, `t12`, `v5213`.

## Repository layout

```
Atlas-/                     repository root (git, branch main)
├── loader.lua              Pinned loader. Fetches atlas1.2.lua (legit build) at a
│                           pinned commit, checks sha256 when crypt exists.
├── main.lua                64,338 lines, about 2.3 MB. Legacy script; no entry
│                           point serves it (still has tween flight).
├── atlas1.2.lua            73,645 lines, about 1.8 MB. Atlas 1.2 legit script.
├── reference/
│   ├── Atlas1.0.lua        2.5 MB. Read-only archive of Atlas 1.0.
│   ├── Atlas1.2.lua        1.7 MB. Read-only archive of Atlas 1.2.
│   └── README.md           Keep both reference files unchanged.
├── docs/
│   ├── index.md            Docs index.
│   ├── game.md             Bee Swarm Simulator summary of ddoc.txt.
│   ├── code.md             Entry points, features, design notes.
│   ├── libraries.md        Placeholder. "No libraries declared yet."
│   ├── material-sources.md Where to find 55 Blender materials.
│   ├── mechanics/          Game formula notes (see INDEX.md there).
│   ├── AUTO_PROGRESS_V2.md Auto Progress tab, settings, history, FPS cap.
│   ├── SPIDERFOOT_ARCHITECTURE.md Task Flow scheme, canvas, render rules.
│   ├── PROGRESSION_GRAPH.md Node ids, branches, statuses, edges, stages.
│   ├── PRIVATEBSS_ANALYSIS.md Read-only bot audit and reuse decision.
│   ├── INTEGRATION_PLAN.md Line map, cross-links, checks, rollback.
│   ├── UI_LAYOUT.md        Current tab/folder tree and old-to-new map.
│   ├── SECURITY_AUDIT.md   Static audit, endpoints and remediation log.
│   ├── LEGIT_BUILD.md      Safe mode: removed hacks, rewrites, sanitizer.
│   └── PROJECT_CONTEXT.md  This file.
├── assets/goals-v1.png     Sheet of 42 item icons, 7 columns of 64 px tiles.
├── AGENTS.md               Repository rules.
├── CHANGELOG.md            Changes. New entries go under Unreleased.
└── .gitignore              /local-data/, *.rbxl, *.rbxlx, locks, .env, .env.*
```

- Fact: the repo has 32 commits. Remote is
  `https://github.com/jamesjeremmy333-gif/Atlas-.git`.
- Fact: there is no build step, no dependency manifest, no test command
  and no CI.

## Where the working code lives

- `atlas1.2.lua` — the legit script; `loader.lua` and Rejoin serve it. Work here (`AGENTS.md`).
- `main.lua` — legacy script; no entry point serves it. Change it only for a requested fix.
- `loader.lua` — keep loader changes separate (`AGENTS.md`).
- `reference/*` — comparison only. Never edit.
- Every change also goes to `CHANGELOG.md` under `Unreleased`, and to `docs/`
  when game rules, library use or important code change.

## Architecture

### Load chain

```
executor
  └─ loader.lua: loadstring(game:HttpGet(raw…/Atlas-/<pinned commit>/atlas1.2.lua))()
        └─ atlas1.2.lua (legit build)

Rejoin and auto rejoin inside 1.2:
  t18.queueAtlas() → queue_on_teleport(
      loadstring(game:HttpGet(raw…/Atlas-/refs/heads/atlas-1.2/movement-nectar-combat/atlas1.2.lua))()  )

main.lua is legacy and not served. reference/* is not part of the chain.
assets/goals-v1.png is used by atlas1.2.lua.
```

### main.lua map

Note: the security cleanup (commit `fa1b38b`) removed about 500 lines:
`userIdFlags`, the executor print, the `userFlag` gate with the AncientHUB
loadstring and decoy, the blacklist kick with the second decoy, the
`http://88.99.190.15` honey and graph relays, the `hivehub.lua` and
`script.lua` loadstring calls. Line numbers below describe commit `c7fdc32`;
search by text for anything after the removed blocks. File size is now
64,338 lines.

Facts by line number:

- 1–29: guard `_G.loading`, executor identity check, `getService` with
  `cloneref`, wait for `game:IsLoaded()` and for `LoadingScreenGui` to hide.
- 31–102: `userIdFlags` table. 70 ids: 39 `true`, 31 `false`.
- 104–116: `getUrl(fileName, v5)`. `script.lua` and `hivehub.lua` use
  `_G.githuburl` or `https://raw.githubusercontent.com/Chris12089/atlasbss/main/`.
  Assets use `_G.weburl` or `https://chris12089.github.io/atlas/`.
  Server files use `_G.serverurl` or `http://88.99.190.15/`.
- 118–125: place `15579077077` loads `hivehub.lua`. Any place other than
  `1537690962` shows a warning and `return`s.
- 131–711: default config `cfg`.
- 713–760: `cache`, `state`, `getRootPart`, `getHumanoid`, `monsterSpawners`,
  `gameGui`.
- 762–901: `planterInfo` (nectar types, growth fields, `swirled`/`caustic`
  cooldowns, `timers`).
- 903–1030: `discord` emoji ids, `default_graph`, `stats`.
- 1035–1073: `locations` (shop coordinates, blender item list).
- 1075–1120: `httprequest` wrapper over `http_request`, `stopMovement`.
- 1122–1242: `threads`, `connections`, `gameApi` (`SetupSecureCall`, `Setup`,
  `Cache`, `CacheUpdate`, `CacheSet`, `Event`, `CanBuy`).
- 1246–1299: `mergeTable`, `saveConfig`, `waitForLanding`.
- 1301–1420: `disableJumpRequests`, `distanceTo`, `findMatch`, `formatNumber`,
  `formatTime`, `isPlanterItemConflict`.
- 1480–4930: in-file UI library (`ui = {}`, `uiParts = {}`, `ui.AddTab` at 2444)
  and screen setup.
- 4931+: tab creation: `home`, `farming`, `planner` ("Logic"), `combat`,
  `quests`, `planters`, `toys`, and more.
- 6520–6696: `getTimer`, `setTimer`, `planterTimeLeft`.
- 6696–6900: `findPath`, `walkTo`, `setCannonPaths`, `setJumpPaths`.
- 6952–7240: `fieldPlanner` (field choice by weights, `Scan` class, the
  "Logic Inspector" view).
- 7243–7440: `tweenTo`, `travelTo`, `goTo`, `goToField`.
- 7470–7900+: `handlers` for waypoints (cannons, portals, slingshot, Diamond
  glider, jumps), `cannonLinks`, `jumpLinks`.
- 52529, 52739: `findPuffshroom`, `destroyTotems`.
- 60733–60795: config load and save, planter timer cache.
- 60797–60816: game API setup retries and anti-tamper checks.
- 60818–60993: `userIdFlags` gate.
- 64602–64657: "detected" switches and the `Rares List` dropdown.
- 64667: `localPlayer:Kick("You are blacklisted…")`.
- 64670–64808: `decoyMain` and its call.
- 64809–64837: variables set to nil, then `LPH_CRASH()`.

### atlas1.2.lua map

Note: line numbers in the facts below are historical (commit `c7fdc32`);
the security cleanup (commit `fa1b38b`) removed about 900 lines and the
legit build removed about 1,100 more. Current facts: `atlas1.2.lua` has
73,645 lines; `t12.schema = 3`; `u33(t8, true)` is still the last line;
navigate by symbol name (`v131` no longer exists; navigation is `v132` walk
and `v133` wrapper). Movement uses glideStep for direct runs and normal waypoints.
See docs/code.md for fireflies, high map drops, Tunnel Bear, defensive
contact, the staged nectar presets and Hive estimates. Task Flow: Progress -> `Task Flow` (was Spiderfoot) is
drawn by `renderFlow`, `progress2.view` defaults to `Flow`, toggles live in
`progress2.flowDisabled` (merged by `v63`). Nectar harvest timers (manual,
Automatic Nectar, Cycles) use 0.25-24 h sliders with 0.25 h steps; slider
`v3821` reads `Res`/`Decimal` from `Options` at drag time and
`t20.nectarGoals` keeps hours in 0.25 h steps. Removed earlier: `t25`, the `os.time()` kick, the
`built` gate, the tail block (Eviction egg purchase,
`ConstructHiveCellFromEgg` per cell, sticker and beequip discard, amulet
auto-accept, item purchases, HWID and executor upload, hidden alerts and
Leave menu, `ClientStatCache` hooks, avatar, bee and cell freeze),
`ws://88.99.190.15:8080`, the `LocalFlames` loop trap, automatic
`Humanoid.Health = 0` resets.
Legit build (see [LEGIT_BUILD.md](LEGIT_BUILD.md)): removed all WalkSpeed
writes and speed toggles, Tween Speed, Movement dropdown, `v131` tween
flight (AlignPosition/AlignOrientation), BodyGyro face mode, Crab Tween
method, `t12.detected` with the Experimental folder (fast shower/coconut/
combo tween, rare teleport/fast rare), rare-drop task, Hidden Stickers
(`fireclickdetector`), `Options.Tween`/`Tween = true` requirements, the
`Ask` rolldouble auto-confirm hook, Dashboard UI and gumtune log uploads;
`v63` ignores removed preset keys; Discord webhook stays opt-in with a data
note. Dashboard helpers remain as unreachable dead code.

Facts by line number:

- 1–7: guard `_G.loading` and executor identity check.
- 10–32: `geniter(f, s, c)` for generalized iteration.
- 34–49: local aliases `data_`, `type_`, `CFrame_`, `mutation_`, `task_`, `name_`
  and forward declarations (`wait`, `instanceNew`, `spawn`, `v13`,
  `ReplicatedStorage`, `ScreenGui`, `t1`, `t2`, `t12`, `u60`, …).
- 51–70: `watchMetrics(metrics, uptime)`.
- 72–81: `copyJoinLink(linkBox, status)`.
- 84–158: `openHome(playerGui, teleport)`.
- 160–219: `wait`, `instanceNew`, `spawn`, `v13 = cloneref(game:GetService(name))`,
  `v151(fileName, server)` for URLs.
- 221–246: `swarmReady()` and a 60 s wait. Otherwise `openHome` runs and
  `_G.loading` is cleared.
- 248–254: executor identity gate.
- 256–292: `t1` priority scheduler (`Add`, `Cancel`).
- 293–296: `t24` holds `MinigameLayer` and the NPC dialog.
- 331–335: ScreenGui in `gethui()` or CoreGui. `DisplayOrder = -1`,
  `ScreenInsets = None`, `_G.atlas = ScreenGui`.
- 343–397: `u43` toast notification (asset `rbxassetid://11942813307`,
  destroyed after 4 s).
- 404–440: `v48` short number formatter (k, M, B, T, Qd, Qn, Sx, Sp, O, N).
- 453–486: `v49` request wrapper, `v50` recursive table copy.
- 487–528: `t9` thread pool, `t10` connection pool.
- 529–586: `t11` game modules with `debug.getupvalue`, plus `ClientStatCache`,
  `BuffTile`, `ClientMonsterTools`, `CheckForNearbyHarvestablePlanters`,
  `ButtonText`, `Value3` (IsBeesmas) and `Events`.
- 587–619: `u60` secure call (`newcclosure`, `setthreadidentity(5)`,
  `table.pack`).
- 621–634: startup checks for `u60`, `debug.getupvalue` and `getconnections`.
- 636–653: `canPurchase` over `ItemPackages.GetCost`/`PlayerHas` and
  `CoreStats.Honey`.
- 656–1364: default config `t12`.
- 1365–1416: config load and save, `atlas1/` folder, `atlas1/default.json`,
  `.bak` backups, `Preset 1`, Beesmas flag cleanup.
- 1418–1490: `t25` id table. 70 ids: 40 `true`, 31 `false`.
- 1492–1615: "outdated" check on `os.time()`. Kick, decoy code, `LPH_CRASH`.
- 1617–1760: `UserId`/`LoadTime`/hook checks and the `t25` gate.
  Kick, decoy code, `LPH_CRASH`.
- 40531–40543: `t18.queueAtlas()` for Rejoin.
- 40546–40600: disconnect handling: webhook, dashboard log, autorejoin.
- 44071–44243: `v1163` follow WebSocket and `u79` on/off switch.
- 44252–44374: `v1193` dashboard API and WebSocket, `u80` on/off switch.
- 44376–44387: `t3.dashboard` loop every 240 s.
- 44711–45143: dashboard uploads: `macro-stats`, `inventory`, `hive-state`,
  `sticker-index`, `graph`.
- 53588–53912: Map Treasure point groups (69 farmed points) by unlock requirement,
  `readProgress`, `groupOpen`, `extraOpen`, `openPoints`, `findTreasure`, `routes`,
  `hop`, `climbTo`, `lootMap`.
- 54708–54848: Blender comments in code.
- 610: `u60` clears its `t9.list[n1]` entry when the call returns.
- 660: `t12.progress2` defaults. `v63` merges `progress2.custom` by value.
- 41828: the second CoreGui hook uses key `scripts_hui` (was a name clash).
- 65006–65066: Home -> Next Step folder (stage, overall %, next gear).
- 65144–65335: material sources, craft chain projection, icon key order.
- 65491–65494: `t3.blender.catalog` also exposes `sources`.
- 65495: `Progress` tab (was Goals); `t3.tabs.progress` holds its columns.
- 65773–65784: `Spiderfoot graph` button in both Goals panels, `t3.goalsPanel`.
- 65885–65935: Progress -> Session gains (Session Info tab removed).
- 67104–67293: timer/arrow comments and Coconut Crab ESP comments.
- 67974–68000: Planters & Nectar -> Nectar Status folder.
- 69188–71065: Auto Progress 2.0 block inside Progress: snapshot, model,
  stages, profiles, Spiderfoot graph, Collection, History in
  `atlas1/progress_history.json`, Progress Settings, Node Details,
  Progress Diagnostics. Handles: `t3.progress2`, `t3.tabs`, `ap.folders`.
- 72648–73420 (historical): Settings tab tail: Advanced, Experimental,
  Performance (Anti Lag + FPS cap via `ap.attachFps`); Boost Assist moves to
  Farming. The Debug tab is removed. Experimental was later removed by the
  legit build.
- 73284–73330: icon variants from `local-data/3719762683.rbxl`.
- 74626–74682: end-of-file upload/eviction block (hive, beequips, stickers,
  HWID, executor, account data, `ConstructHiveCellFromEgg` calls), then `wait(2)`.

### Cross-file links

- `main.lua` and `atlas1.2.lua` do not call each other. Both read game
  modules on their own.
- `atlas1.2.lua` came from `reference/Atlas1.2.lua`; `main.lua` follows
  `reference/Atlas1.0.lua`.
- `loader.lua` serves `atlas1.2.lua` (legit build) from a pinned commit.
  This test branch queues its own atlas1.2.lua for Rejoin.
- `assets/goals-v1.png` is cached as `atlas1/goals-v1.png` through
  `getcustomasset` (`atlas1.2.lua` 65161–65169). Key order in code must match
  the sheet.

## Settings and user interface

### Settings

- `main.lua`: defaults in `cfg` (131–711), preset name in `state.config`.
  `saveConfig` writes `atlas/<state.config>.json` (1260). Timers go to
  `atlascache-<PlayerName>.json` (1262) and `atlasplanters-<PlayerName>.json`
  (60786–60795).
- `main.lua` load order (60735–60795): `makefolder("atlas")`, always write
  `atlas/default.json`, read the preset name from `atlas-<PlayerName>.json`,
  load `atlas/<name>`, else `Preset 1`. `default.json` is written, not read.
- `atlas1.2.lua`: defaults in `t12` (656–1364), folder `atlas1`
  (`isfolder`/`makefolder` 1365), `atlas1/default.json` (1369), preset name
  from `atlas1-<PlayerName>.json` (1371–1388), else `Preset 1` (1393–1407).
  Bad JSON is saved as `.bak`. Old presets migrate (comments at 1305, 1334).
- `mergeTable(cfg, saved)` copies only keys that exist in `cfg` (1246–1256).
  An empty saved table does not clear a non-empty default table.
- Config paths differ between versions: `atlas/` (main) and `atlas1/` (1.2).
  No preset migration between versions exists.

### UI

- `main.lua` has its own UI library: `ui.AddTab`, `AddFolder`, `AddSwitch`,
  `AddSlider`, `AddDropdown`, `AddButton`, `AddLabel` (widgets also expose
  `Set`, `Toggle`, `Notify`). Theme color `uicolor` is `_G.uicolor` or
  `Color3.fromRGB(41, 74, 122)` (1626). Tab icons use `rbxassetid://…`
  (4931+).
- `_G.atlas` holds the ScreenGui. A second run destroys the old one first
  (`main.lua` 1483–1500, `atlas1.2.lua` 321–335).
- `atlas1.2.lua` adds a small Home panel from `openHome`: ScreenGui
  `AtlasHome` with `ResetOnSpawn = false`, 264×176 frame, `UIDragDetector`,
  close button `×`, `Copy Join Link`, `Rejoin`, and a metrics row from
  `watchMetrics`.
- Feature panels in 1.2 are built from the same in-file helpers, with
  obfuscated names (`t14`, `t15`, …).

## How the main functions work

- `gameApi.SetupSecureCall` (1125–1153) wraps the call in `newcclosure`,
  runs it in `task.spawn` with `setthreadidentity(5)`, packs results with
  `table.pack`, waits in `task.wait()` until done, then rethrows errors.
- `gameApi.Setup` (1155–1194) requires game modules, checks
  `debug.getupvalue(api.LocalPlanters, 1)` is a table and
  `getconnections(Dialog.ButtonOverlay.MouseButton1Click)[1].Function` exists.
- `gameApi.Cache`/`CacheUpdate`/`CacheSet`/`Event`/`CanBuy` (1196–1242) read
  and write `ClientStatCache`, fire or invoke `ReplicatedStorage.Events`
  remotes, and check prices and ownership before a purchase.
- `tweenTo` (7243–7313) moves the root part with `AlignPosition` and
  `AlignOrientation`, sets the Humanoid to Physics, disables collision in
  `RunService.PreSimulation`, and stops on `state.tweennoclip` change,
  distance of 4 studs or a 30 s cap.
- `travelTo`/`goTo`/`goToField` (7315–7468) find a path, call
  `handlers[label]` for special waypoints, detect stuck movement, and abort
  a task with `error("return", 0)`.
- `fieldPlanner` (6952–7240) scores farm actions by groups (`Timed`,
  `Precision`, `Tokens`, `Duplicates`, `Field`, `Players`). `Scan:offer`
  records a candidate, `Scan:choose` picks the best by
  base + bonus − travel (+ keep margin) and builds 11 report lines for the
  Logic Inspector. `fieldPlanner.preferField` may change the base field.
- `watchMetrics` (atlas1.2.lua 51–70) counts `RenderStepped` frames, and each
  second writes `FPS: <n>   Ping: <ms>` using `LocalPlayer:GetNetworkPing()`
  and `string.format` for `Uptime: HH:MM:SS`.
- `copyJoinLink` (72–81) builds
  `https://www.roblox.com/games/start?placeId=<PlaceId>&gameInstanceId=<JobId>`,
  puts it in the text box and calls `setclipboard` inside `pcall`.
- `openHome` (84–158) builds the standalone panel, reuses `copyJoinLink` and
  `watchMetrics`, and calls
  `TeleportService:TeleportToPlaceInstance(game.PlaceId, game.JobId, LocalPlayer)`
  for Rejoin. `TeleportInitFailed` resets the state. A 30 s timer shows a
  timeout. `Destroying` disconnects both connections and clears `_G.atlas`.
- `swarmReady` (221–246) checks game objects only: `ScreenGui.MinigameLayer`,
  `NPC`, `workspace.FlowerZones`, `Honeycombs`, `ClientStatCache`, `BeeTypes`
  and `Events`. Place ids are not used for this choice.
- `t18.queueAtlas` (40531–40543) calls `clear_teleport_queue_` and
  `queue_on_teleport_` with the branch URL of `atlas1.2.lua`. It
  returns false when the executor lacks these functions.
- `u60` / `secureCall` follow the same idea as `gameApi.SetupSecureCall`
  (587–619).
- `t1:Add`/`Cancel` (256–292) keep queues sorted by priority. `Cancel` marks
  `context[key] = true` when the cancelled task has a lower priority.
- `t9` and `t10` (487–528) are registries for threads and connections, keyed
  by name.
- `v1163` (44071–44243) connects a WebSocket with `v151(UserId, true)`.
  Messages are JSON. Types: `error`, `farm_field`, `follow_stop`, `followed`,
  `online_users`, `planter_times`. Replies are `{_id = …, type = "ack"}`.
  Messages starting with `g` send a graph image to `t12.webhook.graphurl`.
- `v1193` (44252–44344) connects the dashboard: account lookup and creation,
  a tier check for `remote_control`, then
  `WebSocket.connect("wss://api.gumtune.net/websocket/<userId>?api_key=<key>")`.
- `mergeTable` (1246–1256) copies saved values into defaults, key by key.

## Helper functions

`main.lua`: `getService`, `getUrl`, `getRootPart`, `getHumanoid`,
`waitForLanding`, `disableJumpRequests`, `distanceTo`, `findMatch`,
`formatNumber`, `formatTime`, `isPlanterItemConflict`, `getTimer`, `setTimer`,
`planterTimeLeft`, `findPath`, `walkTo`, `setCannonPaths`, `setJumpPaths`,
`stopMovement`, `tweenTo`, `travelTo`, `goTo`, `goToField`, `findPuffshroom`,
`destroyTotems`, `saveConfig`, `httprequest`, `fieldPlanner`.

`atlas1.2.lua`: `geniter`, `watchMetrics`, `copyJoinLink`, `openHome`, `v13`
(cloneref service), `v151` (URL builder), `v48` (short numbers), `v49` (HTTP
inside `pcall`), `v50` (deep table copy), `u43` (toast), `u60` (secure call),
`canPurchase`, `u35.getmodifier`.

## Dependencies and connections

- Fact: no third-party Lua libraries. All code is in the two scripts.
- Fact: game modules come from `ReplicatedStorage`:
  `ClientStatCache`, `ItemPackages`, `Quests`, `BlenderRecipes`, `BeeTypes`,
  `EggTypes`, `PlanterTypes`, `MonsterTypes`, `Events`, `Activatables.*`
  (`Hives`, `NPCs`, `Shops`, `Toys`), `Gui.*` (`TileDisplay.BuffTile`,
  `MemoryMatch`, `RoboBearGui`, `RewardsPopUp`), `LocalPlanters`,
  `LocalCollect`, `LocalFlyingEntity`, `StickerStack`,
  `ShopTools.CyclingShopTools`, `Badges`, `NPCs`, `GateManager`,
  `CameraTools`, `MemoryMatchManager`, `Amulets`, `BeeStats.BeeMutations`,
  `BeeStats.BeeStatMods`, `Buffs`, `RBCUpgrades`, `MemoryMatchGameTypes`,
  `WaxTypes`, `Stickers.StickerTypes`, `CosmeticTypes`, `Amulets.AmuletTypes`,
  `NPCTypes`, `QuestTypes`, `TaskTypes`, `Stickers.HiddenStickers`,
  `Beequips.BeequipTypes`, `StatModifiers`, `StatTools`, `StatReqs`.
- Fact: hidden tables are read with `debug.getupvalue(require(module).Fn, n)`.
  Line numbers of these upvalues are not documented anywhere.
- Fact: `isfunctionhooked` guards protect `os.time`, `os.date`,
  `ClientStatCache.Get`, `updateAppearance`, `setBeequipFile`, `description`
  and `Spawn` calls.
- Fact: network endpoints used by the code:
  - `api.gumtune.net`: `logs/batch_new`, `accounts`, `accounts/<userId>`,
    `auth/api_key/me/tier`, `macro-stats`, `inventory`, `hive-state`,
    `sticker-index`, `graph`.
  - `wss://api.gumtune.net/websocket/<userId>?api_key=<key>` (dashboard).
  - `ws://88.99.190.15:8080/<userId>` (follow commands).
  - `http://88.99.190.15/<file>` (server assets).
  - `https://chris12089.github.io/atlas/` (assets),
    `https://raw.githubusercontent.com/Chris12089/atlasbss/main/`
    (`script.lua`, `hivehub.lua`).
  - `https://raw.githubusercontent.com/jamesjeremmy333-gif/Atlas-/main/atlas1.2.lua`
    (Rejoin queue in 1.2) and
    `https://raw.githubusercontent.com/jamesjeremmy333-gif/Atlas-/main/main.lua`
    (`loader.lua`).
  - `https://raw.githubusercontent.com/Developer-Ural/AncientHUB/refs/heads/main/main.script`
    (`main.lua` 60819).
  - `https://thumbnails.roblox.com/v1/users/avatar-headshot` and `/avatar`
    (`atlas1.2.lua` 72451–72452).
  - User Discord webhooks. URLs must contain `discord.com/api/webhooks/` or
    `discordapp.com/api/webhooks/` (69814, 69950).
- Fact: data flow: executor file system (`atlas/`, `atlas1/`) ↔ script ↔
  game remotes and `ClientStatCache` ↔ remote servers above.

## Known problems and possible errors

Security. Facts from the code after the cleanup in commit `fa1b38b`
(see docs/SECURITY_AUDIT.md for the full audit):

- Removed: the `t25` id table (40 `true`, 31 `false`), the `os.time()`
  kick, the `built` gate, the tail block after `u33(t8, true)` (Eviction
  egg purchase, `ConstructHiveCellFromEgg` per cell, sticker and beequip
  discard, amulet auto-accept, item purchases, HWID and executor upload,
  hidden alerts, HUD and Leave menu, `ClientStatCache` hooks, avatar, bee
  and cell freeze), the `while true` trap in `LocalFlames`, the start call
  `u79(true)` for `ws://88.99.190.15:8080`, and automatic
  `Humanoid.Health = 0` resets.
- `main.lua`: removed `userIdFlags` (39 `true`, 31 `false`), the AncientHUB
  `loadstring`, both decoy loops, `Kick`, `LPH_CRASH`, `identifyexecutor`
  in embeds, the `hivehub.lua` and `script.lua` loadstring calls and the
  `http://88.99.190.15` honey and graph relays. `getUrl` serves assets only.
- `loader.lua` pins `atlas1.2.lua` (legit build) to the commit named in its
  PIN_COMMIT and checks sha256 when `crypt` exists. `queueAtlas`
  (`atlas1.2.lua` 40171–40181) loads `atlas1.2.lua` from main.
- Still present: `api.gumtune.net` dashboard endpoints (logs, accounts,
  macro-stats, inventory, hive-state, sticker-index, graph) and
  `wss://api.gumtune.net/websocket` behind `webhook.dashboard` + key; the
  Discord webhook behind `webhook.enabled` + url; `remote_control` tier
  check; `amulets.json` fetch from `chris12089.github.io`.
- `reference/Atlas1.2.lua` still contains the old tail block (archive copy,
  not loaded by any script).

Reliability. Facts:

- `_G.loading = true` is not cleared on early `return` in `main.lua`
  (the `getUrl`/`PlaceId` guards near the top and the `gameApi` checks).
  A second run in the same session then returns at once. The decoy copies
  and the Kick/`LPH_CRASH` paths were removed in commit `fa1b38b`.
- `mergeTable` skips an empty saved table, so a cleared table comes back with
  defaults after a restart.
- `debug.getupvalue` numbers tie the script to the current game build.
- `atlas1.2.lua` 44313–44317: the dashboard handler returns on any message
  that has `type`, so the message is ignored (inverted check in
  decompiled code).
- `openHome` uses `UIDragDetector` (112) with no fallback for older clients.
- `main.lua` (1260) and `atlas1.2.lua` (1415) write configs into different
  folders (`atlas/`, `atlas1/`). No migration exists.

Maintainability. Facts:

- File size: 64,338 and 73,791 lines in one file each.
- Mixed styles: readable new code next to obfuscated names and decompiled
  boolean patterns.
- No tests, no lint config, no CI. `CHANGELOG.md` lists changes without
  check notes.
- `docs/libraries.md` is empty, while the code needs many executor functions.
- `docs/game.md` summarizes `ddoc.txt`, which is not in the repo.
- `docs/code.md` says `cfg` loads from `atlas/default.json` and
  `atlas/<config>.json`; in code `atlas/default.json` is only written.
- `main.lua` keeps the old tween flight; `loader.lua` and Rejoin serve `atlas1.2.lua` (legit build).
- `local-data/3719762683.rbxl` is mentioned by docs and comments and is
  ignored by git.

## Editing a large Lua source

- Do not read `main.lua` or `atlas1.2.lua` whole. Find a line with
  `Select-String`/grep, then read a range around it.
- Keep the existing tab indentation. Do not reformat untouched lines.
- Use unique text as the edit anchor. Change the smallest block you can.
- Do not rename obfuscated names in bulk (`u27`, `t12`, `v5213`). Write new
  code with clear names. Keep the local style of the function you touch.
- Watch scope. Most of `main.lua` is one large `do … end` block. In
  `atlas1.2.lua` the locals at 40–49 are forward declarations assigned later
  (for example `wait = task_.wait`, `instanceNew = Instance_.new`).
- Decompiled conditions look like `while not (A or not (B and C))`. Rewrite
  only when a check can run.
- Repeated generated blocks (decoy code, guards) exist in several places.
  Change all copies or none.
- `reference/*` stays unchanged (`AGENTS.md`). Read it for comparison only.
- After edits, update `CHANGELOG.md` under `Unreleased` and the related
  `docs/` page.

## How to check changes

- Fact: there is no test command, no CI, no lint config.
- Fact: `lua`, `luau`, `lune`, `selene`, `stylua`, `luacheck` and `node` were
  not found on this machine.
- Without Roblox: re-read the edited range with context; check `do`/`end`,
  `if`/`end` and `function`/`end` balance; search for old and new text;
  review `git diff`; confirm `CHANGELOG.md` and docs are updated.
- Optional tools, not installed: `selene`, `stylua --check`,
  `luau-analyze`/`luau --compile` to parse Luau syntax.
- In game: run in Bee Swarm Simulator through an executor and watch the
  console output, the UI and the feature itself. Report these checks as not
  run when Roblox is not available.
- Executor-only features cannot be tested elsewhere: `WebSocket`,
  `queue_on_teleport`, `getcustomasset`, `setclipboard`, file functions.

## Recommendations

Not applied. Ideas in priority order:

1. Remove the id gates and their side effects: `userIdFlags` in `main.lua`,
   `t25` in `atlas1.2.lua`, the `AncientHUB` `loadstring` branch (60819),
   `Kick` calls, decoy loops and `LPH_CRASH` calls.
2. Decide on telemetry. Either remove `api.gumtune.net`, `ws://88.99.190.15:8080`,
   HWID and inventory uploads, or put them behind a documented off-by-default
   switch.
3. Pin `loader.lua` to a commit or tag and wrap the call in `pcall`.
4. Clear `_G.loading` on every early `return` in `main.lua`.
5. Drop the `os.time()` "outdated" check (atlas1.2.lua 1492) and the
   `LoadTime` window, or make them tolerant.
6. Replace the repeated decoy/anti-tamper blocks with one helper, or delete
   them.
7. Add `selene.toml`, `stylua.toml` and a CI step with `selene` and
   `stylua --check`.
8. Add a mock harness for hand-written parts: `watchMetrics`, `copyJoinLink`,
   `openHome`, Hive Composition formulas, Craft Chain projection, `mergeTable`.
   `docs/code.md` says "Client field names are tested with mock data", but no
   mocks are in the repo.
9. Fill `docs/libraries.md` with the executor functions the scripts need.
   Fix `docs/code.md` claims about `atlas/default.json`.
10. Fix the `mergeTable` empty-table case if cleared tables must survive a
    restart.
11. Fix the inverted dashboard handler (atlas1.2.lua 44313–44317) or delete
    the dead branch.
12. Add a fallback when `UIDragDetector` is missing in `openHome`.
13. Move repeated data (ids, coordinates, icon ids, material list) out of the
    code when a change touches them.

## Assumptions and open questions

- Assumption: the `true` ids in the gates belong to the script author and
  testers. The code does not say so.
- Assumption: `LPH_CRASH` comes from the obfuscator and ends the executor
  process. Its exact behaviour per executor is unknown.
- Open: how the two scripts behave when the executor lacks `writefile` or
  `queue_on_teleport` was not tested here.
- Open: `atlas1-<PlayerName>.json` holds a bare file name. The code checks
  `isfile("atlas1/" .. v201)`, so the content is likely `Preset 1.json`.
- Open: whether the "detected" switches (`Fast Coconut Tween`,
  `Fast Tween To Rares`, main.lua 64602–64618) were tested against game
  detection.
- Open: the source `ddoc.txt` for `docs/game.md` is not in the repo.

Keep this file current when architecture or features change.

