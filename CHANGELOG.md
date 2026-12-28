# Changelog

Record every change here. New entries go under Unreleased.
When releasing, move entries under the version and release date.

## Unreleased

- Remove AI Studio artifacts, unused web images and metadata, retired kick
  tools, ban diagnostics and unrelated beequip investigation notes.
  Ignore local tool caches and web build output.

- Fix RBC Helper resize drift and bounds on screen rotation. Add a left
  resize handle and reuse the Atlas console styling and slider template.

- Add the Ultimate Alt Guide with searchable text, 133 images and 10 tables.

- Remove the Atlas splash. Resize RBC Helper from its lower right corner
  and adjust both alt counts with sliders.

- Use a collapsible console for RBC Helper. Add quest suggestions, field
  icons, contextual reasons and editable alt counts capped at 75.

- Score RBC upgrade modifiers, penalties, costs and active combos. Show
  the leading effect and skip low-value offers. Add a fading Atlas title.

- Add opt-in blue and red RBC recommendations, manual alt counts, choice
  highlights, field suggestions and Gold Cogmower first sightings.
- Include the standalone scoring module, tests and usage notes.

- Archive BSGH Red Hive Guide 1.1 and its RBC section as the primary red reference. Include 140 images and 25 tables. Flag pending source corrections and list the two unreviewed videos separately.

- Archive the blue R25 and RBC blessing guides with searchable text, 37 embedded figures and 13 tables. Index Term’s blue hive video with its audience and duration.

- Archive the BSGH Blue Hive Guide 2.0 with its source, credits, searchable text, 29 tables and 337 embedded images. Link it from the docs index.

- Add opt-in Beesmas gift selection and check the game tracker and toy uses.
- Enable recorded routes independently, weight climb and glide paths and
  increase retry delays after repeated failures.
- Show nectar time as HH:MM and restore the new controls on profile load.

- Enable Crab combat before Coconut Field farming while its boss is alive.
- Add a 720–1435 minute condenser threshold and a temporary nectar priority.
- Fix condenser cooldown clock units and reduce empty checks to ten seconds.

- Made file logs opt-in. Added jumps and retry delays for high stickers.
- Switched route search to a min-heap. Try side steps earlier and reset
  after 15 seconds of stalled movement instead of four failed routes.
- Added a standalone mobile build and its generator. Documented update
  rates, log controls, movement checks and sticker retries in docs/code.md.

- Fixed mobile executor compilation failures at Luau's 200-local-register
  limit. Scoped shortcut records into one shared table and moved Coconut
  Shield setup into its own function frame. Full-file compilation passes
  at optimization levels 0, 1 and 2; route mock checks still pass.

- Added the supplied Wind Shrine route: walk from 1 to 2, then jump/glide
  2 to 3, 3 to 4 and 4 to 5. Added separate Guild and Pine/Sticker Stack
  exits from point 5. Flight needs an equipped Glider and enabled movement
  settings. Routes wait for landings and keep independent fallback cooldowns.
  The planner charges the full recorded path length for shortcut edges.

- Added a second one-way climb from four supplied support positions near the
  35-bee area. Both climbs share landing checks with a 2-stud horizontal
  radius and 2.5-stud height tolerance. Each has its own retry cooldown.

- Added a one-way cactus climb using six supplied support positions. Jump
  Shortcuts enables it. Each step waits for a grounded landing; failed climbs
  stop and disable this edge for 120 seconds so the old route stays available.

- SF4 logs route endpoints, resets the character after four consecutive
  failures at one goal and uses Tunnel Portal after Tunnel Bear.

- SF3 writes diagnostics to Atlas/Logs/debug.txt with one rotating backup.
  Removed console and WebSocket forwarding of debug errors.

- SF2 queues status text for a UI Heartbeat listener so setfield can run without GUI access.

- Enabled navigation debug by default. GUI console access errors now fall back
  to Output so field selection can continue into farming.
- Fixed walk timing, missing route actions, cancellation and stale targets.
  Corrected mob distances, toy fallback, event bee claims, sprinkler tiers,
  shop access checks, conversion coconuts and Progress UI references.
  Added optional movement warnings and a walk verification checklist.
- Added Studio geometry findings and route counts by collision group to docs/code.md.

- Reuse the last route goal, build paths in linear time after search,
  and check cancellation after movement waits. Try one side step after
  a stalled hop. Check optional Glider launches for time gain and clearance.
  Updated route notes and corrected the loader and deployment details.

- Protected GUI error logging with an Output fallback. Scheduler errors now
  include task names and original tracebacks, even when GUI access is denied.

- Added opt-in Sunflower, Bamboo and Rose anomaly farm tasks and matching-rune
  activation under Farming > Farm Settings, based on the supplied place snapshot.
  Documented client contracts and pending in-game movement checks.

