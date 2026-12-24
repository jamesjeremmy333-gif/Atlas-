# Probabilities

## Core formulas

| Formula | Use | Confidence |
| --- | --- | --- |
| `P = 1 − (1 − p)^N` | Chance of at least one success in N tries | Model |
| `ExpectedAttempts = 1 / p` | Mean tries for one success | Model |
| `RequiredAttempts = ceil(ln(1 − Target) / ln(1 − p))` | Tries for a target chance | Model |
| `ExpectedCost = ExpectedAttempts × costPerTry` | Mean cost | Model |

- Variables: p = success probability per try (0 < p ≤ 1), N = tries,
  Target = wanted chance (0 < Target < 1).
- Assumptions: tries are independent and p is constant. When the game rolls
  without replacement (unique drops), these formulas are an approximation.
  Confidence: Model.
- Guards: p ≤ 0 → no success. p ≥ 1 → one try. Target ≥ 1 → error.
  Confidence: Model.
- Example: p = 1/250, N = 250 → P = 1 − (249/250)^250 ≈ 0.632 (63.2%).
  Confidence: Model (arithmetic).

## Known odds (Wiki)

| Event | Chance | Source |
| --- | --- | --- |
| Gifted from Royal Jelly or an egg | 0.4% (1/250) | /wiki/gifted-bee/ |
| Gifted from favorite treat, Rare bee | 0.0125% (1/8,000) | /wiki/gifted-bee/ |
| Gifted from favorite treat, Epic bee | 0.01% (1/10,000) | /wiki/gifted-bee/ |
| Gifted from favorite treat, Common and Legendary | 0.0083% (1/12,000) | /wiki/gifted-bee/ |
| Gifted from favorite treat, Mythic bee | 0.00417% (1/24,000) | /wiki/gifted-bee/ |
| Gifted from Gingerbread Bear | 1% (1/100) | /wiki/gifted-bee/ |
| Gifted from Aged Gingerbread Bear | 1.1% (~1/91) | /wiki/gifted-bee/ |
| Gifted from Star Treat | always | /wiki/gifted-bee/ |
| Mutation from Bitterberry | 0.1% | /wiki/mutation/ |
| Mutation from Bitterberry, radioactive bee | 1% | /wiki/mutation/ |
| Mutation from Royal Jelly or Star Jelly | 0.02% | /wiki/mutation/ |
| Mutation from Royal Jelly or Star Jelly, radioactive | 1% | /wiki/mutation/ |
| Mutation from special treats (sunflower seed, strawberry, blueberry, pineapple, moon charm) | 0.004% | /wiki/mutation/ |
| Mutation from Atomic Treat | always | /wiki/mutation/ |

## Mythic bee and jelly odds

- The per-type jelly table lives in the client (`t11.BeeTypes[name].Rarity`,
  `t11.EggTypes`). Atlas does not store the table. Confidence: client data.
- Do not hardcode mythic odds. Read them from the client table or let the user
  enter p. Confidence: Model.

## Mutation strength

- `lvlPercentage = (lvl − 1) / (25 − 1)`.
  Confidence: Wiki, /wiki/mutation/.
- `upperBound = minUpper + (maxUpper − minUpper) × lvlPercentage`
  (wiki formula, truncated in the fetch after this line).
  Confidence: Wiki for the shown part.
- Mutation stat odds (Wiki): % Convert 17.2414%, +Convert 8.6207%,
  % Attack 17.2414%, +Attack 4.3103%, % Gather 17.2414%, +Gather 8.6207%,
  % Energy 17.2414%, +Instant Conversion 4.3103%, +Movespeed 1.7241%,
  +Critical Chance 1.7241%, % Ability Rate 1.7241%.

## Atlas rules for calculators

- Show the formula inputs next to results. Confidence: Model.
- Treat `p` as user input when the game table is not loaded. Confidence: Model.
