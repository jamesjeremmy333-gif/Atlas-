# Important code

`main.lua` is the Roblox automation script.

`loader.lua` runs `atlas1.2.lua` (legit build) from the GitHub raw URL, pinned to one commit with a sha256 check.

## Entry points

- `cfg` holds saved settings. It loads from `atlas/default.json` and `atlas/<config>.json`.
- The UI uses `ui.AddTab`, `AddFolder`, `AddSwitch`, and `AddSlider`.
- `autofarmLoop` runs the main farm tasks.
- `threads` and `connections` manage background work.

## Robo Bear Challenge

- RBC menu handling is in `rbcAmuletCheck`.
- Quest, bee, and upgrade choices read `ClientStatCache` first. UI labels are the fallback.
- Quest scoring uses hive preset fields and colors.
- Bee choice prefers Digital Bee, then gifted, beequip, mutation, and level.
- Upgrade selection uses configured upgrade limits, rounds, and lock rules.
- `cfg.rbc.goldcogmax` limits gold cogmower rounds.
- Mask and tool equips respect their minimum round settings. Rounds 10 and 20 use the red mask.

## Checks

No test command exists. Game runtime is needed to test behavior in Roblox.

## Atlas versions

[Atlas 1.0](../reference/Atlas1.0.lua) is a read-only reference.
[Atlas 1.2](../atlas1.2.lua) is the WebSocket development version.
The loader fetches a pinned Atlas 1.2 from the Atlas- URL. It checks the digest when crypt.hash is available. Local edits need a direct run.

Rare TP uses one menu entry per item. Field and Memory Match icons can differ.
The menu also reads EggTypes at startup. Missing icons trigger warnings.
Select individual eggs by name. Ant Pass and Robo Pass are separate.
Selected drops take priority over normal token handling on spawn.
Fast Tween settings are independent.

### Fast Tween Rares

Enable Fast Tween Rares and pick items in Fast Tween Rares List.
Both lists share the catalog. Each saves its own selection.
New drops enter one queue. The closest drop on X/Z wins.
If both modes match one drop, Rare TP wins for that drop.
Tween moves at 800 studs per second to two studs above the drop.
It stops on cancellation, removal, or a change of mode.

### Rare catalog

Ticket and Honey token each match two icon variants from the local place snapshot.
Both rare lists omit Choose-A-Mythic Egg, Plastic Egg and Photon Bee Egg.

### Startup in Atlas 1.2

Atlas uses Bee Swarm objects to choose the interface. Place IDs no longer
control startup. Hive Hub follows the same rule and no longer loads a
separate script. The existing executor requirements still apply.

When BeeTypes and ClientStatCache are present, Atlas waits up to 60 seconds
for the game UI, world objects and events. A missing loading screen is fine.
The full script still needs compatible Bee Swarm modules and data.

Other places open a compact Home panel with uptime, FPS, ping, a server
link and Rejoin. The panel does not run Bee Swarm tasks or queue a script
on teleport. Drag the panel to move it. Close it with ×.

### Route checks

The planner remembers only the last built-in goal node. It checks that
the point still exists and scans starts for live visibility. Custom graphs
skip this cache. A plain intermediate step can try one short side move
after a stalled hop. It checks both clearance and floor support. Changing
the character or cancelling the task ends the waypoint loop.

### Glider travel in Atlas 1.2

Auto Farm skips optional Glider launches on fields. Required route steps remain active.
Settings > Movement > Use Glider keeps normal steering on direct runs and
ordinary waypoints, including precomputed paths. Optional launches need at least 12 studs and an estimated time gain.
Atlas checks the jump and descent with root-sized Blockcasts. It retries
the check after 0.14 s or when the flight state changes. If a query fails,
the old launch rules apply. Deployment needs at least 5 studs left and
vertical speed at or below 4 studs/s. Landing resets
the latch. Route handlers share the latch.
The supplied Glider stats are 70 forward and 24 down in studs per second.