- Merged non-duplicate anomaly and rune notes from the supplied wiki/guide
  excerpts into `docs/mechanics/anomalies.md`. Added reward timing,
  Slot-Swapper sources, leaderboard context and explicit source conflicts.

- Anchored feature search results below the input with a six-pixel gap.
- Removed the Home Next Step panel and its Heartbeat update handler.

- Fixed search state and helper scope across UI builder blocks. The Home tab
  constructor no longer reads a search table outside its local scope.

- Added a global feature search bar to the Atlas header. It indexes tabs,
  folders and settings, supports arrow-key navigation, Enter, Escape and clear.
  The search UI initializes after menu construction so its setup cannot stop
  the tabs and settings from being built.

- Multi-site non-duplicate mechanics & meta update (`docs/mechanics/*`, fetched
  2026-12-27 from `bssmeta.org`, `bssoptimizer.github.io`,
  `beeswarmsimulatorwiki.com`, and `bsstools.org`):
  - Added `docs/mechanics/hive-combos.md`: all 204 Hive Combos across 8 groups
    with hex coordinates, Gifted `*` flags, mutation requirements, discovery
    rewards, and effects (from `bssmeta.org/data/hive-combos.json`).
  - Added `docs/mechanics/anomalies.md`: Beesmas 2026 field anomalies
    (Sunflower Beams, Bamboo Shoots, Rose Brambles), permanent/random runes,
    Rune Shards, rank reward tables, and Beesmas quest uses.
  - Added `docs/mechanics/meta-and-optimization.md`: Blue/Red/White hive meta
    builds & switching thresholds, progression order, boosting rules, Blue SSA
    Rater weights & roll ranges, Beesmas Feast scaling formula, Royal Jelly
    odds, Ticket Shop prices & ticket honey-price curve, and rare sticker
    farming rules.
  - Updated `docs/mechanics/fields.md`: added 6 missing fields (23 total) and
    Field Wind mechanics, donation mapping, and x1/x15 values.
  - Updated `docs/mechanics/mobs.md`: added full mob HP, level, location,
    respawn, and Gifted Vicious (-15%) table plus challenge/misc mobs.
  - Updated `docs/mechanics/economy.md`: added exact Hive Slots 26–50 honey
    cost table (3.42T total) and bee zone unlock milestones.
  - Updated `docs/mechanics/beequips.md`: added `Resolve`/`RQValue` generation
    mechanics and 27 meta-rated Beequips by Blue/Red/White hive build tier.
  - Updated `docs/mechanics/INDEX.md`: registered new docs and all 4 sources.

- Fandom wiki mechanics data update (`docs/mechanics/*`, fetched 2026-12-27 from
  `bee-swarm-simulator.fandom.com/api.php`):
  - Added `docs/mechanics/bees-catalog.md`: all 46 playable bees (color,
    energy, speed, attack, gifted hive bonuses), gifted transformation odds,
    and bee passives. Linked from `INDEX.md` and `bee-stats.md`.
  - Updated `docs/mechanics/planters.md`: all 14 planters with costs, reusable
    flags, base growth, pollen caps/bonuses, nectar bonuses, growth-boosted
    fields, core rules (degradation up to 48h, Glitter, clouds, Offline
    Voucher, 95% smoke), and bonus/chain drop tables.
  - Updated `docs/mechanics/bond-levels.md`: complete Level 1–25 Bond and
    honey cost table (base, Moon +10%, Gifted Puppy +20%, both +30%, 50 bees).
  - Updated `docs/mechanics/amulets.md`: all 7 amulet types with sources,
    costs, tiers, max quality caps, Moon capacity formula, and SSA odds.
  - Updated `docs/mechanics/mutations.md`: `randomBias` level scaling formula
    and mutation edge-case rules.
  - Updated `docs/mechanics/beequips.md`: case/storage/inbox limits and all 5
    wax types with upgrade values, odds, and Blender recipes.
  - Updated `docs/mechanics/passives.md`: all 6 Star Amulet passives and 14
    accessory passives with triggers, cooldowns, and effects.
  - Updated `docs/mechanics/equipment.md`: core mid/endgame tool, bag, mask,
    belt, guard, and boot costs and stats.
  - Updated `docs/mechanics/INDEX.md`: added `bees-catalog.md` and Fandom API
    source attribution.

- Task Flow drag-to-pan camera (`atlas1.2.lua`, `src/components/TaskFlowPreview.tsx`):
  - Added click-and-drag panning with left/middle mouse button (threshold `5px`
    so normal card clicks still work without firing on drag release),
    `cursor-grab`/`cursor-grabbing` feedback in the web preview, and automatic
    pan cancellation when closing/switching views or disabling Task Flow.

