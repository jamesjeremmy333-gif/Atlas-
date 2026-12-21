# Important code

`main.lua` is the Roblox automation script.

`loader.lua` runs `main.lua` from the GitHub raw URL.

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

### Home in Atlas 1.2

Home shows rendered frames per second and GetNetworkPing in milliseconds once per second.
Server > Copy Join Link fills a text box and tries the clipboard. The link targets
the current instance and does not grant private server access. Rejoin requests
that same instance. A manual failure does not trigger the automatic retry.

### Toys in Atlas 1.2

Toys > Map Treasure > Map treasure loot enables Auto Toys. It checks visible sparkling drops in
Workspace.Collectibles within three studs of the 64 supplied positions.
When a spawn supplies TreasureID, it checks the player's Treasures list too.
The point numbers only index the route. Each point gets up to two attempts.
After arrival the player stops for up to two seconds or until the drop disappears.
The route skips the visited point for 45 seconds.
The local place snapshot is stored in local-data/3719762683.rbxl outside Git.

In Toys > Blender, select a recipe, enter a positive whole amount and press
Add to Queue. Repeat in craft order. Enable Auto Blender to start Auto Toys.
Remove Last and Clear Waiting keep any active order. The queue lasts one session.
Keep Auto Toys on. An unrelated active craft or missing ingredients block the queue.
The script checks recipe time and server state before collecting a full batch.
It waits for BlenderState to clear before moving on. It spends no tickets on speedups.
After a restart, collect any prior order manually before starting a new queue.

After placing an order, the queue waits up to 30 seconds for confirmation.
If it stays unconfirmed, check the Blender before clearing waiting jobs.

In Toys > Hive, Auto Level Up Hive uses Treats up to Target Level.
Lowest Level First sorts by level before the usual bee priorities.
A partial supply can be used when auto-buy is off or the full purchase is too expensive.
Treat estimates use level thresholds and ignore progress within a level.
