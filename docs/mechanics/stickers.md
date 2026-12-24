# Stickers

## Data used by Atlas

- Types: `t11.StickerTypes` (`Stickers.StickerTypes.GetTypes`).
  Confidence: Confirmed (client).
- Hidden stickers: `t11.HiddenStickers` (572). Confidence: Confirmed (client).
- Player stickers: `stats.Stickers.Book` and `stats.Stickers.Inbox`, name via
  `GetTypeDef(sticker).Name` (72428–72435). Confidence: Confirmed (client).
- Stacking: `t11.StickerStack` and `t11.StickerStackMachine`, settings
  `t12.toys.stickerstacker`, `stackmethod`, `discardstickers`
  (`docs/code.md` 651–653). Confidence: Confirmed (client).
- Sticker printer: `t12.toys.stickerprinter`, `printereggs`.
  Confidence: Confirmed (client).

## Buffs (Wiki)

- Sticker stack buffs add Honey Per Pollen. Captured list: Yellow Swirled
  Marble, Diamond Trim, Cyan Decorative Border, Left/Right Gold Swirl Fleuron,
  Left/Right Shining Diamond Fleuron, Left/Right Mythic Gem Fleuron, +0.5%
  each, total +4.5%. Confidence: Wiki, /wiki/honey-per-pollen/.
- Hive skin stickers each add +1% Honey Per Pollen; 12 skins listed, total
  +12%. Confidence: Wiki.
- Sticker stack buffs add +14% Critical Power and +7% Super-Crit Power on the
  wiki maxima page. Confidence: Wiki, /wiki/critical-hits/.

## Formulas (Model)

- Stack size cap and order: from `StickerStack` module at runtime.
- Per-application chance: from sticker type definition.

## Unknowns

- Number of stickers per stack, drop chances, index score: read from
  `t11.StickerTypes` / `StickerStack`. Confidence: client data.