- Auto Coconut Shield multi-source readiness check & logging (`atlas1.2.lua`):
  - Expanded passive cooldown detection across all `TileDisplay.Show` upvalues
    (`TilesByTag` and `Tiles`), `BuffTile.GetBuffTile`, and visible
    `PlayerGui.ScreenGui` tile/buff/passive containers; added `type(desc) ==
    "string"` guard for Shell Amulet defense parsing and case-insensitive
    `"coconut shield"` key matching.
  - When wearing `Coconut Canister` with readable UI grids, no active
    cooldown tile, and not waiting after a recent hit, the shield is treated
    as ready instead of deadlocking forever on a missed `Add` event.
  - Added non-spammy `t6.log` status messages showing exact decisions
    (`on cooldown`, `Coconut Canister not equipped`, `skipping fatal 1-hit`,
    `stepping into <mob>`, `hit taken, waiting for cooldown`).

- Auto Coconut Shield contact fixes (`atlas1.2.lua`):
  - Fixed `initialShield()` getting permanently locked out after `warned = true`
    or missing dictionary-keyed `TileDisplay` grids; it now polls every `1s`
    while unavailable, reads `CooldownUntil`/`TimerStart + TimerDur`, uses
    `pairs`, and allows `ImageTransparency <= 0.05`.
  - Stopped setting `retryContact` before validating the mob, part, target, and
    distance so one out-of-range mob no longer blocks checking nearby mobs.
  - Raised contact approach radius (`65` studs for `Coconut Crab`,
    `King Beetle`, `Stump Snail` so Coconut Crab's 40-stud dodge no longer
    blocks it; `50` studs for field mobs), increased lunge window to `1.8s`,
    made missing `Target` non-fatal on solo bosses, and checked
    `t3.shieldContact` inside the active field-mob `while` loop. Survivable
    HP guard (`hp > hit * (1 - defense)`) stays unchanged.
  - Prevented `initialShield()` from overriding an active known
    `CooldownUntil`, deferred tile re-check by `1s` after `Use` without
    `CooldownUntil` (so the script simply waits for cooldown to expire after
    activation), and clarified the missing-canister message.

- Task Flow zoom-to-cursor & parent scroll lock (`atlas1.2.lua`,
  `src/components/TaskFlowPreview.tsx`):
  - `setFlowZoom(nextZoom, screenPos)` now anchors zoom to the mouse cursor
    position (or viewport center for `-`/`+` toolbar buttons) instead of the
    top-left corner.
  - While hovering over Task Flow in `Flow` view, `setAncestorScrolling(true)`
    locks `ScrollingEnabled` on `sfScroll` and all ancestor `ScrollingFrame`s
    so wheel zooming no longer scrolls the Atlas menu; original flags are
    restored on `MouseLeave`, folder close, tab/view switch, disable, and
    Heartbeat safety checks.
  - Upgraded `TaskFlowPreview.tsx` to a non-passive `wheel` event listener
    calling `preventDefault()`/`stopPropagation()` with cursor-centered zoom
    applied in `useLayoutEffect`.

- Legit movement & glider fixes (`atlas1.2.lua`):
  - `glideStep()` now triggers `UserInputService.JumpRequest` in midair via
    `firesignal` (with `getconnections` `:Fire()` and held `Humanoid.Jump`
    fallbacks) instead of pulsing `Humanoid.Jump = true` for one frame, which
    missed Bee Swarm's glider deploy listener.
  - Stopped blocking optional gliding when leaving a field (`t1.status == "farm"`
    only instead of also checking `v67(pos)`), expanded flat waypoint lookahead
    from `3` to `5`, raised midair deploy velocity threshold (`<= 4`), and gave
    `handlers.Glider` a `1.4s` window that bypasses stale ground launch cooldowns
    with safe retry limits (without double-toggling an open glider).
  - Sped up `v132` walk navigation: cut pre-walk air wait from `4s` to `0.6s`,
    jump-waypoint wait from `4s` to `0.8s`, `"No path found"` wait from `1s` to
    `0.25s`, removed the `0.1s` `Jump1` pause, widened plain intermediate
    waypoint advance radius (`6` studs) with forward-skipping on flat stretches,
    and added a single ground hop before aborting on tiny curb snags. No
    `Humanoid.WalkSpeed` writes or physics/velocity overrides added.

- Task Flow & Progress cleanup (`atlas1.2.lua`):
  - `owns()` and `ap.snapshot()` now detect **active/growing planters** on
    fields via `debug.getupvalue(CheckForNearbyHarvestablePlanters, 1)`
    (`v.IsMine`, normalized across `v.Type`, `v.PotModel.Name`, and
    `t20.planters` display names) plus `stats.Planters` fallback, so a
    planted planter (`stats.Eggs` count `0`) still counts as owned/completed.
  - Removed `History`, `Progress Diagnostics`, `Overview`, and `Collection`
    from the Progress tab, and removed `Nectar Status` (and its Heartbeat
    loop) from the `Nectars` tab.
  - Added mouse-wheel zoom while hovering over Task Flow (`UserInputService`
    `MouseWheel` + `ScrollingEnabled` toggle while hovered).
  - Unified font size and weight across all Task Flow cards (`13 * z`,
    `GothamBold`). Updated `TaskFlowPreview.tsx` with wheel zoom and uniform
    text size.

