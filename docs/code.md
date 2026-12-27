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
The existing loader still runs main.lua.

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

### Glider travel in Atlas 1.2

Settings > Movement > Use Glider keeps normal steering on direct runs and
ordinary waypoints, including precomputed paths. At WalkSpeed up to 70,
Atlas jumps, then jumps again in the air. It looks ahead up to three ordinary
waypoints. Standard launches need 12 studs of horizontal space. Map loot
approaches use 5. Special jump and cannon steps retain their handlers.
The supplied Glider stats are 70 forward and 24 down in studs per second.

Farming > Farm Loop > Farm Fireflies scans NPCBees at night (19:00 to 05:00).
It pursues resting Fireflies in unlocked fields, skips recently visited targets
for two seconds and uses the normal loot routine between targets.

Tunnel Bear uses (282.08, 102.46, -20.10), walks to (283.76, 86.82, -43.16)
and then takes the existing cave route. It creates no collision platform.

### Home in Atlas 1.2

Home shows rendered frames per second and GetNetworkPing in milliseconds once per second.
Server > Copy Join Link fills a text box and tries the clipboard. The link targets
the current instance and does not grant private server access. Rejoin requests
that same instance. A manual failure does not trigger the automatic retry.

The full interface queues atlas1.2.lua from atlas-1.2/movement-nectar-combat
for this branch. Change that URL when releasing. If the executor has no queue,
manual Rejoin proceeds without autoload. A failed request shows the engine
error. Auto Rejoin retries its own failed teleport at most twice.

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
OsTime. For late starts, it checks the existing passive tile. Unknown state
keeps ordinary combat movement. The event tag and the initial tile lookup
need a live check. Atlas tries one hit only if current HP exceeds the supplied
contact damage times (1 − defense). Guards add 10% each, Diamond or Demon
Mask adds 35%, and a measured Shell Amulet defense line adds up to 5%.
Supported contact targets are Ladybug, Rhino Beetle, King Beetle, Coconut
Crab and the head of Stump Snail. Other hits are never sought. Damage,
cooldown, cancellation or a 1.2 second timeout stops the approach.

### Automatic Nectar in Atlas 1.2

In Planters, set Method to Automatic Nectar. Select Allowed Planters,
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

In Automatic Nectar a color button starts Auto Planters with Pesticide,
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

Toys > Map Treasure > Map treasure loot enables Auto Toys. It checks visible sparkling drops in
Workspace.Collectibles within three studs of the 69 farmed positions.
The 61 older points come from docs/map-treasure.txt and keep their requirement groups.
The 73 object Collectibles folder dump adds 8 farmed points: 0 bees four
(48.96, 52.594, 400.147; 48.205, 13.869, 374.217; 68.417, 63.185, 419.99;
18.129, 13.869, 390.077), 5 bees two (189.206, 20.775, 56.373; 154, 22.172, -62),
15 bees one (-374.259, 115.58, 51.633) and 30 bees one (54.619, 136.501, -298.937).
Each newer point uses the group of the nearest farmed point, so check it in game
before moving it. Three parts at z near -10000 are hidden placement parts and stay
out of the list. The point at 32.65, 13.40, 405.86 is still not farmed.
The point at -293.51, 50.18, 266.90 needs 15 bees.
A group opens only when its thresholds pass. Bee counts use a minimum, not equality.
Missing or unknown progress keeps the group closed.
Groups: 0 bees (19 points), 5 (7), 10 (10), 15 (10), 20 (1), 25 (2), 30 (6), 35 (3),
35 bees and a dead Coconut Crab (6), 1 Ace badge (1), 15 badges (1),
Goo Hotshot with Gummy Bear's Lair access (3).
Bee count comes from StatTools.CountBees. Badge data comes from ClientStatCache Badges.
Ace means at least one set at Ace tier or higher. The badge total sums set tiers.
Coconut Crab death uses MonsterTimes.CoconutCrab and the spawner cooldown.
Lair access repeats the Gummy Bear shop gate: 15 bees and Goo Hotshot.
Two points in the crab group also need Discover Bees Blue 4 and Red 4.
They use StatReqs. A failed or unknown check closes the point.
When a spawn supplies TreasureID, it checks the player's Treasures list too.
Collected points stay skipped for the session. Other failed points retry after 45 seconds.
Progress is read again on each three-second scan.
The point numbers only index the route. Each point gets up to two attempts.
After arrival the player stands for up to three seconds. Direct jumps to drops require a rise
above 1 and at most 10 studs. For higher drops, Atlas tries a known climb
or up to three reachable launch points per attempt. It checks line of sight
and horizontal range against the Glider descent. Scripted ledge jumps are separate.
Five high drops use a route: 518.913, 177.168, -291.62; 535.632, 183.035, -351.066;
499.401, 177.168, -420.626; 600.636, 177.167, -436.898 and 218.618, 35.427, -29.126.
Walk steps use v133. Jump steps steer straight and jump toward the next ledge, then
the character walks to the drop. A step has six seconds and the last walk twelve.
A missed step ends the attempt and the 45 second retry takes over.
The local place snapshot is stored in local-data/3719762683.rbxl outside Git.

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

### Session Info

Only items gained during this session appear. Gain shows the amount received.
Total shows current inventory and can drop to zero after spending.
The header and rows share a 320-pixel width limit and shrink together.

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

The card separates regular and gifted bees at each level. A star marks gifted
rows. The supplied formulas use level-one base values. Attack per hit is
(base + buffs) times the attack multiplier, times 1.5 for gifted bees.
Level affects hit chance but adds no damage per hit. FinalAttack and
live-only values are displayed without applying bonuses again.

Normal speed is base speed times (1 + 0.03 × (level − 1)), then times
(1 + Gifted Ninja bonus + Playtime Badge bonus). Bonuses are fractions.
The estimates also read applicable amulet, mutation and beequip descriptions.
Values marked ~ may lack bonuses. Hive > Missing hive bonuses adds optional
speed percentage points and flat attack to estimates only. Leave both zero
unless several comparable cells confirm a shared difference.
Live speed takes priority. A tilde marks estimates using zero for missing
bonuses or one for a missing multiplier. A dash means unknown. Client
field names are tested with mock data.

Token rows show counts for the selected type and the full hive.
Stars mark gifted-only abilities.

Token totals count eligible bees, once per token per bee. They do not measure
drops. The viewer reads ability definitions and falls back to a built-in list
that may lag game updates.
