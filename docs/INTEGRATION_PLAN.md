# Auto Progress 2.0 integration plan (done)

Line numbers in this file describe the first Auto Progress commit
(`cc73802`). The later UI reorganization moved the tab into `Progress`
and shifted lines; see [UI_LAYOUT.md](UI_LAYOUT.md) for the current
structure.

All edits are in `atlas1.2.lua` plus docs. No new runtime files. No
change to `main.lua`, `loader.lua` or `reference/`.

## Edits

| Where | What |
| --- | --- |
| `atlas1.2.lua` 65408 | `t3.blender.catalog` now exposes `sources` |
| `atlas1.2.lua` 65686–65691 | `Spiderfoot graph` button inside both Goals panels |
| `atlas1.2.lua` 65697 | `t3.goalsPanel = { equipment = goals, recipe = craft }` |
| `atlas1.2.lua` 69048–70749 | Auto Progress 2.0 block, wrapped in `pcall` |

Check before a future change: the Goals `panel` function must keep `field`
and `t12.goals[field]`, and `panel.update(data)` must still refresh a
folder.

## Block layout (line starts)

| Line | Part |
| --- | --- |
| 69048 | `pcall` wrapper, `t3.progress2 = ap` |
| 69061 | `t12.progress2` defaults (`def`) |
| 69076 | Status colours, status list, view list, profile list, FPS list |
| 69089 | `STAGES`, `MILESTONES`, Blue order, track titles, NPC list, gates |
| 69260 | `ap.snapshot()` |
| 69388 | `ap.build(snapshot)` |
| 69829 | `ap.refresh`, `ap.model`, history load/save, `trackChanges` |
| 69951 | FPS cap (`setfpscap`/`getfpscap`), `ap.select`, `ap.focusNode`, `ap.open` |
| 70028 | Tab and folders, `makeBar`, Overview widgets |
| 70098 | Settings widgets (dropdowns, switches, text boxes, buttons) |
| 70198 | Spiderfoot canvas and shared render helpers |
| 70320 | View builders and `render` |
| 70517 | Details widgets, `updateOverview`, `updateDetails` |
| 70641 | Diagnostics, history list, `ap.applyFps()`, `updateAll` |
| 70723 | Heartbeat loop, `ap.update`, `warn` on load failure (ends 70749) |

## Reused Atlas pieces

- `v3813`–`v3820` UI helpers, `t5.ToggleFolder` / `t5.RefreshFolder`,
  `t7`, `color35`, `v48`, `t10` connection pool.
- `t3.blender.catalog` (`display`, `categories`, `sources`),
  `t3.blender.names`, `t11.GetBlenderRecipe`, `t11.BlenderRecipes`.
- `t21.items`, `t2.gates`, `u108`, `u60`, `ClientStatCache`,
  `BuffTile.GetBuffTile`, `t11.StatTools.CountBees`, `t11.BeeTypes`,
  `t11.ItemPackages.GetCost`, `LocalPlayer.CoreStats.Honey`.
- `t12` preset save path `atlas1/<preset>.json` (`u62`).

## Cross-links

- Goals panel -> `Spiderfoot graph` button -> `t3.progress2.open(field,
  key)` -> finds the node with matching `goal`, selects it, switches the
  view to `Goal`, then tries `firesignal` on the Auto Progress tab
  button inside `pcall`.
- Spiderfoot -> `Open in Goals` -> writes `t12.goals[field]`,
  `amount = 1` for recipes, calls the panel `update` with fresh stats and
  opens the folder.
- `Open dependency graph` re-centres the selected node in `Goal` view.
- `Back to root` clears selection and focus.

## History file

`atlas1/progress_history.json`, JSON array of `{t, text}`. Written on
change only. Cleared by the `Clear history` button.

## Checks done

- Bracket and block keyword balance for the whole `atlas1.2.lua`
  (Python script: `()`, `[]`, `{}`, `function`/`if`/`for`/`while`/`do`/
  `repeat` vs `end`/`until`): 0 problems after the edit.
- Verified anchors and scope assumptions by grep: `BuffTile` is a module
  local (not in `t11`), `stats.Accessories` is an array,
  `stats.EquippedAccessories` is keyed by category, `t2.gates` keys are
  `BlueHQ`, `RedHQ`, `DapperShop`, `BadgeGuild`, `AceRoom`, `t21.items`
  is set at load.
- Duplicate `do local dapperBearShop` block created during the insert was
  removed.

## Checks not run

- No Luau parser, `selene`, `stylua` or Roblox runtime on this machine.
  In-game run of the tab, the canvas, the FPS cap and the Goals links is
  not done.

## Rollback

Remove the Auto Progress block (69048–70749), the `sources = sources`
key in the catalog, `t3.goalsPanel`, and the `Spiderfoot graph` button.
The rest of the script does not depend on them. `t12.progress2` stays in
saved presets as harmless extra data.