Farming > Farm Settings > Farm Fireflies scans NPCBees at night (19:00 to 05:00).
It pursues resting Fireflies in unlocked fields, skips recently visited targets
for two seconds and uses the normal loot routine between targets.

Tunnel Bear uses (282.08, 102.46, -20.10), walks to (283.76, 86.82, -43.16)
and then takes the existing cave route. After loot or a missing bear, Atlas
walks to Tunnel Portal / Platform / Circle, checks the toy button and uses
the normal game action. It waits up to five seconds for the character to
reach the portal destination. A route out of the tunnel also tries the
portal first and discards any path computed before teleporting.

Route diagnostics include the goal, position and failed waypoint. Active
movement checks reset the character after 15 seconds within four horizontal
studs of an anchor. A grounded height change over five studs, a gap over
two seconds or a new character starts a new timer. Successful routes clear it.
The route search uses a min-heap and skips stale scores. On a stall, walking
tries a side step before jumping.


### Home in Atlas 1.2

Home shows rendered frames per second and GetNetworkPing in milliseconds once per second.
Server > Copy Join Link fills a text box and tries the clipboard. The link targets
the current instance and does not grant private server access. Rejoin requests
that same instance. A manual failure does not trigger the automatic retry.

The full interface queues atlas1.2.lua from main. If the executor has no queue,
manual Rejoin proceeds without autoload. A failed request shows the engine
error. Auto Rejoin retries its own failed teleport at most twice.

Mob ESP updates every Heartbeat while enabled.
Open Combat > Mob ESP and enable Mob Box Filled ESP. Show Mobs saves
individual checkmarks for Stick Bug, Robo Bear and Ant families, Mondo Chick,
Vicious Bee, Commando Chick, Coconut Crab, Zombie and Slime. New presets
start with all types checked. Existing selections stay unchanged.
Uncheck every type to hide everything. Unlisted mobs such as Windy are excluded.

Auto highlights the whole Stick Bug model and its relatives. Other mobs use
named hitboxes, visible parts or model bounds. Cube uses the longest side
for all three axes. Coconut Crab uses one shell or solid body part, with
an edge limit of 14 studs. Leg and claw motion does not resize the cube.
Mob Color and Attack Color reset to orange and red.
Transparency ranges from 0 (solid) to 100 (invisible) and defaults to 50.

For Coconut Crab, ESP looks for CrabModel in Workspace or Toys. Auto
highlights the rig when it has a visible body outside Claws. Otherwise
the regular monster supplies the body. Both modes track Claw1 and Claw2
on each side. The dot follows Part1.DamagePos. It marks an attachment,
not a confirmed damage radius.

A gold arrow follows Spinner movement along the ground. It hides at rest.
Spinners have no timer. Other countdowns use a high-contrast 19 px label.
IN counts down to activation, HIT to a warning disk ending and END to expiry.
Atlas reads server timestamps or durations where available. Otherwise it
learns from complete marker lifetimes during this session. A ~ marks an
estimate. Unknown times stay hidden until a sample is available. Fire Ant
tiles have no timer and require Hide Flowers to be off.

Shared disks and spikes may not identify their owner. Atlas uses disk size
and marker names as hints. Shared Vicious attacks follow either Vicious
checkbox. These client markers do not establish server damage bounds.

### Auto Coconut Shield in Atlas 1.2

Turn on Auto Coconut Shield in Combat. If you do not own the bag, Atlas
shows “Requires Coconut Canister” and turns the switch off. Before a
planned mob or boss fight, Atlas checks the equipped container. If needed,
it visits the Coconut Shop to equip an owned Canister. It leaves it on.
If the crab blocks the shop, Atlas skips the trip and continues combat.
Atlas also checks before a new Robo Bear Challenge. It skips shop trips
during incidental mob avoidance.