- Fixed stale `progress2.view = "Goal"` configs opening the old ring view
  instead of Task Flow (`atlas1.2.lua`): reset legacy `Spider`/`Goal` saved
  views to `Flow` on startup, kept `ap.focusNode()` in `Flow`, and fixed
  `drawEdge()` rotation pivot (`AnchorPoint = (0.5, 0.5)` at midpoint).
  Upgraded `renderFlow()` to match the target Blue board: flush right-aligned
  rows, glowing cyan `Amulets` parent and endgame borders, cubic Bezier
  fanning curves, arrowheads, bold dark text on teal cards, and solid green
  completed markers with light text. Added an interactive live preview tab
  (`src/components/TaskFlowPreview.tsx`) in the web companion.

- Rebuilt Task Flow (`atlas1.2.lua`) after fixing runtime/UI bugs from the
  first pass: removed `UIScale` (`flowScale` was destroyed by
  `sfCanvas:ClearAllChildren()` on every render) and switched to direct
  zoom-scaled coordinates (`50%` default, `25%–150%`), fixed the `sfCanvas`
  forward-reference bug in `setFlowZoom`, replaced cloned `t7.button` /
  `.Activated` toolbar controls with plain `TextButton` + `MouseButton1Click`
  (`-`, `+`, `<`, `>` with no `Focus`), gave each card a single click handler,
  added explicit `fitFlowFolder()` height calculation so `spiderFolder` cannot
  collapse to ~40 px when children have `AbsoluteSize.Y == 0`, made amulet
  matching case-insensitive, added cascading fallback for non-Blue profiles,
  and wrapped `render()` in `pcall` to display errors inside the canvas
  instead of a blank frame (plus recording `loop:` errors in `ap.diag`).
  Static checks only (no Luau runtime in container, no Roblox in-game run).

- Pinned loader.lua to the Task Flow tree release.

- Rebuilt Task Flow as a two-axis profile tree with ordered gear tracks,
  centered connectors and column navigation. Updated the flow guide.

- Updated loader.lua to pin the merged Atlas script and its SHA-256 digest.

- Consolidated Atlas on main. Rejoin reads main. Moved Farm Fireflies to
  Farm Settings and disabled optional gliding during field farming.
  Mob ESP now updates every Heartbeat. Updated the navigation and ESP notes.

- Atlas 1.2 replaces treasure routes with unclaimed token ESP. Auto Toys can
  walk to hidden stickers and click them. Fireflies follow resting targets
  across unlocked fields. Glider input is latched once per flight near the apex.
- Restored Combat > Mob ESP from 5a33db9, including Auto and Cube,
  claw markers, all eligible attacks and the spinner arrow. Updated the Mob ESP guide.
- Progress is opt-in with read-only Task Flow and live task names. Route
  stays in Toys. FPS cap checks executor support and reports readback.
- Home gets collapsible Session gains. Hive gets regular and gifted counts
  beside the comb and Hive Automation. Removed bonus estimates, Credits and
  the invite. Renamed Nectars, Face Settings, Farm Settings and Auto Use
  Materials. Added nectar guides and a Five Nectars checkbox.
- Updated the code, build history, project context and Progress guides.

- Atlas 1.2 combines Glider input with running, adds night Fireflies,
  caps direct treasure jumps at 10 studs and searches for launch points.
  Tunnel Bear now uses the two supplied waypoints without a platform.
- Rejoin reports errors and allows manual travel without a queue. Auto
  retries are bounded. This branch queues its own script until release.
- Automatic Nectar adds three five-nectar presets, 30Zone pot checks,
  timed harvest and relative drag ranking. Storage costs five tickets.
- Auto Coconut Shield checks cooldown and survivable contact. Hive
  estimates include modifiers and optional corrections. Updated code,
  context and legit build notes. Luau checks only, no in-game run.

- `loader.lua` now runs `atlas1.2.lua` (legit build) at commit `871040c` with
  its sha256; the legacy `main.lua` with tween flight is no longer served.
  Bump PIN_COMMIT, PIN_SHA256 and the Rejoin URL together on the next push.
- `t18.queueAtlas` queues `raw.githubusercontent.com/jamesjeremmy333-gif/Atlas-/main/atlas1.2.lua`
  instead of the pre-legit `fa1b38b` snapshot, so Rejoin and auto rejoin load
  the legit script. `loader.lua` moves to `atlas1.2.lua` in the next commit.
- `docs/code.md`, `docs/PROJECT_CONTEXT.md`, `docs/LEGIT_BUILD.md`, `AGENTS.md`:
  entry points serve the legit `atlas1.2.lua`; `main.lua` is legacy.
