# Security audit (static, read-only)

Date: 2026-12-25. Commit: `c7fdc32`. Scope: `atlas1.2.lua`, `main.lua`,
`loader.lua`, `reference/*`, `docs/*`, git history.

No code was changed or run. Checks: source reading, git history, a Python
mock of the user id gate and the Spiderfoot ring geometry. No Luau parser,
`luac`, `selene` or Roblox runtime is available here.

## 1. Hidden gate and tail block (atlas1.2.lua)

- `1442-1514`: `t25` table, 71 hardcoded Roblox user ids, 40 `true`,
  31 `false`.
- `1516-1639`: `os.time()` sanity check. On failure: `Kick("This version of
  the script is outdated")`, a decoy loop (`v208`) and `LPH_CRASH()`.
- `1641-1783`: `t25` gate. `t25[UserId] == true` or
  `t25[LocalPlayer.UserId] == true` sets `built = 1` (1659). A `false` id
  gets `Kick("You are blacklisted...")`, decoy (`v246`) and `LPH_CRASH()`
  (1661-1783).
- `73498-74133`: `if built ~= 1 then ... u33(t8, true); return; end`.
  Normal users (`built == nil`) return at 74132 and never reach the tail.
- `74135-74682`: runs only when `built == 1`:
  - `74141-74143`: waits up to 4 s for the websocket `u37`.
  - `74148-74158`: loop hides `LeaveGamePage` in the Roblox menu.
  - `74159-74176`: hooks `ClientStatCache.Get/Update` to a frozen snapshot
    `v5143`; `Set` and `FullReset` become no-ops.
  - `74177-74179`: `ScreenGui.Alerts.Visible = false`.
  - `74180-74195`: `MeterHUD` hidden and moved; `RewardsPopUp` moved to
    `DebugView`.
  - `74196-74201`: `Events.PlayerAbilityEvent.OnClientEvent` replaced with
    an empty function.
  - `74202-74288`: clones and freezes avatar items and every descendant of
    `Value2.Cells`; new cells are destroyed, removed cells restored.
  - `74289-74363`: `Freeze Bees`, custom bee animation on clones.
  - `74365-74369`: `PlanterModelCollect:FireServer` for every ready planter
    taken from `debug.getupvalue(CheckForNearbyHarvestablePlanters, 1)`.
  - `74371-74381`: spends all honey on `Eviction` eggs:
    `Amount = floor(Honey / 50000)`, then
    `t11.EggTypes.Eviction.Hidden = false`.
  - `74383-74394`: hook on `ServerOfferReward.OnClientEvent` answers with
    `Events.ClientAcceptAmulet:FireServer(...)`.
  - `74396-74412`: `ToyEvent:FireServer("Bronze Star Amulet Generator")`
    (Honey >= 25e6) and `"Moon Amulet Generator"` (MoonCharm >= 100).
  - `74414-74454`: `ItemPackageEvent:InvokeServer("Purchase"/"Equip", ...)`
    for 9 items.
  - `74456-74465`: `Events.StickerDiscard:FireServer(id)` for every sticker
    in `Book` and `Inbox`.
  - `74466-74480`: `Events.BeequipEvent:FireServer("Discard", ...)` for
    every beequip in `Case`, `Storage`, `Inbox`.
  - `74482-74639`: builds `{type = "eviction", data = {hive, beequips,
    stickers, total_honey, place_id, job_id, account_name, account_age,
    avatar_headshot, avatar, hwid, executor}}`. `HttpGet` to
    `thumbnails.roblox.com` at 74626-74627. `hwid` from `gethwid()` or
    `RbxAnalyticsService:GetClientId()`; `executor` from
    `identifyexecutor()`.
  - `74641-74646`, `74674-74680`: `u37:Send(...)` for `eviction` and
    `eviction_end`.
  - `74648-74671`: for every cell in `v5143.Honeycomb`:
    `u37:Send({type = "eviction_cell", x, y})` (guarded by `if u37`) and
    `Events.ConstructHiveCellFromEgg:InvokeServer(x, y, "Eviction", 1, false)`
    with `wait(0.3)`. The remote call is **not** guarded by `u37`.