Atlas tracks PlayerAbilityEvent Add, Use and Remove with CooldownUntil and
OsTime. While an active CooldownUntil is known, Atlas skips contact and waits
for cooldown to expire. When the shield state is unknown, it checks all
TileDisplay.Show upvalues, BuffTile.GetBuffTile, and PlayerGui tile containers
every 1 s; if grids are readable with Coconut Canister equipped, no active
cooldown tile exists, and no hit just triggered, it treats the shield as ready
and logs each state transition via t6.log. Atlas tries one hit only if current
HP exceeds the supplied contact damage times (1 − defense). Guards add 10%
each, Diamond or Demon Mask adds 35%, and a measured Shell Amulet defense line
adds up to 5%.
Supported contact targets are Ladybug, Rhino Beetle, King Beetle, Coconut
Crab and the head of Stump Snail (within 65 studs for bosses and 50 studs for
field mobs, checked during active mob loops as well). Other hits are never
sought. Damage, cooldown, cancellation or a 1.8 second timeout stops the
approach.

### Automatic Nectar in Atlas 1.2

In Nectars, set Method to Automatic Nectar. Select Allowed Planters,
check Allowed Fields and the harvest settings, then turn on Auto Planters.
The previous percentage-based Nectar config loads as Automatic Nectar.
The separate Nectar method uses hours from 0 to 24, with 16 as the default.
The two methods keep separate targets and share priority order, fields,
planters and harvest settings. Both use the standard Atlas sliders.

Each Automatic Nectar target starts at 80% of the 24-hour cap (19 h 12 min). The sliders set
nectar targets, separate from planter growth. Set a target to 0% to skip it.
Drag a row by its handle or edit its rank from 1 to 5. Rank 1 goes first.
Drag distance is relative to the handle position at drag start. A click keeps
the rank. Manual rank or percentage changes leave the preset.

In Automatic Nectar pick a color, then check Five Nectars to start Auto Planters with Pesticide,
Tacky, Blue Clay and Red Clay. It requires 30 bees and all four planters.
The timed harvest is 1.5 hours. Blue stores Invigorating. Red and White
store Comforting. Build aims for 22 hours. Storing costs **5 Tickets**.
Atlas walks to the 30Zone Nectar Pot, checks its contents and waits for
GetTagPotData to confirm the deposit. It never replaces another type.
If a paid request times out, verify the pot before restarting the preset.
A matching deposit of at least 20 hours resumes the four-nectar stage.

The order for building the other four is Comforting, Motivating, Satisfying,
Refreshing for Blue. Red builds Invigorating, Refreshing, Motivating,
Satisfying. White builds Satisfying, Invigorating, Refreshing, Motivating.
When all four reach 20 hours, Atlas claims the stored type and checks the
buff and pot. It then maintains all five at 90% in the order below.
Auto Condenser pauses during this preset. Stop exits the preset and keeps
the current targets. The separate hours method only changes priority.

| Preset | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Blue | Comforting | Satisfying | Motivating | Refreshing | Invigorating |
| Red | Invigorating | Refreshing | Motivating | Satisfying | Comforting |
| White | Satisfying | Motivating | Invigorating | Refreshing | Comforting |

New configs start on Blue. Older Custom settings convert enabled hour
minimums to percentages and keep disabled nectars at zero.

After quest placements, Atlas checks each free slot in priority order.
It skips goals already met, nectars already growing and unavailable fields
or planters. For each goal it ranks eligible pairs by nectar multiplier
times field growth multiplier. It checks placement before choosing again.
If no goal needs a planter, free slots stay open. Existing planters still
follow their harvest settings. Nectar drains over time, so the targets are
thresholds for new placements and do not guarantee a constant buff.

### Toys in Atlas 1.2

Toys > Map Treasure ESP labels visible collectibles every half second.
It skips known claimed IDs. For drops loaded before Atlas, it infers availability
from a sparkling token with a front decal near a known position. The point
index is not a server ID. No movement or Auto Toys task is needed.

Auto Collect Hidden Stickers enables Auto Toys. It walks to the nearest
HiddenStickers part with a ClickDetector and clicks within range. Retries
wait 30 to 480 seconds per persistent target. Atlas tries up to two jumps
near a raised sticker and checks click range during the jump. Missing fireclickdetector disables this option.

