# Honey

## Honey per pollen

- Formula: `Honey = Pollen × HPP`, HPP starts at 100% (×1.00).
  Confidence: Wiki, /wiki/honey-per-pollen/.
- Example: 10 pollen with 110% HPP gives 11 honey. Confidence: Wiki.
- Sources (Wiki): Moon Amulet +2–8%, Gifted Gummy Bee +5%,
  Goo Badge +2–10%, Festive Mark +10%, Cool Breeze +1–5% (Beesmas),
  Festive Nymph Blessing +1–5%, Honey Jar Ornament +5%, Wealth Clock
  ×1.01–1.05, each nectar ×1.01–1.05.
- Maximum normal HPP ~184.26%; ~204.36% during Beesmas. Confidence: Wiki.
- Atlas reads HPP from the System Page stat or `t11.StatModifiers`; no local
  formula is stored in the repo. Confidence: Confirmed (client).

## Honey at hive

- Separate HPP variant applies when converting at the hive.
  Confidence: Wiki, /wiki/honey-per-pollen/.
- Maximum with all boosts: 761.25% (203% before unique multipliers).
  Confidence: Wiki.
- Atlas converts at the hive with `t3` farming tasks; no formula in the repo.
  Confidence: Confirmed (client).

## Instant conversion

- Formula for extra effective capacity: `x / (100 − x)` where x is total
  instant conversion percent. Confidence: Wiki, /wiki/instant-conversion/.
- Order of variants: Colored → Field → Regular → Goo. Each next variant
  applies to the remaining pollen. Confidence: Wiki.
- Unique instant conversion applies separately: two 50% sources give 75%,
  not 100%. Confidence: Wiki.
- Max instant conversion: 157% without codes. Confidence: Wiki.
- Color variants: Red, Blue, White; each converts only its color.
  Confidence: Wiki.
- Honey from instant conversion has its own bonus (beequips up to +14%).
  Confidence: Wiki.

## Convert rate

- Convert Rate and Convert Rate At Hive are separate stats.
  Confidence: `docs/game.md`.
- Level bonus: Convert Amount +10% per level above 1 (no Convert Rate bonus).
  Confidence: Wiki, /wiki/bond/.
- Gifted: ×1.5 Convert Rate. Confidence: Wiki.

## Capacity

- Capacity is the backpack size (bag item). Confidence: `docs/game.md`.
- Instant conversion enlarges effective capacity by `x/(100−x)`.
  Confidence: Wiki.
- Atlas reads `LocalPlayer.CoreStats.Capacity.Value` (43414).
  Confidence: Confirmed (client).
- Backpack fill used by Atlas: `floor(Pollen / Capacity × 100)` clamped at 100
  (45188–45192). Confidence: Confirmed (client).

## Honey from tokens

- Honey tokens and ability honey (Honey Gift) add honey directly.
  Confidence: `docs/game.md`.
- Atlas tracks `LocalPlayer.CoreStats.Honey.Value` (43410) and session start
  honey `Value` (71438). Confidence: Confirmed (client).

## Session formulas used by Atlas

See docs/mechanics/analytics.md. Confidence: Model.