- Settings > Movement > Use Glider (`t12.vars.glider`): on walks to targets more
  than 60 studs away on the main map, `v132` first calls `v134`. It jumps, jumps
  again in the air to open the in-game Glider and steers straight at the target,
  reopening after each landing. It stops 24 studs before the target, after 12 s
  or after 0.7 s without movement; one more jump closes the Glider and the walk
  path finishes the trip. Precomputed paths skip it. Two failed opens switch the
  option off with a hint. No speed or physics change.
- `docs/code.md`, `docs/LEGIT_BUILD.md`, `docs/UI_LAYOUT.md`,
  `docs/PROJECT_CONTEXT.md`: Glider travel, Movement folder, line facts.
- Map Treasure: 8 farmed points from the 73 object Collectibles dump join the
  group of the nearest farmed point (0 bees four, 5 bees two, 15 bees one,
  30 bees one); the three parts at z near -10000 stay out as hidden placement
  parts; 32.65, 13.40, 405.86 stays not farmed. A drop above the character is
  collected by standing under it and jumping for up to three seconds. The four
  177 height points and 218.618, 35.427, -29.126 use routes: `v133` walk steps,
  straight steer and `Humanoid.Jump` steps up the ledges near Dapper Bear, then
  a walk to the drop (6 s per step, 12 s for the last walk).
- `docs/code.md`, `docs/LEGIT_BUILD.md`, `docs/PROJECT_CONTEXT.md`: Map Treasure
  counts, jump behaviour, routes and the moved line range.
- `tools/kick_probe.lua`: diagnostic probe for the "This account has been
  banned for exploiting." kick (Error Code 267). Records outgoing remote calls
  (`FireServer` / `InvokeServer` with arguments), character position and speed
  samples, developer console lines and the server kick line into
  `atlas1/probe-<userId>-<unix>.jsonl`; flushes every second and on a kick
  line. Stop with `getgenv().kickProbe.stop()`. Not loaded by `loader.lua` or
  `atlas1.2.lua`; run by hand before the script.
- `tools/kick_bypass_attempt.lua`: client-side attempts against the server-side
  "banned for exploiting" kick. Drops client-side `Kick` calls, optionally
  blocks outgoing remotes for `BLOCK_SECONDS` after join, wipes the developer
  console on the `Server Kick Message` line (`LogService:ClearOutput` under
  thread identity 5), and can hop servers (`HOP`) to test whether the ban list
  is checked per join or cached per server start. Log:
  `atlas1/bypass-<userId>.jsonl`. Not loaded by `loader.lua` or `atlas1.2.lua`.
- `tools/kick_probe.lua`, `tools/kick_bypass_attempt.lua`: file writes handle
  executors whose `appendfile` refuses a missing file ("file does not exist").
  The first flush creates the log with `writefile`; later flushes append; a
  failed append rewrites the log from memory. `isfile`/`is_file` checked with
  `pcall`.
- `tools/kick_probe.lua`: logs `hook` when the namecall hook is installed,
  `spawn` on `CharacterAdded`, and `char=yes|no` in the start line, so a
  loading-screen session is told apart from a kick.
- `tools/kick_bypass_attempt.lua`: `CONFIG.BLOCK_ONLY` limits the handshake
  block to named remotes (`["ReplicatedStorage.Events.RuneEvent"] = true`);
  an empty table keeps blocking everything. Start line gains `only=<n>`.
- `tools/kick_bypass_attempt.lua`: logs `spawn` on `CharacterAdded`, so a
  block that works (character spawned, no kick) shows in the log.
- `tools/kick_bypass_attempt.lua`: hop fires 0.3 s after start (`HOP_DELAY`),
  public server list cached in `atlas1/bypass-jobs.txt` and warmed at start;
  console clear repeated 0.3 s after the kick line (`wipe2`).
- `docs/BAN_DIAGNOSTICS.md`: results of experiments 1 and 2 on the banned
  account (kick at 1.654 s with `blocked=0`, no `kick_client`); experiment 3
  (hop) open.
- `tools/kick_bypass_attempt.lua`: `hopAfterKick` — 0.5 s after a kick message
  the script requests a teleport to another server (same `HOP` limit), so `HOP`
  runs as a loop without a manual rejoin.
- `docs/BAN_DIAGNOSTICS.md`: job `9f089bbb` blocked `RuneEvent` and still
  kicked at 1.950 s; job `d6026187` did not kick within 4.478 s; console clear
  is a no-op; script time is injection time (job `365b450c`: kick lines at
  0.029 s and 0.364 s), client lives 38-200 s after a kick.
- `tools/kick_bypass_attempt.lua`: `CONFIG.PLACE_ID = 1537690962` — hop target
  and server-list place, so `atlas1/bypass-jobs.txt` can be warmed from any
  experience before the account joins BSS.
- `docs/mechanics/beequips.md`: "Server-side paths to check" — container moves
  (`Case`/`Storage`/`Inbox`), bee replacement (`ConstructHiveCellFromEgg`),
  Inbox source, data-save race, `setBeequipFile`; from a developer hint that
  beequips are server-sided and a lost item can be "recovered".