In Toys > Blender, choose Single for one batch or Craft Chain for a recipe
and its ingredients. Search by name or category and pick an icon. Enter
Amount and review the steps before pressing Add to Queue.

Craft Chain accounts for stock and expected results of queued orders.
It groups shared ingredients and puts them before the recipes that use them.
For equipment, it only prepares missing parts. It never buys the target.
The time estimate covers new batches only. Missing raw materials are shown
in the preview. You can still queue the steps, but crafting waits for supplies.

Select a row in the lower list to remove it with Remove Selected.
Drag a waiting row up or down to reorder it. Hold near an edge to scroll.
The current preset stores the order. Active crafts stay pinned. Remove Selected
can discard a stale first entry only after a refresh confirms an idle Blender.

Auto Blender checks recipe ingredients for the whole batch before travel
and again on arrival. It reads numeric Eggs counts like Craft Calculator
and uses ItemPackages.PlayerHas for other packages. The game confirms
whether it accepts the order.

Auto Blender enables Auto Toys. An empty queue waits for Add to Queue.
During Autofarm, Blender gets its own scheduler turn before the general
Toys task. A queued order can interrupt normal gathering. Protected
passives still take priority. Travel targets four studs above the platform.
With Autofarm off, the same scheduler runs Blender alone. Stop Everything pauses both modes. Checks run at most once
every four seconds. The timer includes offline progress. Collection requires
an idle Blender and an inventory increase by the batch size.

In Toys > Hive, Auto Level Up Hive uses Treats up to Target Level.
Lowest Level First sorts by level before the usual bee priorities.
A partial supply can be used when auto-buy is off or the full purchase is too expensive.
Treat estimates use level thresholds and ignore progress within a level.

### Goals in Atlas 1.2

Select the item header in Equipment Goals or Craft Calculator to open the
catalog. Both panels remember the selection in the current preset. The
calculator accepts whole amounts from 1 to 2147483647. Equipment prices
come from ItemPackages.GetCost and recipes from BlenderRecipes. Amount
multiplies one current price, without predicting future price changes.

Required compares the direct cost with inventory. Base Materials Required
uses existing intermediate items once, then expands the shortfall and sums
shared ingredients. The two sections are alternative views, not additive.
Each heading counts fully stocked ingredient types. This is a materials
estimate only. It does not check shop access or place orders.

The timer follows the active Blender batch, including offline progress.
Atlas caches the 42 supplied icons from `assets/goals-v1.png` in
`atlas1/goals-v1.png` when the client supports custom assets. The sheet
has seven columns of 64-pixel tiles. Keep the key order in sync with
the sheet and change its version when replacing the file. Items without
a tile and clients without the sheet use game icons, a shop preview or
an initial.

Use the right-hand arrow in Equipment Goals or Craft Calculator to
expand or collapse an ingredient recipe. Branch totals
include nested Blender time for missing quantities only, without travel or
resource collection. A stocked branch shows a one-unit example, excluded
from totals. Shared stock is assigned in recipe order. The live timer
above the tree is separate.

Use Material Sources to browse the [source list](material-sources.md).
The grid uses one to three columns and grows to show every entry.
Recipe rows only expand through their arrow.

### Home > Session gains

Expand the folder for item icons, names and positive gains.

Items received starts at the first valid inventory snapshot and resets
on script reload. It samples the local cache once per second, even while
the tab is hidden. It uses numeric increases in Totals.EggsReceived when
available, otherwise positive inventory deltas. An item spent between
two snapshots may be missed without a cumulative counter.

### Atlas 1.2 Hive and Goals

Equipment Goals connects nested ingredients with lines. Hive reads Honeycomb
every two seconds while visible. The board keeps all 50 slots in five
staggered columns. Only changed slots redraw. Select a face to open its bee type.
Hive Composition lists types by count. Grey counts are regular bees and
gold counts are gifted bees. Select a type to outline matching cells in
bright cyan and dim other faces. Select it again to close. Gold inner edges still mark gifted cells.

The list sits left of the comb. Hive Automation uses the right column.
The viewer no longer estimates stats or asks for missing bonuses.

