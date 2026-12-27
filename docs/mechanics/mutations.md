# Mutations

## Odds (Wiki, /wiki/mutation/)

| Source | Chance |
| --- | --- |
| Bitterberry | 0.1% |
| Bitterberry on a radioactive bee | 1% |
| Royal Jelly or Star Jelly | 0.02% |
| Royal Jelly or Star Jelly on a radioactive bee | 1% |
| Special treats (sunflower seed, strawberry, blueberry, pineapple, moon charm) | 0.004% |
| Atomic Treat | 100% |

Confidence: Wiki. The wiki marks this section as datamined.

## Mutation table (Wiki)

| Stat | Chance | Range | Step |
| --- | --- | --- | --- |
| % Convert Amount | 17.2414% | 10–30% | 1% |
| + Convert Amount | 8.6207% | 20–80 | 1 |
| % Attack | 17.2414% | 5–20% | 1% |
| + Attack | 4.3103% | 1–2 | 1 |
| % Gather Amount | 17.2414% | 10–30% | 1% |
| + Gather Amount | 8.6207% | 2–10 | 1 |
| % Energy | 17.2414% | 10–40% | 1% |
| + Instant Conversion | 4.3103% | 8–20 | 1 |
| + Movespeed | 1.7241% | 2–6 | 1 |
| + Critical Chance | 1.7241% | 1–3% | 1% |
| % Ability Rate | 1.7241% | 1–5% | 1% |

Confidence: Wiki.

## Scaling by bee level (Wiki, Fandom 2026-12-27)

- `lvlPercentage = (lvl - 1) / (25 - 1)`
- `upperBound = minUpperBound + (maxUpperBound - minUpperBound) * lvlPercentage`
- Lower bound does not change with level (`minLowerBound == maxLowerBound`).
- Final value: `randomBias(lowerBound, upperBound, lowerBound, 0.5)`, rounded
  to the nearest interval. Biases rolls toward `lowerBound`.
- Confidence: **Wiki (Fandom, 2026-12-27)**.

## Rules (Wiki)

- `%` mutations multiply base stats after all other modifiers.
- `+` mutations add to base stats before multiplicative modifiers.
- Radioactivity spreads to neighbors; a mutated bee loses its mutation when
  rerolled with Royal Jelly or an egg.
- Mutating a bee automatically unequips its Beequip.
- Attack mutation on Baby Bee still adds to Total Attack (helps Star Saw).
- Energy mutation on Photon or Exhausted Bee still boosts nectar sipped from
  a planter.
- Beesmas Tree Hat requires any mutation; Bubble Light requires an Energy
  mutation.
- Confidence: **Wiki (Fandom, 2026-12-27)**.

## Atlas data

- `t11.BeeMutations`, `t11.BeeMutationTypes` (`GetMutationTypes` upvalue).
  Confidence: Confirmed (client).
- Hive upload reads `cell.Mutas` and maps names via `BeeMutationTypes`
  (72333–72339). Confidence: Confirmed (client).
- `t12.hive.mutas3` gates mutation upgrades in auto hive actions.
  Confidence: Confirmed (client).

## Calculator model

- Expected stat after a mutation: `stat × (1 + value)` for `%`, `stat + value`
  for `+`. Confidence: Model.