- `docs/BAN_DIAGNOSTICS.md`: Error 267 workflow — vanilla RemoteSpy baseline,
  Atlas diff, Dex++ trap and client-script pass, bypass tests on the banned
  account. Linked from `docs/index.md`.
- Task Flow scheme replaces the Spiderfoot graph in Progress -> Task Flow
  (was `Spiderfoot`, `renderSpider` removed, `renderFlow` added in
  `atlas1.2.lua`). Card layout like the reference scheme: Start card ->
  Task dispatcher -> algorithm group cards (Farming: setup, Primary
  algorithms, Secondary, Collection, Collect / defeat) with numbered rows,
  status dots, "+" expand to child algorithms (first 6), and a green toggle
  per algorithm. Toggling stores `t12.progress2.flowDisabled[nodeId]`,
  excludes that node/branch from done/total rollups and marks it
  `Disabled`; `v63` merges `flowDisabled` by keys. `progress2.view`
  defaults to `Flow`; old `Spider` saves map to `Flow`; Goal/Tree/Timeline/
  Compact views stay. Overview branch bars and Goals "Task Flow" button open
  the new panel.
- Nectar time settings: Time To Harvest sliders (manual planters, Automatic
  Nectar, Cycles) now cover 0.25-24 hours in 0.25 h steps (was 1-16 / 1-6
  whole hours). Slider `v3821` reads `Res`/`Decimal` from `Options` at drag
  time so step size can change with the nectar method; per-nectar goal hours
  are kept in 0.25 h steps (`t20.nectarGoals`). Existing presets keep their
  values.
- Legit build (safe mode) in `atlas1.2.lua`; docs/LEGIT_BUILD.md added.
  Removed: all WalkSpeed writes and speed toggles (Enable/Smart Walk Speed,
  Walk/Max Walk Speed, Max Speed Outside Of Field, Combo/Coconut/Shower
  smart speed), Tween Speed, Movement dropdown, `v131` tween flight
  (AlignPosition/AlignOrientation, Physics state, collision loop), BodyGyro
  face mode, Coconut Crab Kill Method = Tween, `t12.detected` and the
  Settings -> Experimental folder (Fast Shower/Coconut/Combo Tween,
  Teleport To Rares, Fast Tween Rares), rare-drop task and `rareMode`,
  Hidden Stickers (`t11.HiddenStickers`, `t10.hiddenstickers`,
  `fireclickdetector`), `Options.Tween`/`Tween = true` requirements,
  `Ask` rolldouble auto-confirm hook, Integrations -> Dashboard UI,
  `webhook.dashboard`/`webhook.key` defaults and gumtune log uploads.
  Rewritten to standard walking: navigation `v133` (walk `v132` only),
  Map Loot, Blender, Coconut Crab walk branch, shower/coconut/combococonut
  movement, Moon Amulet guard; Stick Bug/Demon Mask no longer need Tween.
  `t12.schema = 3`; `v63` ignores removed keys (no preset reset).
  Kept: info/progress/Spiderfoot features, opt-in Discord webhook with a
  clear data note. Remaining dashboard helpers are unreachable dead code.
  Checks: Python bracket/block balance 0 problems (72,683 lines); sweep for
  removed APIs/UI handles clean. No in-game run; no commit/push.
- Security cleanup (audit P0-P3, commit `fa1b38b`). `atlas1.2.lua`:
  removed the `t25` user id table, the `os.time()` kick, the `built` gate
  and the whole block after `u33(t8, true)` (Eviction egg purchase,
  `ConstructHiveCellFromEgg` for every hive cell, sticker and beequip
  discard, amulet auto-accept, 9 item purchases, upload of hive, HWID and
  executor, hidden alerts, HUD and Leave menu, `ClientStatCache` hooks,
  avatar, bee and cell freeze, planter remote collect), the `while true`
  trap in `LocalFlames` and automatic `Humanoid.Health = 0` resets.
  `u79(true)` no longer starts `ws://88.99.190.15:8080`; `v151` has no
  websocket URL; `queueAtlas` loads `atlas1.2.lua` from commit `fa1b38b`.
  `main.lua`: removed `userIdFlags`, the AncientHUB `loadstring`, both
  decoys, `Kick`, `LPH_CRASH`, `identifyexecutor` in embeds, `hivehub.lua`
  and `script.lua` loadstring calls and the `http://88.99.190.15` honey and
  graph relays; `getUrl` serves assets only. `loader.lua` pins `main.lua` to
  commit `fa1b38b` and checks sha256 when `crypt` exists.
- Safety settings: `t12.schema = 2`; `v63` turns `hive.buyeggs`,
  `hive.buyrj` and `hive.neonberry` off for presets without the schema; the
  hive defaults are false. Auto Discard Stickers and Auto Delete Beequips
  need a second click within 4 s.