### Route geometry snapshot (6699.rbxm)

The Studio export contains 21,389 parts, including 3,983 with CanCollide
enabled. Testing straight segments from the base graph at cac781c against
their oriented boxes gives 6,401 candidate edges out of 22,153 directed
edges. Count each ordered pair once even if several boxes overlap it.

The saved Workspace CollisionGroups masks in Place_1537690962.rbxlx
exclude BoostBallBarrier for both Players and Default. This group alone
accounts for 1,995 candidates. Filtering all hits by the saved masks gives:

| Moving group | Mask | Candidate edges |
| --- | ---: | ---: |
| Players | -8095 | 4,404 |
| Default | -661 | 4,406 |

For Players, only Default, GlobalBarriers and PlayerBarriers contribute.
Check the live root group and collision rules before changing a route.
Boxes include slopes and floors. Special moves can follow curved paths.
Confirm stalls in play before removing any edge.

### Walk-only checks

Navigation diagnostics use the optional file log. It logs a missing route, an unknown
action, stalled movement or a missed arrival radius. If the GUI rejects status updates, Atlas retries after five seconds and records the failure locally.

- Reset links use ordinary walking with no optional launch. Unknown labels
  stop the route. Mob and toy plans use the graph if a distance is missing.
- Timed field tasks estimate seconds as horizontal distance / WalkSpeed.
  Check Showers and both coconut modes at different speeds. Try conversion
  with Farm Coconuts off. Check that a removed cloud or fuzz bomb releases
  the walk. A cloud boost wait is limited to six seconds after first entry.
- Check cancellation during shop travel and just before purchase. Test
  Badge Guild, Ace Room and each sprinkler tier with locked and unlocked stats.
  The event bee claim confirmation wait is limited to five seconds.
- In Studio or a live test, check the Gummy Bear shop, King Beetle, cannons,
  portal exits, Blender, Memory Match, Map Loot, mob routes and field changes.
  Verify the Progress tab opens and nectar values update. Confirm normal
  farming resumes after a rune, anomaly, death or interrupted task.

Registration checks cover task order. They cannot establish that live game
objects, movement, server responses and other players behave as expected.

File logging defaults to off. Set `_G.AtlasFileLog = true` to enable it or
`_G.AtlasFileLog = false` to stop new entries. A pending batch may still flush.
When enabled, SF4 writes startup, changed statuses, navigation diagnostics and task errors
to `Atlas/Logs/debug.txt` in the executor workspace. The log is local.
It batches writes for about one second and keeps one previous file at
`Atlas/Logs/debug.previous.txt` when a batch would exceed 512 KiB.
File access requires the executor folder and file APIs. Check
`_G.AtlasLogWriteFailed` for write failures. Pending logs are bounded and
can be lost on shutdown or prolonged failure. URLs are masked. Tasks queue status text for the UI Heartbeat listener. The queue holds up to 30 updates and merges consecutive quiet statuses.

### Cactus climb shortcut

`handlers.CactusClimb` adds one directed edge from node 625 to node 3189.
`handlers.ZoneClimb` adds a second edge from node 2066 to node 2173, using
the four supplied support positions near the 35-bee area. Both handlers use
`shortcuts.follow`; their retry timers are independent.
It uses the six user-supplied root positions on the cactus supports in order,
then joins the upper graph node. Original edges stay unchanged.
`Use Recorded Parkour` must be on. Actual jump height must be at least 18 studs for the cactus and 22.5 studs
for the second climb (its largest rise is 20.536 studs).
Custom route graphs do not get this edge. No reverse shortcut is added.

Each step uses ordinary jump and movement input. It accepts a horizontal radius of 2 studs and a vertical error of 2.5 studs.
This is an arrival tolerance; targets are not randomly shifted off narrow
supports. It also checks ground contact, vertical speed and a 0.12 second settled
period. Each step has a four-second limit. It never calls the glider helper
or skips supports. Cancellation, death and character replacement stop it.
A missed support, timeout or open glider stops movement and blocks this edge
for 15, 30, 60 or 120 seconds on successive failures. The next route search can use the original graph.

