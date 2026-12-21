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

### Toys in Atlas 1.2

Map treasure loot enables Auto Toys. It checks visible sparkling drops in
Workspace.Collectibles within three studs of the 64 supplied positions.
When a spawn supplies TreasureID, it checks the player's Treasures list too.
The point numbers only index the route. A visit delays retries for 45 seconds.
The local place snapshot is stored in local-data/3719762683.rbxl outside Git.

In Toys > Blender, select a recipe, enter a positive whole amount and press
Add to Queue. Repeat in craft order. Enable Auto Blender to start Auto Toys.
Remove Last and Clear Waiting keep any active order. The queue lasts one session.
Keep Auto Toys on. An unrelated active craft or missing ingredients block the queue.
The script checks recipe time and server state before collecting a full batch.
It waits for BlenderState to clear before moving on. It spends no tickets on speedups.
After a restart, collect any prior order manually before starting a new queue.