- Spiderfoot fix: canvas height follows the 340 px folder and width follows
  the frame; ring cards sit on an ellipse with a 12 card limit; edges start
  from the rect returned by `placeCard` and the center id is filtered from
  ring items; Progress Diagnostics shows view, center id and item count.
  Updated docs/SPIDERFOOT_ARCHITECTURE.md.
- Added docs/SECURITY_AUDIT.md: static, read-only audit of the hidden user
  id gate (`t25` / `userIdFlags`), the tail block in `atlas1.2.lua`
  (74145-74682), `main.lua` decoy and remote `loadstring`, network
  endpoints, destructive actions and a remediation plan. Docs only; no code
  changed.
- Atlas 1.2 UI reorganization: 11 tabs instead of 14. `Goals` became
  `Progress` and absorbed `Auto Progress` and `Session Info`; `RBC` is
  `Robo Bear`, `Webhook` is `Integrations`, `Config` is `Settings`,
  `Planters` is `Planters & Nectar`. The `Debug` tab is gone: Anti Lag
  and the FPS cap moved to `Settings -> Performance`, Detected Features
  to `Settings -> Experimental`, Debug toggles to `Settings -> Advanced`,
  Boost Assist to `Farming`. Folders and tabs were renamed for clarity;
  no saved key, handler or preset file changed. New read-only views:
  `Home -> Next Step`, `Progress -> Collection`, `Planters & Nectar ->
  Nectar Status`.
- Fixed Auto Progress settings not surviving a restart: `t12.progress2`
  is now part of the `t12` defaults and `v63` merges `progress2.custom`
  by value. Added `ap.syncControls()` and `ap.applyConfig()` (called from
  `Load Config`).
- Performance and memory: Auto Progress no longer calls `u60` per item
  (`GetCost` is plain Lua with a 30 s cache, recipes read
  `t11.BlenderRecipes`, buff tiles are cached 15 s), rebuilds only while
  a Progress folder is open, and `u60` now clears its `t9.list` entry.
  The second CoreGui hook uses `scripts_hui` instead of clobbering
  `scripts`. Docs: added docs/UI_LAYOUT.md, updated AUTO_PROGRESS_V2,
  PROJECT_CONTEXT and index. Checks: bracket/block balance pass reported
  0 problems; no in-game run.