Pending game checks: approach from Cactus Field; all six cactus landings, all four zone landings and each
upper graph connector; low jump height; cancellation; a missed jump and the
old-route retry. The supplied points and graph connectors need live validation.

Validation: both extracted handlers ran against a Lua mock for ordered landings,
upper connectors, accepted offsets, rejected wrong height and airborne arrival,
independent timeout cooldowns, cancellation, death and stopping movement.
The extracted graph gate passed jump-height, setting, cooldown and custom-graph checks.
`git diff --check` passed. These checks do not simulate Roblox physics.

### Wind Shrine route and exits

`shortcuts.follow` also runs recorded walk/glide routes. The supplied sequence
starts at Wind Shrine Circle. The latest user correction requires flights
from points 2, 3 and 4, each after a jump:

| Segment | Action |
| --- | --- |
| 1 to 2 | Walk to the end of the Wind Shrine platform |
| 2 to 3 | Jump, open Glider, reach the next platform |
| 3 to 4 | Jump and Glider (latest user correction) |
| 4 to 5 | Jump and Glider to the shared exit platform |

All five recorded positions stay in `shrineShortcut.points`. Graph edge
3606 to 3379 uses `ShrineGlide`. Point 5 is near the existing Mythic Meteor
Shower area; existing graph links handle the final device approach. No
new device activation or invented device position is added.

Two directed exits start at node 3379 and first use the supplied point 5:

- `GuildDescent`: via (-369.398, 65.208, -73.221), joins node 411 for
  Badge Guild approaches. Existing shop and gate requirements still apply.
- `PineApproach`: via (-429.890, 113.540, -70.887), joins node 3315 for
  Sticker Stack, Pine Tree and Honey Bee routes. It does not claim a quest,
  start farming or activate Sticker Stack on its own.

The two exit segments use walking/descent. No extra flight is inferred for
those directions. Their surface continuity needs an in-game check.
Original graph edges remain. These additions have no reverse edges.
The solver weights full recorded paths including connectors at 80% for climbs and 90% for other recorded routes. Use Recorded Parkour defaults on independently of legacy jumps.
It may pick an existing route when that route is shorter.

Recorded routes need `Use Recorded Parkour`. `ShrineGlide` also needs `Use Glider`,
an equipped `Glider` (not a Parachute) and calculated jump height of at least
23 studs. This vertical threshold does not prove flight range. Equipment is
checked through ClientStatCache; unreadable data excludes the flight edge.

Each flight uses the existing required `glideStep` input helper. It must
observe the Glider and then a settled landing before advancing. Failed
opening after 2.5 seconds, an early landing, a step timeout or a disabled
Glider setting stops the route. The failed route is excluded for 120 seconds;
other exits remain independent. Walking and flight steps use distance-based
limits capped at 30 seconds. The earlier climb steps keep their four-second
limit. All arrivals keep the 2-stud horizontal and 2.5-stud vertical tolerance.
Cancellation, death and character replacement stop movement without adding
a failure cooldown. No speed or position override is used.

Validation: extracted Lua handler mocks cover the three flights in order,
both exits, tolerated offsets, failed deployment, early landing, cancellation,
death, disabling the Glider and independent cooldowns. Graph-gate mocks cover
equipment, settings, unreadable cache and full route costs. A static graph
search found the new Wind Shrine and Guild edges on shortest paths to their
exits; existing Pine links can be shorter. No existing edges were overwritten.
`git diff --check` passed. These are logic checks, not Roblox flight tests.
Live checks must cover each launch and landing, especially the rising 3 to 4
flight, both exit surfaces, device approaches and fallback routing.

### Luau register limit on mobile

Unoptimized compilation (`-O0`) of commit 4cd4128 failed while allocating
`escapeDirection`, with "Out of local registers ... exceeded limit 200".
The same file compiled at `-O1` and `-O2`, so optimized checks alone missed it.
The older 94bb644 file also failed at `-O0` in Coconut Shield setup.

