# PrivateBSS analysis (read-only reference)

Source: `c:/Users/Vivaldi/Downloads/PRIVATE_BSS.txt`, 31,020 lines. Read in
the planning phase only. Nothing is copied into the repo.

## What it is

A single-file automation bot for the same game. Module layout by comment
headers: `Config`, `Core`, `Util`, `Log`, `Save`, `Exec`, `Game`, `Net`,
`Move`, `Farm`, `Brain`, `UI`, `Runtime`.

## Checked for unwanted links

- No HWID collection, no `gumtune` endpoints, no `88.99` hosts.
- Network use: a user-configured Discord webhook and
  `thumbnails.roblox.com` for avatar images. Both excluded from the port.

## Reusable ideas (adapted, not copied)

| Idea | Where it lives in PrivateBSS | What Atlas 2.0 took |
| --- | --- | --- |
| `BlueTracks` | 9 gear tracks | Replaced by `t21.items` tracks (10 categories) |
| `RouteSequence` / `ShopList` | 51 Blue item order | `BLUE_ORDER` rank for the `Blue` profile only |
| `OwnedAltTier` | Alternate tier ownership | Ownership check: equipped, `Accessories`, `Eggs` count |
| `NextGoalSummary` | Text summary of next goal | Overview `Next gear:` line |
| `A.ScoreAmulet` / compare | Amulet scoring | Not ported. Atlas shows equipped amulets only |
| `UI.Labels` cache | Reused label objects | Reused by updating `Text` instead of rebuilding |
| `SafeCall` / `Core.Guard` | Call guards | `pcall` around the whole block and the loop body |
| `Save` JSON debounce | Debounced config writes | Config saved on change; history saved on change |

## Deliberately not ported

- All automation: movement, farming, boss and event logic, extras,
  stars, event bee logic.
- FPS cap and world strip as global behaviour. Atlas only offers an
  optional, off-by-default FPS cap in Auto Progress settings.
- Network filter, rejoin and safety modules.
- Discord webhook and thumbnails.
- Amulet scoring and any tier list not confirmed by Atlas data.

## What Atlas already had

Before 2.0 Atlas had only a `t21.default` route, one `t3.progression`
task and a small `Progression` folder in Toys with bee count, next hive
slot, next item and requirements text. It had no stages, profiles,
Spiderfoot graph or history.

## Result

Auto Progress 2.0 is a local information layer. PrivateBSS served as a
checklist of useful UI ideas; all numbers come from Atlas data
(`t21.items`, `t11`, `t3.blender`, `ClientStatCache`).
