# Legit build (safe mode) — Atlas 1.2

Branch update. The removal list and checks below describe the original cut.
Toys now has optional Hidden Stickers collection using walk navigation and
fireclickdetector within range. Credits and the invite have been removed.
Walk navigation (`v132`) now uses shorter air/fail waits, wider intermediate
plain-waypoint radii, forward-skipping on flat segments, and a single curb
hop on snag; `glideStep` fires `UserInputService.JumpRequest` in midair for
reliable legitimate glider deployment and only blocks optional gliding during
active field farming (`t1.status == "farm"`), with no `WalkSpeed` writes or
physics overrides. See code.md for the current ESP, movement and UI behavior.


Scope: `atlas1.2.lua` only. `main.lua` and `loader.lua` were not changed by
this pass. No commit or push was made for these edits. Follow-up: `loader.lua`
and Rejoin now serve `atlas1.2.lua` instead of `main.lua` (see CHANGELOG).

Goal: remove artificial movement, physics overrides, cheat/experimental
toggles and third-party dashboard wiring, while keeping the informational and
utility modules working on standard character movement. Not a ban guarantee:
rule compliance is decided by the game and its moderation independently.

## Removed

### Movement, speed, physics

- Walk speed controls and logic: Enable Walk Speed, Smart Walk Speed,
  Minimum Walk Speed, Maximum Walk Speed, Max Speed Outside Of Field,
  Combo Coconuts, Coconuts, Showers (smart variants). All
  `Humanoid.WalkSpeed = ...` writes are gone (grep: 0).
- Tween flight `v131` (AlignPosition + AlignOrientation,
  `Humanoid:ChangeState(Physics)`, collision disable loop,
  `t10:Add("tween", ...)`). `v131` no longer exists and is removed from the
  local declaration list. `AlignPosition`, `AlignOrientation`, `BodyGyro`,
  `BodyVelocity`, `BodyPosition` are not created anywhere.
- Movement dropdown (`Movement = Tween/Walk`). Only the standard walk path
  remains. Movement folder keeps `Use Red Cannon`, `Use Jump Shortcuts` and
  `Use Glider` — all are in-game mechanics (Red Cannon object, normal jumps,
  jump then jump again to open the Glider), no physics override, no speed change.
- Tween Speed slider and the `AlignPosition.MaxVelocity` hook; the load-time
  `tweenspeed` clamp; the `tweenspeed` based Memory Match wait (fixed 2 s
  wait, same as the old default walk path).
- `face.method` BodyGyro facing; camera look-at (shift-lock style) is the only
  facing mode left.
- `combat.crabmethod = Tween` branch (temporary part platform + `v131` hops).
  Coconut Crab uses the walk branch only.

### Experimental / detected toggles

- `t12.detected` table and the whole Settings -> Experimental folder: Fast
  Shower Tween, Fast Coconut Tween, Fast Combo Coconut Tween, Teleport To
  Rares, Fast Tween Rares, Rares List, Fast Tween Rares List.
- Tween branches in shower/coconut/combococonut tasks (CFrame tween on
  `HumanoidRootPart`); the selected-goal filters now always use the walk
  scoring path.
- Rare drop task (`t1:Add("rare", ...)`), `t19.rareMode`, `t19.tweenrares`,
  `t18.rare`; the CollectibleEvent hook no longer tracks rare drops.
- Hidden Stickers: `Options.Tween`, `Tween = true` options (Demon Mask,
  Stick Bug, Moon Amulet, Hidden Stickers), `t11.HiddenStickers`,
  `t10.hiddenstickers` hook (`HiddenStickerEvent`), the Auto Collect Hidden
  Stickers task and toggle, `fireclickdetector` call.
- `Ask` hook that auto-confirmed "Spend 500 billion honey to guarantee 2
  passive abilities?" when `amulet.rolldouble` was on; the Roll Double
  Passive toggle and default are removed. The normal question box decides.
- Auto Moon Amulet guard that refused to run outside Tween mode (it already
  walks with `v133`); Auto Star Amulet still requires `Use Red Cannon`
  (`Options.Cannon`), as before.

### Network / telemetry

- Webhook -> Dashboard folder: Enable Dashboard, API Key, Copy Link;
  `webhook.dashboard` and `webhook.key` defaults and `u33` restore lines.
- Console log and disconnect log uploads to `api.gumtune.net/logs/batch_new`.
- `u80(false)` on shutdown (websocket start helper is never invoked now).
- The remaining dashboard helpers (`v1193`, `u80`, `t3.dashboard`,
  `u35.dashboard`, inventory/hive-state/sticker-index/macro-stats/graph
  upload bodies) are unreachable dead code: no UI trigger, no defaults, and
  `u35.dashboard` returns immediately when `webhook.key` is nil. They are
  kept for a later cleanup; no code path calls them.
- Kept: Discord webhook to the user's own URL, opt-in (`webhook.enabled`),
  now with a note in the Webhook folder: "Sends game events and session
  stats to your own Discord webhook URL. Nothing is sent while disabled."
  Graphs folder note: "Uploads a graph image to your own Discord webhook URL."
  Events are only sent while enabled.

### UI controls removed

Movement: Enable Walk Speed, Smart Walk Speed, Walk Speed, Maximum Walk
Speed, Max Speed Outside Of Field, Combo Coconuts, Coconuts, Showers, Tween
Speed, Movement dropdown, speed hints. Settings -> Experimental folder and
all its children. Combat -> Coconut Crab -> Kill Method. Farming -> Face
Planters -> Face Method. Stickers -> Auto Collect Hidden Stickers. Auto Star
Amulet -> Roll Double Passive. Integrations -> Dashboard. All `u33` restore
lines for these controls are gone.