`built` is a plain global: there is no `local built`; the only assignment is
1659. Any other code in the same executor environment can set `built = 1`
and open the tail path. Assumption: depends on whether the executor shares
plain globals between scripts.

Assumption: the server side of `ConstructHiveCellFromEgg(..., "Eviction")`
replaces or removes bees in every cell. `main.lua` uses the same remote for
egg hatching (43049, 43403, 55998, ...), so the payload shape matches an egg
use. Exact server result was not tested.

## 2. main.lua and loader.lua

- `main.lua 31-102`: `userIdFlags`, 70 ids, 39 `true`, 31 `false`.
- `main.lua 60816-60991`: `true` id runs
  `loadstring(game:HttpGet(".../Developer-Ural/AncientHUB/.../main.script"))()`
  (third-party code), waits 60 s, runs `decoyMain()`, `LPH_CRASH()`.
- `main.lua 64667`: `Kick("You are blacklisted...")`; `64837`:
  `LPH_CRASH()` with decoy.
- `main.lua 119`: `loadstring(game:HttpGet(getUrl("hivehub.lua")))()` for
  place id 15579077077. `63618`: `loadstring` of `script.lua`.
  `63637/63640`: `writefile` from `configred.json`/`configblue.json`.
- `main.lua 104-116`: `getUrl` defaults to `raw.githubusercontent.com/
  Chris12089/atlasbss/main/`, `chris12089.github.io/atlas/` or plain
  `http://88.99.190.15/`.
