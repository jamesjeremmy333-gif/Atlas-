# Task Flow architecture (file keeps the old Spiderfoot name)

Task Flow is the panel of Auto Progress 2.0 in `atlas1.2.lua` that replaced
the Spiderfoot ring graph. It draws the model built by `ap.build(snapshot)`
as a flow-chart scheme (like a task-flow board) into the `Task Flow` folder
(Progress tab, right column, slot 0). The old `Spiderfoot` folder name and
`renderSpider` renderer are gone; old `progress2.view = "Spider"` saves are
read as `Flow`.

## Data flow

```
ClientStatCache.Get + helpers
        │  ap.snapshot()            ~ every 2.5 s, tab visible
        ▼
snapshot { bees, slots, items, hive, nectar, gates ... }
        │  ap.build(snapshot)
        ▼
model { nodes[id], order[], branches[], cycles[], done, total, overall, stage }
        │  render(model)            on change, or every 4 s while open
        ▼
canvas: card Frames (ZIndex 3), connectors (ZIndex 2), labels/buttons (5-7)
```

- `model.nodes` is a map `id -> node`, `model.order` is an array for
  stable iteration.
- A node holds: `id`, `title`, `kind` (`branch`, `track`, `goal`,
  `material`), `category`, `status`, `progress`, `done`, `total`,
  `desc`, `cost`, `deps[]`, `children[]`, `parent`, `goal`.
- Branch and track totals include every leaf, even under collapsed rows.
- `cycles` comes from a DFS over `deps` and is shown in Diagnostics.

## Horizontal progression board (`renderFlow`)

Task Flow renders the active profile (`Blue` by default) horizontally from
left to right:

- Top navigation bar uses plain `TextButton` controls (`<`, `-`, zoom
  percentage `50%` default, `+`, `>`) with `MouseButton1Click` (no `Focus`
  button and no `UIScale`). Zoom scales node positions, sizes, fonts,
  strokes, and `CanvasSize` directly from `25%` to `150%`. Mouse wheel zooms
  toward the cursor while hovering over Task Flow and temporarily locks
  `ScrollingEnabled` on ancestor `ScrollingFrame`s (restored on leave, view
  change, close, or disable). Holding left or middle mouse button and dragging
  pans the canvas (with a `5px` threshold so card clicks stay intact). Toolbar
  `-`/`+` buttons zoom toward the viewport center.
- `clearCanvas()` destroys canvas children without touching scrolling or
  zoom state. `fitFlowFolder()` computes folder height from
  `max(AbsoluteSize.Y, Size.Y.Offset)` so the panel cannot collapse when
  opened before Roblox finishes layout.
- `render()` runs inside `pcall` and prints errors directly on the canvas
  while recording them in `ap.diag.lastError`.
- **Amulets** sits at the very top as a glowing cyan parent node fanning via
  cubic Bezier segments into 7 wiki sub-chains (`Star`, `Cog (RBC)`, `Ant`,
  `Shell` up to `Supreme`; `Stick Bug` up to `Diamond`; `Moon` and
  `King Beetle` standalone).
- Below a divider sit 8 gear progression rows (`Masks`, `Backpacks`,
  `Guards`, `Belts`, `Boots`, `Tools`, `Sprinklers`, `Planters`) ordered by
  `BLUE_ORDER` when the profile is `Blue`, aligned flush right at `RIGHT_X`
  with arrowheads on every horizontal step. `Gliders` and `Materials` are
  excluded from Task Flow.
- All Task Flow cards share one uniform font size and bold weight (`13 * z`,
  `GothamBold`). Completed nodes use a solid green fill (`RGB(34, 138, 78)`)
  with crisp light text (`RGB(246, 255, 248)`) and a mint border; uncompleted
  teal cards use bold dark text (`RGB(8, 22, 30)`).
- Active/planted planters are detected via
  `debug.getupvalue(CheckForNearbyHarvestablePlanters, 1)` (`IsMine`) plus
  `stats.Planters` fallback, normalized so growing planters count as owned
  even when `stats.Eggs` drops to `0`.
- Legacy saved configs with `view = "Spider"` or `view = "Goal"` reset to
  `Flow` on startup, and `ap.focusNode()` keeps `Flow` active.
- `Overview`, `Collection`, `History`, and `Progress Diagnostics` were
  removed from the Progress tab, and `Nectar Status` was removed from the
  `Nectars` tab.
- **Cascading completion**: owning a later item in a progression chain (or a
  higher amulet tier) automatically marks all earlier steps in that chain as
  `Completed` (`implied = true`). In the `Blue` profile, only items present
  in `BLUE_RANK` trigger cascading so off-plan gear cannot falsely complete
  earlier Blue steps.

Clicking any card uses a single `MouseButton1Click` handler to open it in
`Node Details`. The toolbar hides automatically outside `Flow` view.

## Other views

- `Goal`: ring view (unchanged): selected node in the centre with a
  `renderRing` ellipse of dependencies, recipes using a material, children
  and parent.
- `Tree`: branch rows with `+` / `-`, expanded branch lists its nodes; gear
  tracks list their items.
- `Timeline`: 8 bee milestones and 8 stages.
- `Compact`: flat list of goal and material nodes that pass the filters.

Ring views show the first 12 nodes and print how many were hidden.

## Filters

`visible(node)` checks `statusFilter`, `showUnknown`, `showLocked` and the
`search` substring against `title` or `id`. Filters affect expanded child
rows and list views; group cards always show their branch rows.

## Settings and migration

- `t12.progress2.view` default is `Flow` (`Flow`, `Goal`, `Tree`,
  `Timeline`, `Compact`).
- `t12.progress2.enabled` defaults to false. Old branch switches are ignored.
- Old saves with `view = "Spider"` are switched to `Flow` at load.

## Performance

- Canvas children are rebuilt only by `render`. No per-frame work.
- Heartbeat handler runs every 0.5 s and is skipped while the tab is
  hidden (`tab.Parent.Parent` nil).
- `ap.refresh(false)` returns the cached model unless 2.5 s passed.
- Each build makes up to about 60 `ItemPackages.GetCost` calls for unowned
  gear and only when stats exist.
- The loop body is wrapped in `pcall`; a failure increments
  `ap.diag.errors`.

## Entry points for other code

| Call | Effect |
| --- | --- |
| `t3.progress2.model()` | Current model, rebuilds if missing |
| `t3.progress2.refresh(true)` | Force rebuild |
| `t3.progress2.update()` | Rebuild and redraw |
| `t3.progress2.select(id)` | Select a node by id |
| `t3.progress2.focusNode(id)` | Select and jump to `Goal` view |
| `t3.progress2.open(field, key)` | Open a Goals key in the panel |
| `t3.progress2.applyFps()` | Re-apply the saved FPS cap |
