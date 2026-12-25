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
- Branch and track progress rolls up from leaves unless disabled: in
  `finish(node)` a node whose id is in `progress2.flowDisabled` gets
  `status = "Disabled"`, `done/total = 0`, `progress = nil` and returns
  `0, 0`, so it is excluded from branch and overall totals.
- `cycles` comes from a DFS over `deps` and is shown in Diagnostics.

## Scheme layout (`renderFlow`)

Canvas width is `max(frame width, 1160)`, height is `max(340, content + 16)`;
the canvas lives in the existing `ScrollingFrame`, so it scrolls in both
axes when the folder is narrow.

Cards are dark rounded Frames with a coloured `UIStroke`, a title, a second
line and a `+`/`–` TextButton in the header:

| Card | Position | Content |
| --- | --- | --- |
| Start | left, centre height | green border; note, `done / total`, overall % and stage |
| Task dispatcher | next to Start | profile, stage, `active / total algorithms` |
| Farming: setup | column A, top | group `farm`: `branch:hive`, `branch:nectars`, `branch:planters` |
| Primary algorithms | column B, top | group `primary`: `branch:gear`, `branch:materials`, `branch:crafting` |
| Secondary | column C, top | group `secondary`: `branch:badges`, `branch:amulets`, `branch:zones` |
| Collection | column A, below Farming | group `collection`: `branch:gifted`, `branch:eventbees` |
| Collect / defeat | column A, below Collection | group `hunt`: `branch:quests`, `branch:endgame` |

Connectors are 2 px green `Frame`s: Start -> dispatcher, dispatcher -> bus at
`x = 292`, bus -> Farming / Collection / Collect-defeat with `▶` arrowheads,
and chain arrows Farming -> Primary -> Secondary at header height.

Each row (`flowRow`) is a `TextButton` 62 px tall: status dot
(`STATUS_COLORS[node.status]`), `N. title`, status line (`status • done/total`
for branches, `status • category` otherwise), bottom line (`Progress NN%
(done/total)` for branches, `desc` for children) and a 34x18 green/grey
toggle on the right. Clicking a row calls `ap.select(id)` for Node Details.
Clicking the toggle calls `ap.toggleFlow(node.id)` which flips
`progress2.flowDisabled[node.id]`, saves the preset, rebuilds the model and
redraws.

The header `+` button expands a card (`flowExpanded[groupId]`) to show up to
six child algorithms of its branches (filtered by `visible`), toggling each
child id the same way; remaining children are counted in the note under the
canvas. Card headers show `enabled / total alg.` for the current rows.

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
- `t12.progress2.flowDisabled` default `{}`; `v63` merges it by keys (only
  `true` entries for string ids survive).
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
| `t3.progress2.toggleFlow(id)` | Flip an algorithm in `flowDisabled` and redraw |
| `t3.progress2.focusNode(id)` | Select and jump to `Goal` view |
| `t3.progress2.open(field, key)` | Open a Goals key in the panel |
| `t3.progress2.applyFps()` | Re-apply the saved FPS cap |