- `main.lua 43540-43546`, `43737-43750`, `43978-44012`: when the executor
  name contains Delta, VegaX, Codex, Volt, Velocity or Swift, honey and
  graph messages go through `http://88.99.190.15/honey`, `/graph`,
  `/honey/message`, `/graph/message`. The payload includes
  `message.webhook = cfg.webhook.url` (the user's Discord webhook URL) and
  `statsPayload` (honey, pollen, backpack, per-second labels).
- `loader.lua:1`: `loadstring(game:HttpGet(".../jamesjeremmy333-gif/Atlas-/
  main/main.lua"))()`. No version pin, no hash check, no `pcall`.
- `atlas1.2.lua 40557-40567`: `t18.queueAtlas` queues
  `loadstring(game:HttpGet(".../jamesjeremmy333-gif/Atlas-/main/atlas1.2.lua"))()`.
  Called from Rejoin (64988) and auto rejoin (40622, 40635).
- `atlas1.2.lua 65354-65358`: downloads `assets/goals-v1.png` into
  `atlas1/goals-v1.png` when the local copy is missing.
- `main.lua` and `loader.lua` did not change since `a8717ed`.

## 3. Network endpoints (atlas1.2.lua)

| Endpoint | Lines | Data | Condition |
| --- | --- | --- | --- |
| `ws://88.99.190.15:8080/<userId>` (or `_G.websocketurl`) | 215, 73496, 44095-44246 | user id in URL; `follow`, `farm_field`, `ack`; eviction payload from the tail block | **always at start** (`u79(true)`), no setting |
| incoming WS commands | 44113-44172 | `farm_field`, `follow_stop`, `followed`, `online_users`, `planter_times`; `g` messages send an image to `t12.webhook.graphurl` | same channel |
| `wss://api.gumtune.net/websocket/<userId>?api_key=<key>` | 44323 | dashboard, `remote_control` tier check 44316 | `webhook.dashboard` and `key ~= ""` |
| `api.gumtune.net/logs/batch_new` | 40598, 61171 | user id, logs | dashboard + key + `t2.dashboard` |
| `api.gumtune.net/accounts[/<id>]`, `/auth/api_key/me/tier` | 44279-44302, 44444-44450 | user id, name, key | dashboard |
| `api.gumtune.net/macro-stats` | 44735 | honey, honey/hour, uptime, planters, badges | dashboard |
| `api.gumtune.net/inventory` | 44780 | full inventory + changes | dashboard |
| `api.gumtune.net/hive-state` | 44916 | every cell: bee, gifted, mutation, beequip, drives, level | dashboard |
| `api.gumtune.net/sticker-index` | 44941 | sticker names and stack flags | dashboard |
| `api.gumtune.net/graph` | 45167 | honey, buffs, status changes | dashboard |
| `t12.webhook.url` (Discord) | 43424+, 40575+ | game events, stats, `identifyexecutor()` in author name (43465, 43945, 44182) | `webhook.enabled` and `url ~= ""` |
| `t12.webhook.graphurl` | 44194-44206 | graph PNG + embed | `graph` setting, or a `g` WS message |
| `thumbnails.roblox.com` avatar lookups | 74626-74627 | user id in query | `built == 1` |

With the webhook off, the script still connects to
`ws://88.99.190.15:8080/<userId>` at start and accepts commands from it.
All `api.gumtune.net` calls need an enabled dashboard or graph setting with
a key. No hardcoded tokens, keys or Discord webhook URLs were found in the
repository.

Global knobs used by the script: `_G.loading` (3, 5), `_G.atlas`
(154-157, 242, 321-335), `_G.websocketurl` (215), `_G.weburl` (217),
`_G.disablehive` (39113), `_G.unlocktween` (39150, 72296), `_G.hive`
(39159-39165), `_G.desktop` (60342), `_G.rainbow` (72609-72613), plus the
global `built` (1659, 73498).

## 4. Destructive operations without confirmation

| Action | Lines | Gate |
| --- | --- | --- |
| `ConstructHiveCellFromEgg(x, y, "Eviction", 1, false)` for every cell | 74648-74671 | `built == 1` |
| buys Eviction eggs with all honey | 74371-74381 | `built == 1` |
| discards every sticker (`Book`, `Inbox`) | 74456-74465 | `built == 1` |
| discards every beequip (`Case`, `Storage`, `Inbox`) | 74466-74480 | `built == 1` |
| auto-accepts amulets (`ClientAcceptAmulet`) | 74383-74394 | `built == 1` |
| buys Star/Moon amulet generators and 9 items | 74396-74454 | `built == 1` |
| collects all ready planters by remote | 74365-74369 | `built == 1` |
| hides alerts, hides HUD and reward popups, blocks Leave menu, freezes `ClientStatCache` | 74148-74201 | `built == 1` |
| Kick, decoy, `LPH_CRASH` | 1517-1638, 1661-1783 | blacklisted id or `os.time()` check |
| the same in `main.lua` plus third-party `loadstring` | 60816-60991, 64667-64837 | `userIdFlags` |
| auto-discard stickers by list | 39364-39393 | `toys.discard` + `stickers2` |
| auto-delete beequips by filter | 71101-71140 | `misc.bqdel` + `bqdel2` |
| hive automation buys and uses RJ, eggs, treats | 46960-47738 | `hive.rj`, `hive.giftedbasic`, `hive.mutations`, `hive.lvlup`; defaults `buyeggs = true`, `buyrj = true`, `neonberry = true` |
| `Humanoid.Health = 0` resets | 2557, 2738, 42483, 56566 | task logic |
| `queue_on_teleport` with remote code | 40564 (calls 40622, 40635, 64988) | Rejoin button or `misc.autorejoin` |

## 5. Git history

- `a8717ed` 2026-12-21, JUana, "Restore Atlas files from Atlas-restore.zip":
  first commit. It already contains the eviction block in `atlas1.2.lua`
  (`git log -S "eviction_cell"` finds only this commit).
- The same block is in `reference/Atlas1.2.lua` 69395-69698. It is not in
  `main.lua` or `reference/Atlas1.0.lua`.
- `main.lua` and `loader.lua` are unchanged since `a8717ed`.
- Later edits to `atlas1.2.lua`: JUana 2026-12-21 to 2026-12-24,
  jamesjeremmy333-gif 2026-12-25 (`43c60f2`, `26c4c90`, `cc73802`,
  `c7fdc32`). The block stayed in place and moved to 74145.
- Working tree is clean at `c7fdc32`; nothing was reset or checked out.

## 6. Configuration risks

- `v63` (1313-1386) copies only keys that exist in the `t12` defaults.
  Removing a key from the defaults neutralises it in old presets. Saved
  unknown keys are ignored and not written back at load.
- Risky keys still in the defaults: `vars.wsenabled`, `vars.smartws`,
  `vars.walkspeed`, `vars.tweenspeed`, `detected.*`, `toys.discard`,
  `toys.stickers2`, `misc.bqdel`, `misc.bqdel2`, `hive.buyeggs`,
  `hive.buyrj`, `misc.autorejoin`, `webhook.dashboard`, `webhook.graph`,
  `webhook.key`, `webhook.url`. Loading an old preset turns them on again
  through `u33` (73931-74039) without a new confirmation.
- Safe legacy handling: remove the key from `t12` defaults, add a schema
  field and migration in `v63`, force banned keys off after `v63(result)`
  in `Load Config` (72395-72425), keep a `.bak` copy before the first
  rewrite, and never delete user files in `atlas1/`.
- Preset export clears `webhook` and `detected` (72355-72378).

## 7. Proposed remediation (not applied)

P0:

1. `atlas1.2.lua`: delete the tail block 74145-74682, the `built ~= 1`
   gate 73498-74133, `t25` 1442-1514, the Kick/decoy/`LPH_CRASH` branches
   1516-1639 and 1660-1783. Keep `u33(t8, true)` as a direct call.
2. `main.lua`: delete `userIdFlags` 31-102, the AncientHUB `loadstring`,
   `decoyMain` and `LPH_CRASH` 60816-60991, `Kick` 64667 and the second
   decoy 64669-64837.
3. Remove the start-up websocket (`u79(true)` at 73496, `u37`/`v1163` and
   the command handler 44113-44172), or make it an explicit opt-in over
   wss.
4. `loader.lua`: no `loadstring(HttpGet)` without a pinned commit and hash.
   `queueAtlas` 40557-40567: delete or pin.
5. Do not ship `reference/Atlas1.2.lua` as a runnable copy of the block.

P1:

6. Drop the `http://88.99.190.15/*` relay in `main.lua` (43540-43550,
   43737-43750, 43978-44012) or move it behind an opt-in over HTTPS.
7. Keep every `api.gumtune.net` request opt-in, list the fields in the UI,
   and ignore `g` WS messages unless the graph feature is on.
8. Remove `identifyexecutor()` from embed names and `hwid` from uploads.

P2:

9. Ask before enabling auto-discard stickers and beequips, show the count,
   and default them off. Default `hive.buyeggs`, `hive.buyrj`,
   `hive.neonberry` to false.
10. Remove or confirm the automatic character resets.

P3:

11. Config schema and migration; update stale line numbers in
    `PROJECT_CONTEXT.md` (1637, 1492-1493, 72437-72507, 72451-72452,
    44252-44344).

## 8. Validation

- Bracket and block balance (Python, comment and string aware):
  `atlas1.2.lua` 74 683 lines, `main.lua` 64 838, `loader.lua` 2,
  `reference/Atlas1.2.lua` 69 704, `reference/Atlas1.0.lua` 68 048.
  0 problems in all five. Not a full Lua parser.
- Mock of the gate: normal id returns before the tail block, a `true` id
  sets `built = 1`, a `false` id gets kick, decoy and `LPH_CRASH`.
- Mock of the ring: at 10, 11 and 18 nodes the card y-range is 50..614
  inside a 340 px viewport.
- No executor, game or destructive path was run.

## 9. Spiderfoot defect (open)

Observed: Goal view shows a star of edges with the hub away from the
"Gear Progression" card and only a few track cards visible.

Code notes:

- The canvas is fixed at 760x700 (`W, H` 70476, `sfCanvas` 70469-70470)
  inside `sfScroll` with height 340 (70463). `renderRing` (70561-70582)
  places cards at radius 282 around (380, 350), so ring nodes fall at
  y 50..614 and are cut by the viewport.
- `renderState.cards[center.id]` is read after the ring is placed
  (70574). Cards are keyed by `node.id` (70537), so a duplicate id in
  `items` moves the hub of every edge.
- Nodes can sit in two branches: `child(endgameBranch, gearNode)`
  (69868-69881) leaves `parent` at the first branch (69569-69571).
- In Goal view with no selection, the fallback node is `branch:gear`
  (70615-70620); Spider view falls back to "AUTO PROGRESS" (70587-70591).
  View changes (70327-70331) do not reset `focus`/`selected`.
- Material nodes push every recipe that uses them (70639-70645); the ring
  cap is 18 (70563-70565).

Plan: print `selected`, `focus`, `center.id`, item count and card rects in
Progress Diagnostics, take `centerRect` before placing the ring, exclude
`center.id` from `items`, size the ring from the frame width, and reset
`focus` on view change.

## 10. Remediation applied

Commit `fa1b38b` (2026-12-25), follow-up commit pins the loader.

- P0.1 `atlas1.2.lua`: removed `t25` 1442-1514, the `os.time()` check
  1516-1639, the `UserId` and `t25` gate 1641-1784 (line `v241` local
  restored), the `built` field in 3 error payloads, the `u79(true)` start
  and the tail block after `u33(t8, true)` (74135-74682). `u79` now only
  closes; `v151` serves asset URLs only.
- P0.2 `main.lua`: removed `userIdFlags`, the `userFlag == true` branch
  (AncientHUB `loadstring`, `decoyMain`, `LPH_CRASH`), the blacklist
  `Kick` with the second decoy, and the executor print. The gate condition
  now checks only user ids.
- P0.3: `ws://88.99.190.15:8080` is no longer started anywhere.
- P0.4: `loader.lua` fetches `main.lua` at commit `fa1b38b` and checks
  sha256 when `crypt` is available; `queueAtlas` (atlas1.2.lua 40218) uses
  the same commit.
- P1.6: removed the `http://88.99.190.15` honey and graph relays in
  `main.lua`; `getUrl` has no server branch.
- P1.8: removed `identifyexecutor()` from embed author names and the
  console print; `hwid` upload is gone with the tail block.
- P2.9: `hive.buyeggs`, `hive.buyrj`, `hive.neonberry` default to false;
  `v63` turns them off for presets without `schema = 2`. Auto Discard
  Stickers and Auto Delete Beequips need a second click within 4 s.
- P2.10: removed automatic `Humanoid.Health = 0` resets (no-path,
  gummy mask, material, convert paths).
- P3.11: `t12.schema = 2`; `PROJECT_CONTEXT.md` notes the shift and lists
  current anchors.
- Extra: `LocalFlames` whitelist trap (`while true do end` when a listed
  player lights a flame) removed with `t25`.
- Spiderfoot: canvas 340 high and frame wide, ellipse ring with 12 card
  limit, center rect from `placeCard`, center id filtered from items,
  diagnostics line for view, center and item count.
- Not changed: `reference/Atlas1.2.lua` keeps the old block (archive, not
  loaded; AGENTS.md says keep reference unchanged). `api.gumtune.net`
  endpoints stay behind opt-in settings. `amulets.json` is still fetched
  from `chris12089.github.io`; config presets `configred.json` and
  `configblue.json` too.
- Checks: bracket and block balance 0 problems in `atlas1.2.lua`
  (73,791 lines), `main.lua` (64,338), `loader.lua`. Pattern sweep:
  no `Kick(`, `LPH_CRASH`, `t25`, `88.99.190.15`, `identifyexecutor`,
  `eviction`, `gethwid`, `Humanoid.Health = 0` in the two scripts. Not run
  in game.