## Rewritten / refactored

| Component | Before | After |
| --- | --- | --- |
| Navigation `v133` | Tween rename offset + `v131` or `v132` | `v132` walk only (`Humanoid:Move`, jump handling, cancel/death checks, 9 stud arrival check) |
| Glider travel | none | glideStep combines jump input with ordinary running at WalkSpeed up to 70, including precomputed routes |
| Map Loot | `v131` to each treasure | `v133` walk; a drop above the character is collected by jumping under it; five high drops use walk and `Humanoid.Jump` routes; unreachable or shop-blocked targets leave the attempt, back off 45 s and retry on the next scan; no remote interaction |
| Blender | `v131` to the platform | `v133` walk; `Platform unavailable` / `Travel interrupted` notes, task returns to retry |
| Coconut Crab | Tween branch (fake platform, `v131` hops) | only the walk branch with avoid points; status, oil, stingers unchanged |
| Showers / Coconuts / Combo Coconuts | fast tween branch + walk-speed boost | walk loop only, no `WalkSpeed` writes; tracking, stats and notifications unchanged |
| Auto Stick Bug / Demon Mask | required `Tween = true` option | option removed; tasks use the walk navigation path |
| Moon Amulet | required Tween mode | walks with `v133` in normal mode |
| Selection helpers | Tween distance or path distance | path distance only (`u130` with optional cannon) |
| Auto Star Amulet | `movement ~= "Tween"` and cannon | cannon check only (same as `Options.Cannon`) |
| Face Planters | BodyGyro or shift-lock | shift-lock camera only |
| Memory Match / Night gating | Tween bypass checks | walk rules: night match needs `WalkSpeed <= 50`; meteor/RJ/beacon need cannon |

Task lifecycle: the existing task manager states are kept (idle, checking,
running, cancelled, failed/unavailable via task return values). Walking
honours `ctx.cancelled`, death and respawn; `v133` returns `nil` when a
target cannot be reached so the task is re-evaluated instead of looping.
Map Loot keeps per-treasure `done`/`retry` timestamps; Blender keeps status
notes. No new task system was introduced.

## Preserved

Goals, Craft Chain / Craft Calculator, Material Sources, Quests, Hive
viewer/composition, Bee Collection, Gear, Planters, Nectar, Amulets,
Progress history, Auto Progress 2.0, Spiderfoot, local presets and
diagnostics, Discord webhook alerts (opt-in), Hive Automation toggles with
hive purchase defaults off, Auto Discard Stickers / Auto Delete Beequips
double-click confirmation, `queueAtlas` (loads `atlas1.2.lua` from main) and
the `loader.lua` pin and hash (now on `atlas1.2.lua`).

## Deprecated settings in old presets

`v63` copies only keys that exist in the defaults, so these old keys are
ignored on load and stay harmless in the JSON file:

- `vars.movement`, `vars.tweenspeed`, `vars.wsenabled`, `vars.walkspeed`,
  `vars.walkspeed2`, `vars.smartws`, `vars.smartcombo`, `vars.smartcoconut`,
  `vars.smartshower`, `vars.outsidefield`
- `detected` (whole table) and every `detected.*` key
- `face.method`, `combat.crabmethod`
- `toys.hiddenstickers`, `amulet.rolldouble`
- `webhook.dashboard`, `webhook.key`

Other keys (fields, quests, hive, planters, progress2, webhook URL/flags,
interface settings, cannon/jumpshortcuts) are merged as before. No preset is
reset or deleted. `t12.schema` is now 3; `v63` still turns `hive.buyeggs`,
`hive.buyrj` and `hive.neonberry` off when a preset has schema < 3. Old
`schema = 2` presets therefore keep other settings but cannot restore speed,
tween or experimental features.

## Checks run (static, no executor)

- Python bracket/block balance on `atlas1.2.lua`: 0 problems (72,683 lines).
- Sweep: no `v131` calls, `t12.vars.movement`, `wsenabled`, `tweenspeed`
  (except the fixed wait), `smart*`, `t12.detected`, `detectedFeatures`,
  `fastshower/fastcoconut/fastcombococonut/tprare/fastrare/tweenrares`,
  `rareMode`, `t18.rare`, `hiddenstickers`, `HiddenStickers`,
  `fireclickdetector`, `rolldouble`, `crabmethod`, `Options.Tween`,
  `Tween = true`, `Humanoid.WalkSpeed =`, `Humanoid.Health = 0`,
  `88.99.190`, `identifyexecutor`, removed UI handles in `u33`.
- Grep for the Dashboard UI: only the Credits line remains; `u80(` calls: 0.
- Config merge review: removed keys are not in `t12` defaults, so `v63`
  ignores them.

## Limitations / remaining risks

- No in-game run: walking paths, task cancellation and UI layout need a
  manual check in Roblox.
- Dashboard helper code still exists (unreachable); full deletion is a
  follow-up cleanup. It has no UI, no defaults and no callers.
- Auto Moon/Star Amulet, Hive Automation purchases, dispensers and other
  opt-in automations still spend resources when the user enables them; they
  are not hidden, but evaluate them yourself.
- `v125` force-jump helper (standard `Humanoid.Jump` while temporarily
  bypassing `JumpRequest` listeners) is kept for unstick cases in path
  following; it does not change speed or position.
- The script still needs executor-only functions (`writefile`, `request`,
  `WebSocket.connect`, `hookfunction`, `queue_on_teleport`), as before.
