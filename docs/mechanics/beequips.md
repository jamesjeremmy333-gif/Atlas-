# Beequips

## Data used by Atlas

Source: `atlas1.2.lua` 72333–72426 (hive upload) and `t11.BeequipTypes`.

| Field | Meaning |
| --- | --- |
| `v2.T` | Beequip type id, mapped by `t11.BeequipTypes` |
| `v2.Q` | Quality; potential shown as `round(Q × 5 × 1000) / 1000`, capped at 5 |
| `v2.W` | Wax list: `{waxTypeId, success}` with `t11.WaxTypes` |
| `v2.GenerateModifiers(v2)` | Stat mods and hive bonuses |
| `BeequipTypes[t].Requirements.Lvl` | Required bee level |
| `BeequipTypes[t].EquipLimit` | How many of this type fit |
| `BeequipTypes[t].DisplayName` | Display name |

Confidence: Confirmed (client).

## Mod text

- Stats: `t11.BeeStatModsTypes[mod.Stat]` + `Desc`, modifier via
  `u35.getmodifier(text, value, op)`. Confidence: Confirmed (client).
- Hive bonus: `t11.StatModifiers.Description`, same modifier parser
  (72405–72413). Confidence: Confirmed (client).
- Wax entries: `<Wax> Wax` plus success flag (72370–72373).
  Confidence: Confirmed (client).

## Slots

- Equipped beequips: `stats.Beequips.Case`, `.Storage`, `.Inbox`
  (72350–72423). Confidence: Confirmed (client).
- Equipping uses `EquipLimit` per type (72420). Confidence: Confirmed (client).

## Unknowns

- Wax boost percentages and per-beequip stat ranges: read from
  `t11.WaxTypes` and `t11.BeequipTypes`. Confidence: client data.
- Wiki facts captured: Reindeer Antlers +3% bond from treats; Honey Per Pollen
  from beequips up to +76%. Confidence: Wiki, /wiki/bond/ and
  /wiki/honey-per-pollen/.

## Server-side paths to check

Lead: a script developer said beequips are "completely server-sided" and that
he can "recover" a lost beequip on request. Hint, not verified. It points at
server logic that moves beequips between containers, not at client remotes
with forged data. Check in this order:

1. Container moves. The client sees `stats.Beequips.Case`, `.Storage`,
   `.Inbox` (line 30). Capture vanilla `Events.BeequipEvent` verbs with
   RemoteSpy: equip, unequip, storage move, discard. Look for a handler that
   hands the item to the destination before removing it from the source
   (full container, invalid slot, wrong bee).
2. Bee replacement. `Events.ConstructHiveCellFromEgg(x, y, egg, 1, false)`
   replaces the bee in a cell (`docs/SECURITY_AUDIT.md:60`). If the beequips
   on that bee go back to the case while the bee data survives, the item
   exists twice.
3. Inbox source. Find what puts an item into `.Inbox`: trade, reward, roll.
   It is the only incoming slot; a retried or doubled grant lands there.
4. Data-save race. Trade an item to another account and drop the connection
   before the next save. If the source account keeps the item after rejoin,
   the transfer out was never persisted.
5. `setBeequipFile` (`docs/PROJECT_CONTEXT.md:379`). The game guards this
   client function with `isfunctionhooked`. Decompile the beequip module in
   Dex++: what file it builds, which remote carries it to the server, and
   what the server validates on it.

Record the delivery: when a "recovered" item is sent to an account, have
RemoteSpy and `tools/kick_probe.lua` running before it arrives. The recorded
flow names the channel that writes the item and who initiates it.
