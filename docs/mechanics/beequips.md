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

## Storage & slots (Wiki, Fandom 2026-12-27)

- **Beequip Case**: starts with 5 slots, expandable up to 15 (Dapper Bear &
  Beesmas quests). Only beequips in the case can be equipped.
- **Beequip Storage**: starts with 10 slots, +90 buyable up to 100 total
  (123,500 tickets total).
- **Beequip Inbox**: holds the 25 most recent overflow beequips for 48 hours
  before automatic deletion.

## Waxes (Wiki, Fandom 2026-12-27)

Max **5 waxes** per Beequip. Using a **Turpentine** removes all waxes and
resets stats to their original values.

| Wax | Success / Effect | Upgrade Value | Blender recipe |
| --- | --- | --- | --- |
| Soft Wax | 100% slightly improve stats | 1 | 5 Honeysuckles, 1 Oil, 1 Enzymes, 10 Royal Jelly |
| Hard Wax | 60% improve stats | 2 | 3 Soft Wax, 3 Enzymes, 33 Bitterberry, 33 Royal Jelly |
| Swirled Wax | 100% reroll stats & existing wax rolls (scales with potential) | 0 | 3 Hard Wax, 9 Soft Wax, 6 Purple Potion, 3,333 Royal Jelly |
| Caustic Wax | 25% greatly improve; 75% destroy Beequip | 4 | Crafted / drops (recipe not in head fetch) |
| Debug Wax | 100% greatly improve (unobtainable; past BBM quest only) | 4 | Not craftable |

## Generation mechanics (beeswarmsimulatorwiki.com, 2026-12-27)

- Stats roll using `Resolve` (`RQValue`): either linear scaling between left
  and right bounds by quality, or `RandomBias` biased toward a quality-shifted
  target, then rounded to `resolution`.
- Weighted stat/ability pools draw `rand(0, sum(weights))` and pick the entry
  where the cumulative subtraction reaches `<= 0`.

## Meta-rated Beequips by hive color (BSSMeta, 2026-12-27)

| Beequip | Beesmas | Blue | Red | White |
| --- | --- | --- | --- | --- |
| Pinecone | Yes | Mandatory (2) | — | — |
| Camphor Lip Balm | No | Mandatory | Mandatory | — |
| Elf Cap | Yes | Mandatory (2) | — | — |
| Candy Ring | No | Mandatory | — | Optional |
| Snow Tiara | Yes | Mandatory | — | — |
| Reindeer Antlers | Yes | Mandatory | Optional | Optional |
| Rose Headband | No | Recommended | Consider | — |
| Toy Drum | Yes | Recommended | Mandatory (2) | Recommended (2) |
| Autumn Sunhat | No | Recommended | Consider | Avoid |
| Bead Lizard | No | Recommended | Consider | Optional |
| Paperclip | No | Optional | Highly rec. | Recommended (2) |
| Beret | No | Optional (2) | — | — |
| Whistle | No | Optional | Mandatory | Recommended |
| Festive Wreath | Yes | Optional | — | — |
| Beesmas Tree Hat | Yes | Optional (1–3) | — | — |
| Pink Shades | No | Optional | Mandatory | Recommended |
| Kazoo | No | Filler | Mandatory | Recommended |
| Toy Horn | Yes | — | Mandatory (2) | Recommended |
| Smiley Sticker | No | — | Highly rec. | Recommended (2) |
| Sweatband | No | Avoid | Mandatory | Recommended |
| Paper Angel | Yes | — | Highly rec. | Recommended |
| Poinsettia | Yes | — | Highly rec. (2) | Optional |
| Peppermint Antennas | Yes | — | Consider | Optional |
| Charm Bracelet | No | Avoid | Highly rec. | Optional |
| Lei | No | — | Consider | — |
| Snowglobe | Yes | Alts only | — | — |
| Beesmas Top | Yes | Optional (2) | — | Last resort |

## Unknowns

- Exact per-beequip stat ranges: read from `t11.WaxTypes` and
  `t11.BeequipTypes`. Confidence: client data.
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
