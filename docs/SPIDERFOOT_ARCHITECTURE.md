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

## Read-only tree (`renderFlow`)

The scheduler supplies task and subtask names above the scroll area.
The active profile connects to gear tracks and other progress branches.
Guards and Planters group related tracks without changing model totals.
Cards are 208 pixels wide with a column pitch of 264 and leaf pitch of 92.
Each child has a separate Path2D curve between side midpoints. Horizontal
tangents keep both ends level. Cards show names. Node Details holds status.
Select a branch and press Focus to isolate it. All restores the full tree.
Use the arrows to pan by a column. Minus and plus zoom from 25% to 200%.
The percentage button returns to 100%. The initial scale is 50%.
Zoom keeps the view center where scroll bounds allow. Layout and zoom are
local to the session. Unchanged layouts reuse their cards and curves.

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
