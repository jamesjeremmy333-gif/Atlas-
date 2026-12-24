# Bee abilities

## Ability tokens

- Abilities fire by spawning ability tokens. Spawning a token costs no energy.
  Confidence: Wiki, /wiki/energy/.
- Token effects stack while the token exists; collect to activate.
  Confidence: Wiki.
- Atlas reads active buffs and tokens with `BuffTile.GetBuffInfo(name)` and
  `BuffTile.GetBuffTile(name)` (`t11.BuffTile`, line 580).
  Confidence: Confirmed (client).

## Ability Rate

- Ability Rate is bee stat "Ability Rate": how often a bonus applies.
  Confidence: `docs/game.md`.
- Level bonus does not include Ability Rate. Confidence: Wiki, /wiki/bond/.
- Ability Rate bonus mutation: +1% to +5% (chance 1.7241%).
  Confidence: Wiki, /wiki/mutation/.
- Atlas consumes `Ability Rate` from `BeeTypes` and the System Page stat.
  Confidence: Confirmed (client).

## Ability list used by Atlas

Atlas keeps a fallback map when the client omits definitions
(`atlas1.2.lua` 65877–65898). Confidence: Confirmed (client).

| Bee | Abilities |
| --- | --- |
| Bomber | Buzz Bomb |
| Bumble | Blue Bomb |
| Cool, Bucko | Blue Boost |
| Hasty, Shocked, Ninja, Photon | Haste |
| Looker, Commander, Music | Focus |
| Rad, Riley | Red Boost |
| Rascal, Demon, Shy | Red Bomb |
| Stubborn, Carpenter, Vector | Pollen Mark |
| Bubble, Vicious | Blue Bomb |
| Fire, Frosty | Red Bomb+ (Frosty also Blue Boost, Blue Bomb+) |
| Exhausted | Buzz Bomb, Token Link |
| Honey, Diamond | Honey Gift |
| Rage, Spicy | Rage |
| Baby | Baby Love |
| Demon | Red Bomb, Red Bomb+ |
| Lion, Fuzzy, Demo | Buzz Bomb+ |
| Music | Melody |
| Buoyant | Inflate Balloon |
| Fuzzy | Fuzz Bombs |
| Precise | Target Practice |
| Spicy | Inferno |
| Tadpole | Summon Frog |
| Vector | Triangulate |
| Bear | Bear Morph |
| Cobalt | Blue Pulse, Blue Bomb Sync |
| Crimson | Red Pulse, Red Bomb Sync |
| Digital | Glitch, Map Corruption |
| Festive | Festive Gift |
| Gummy | Gumdrop Barrage, Glob |
| Photon | Beamstorm |
| Puppy | Fetch, Puppy Love |
| Tabby | Scratch, Tabby Love |
| Windy | White Boost, Rain Cloud, Tornado |

Gifted-only abilities (`atlas1.2.lua` 65899):
Tadpole = Baby Love, Fuzzy = Pollen Haze, Buoyant = Surprise Party,
Spicy = Flame Fuel, Vector = Mark Surge. Confidence: Confirmed (client).

## Token rules captured from wiki

- Focus: +3% Critical Chance per token, cap +30% at 10 tokens.
  Confidence: Wiki, /wiki/critical-hits/.
- Precise Mark: +7% Critical Chance per token, cap +21% at 3 marks.
  Confidence: Wiki.
- Inspire: doubles pollen for 5 s, stacks to 50, up to ×51.
  Confidence: Wiki, /wiki/gifted-bee/.

## Unknowns

- Ability rate formula coefficients per ability: read from client tables
  (`t11.BeeTypes`, `t11.Buffs`), not in the repo. Confidence: unknown.