Shortcut records and the label map now live in one outer `shortcuts` table.
Their construction locals end inside a short `do` scope. The shared route
handler is stored as `shortcuts.follow`, without another long-lived local.
Coconut Shield setup runs in an immediately called function, giving its
private locals a separate register frame. It still initializes synchronously,
registers the same event listener and exposes the same `t3` callbacks.
No global variables or movement behavior were added by this fix.

Validation: compile the entire file with the Luau CLI, including `-O0`:

```sh
luau-compile --null -O0 atlas1.2.lua
luau-compile --null -O1 atlas1.2.lua
luau-compile --null -O2 atlas1.2.lua
```

All three checks passed after this fix. Extracted route handler and graph-gate
mocks also passed. Compilation does not test mobile executor APIs or game
movement; those still need a run on the user's device. `loader.lua` is unchanged.

### Mobile build

Run `python3 tools/build_mobile.py` after editing the main script.
The standalone `atlas1.2.mobile.lua` limits attack overlays to 10 Hz.
Treasure overlays and progress update once per second. Progress rebuilds
at most once every five seconds. Rejoin needs the mobile file on main.

### Condenser target and Coconut farming

Minimum Nectar displays HH:MM and stores minutes from 720 (12 hours) to 1435 (23h55), in five
minute steps. The server still decides whether condensing is allowed.
Prioritize Target Nectar moves the chosen type first for nectar planter
selection and raises its target near the cap without changing the saved order.
This requires nectar planter mode and available planters.
Coconut Field selection enables Crab combat while its cooldown reports alive.
Field farming waits for the boss to be defeated. The combat toggle stays on.

### Beesmas Gift Boxes

Auto Open Beesmas Presents uses an explicit list of allowed boxes. The 13
Workspace.Toys models in Place_1537690962 use Eggs.Xmas2026Tracker,
DecoCount and Totals.ToyUses. Check these before travel and at the platform.
Scan every ten seconds and retry each attempted box after one minute.
The game button must also allow opening. No local quest count is used.

### RBC Helper

Open Robo Bear → RBC Helper. Choose blue or red and enter total Tadpole
and Fuzzy counts across supporting accounts (0–75 each). Enable Show
Recommendations. Auto RBC has its own preset and can stay off.

Drag the title bar or use its arrow to collapse the panel. Drag either bottom corner to resize both axes. The opposite top corner
stays fixed. The window fits the screen on rotation and restores the requested
size when space returns. Collapse preserves size. The panel shares the Atlas
console background, header and standard slider template.
Drag the two sliders to adjust alt counts from 0 to 75. The panel updates twice per second. Green
outlines identify the suggested quest, bee or affordable upgrade. Quest
ranking weighs color, unlocked zones, task count, conversion and cog rewards.
It does not estimate task duration. During collection the panel shows a
field icon, boost and distance. Gold LVL shows a dash without level data. The field line ranks unlocked fields by quest
zone, quest color, preset, field boosts, Homepage, preference and distance.
It does not check for live bosses or completed quest subtasks. Gold first
seen records the first field identified for the tracked model. Enabling
late can miss the actual spawn. Only one gold model is tracked at a time.

Advisor.best(kind, options, state) returns the winning option and heuristic
score. Ties keep the first option. No eligible option returns nil and
negative infinity. Early rounds 1–5 favor economy. Mid rounds 6–15 taper
that bonus. Late rounds 16–25 favor combat. Upgrade scoring uses BuffMods, estimated marginal stack changes,
backpack fill, active combos, color, bee tags and remaining cog income.
The helper skips nonpositive scores. It shows the strongest weighted effect
and the offered cost. Missing definitions use a fallback estimate.
Stack interpolation is linear and field bonuses use one zone at a time.
These heuristics target round 25. They do not model every special ability. Scores are estimates, not measured win rates.

The standalone module is embedded in atlas1.2.lua for single-file use.
Keep its body in sync, run luau tests/rbc_advisor.luau and regenerate mobile.
