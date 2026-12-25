# Spiderfoot architecture

Spiderfoot is the graph panel of Auto Progress 2.0 in `atlas1.2.lua`.
It draws the model built by `ap.build(snapshot)` into a `ScrollingFrame`
canvas (width from the frame, 360..1200, height 340 for ring views) placed
inside the `Spiderfoot` folder.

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
canvas: edge Frames (ZIndex 2) + card TextButtons (ZIndex 3)
```

- `model.nodes` is a map `id -> node`, `model.order` is an array for
  stable iteration.
- A node holds: `id`, `title`, `kind` (`branch`, `track`, `goal`,
  `material`), `category`, `status`, `progress`, `done`, `total`,
  `desc`, `cost`, `deps[]`, `children[]`, `parent`, `goal`.
- `goal = { field = "equipment" | "recipe", key }` marks nodes that have
  an entry in the Goals tab.
- Branch and track progress is rolled up from leaf statuses: a leaf
  counts 1 when `Completed`, else 0. `progress = done / total`.
- `cycles` comes from a DFS over `deps` and is shown in Diagnostics. The
  current graph has no cycles (only `craft -> mat` edges).

## Card rendering

- Card = `TextButton`, 34,40,54 background, `UICorner` radius 6,
  `UIStroke` coloured by status, thickness 3 for the selected node.
- Text size 13 on wide cards, 11 on ring cards. Text is truncated.
- Click calls `ap.select(id)` and sets the dirty flag.
- `ap.select` toggles focus for nodes that have children: focus moves to
  that node, a second click on it returns to the root.
- Edges are 2 px `Frame`s anchored at the parent center, rotated with
  `math.deg(math.atan2(dy, dx))`; under 4 px they are skipped.

## Ring layout

- Canvas height is 340, so ring views fit the folder without vertical
  scroll. Width follows the frame (360..1200) on each `render`.
- Center: `(W/2, H/2)`. Ring is an ellipse: `rx = (W - 128) / 2 - 12`,
  `ry = (H - 36) / 2 - 8`; cards are `128 × 36`, up to 12 children placed
  from `-pi/2` clockwise.
- `placeCard` returns the card and its rect. `renderRing(centerRect, items)`
  draws edges from the rect it was given; the center node id is filtered
  out of `items`, so a duplicate node cannot move the hub.
- `renderSpider`: center = focus node or the `AUTO PROGRESS` root pseudo
  node. Ring = children of the center, or all branches when the center is
  the root.
- `renderGoal`: center = selected node (falls back to the gear branch).
  Ring = `deps`, then recipes that list this material as a dependency,
  then `children`, then `parent`.
- Hidden count goes to the label under the canvas. Diagnostics line 9
  shows view, center id and item count.

## List layouts

`renderRows(rows)` clears the canvas, sets height to
`max(340, rows * 28 + 20)` and places full-width rows with a 16 px
indent per depth level.

- `Tree`: every visible branch, `+` collapsed or `-` when focused; the
  focused branch lists its nodes and gear tracks list their items.
- `Timeline`: 8 bee milestones, then 8 stages; the active stage is
  marked `>`.
- `Compact`: every `goal` and `material` node that passes the filters.

## Filters

`visible(node)` checks `statusFilter`, `showUnknown`, `showLocked` and
the `search` substring against `title` or `id`. Filters only affect
drawing, not the model.

## Performance

- Canvas children are rebuilt only by `render`. No per-frame work.
- Heartbeat handler runs every 0.5 s and is skipped while the tab is
  hidden (`tab.Parent.Parent` nil).
- `ap.refresh(false)` returns the cached model unless 2.5 s passed.
- Each build makes up to about 60 `ItemPackages.GetCost` calls for
  unowned gear and only when stats exist.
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
| `t3.progress2.open(field, key)` | Open a Goals key in the graph |
| `t3.progress2.applyFps()` | Re-apply the saved FPS cap |