- Atlas 1.2 adds the Auto Progress tab after Toys: stage tracker, branch
  bars, next gear line, Spiderfoot graph (Spider, Goal, Tree, Timeline,
  Compact), details panel, local history and diagnostics. Settings cover
  profile, view, status filters, search, history limit, custom item order
  and an optional executor FPS cap (off by default). Adds five docs under
  `docs/` for Auto Progress, Spiderfoot, the progression graph, the
  PrivateBSS audit and the integration plan. A `Spiderfoot graph` button
  in both Goals panels opens the selected item in the graph. Checks: a
  Python bracket/block balance pass on atlas1.2.lua reported 0 problems;
  no in-game run was done. Affected files: atlas1.2.lua, docs/*, this
  changelog.

- Expanded docs/material-sources.md and the Goals source list: named mobs,
  planter fields, planter chains, Memory Match and sprout names. Added the
  planter special drop table with cooldowns and a needs-verification list.

- Added docs/mechanics/ with an index and 23 formula notes (bee stats, pollen,
  honey, nectar, planters, bond, probabilities, crafting and more). Each note
  marks facts, wiki data and models.

- Atlas 1.2 Map Treasure groups its points by unlock requirement and skips
  closed ones. The point at -293.51, 50.18, 266.90 now needs 15 bees and
  32.65, 13.40, 405.86 is no longer farmed. Updated the Toys guide.

- Added docs/PROJECT_CONTEXT.md with the repository map, architecture,
  settings, known issues and checks. AGENTS.md asks to read it first.

- Atlas 1.2 adds recipe branches in Equipment Goals and a Hive tab with
  gifted counts, expandable bee rows and shared token source totals.

### Changed

- Choose the Atlas 1.2 interface by game objects. Remove the place ID
  restriction and Hive Hub redirect. Bound the Bee Swarm loading wait.
- Add a portable Home panel for other places and document its limits.
  Share the FPS, ping and join link logic with the full interface.
- List Automatic Nectar separately from Nectar. Use standard Atlas sliders
  for percentage and hour targets. Migrate saved percentage settings.
  Keep the three presets, drag and rank controls, field and planter filters.
- Add Auto Coconut Shield to Combat. Check ownership and equip an owned
  Coconut Canister before fights when the shop is accessible.
- Anchor Coconut Crab Cube ESP to the shell or body and cap the edge at
  14 studs. Keep Auto ESP and claw markers unchanged.
- Update the guide for both nectar methods, shield limits and crab sizing.
- Follow Coconut Crab's animated CrabModel, both jaws on each claw and
  the two DamagePos attachments. Document the body fallback in the ESP guide.

- Restore the Mob ESP box and hitbox logic from ad6f25f. Keep Zombie,
  Slime, larger countdowns and Spinner arrows without timers. Update the guide.

- Move ESP to a collapsible Combat section with per-mob checkmarks.
  Highlight full Stick Bug models, add Spinner direction arrows and show
  attack countdowns. Document timing estimates and filtering limits.

- Add Auto and Cube shapes, transparency and two color pickers to Mob ESP.
  Track crab claws, wild bees, spikes, tornadoes and Fire Ant trails.
  Document marker limits and the Hide Flowers conflict.

- Move Mob Box Filled ESP to Combat. Show monster bounds and separate
  attack markers at 50% opacity. Document the disk filter and its limits.

- Queue Atlas 1.2 for manual and automatic rejoins. Add Mob Attack ESP
  under Combat and document marker limits in the code guide.

- Atlas 1.2 adds a searchable icon picker and Craft Chain mode to Auto
  Blender. Preview batches, time and shortages for recipes and equipment.
  Updated the Blender guide in docs/code.md.

- Atlas 1.2 checks Blender ingredients directly to avoid false
  “Requirements missing” messages. It shows the shortfall for known counts.

- Hive Composition uses 3% of base speed per level above one. Attack
  per hit no longer scales with level.

- Hive Composition splits gifted bees by level and applies attack buffs,
  the attack multiplier and the gifted bonus to base damage.

- Atlas 1.2 highlights matching hive cells with thicker cyan borders,
  reads more attack formats and removes token cooldowns. Goals uses
  dropdown arrows. Only Material Sources shows source tiles.
- Auto Blender gets its own scheduler turn and a closer approach from
  below. The status shows empty queues and the next queued recipe.

- Atlas 1.2 adds 42 item icons and separates recipe arrows from item
  selection in Goals. Material Sources, recipe rows and Items received
  show sources in up to three columns. Full-width dropdowns keep their
  width when a folder changes height.

- Atlas 1.2 keeps Item, Gain and Total headers visible while scrolling
  session rewards. Columns stay within 320 pixels on wide screens.
  Total tracks the current inventory count.

- Atlas 1.2 adds portraits and linked hive highlights to Hive Composition.
  Each type shows level groups, available stats and token counts for that
  type and the whole hive. This replaces the separate token list.

- Atlas 1.2 shows a staggered honeycomb, aligned bee counts and ranked token
  sources. Goals has wrapped hints and item cards for 53 materials. Session
  Info uses alternating row colors.

- Atlas 1.2 Blender runs with Autofarm off. Select recipes from a list and
  drag waiting orders to reorder them. Active crafts stay locked.

- Atlas 1.2 Blender now saves orders per preset, shows progress and time left,
  checks inventory after collection and supports stopping a tracked craft.

- Atlas 1.2 waits for delayed Blender confirmation and platform arrival.
- Map Treasure has its own Toys folder, a pickup pause and two attempts per point.
- Auto Level Up Hive can prioritize lower levels and use partial Treat supplies.

- Removed the homepage README and moved the docs index to docs/index.md.
- Updated the loader and README for jamesjeremmy333-gif/Atlas-. Excluded local place files and environment settings.
- Updated both rare lists with Ticket and Honey token. Excluded Choose-A-Mythic, Plastic and Photon Bee eggs.

- Updated the README, repo rules, and docs index to point to `docs/game.md` as the main game reference.

### Added
- Atlas 1.2 adds expandable equipment recipes, craft time estimates, provisional material hints and Session Info with item icons.
- Atlas 1.2 Goals shows equipment costs, a craft calculator, inventory shortages and the active Blender timer.
- Atlas 1.2 Home shows FPS and ping. Server controls copy a join link and rejoin the current instance.
- Added Map treasure loot for 64 points and an Auto Blender queue to Atlas 1.2 Toys.
- Excluded local map snapshots in local-data/ from Git.
- Archived the original Atlas 1.2 script alongside Atlas 1.0 in reference/.
- Added a separate Fast Tween Rares toggle and saved item list in Atlas 1.2.

- Added the Atlas 1.0 reference and Atlas 1.2 development script.
- Expanded Rare TP selection in 1.2 and fixed routing for selected Treat drops.

- `loader.lua` loadstring entry point for raw `main.lua`.
- Robo Bear Challenge menu logic now uses `ClientStatCache` for quest, bee, and upgrade choices with UI fallback.
- Gold cogmower maximum round setting for Robo Bear Challenge.
- Robo Bear Challenge mask and tool round rules.
- Bee Swarm Simulator game guide in `docs/game.md`.
- Main script entry points in `docs/code.md`.
- Initial README with repository status.
- AGENTS.md with simple repository rules. Lazy = efficient.
- docs/ with guides for game documentation, library use, and important code.
- README links to repository rules, changelog, and documentation.
