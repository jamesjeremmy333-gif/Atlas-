# Hive Combos (all 204)

Complete dataset of all 204 Bee Swarm Simulator Hive Combos (Beesmas 2026,
live since 2026-12-25). Source: `bssmeta.org/data/hive-combos.json`
(last checked 2026-12-25), cross-referenced with
`beeswarmsimulatorwiki.com/wiki/hive-combos/` and `bsstools.org`.

Confidence: **Wiki / community dataset (2026-12-27)**. Onett may rebalance
combos in patches.

## Rules

- A combo activates when the listed bees sit in the exact relative hex shape
  `(col, row)` anywhere in your hive. Shapes cannot be rotated or flipped.
- Combos cannot overlap: one bee can belong to only one active combo.
- Gifted bees satisfy non-gifted slots (unless Gifted is explicitly marked
  with `*`).
- Removing or rearranging a combo deactivates its bonus immediately.
- 56 of 204 combos require a specific mutation on their bees.
- Combos work inside Robo Bear Challenge.
- Matching a combo shape to a field rune starts an Anomaly (see
  `docs/mechanics/anomalies.md`).
- Each combo grants a one-time discovery reward.

Legend: `*` = must be Gifted. Coordinates `(c,r)` are relative column/row
offsets inside the hive grid.

## Pollen (33)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Basic Squad | (1,1)Basic (2,1)Basic (3,1)Basic (4,1)Basic (5,1)Basic | — | 1 Star Jelly | +20% Basic Bee Pollen |
| Better Off Alone | (1,2)Diamond* (2,1)Lion* (3,2)Demon* | — | 1 Star Jelly | +5% Pollen; +5% Red Pollen; +5% White Pollen; +5% Blue Pollen; +5% Capacity; +5% Convert Rate; +5% Convert Rate At Hive; +5% Honey At Hive; +5% Honey From Tokens; +5% Unique Instant Conversion |
| Big Brothers | (1,2)Ninja* (2,1)Baby* (3,1)Brave* | — | 5 Stinger | +10% Pollen; +10% Bee Attack |
| Bleached Boosters | (1,2)Lion* (1,3)Bomber* (2,1)Fuzzy* (2,2)Baby* (3,2)Carpenter* | — | 1 Tropical Drink | x1.05 White Pollen; x1.05 Bomb Pollen; x1.05 Coconut Field Pollen |
| Blue Team Go! | (1,1)Bucko (2,1)Bumble (3,1)Cool | — | 3 Blue Extract | +15% Blue Pollen |
| Blunter Gatherers | (1,1)Cool (2,1)Fuzzy (3,2)Bubble | Gather Amount | 3 Blue Extract | +10% Blue Pollen; +10% Bee Gather Pollen; +5% Blue Bee Attack |
| Bullies | (1,1)Rascal (2,1)Baby (3,1)Rascal | Attack | 5 Stinger | x1.2 Bomb Pollen; +10% Unique Instant Conversion; +10% Bee Attack; -25% Baby Love Duration |
| Candlestack | (1,1)Fire (1,2)Fire (1,3)Fire | — | 1 Red Balloon | Bomb Combo grants +10% Flame Pollen per stack |
| Degunkulation | (1,2)Vector* (1,3)Vector* (2,1)Honey* | Ability Rate | 2 Glue | +10% White Pollen; Triangulates consume Goo to gain between x1.1-x2 Pollen |
| Epic Squad | (1,1)Bubble (2,1)Riley (3,1)Honey (4,1)Bucko (5,1)Fire | — | 1 Star Jelly | +20% Epic Bee Pollen |
| Extra Oomphers | (1,1)Ninja* (1,2)Rascal* (2,1)Frosty* | — | 2 Hard Wax | +25% Bomb Pollen |
| Feel The Force | (1,1)Lion (2,1)Bomber (2,2)Ninja | Gather Amount | 5 Micro-Converter | +25% Bomb Pollen; +25% Unique Instant Bomb Conversion |
| Furry Friends | (1,2)Tabby (2,1)Bear (3,2)Puppy | — | 1 Smooth Dice | +10% Event Bee Pollen; +10% Capacity |
| Goo Unit | (1,1)Honey (2,1)Brave (3,2)Gummy | — | 25 Gumdrops | +5% Honey Per Goo; +5% Honey From Tokens |
| Greyscale | (1,2)Brave (2,1)Vector (3,1)Shy | — | 1 Tropical Drink | +10% White Pollen; +10% White Field Capacity; +10% Bomb Pollen |
| Imploders | (1,2)Bubble (2,1)Hasty (2,2)Commander | — | 5 Field Dice | +10% Bomb Pollen; +10% Bubble Pollen |
| Legendary Squad | (1,1)Music (2,1)Lion (3,1)Baby (4,1)Ninja (5,1)Carpenter | — | 1 Star Jelly | +20% Legendary Bee Pollen |
| Lucky Stars | (1,2)Diamond* (2,1)Festive* (2,2)Baby* (3,2)Honey* | — | 1 Star Jelly | +10% Loot Luck |
| Microboosters | (1,2)Cool (2,1)Basic (3,2)Rad | — | 3 Field Dice | +5% Pollen |
| Mythic Trio | (1,2)Tadpole (2,1)Vector (3,2)Spicy | — | 1 Super Smoothie | +5% Mythic Bee Pollen |
| Normies | (1,1)Hasty (1,2)Stubborn (1,3)Bomber (1,4)Bumble (1,5)Brave | — | 5 Field Dice | +10% Pollen; +10% Capacity |
| Rare Squad | (1,1)Brave (2,1)Cool (3,1)Stubborn (4,1)Rad (5,1)Looker | — | 1 Star Jelly | +20% Rare Bee Pollen |
| Red Team Go! | (1,2)Rad (2,1)Rascal (3,2)Riley | — | 3 Blue Extract | +15% Red Pollen |
| Rest Azured | (1,1)Ninja (1,2)Diamond (1,3)Exhausted | Gather Amount | 1 Night Bell | +10% Blue Pollen; +10% Blue Bomb Pollen; +10% Bee Energy |
| Safari | (1,2)Hasty (2,1)Looker (3,2)Shocked (4,1)Lion | — | 5 Field Dice | +10% Pollen |
| Swift Scooper | (1,3)Hasty (2,1)Hasty (2,2)Hasty | — | 3 Oil | +10% Collector Speed |
| TNT Time | (1,3)Bomber (2,1)Bomber (2,2)Demo | — | 3 Oil | +20% Bomb Pollen |
| The Main Event | (1,2)Gummy (1,3)Tabby (2,1)Bear (2,3)Photon (3,2)Festive (3,3)Puppy | — | 1 Super Smoothie | x1.05 Event Bee Pollen; x1.05 Bee Gather Pollen; x1.05 Capacity; x1.05 Convert Rate |
| The Overclockers | (1,1)Hasty* (1,2)Digital* (1,3)Ninja* | — | 1 Robo Pass | x2 Duped Ability Pollen; +50% Unique Instant Duped Ability Conversion; x0.5 Duped Ability Token Duration |
| The Three Kings | (1,1)Lion (1,2)Lion (2,1)Lion | — | 100 Pineapple | +10% Pollen; +10% Capacity |
| The Undyed | (1,2)Hasty (2,1)Brave (3,2)Bomber | — | 5 Gumdrops | +10% White Pollen |
| True Blue | (1,2)Diamond (1,3)Frosty (2,1)Cool (2,2)Bucko (3,2)Ninja (3,3)Bubble | — | 3 Blue Extract | +10% Blue Pollen; +10% Blue Bomb Pollen; +10% Blue Field Capacity |
| Walk On The Wild Side | (1,2)Vicious* (1,3)Lion* (1,4)Spicy* (2,1)Music* (2,2)Ninja* | — | 1 Caustic Wax | x1.2 Capacity; Haste grants x1.05 Pollen per Stack; x0.5 Haste Duration |

## Conversion (22)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Baby Hate | (1,2)Demon (2,1)Baby (2,2)Demon | Convert Amount | 5 Stinger | Baby Love grants +25% Unique Instant Conversion |
| Colors Of The World Unite | (1,2)Crimson (2,1)Demo (2,2)Lion (3,2)Cobalt | — | 1 Super Smoothie | Red and Blue Pulse each lob a Colorless Pulse; +25% Pulse Pollen; +25% Instant Pulse Conversion |
| Crater Conversion | (1,1)Exhausted (2,1)Demo (3,1)Exhausted (4,1)Demo | — | 5 Enzymes | +50% Unique Instant Buzz Bomb Conversion |
| Evapor-Hate | (1,1)Cool (2,1)Demon (3,2)Bucko | — | 5 Micro-Converter | Blue Boost grants +5% Unique Instant Conversion per Stack |
| Forest Fire | (1,1)Demon (2,1)Bear (3,1)Fire | — | 3 Hard Wax | Bear Morphs grant +25% Unique Instant Conversion; Bear Morph grants +25% Flame Pollen |
| Fusion Bomb | (1,1)Bubble (2,1)Bomber (3,1)Fire | — | 1 Swirled Wax | +20% Unique Instant Bomb Conversion; +20% Bomb Pollen |
| Getting Revenge | (1,1)Precise (1,2)Vector (2,1)Bucko | — | 10 Stinger | +15% White Pollen; +15% Red Pollen; +5% Unique Instant Conversion; -30% Blue Pollen |
| Hive Hustle | (1,2)Honey (2,1)Festive (2,2)Basic | Convert Amount | 3 Enzymes | x1.2 Convert Rate at Hive |
| Hot Air Balloon | (1,1)Demon* (1,2)Fire* (2,2)Buoyant (3,2)Fire* | — | 3 Red Balloon | Balloons over Flames lob 1 Buzz Bomb every 5 seconds; x1.2 Hive Balloon Convert Rate |
| Hot Shot | (1,1)Demon (2,1)Crimson (3,2)Precise | — | 3 Red Extract | +5% Critical Power; +15% Unique Instant Red Conversion |
| I Want My Honey And I Want It Now | (1,2)Honey* (2,1)Stubborn* (2,2)Diamond* (3,2)Gummy* | Convert Amount | 3 Enzymes | +10% Honey From Tokens; x1.2 Convert Rate |
| Inciner-Hate | (1,1)Demon (1,2)Demon (1,3)Photon | — | 5 Micro-Converter | +20% Unique Instant Conversion |
| Instant Gratification | (1,2)Honey* (2,1)Vector* (2,2)Precise* (3,2)Demon* | Instant Conversion | 1 Caustic Wax | +10% White Pollen; +10% Unique Instant Conversion; +10% Honey From Instant Conversion |
| Lickity Split | (1,3)Bomber (2,2)Tadpole (3,2)Demo (4,1)Buoyant | — | 1 Black Balloon | +25% Unique Instant Bomb Conversion; Frogs lob Buzz Bomb+ when they lick a Balloon |
| Malice | (1,2)Demon (1,3)Vicious (2,1)Demon | — | 10 Stinger | +25% Unique Instant Bomb Conversion |
| Melting Malice | (1,2)Demon* (2,1)Demon* (3,2)Demon* | — | 3 Hard Wax | +20% Unique Instant Conversion |
| Melting Point | (1,2)Frosty (2,1)Honey (3,1)Demon | Convert Amount | 5 Soft Wax | +20% Unique Instant Conversion |
| Popular Pupil | (1,1)Cool (2,1)Cool (3,2)Cobalt | — | 3 Blue Extract | +20% Instant Blue Bomb Conversion |
| Quick Converters | (1,1)Brave (1,2)Diamond (1,3)Honey | Convert Amount | 5 Enzymes | x1.1 Convert Rate |
| Static Fur | (1,1)Lion (2,1)Fuzzy (3,2)Basic | Gather Amount | 3 Glue | +25% Bee Gather Pollen; +25% Instant Bee Gather Conversion |
| The Diligent | (1,1)Fuzzy (1,2)Demon (1,3)Vector | Gather Amount | 5 Micro-Converter | +50% Unique Instant Bee Gather Conversion |
| White Out | (1,2)Vector (2,1)Fuzzy (3,1)Bomber | Instant Conversion | 2 Glue | +20% Unique Instant Triangulate Conversion; +20% Unique Instant Bomb Conversion; Catching a lobbed Bomb has a 5% chance to lob White Boost |

## Capacity (14)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Big Jug | (1,1)Carpenter (2,1)Bumble (3,2)Bomber | — | 1 Tropical Drink | +20% White Field Capacity |
| Big Snowman | (1,2)Looker (2,1)Frosty (2,2)Frosty | — | 3 Soft Wax | +20% Blue Field Capacity |
| Bloat Buddies | (1,1)Shocked (2,1)Bumble (3,2)Bubble | — | 3 Blue Extract | +20% Capacity |
| Bumble Buddies | (1,1)Bumble (2,1)Basic (3,1)Bumble | — | 3 Pink Balloon | +10% Capacity |
| Cayennester | (1,1)Spicy (1,2)Bumble (1,3)Spicy | — | 3 Red Balloon | x1.1 Red Field Capacity |
| Chubby Cheeks | (1,2)Bumble* (2,1)Bumble* (3,2)Bumble* | — | 3 Blue Extract | +25% Capacity |
| Emboldening Song | (1,2)Buoyant (1,3)Bumble (2,1)Music | — | 5 Whirligig | Melody grants +25% Capacity |
| Hateful Heart | (1,2)Bumble (2,1)Demon (2,2)Demon | — | 5 Micro-Converter | +20% Red Field Capacity |
| Puddle Buddies | (1,3)Bumble (2,2)Bubble (3,2)Tadpole (4,1)Cool | — | 3 Blue Extract | +10% Blue Field Capacity; +10% Blue Pollen |
| Reaction Time | (1,2)Looker* (2,1)Stubborn* (2,2)Bucko* (3,2)Hasty* | — | 10 Whirligig | x1.25 Capacity; x0.5 Ability Token Lifespan |
| Red Handed | (1,1)Bumble (1,2)Shy (2,1)Shy | — | 3 Red Extract | +20% Red Field Capacity |
| Sillies | (1,1)Rascal (2,1)Basic (3,1)Bumble (3,2)Bubble | — | 5 Jelly Beans | +25% Capacity |
| Unbelievable Bloat | (1,2)Shocked (2,1)Bumble (2,2)Bumble (3,2)Shocked | — | 3 Pink Balloon | +20% Capacity |
| Unexpected Surprise | (1,2)Shy* (2,1)Buoyant (3,2)Shocked* | Critical Chance | 1 White Balloon | +20% Capacity; Bombs have a 0.5% chance to lob Inspire |

## Attack (17)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Anger Unmanagement | (1,1)Rage (1,2)Looker (1,3)Rage | Attack | 5 Stinger | Rage grants +10% Critical Power per stack |
| Aphid Hunters | (1,1)Looker (1,2)Lion (2,1)Commander | — | 5 Stinger | +5% Bee Attack; x2 Damage to Aphids; Aphids drop a Stinger |
| Battle Momentum | (1,1)Hasty (1,2)Ninja (1,3)Lion | — | 5 Stinger | Haste grants +2% Bee Attack Speed per stack |
| Courage | (1,2)Brave (2,1)Brave (2,2)Brave (3,2)Brave | — | 5 Stinger | +4 Brave Bee Attack |
| Fleeting Tune | (1,2)Hasty (1,3)Exhausted (2,1)Music | — | 2 Oil | Melody grants an additional +50% Critical Power; x0.5 Melody Duration |
| Gotta Go Fast | (1,1)Hasty (2,1)Ninja (3,2)Lion | Movespeed | 3 Oil | +1% Bee Movespeed; +5% Bee Attack Speed |
| King Of Fighters | (1,1)Brave* (1,2)Rage* (1,3)Lion* | Attack | 10 Stinger | +1 Bee Attack |
| Little Legion | (1,1)Stubborn (2,1)Brave (2,2)Hasty (3,1)Bomber | — | 5 Stinger | +1 Bee Attack |
| Loose Tooth | (1,2)Shocked (2,1)Lion (2,2)Lion | Critical Chance | 10 Stinger | +1 Lion Bee Attack; Lion Bee has a tiny chance to lob a Stinger when attacking (increases with bee lvl) |
| Sensei's Speed | (1,1)Brave (2,1)Ninja (3,1)Brave | — | 5 Stinger | +100% Brave Bee Attack Speed; +25% Brave Bee Movespeed; +2 Brave Bee Attack |
| Sprout Slayers | (1,1)Looker (1,2)Riley (1,3)Lion | Gather Amount | 3 Magic Bean | +10% Bee Gather Pollen; x2 Damage to Sprouts |
| The Defenders | (1,2)Brave (2,1)Basic (2,2)Brave | — | 5 Stinger | +2 Rare Bee Attack |
| The Furious | (1,2)Precise* (2,1)Rage* (2,2)Rage* | Critical Chance | 3 Hard Wax | Rage grants +1% Super Crit Chance per stack |
| The Observed | (1,1)Basic (1,2)Looker (2,1)Looker | — | 2 Oil | +10% Critical Power |
| Tough Crowd | (1,1)Looker (2,1)Commander (3,2)Rage | — | 5 Stinger | Focus has a 20% chance to lob Rage |
| Triangle Trap | (1,1)Vector (2,1)Vicious (2,2)Vector (3,1)Vector | — | 10 Stinger | Enemies caught in a Triangulate are Impaled |
| Viscous Bee | (1,2)Honey (2,1)Vicious (3,1)Honey | Attack | 10 Stinger | +1 Blue Bee Attack; Honey Mark lobs Blue Bomb+ |

## Stacks & durations (17)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Bet It All On Boosts | (1,1)Riley* (2,1)Hasty* (2,2)Honey* (3,1)Bucko* | Ability Rate | 1 Atomic Treat | +3 Max Color Boost Stacks; x0.5 Color Boost duration |
| Detonation Team | (1,2)Commander (2,1)Demo (2,2)Bomber | — | 5 Micro-Converter | +1 Max Bomb Combo Stacks |
| Fertile Fields | (1,1)Basic (2,1)Bear (3,2)Festive (4,2)Fuzzy | Gather Amount | 1 Glitter | +1 Max Field Boost Stacks |
| Fleeting Focus | (1,1)Baby (2,1)Looker (2,2)Hasty | Ability Rate | 5 Whirligig | +2 Max Focus Stacks; x0.5 Focus Duration |
| Fleeting Marks | (1,2)Carpenter* (2,1)Precise* (3,2)Hasty* (3,3)Vector* | Movespeed | 20 Whirligig | +2 Max Pollen Mark Stacks; +2 Max Honey Mark Stacks; x0.75 Pollen Mark Duration; x0.75 Honey Mark Duration |
| Flow State | (1,2)Music* (2,1)Commander* (3,1)Looker* | Energy | 1 Purple Potion | +10% Focus Duration |
| Limit Breakers | (1,1)Diamond (1,2)Windy (2,1)Shy | — | 1 Glitter | +1 Max Color Boost Stacks |
| Locked In | (1,1)Looker (2,1)Photon (3,2)Precise | — | 1 Tropical Drink | +1 Max Focus Stacks |
| Red Faction | (1,1)Precise* (1,2)Riley* (2,2)Rad* | — | 5 Red Extract | +1 Max Red Boost Stacks |
| Tenuous Collaboration | (1,2)Bucko (2,1)Cool (2,2)Rad (3,2)Riley | — | 1 Purple Potion | Color Boosts grant +1% Pollen per stack; x0.75 Color Boost Duration |
| The Accelerators | (1,2)Rad* (2,1)Hasty* (3,2)Cool* | — | 1 Purple Potion | Color Boosts grant an additional 10% Pollen of their color per stack; x0.5 Color Boost Duration |
| The Infants | (1,1)Puppy* (1,2)Tadpole* (1,3)Baby* | — | 1 Star Jelly | +10% Baby Love Duration |
| The Non-Chalanters | (1,2)Bucko (2,1)Cool (2,2)Cool (2,3)Cool | — | 3 Blue Extract | +1 Max Blue Boost Stacks |
| The Radicals | (1,1)Rad (1,2)Rad (1,3)Rad (2,2)Riley | — | 3 Red Extract | +1 Max Red Boost Stacks |
| The Sprinters | (1,1)Shy (1,2)Ninja (2,2)Hasty | Ability Rate | 5 Whirligig | +2 Max Haste Stacks; x0.5 Haste Duration |
| The Synthesizers | (1,3)Digital (2,1)Music (2,2)Music (3,1)Cool | — | 5 Micro-Converter | +20% Melody Duration |
| Traffic Jam | (1,2)Rage (2,1)Stubborn (2,2)Stubborn | — | 50 Strawberry | +1 Max Rage Stacks |

## Inspire (19)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Cat Nap | (1,1)Stubborn* (1,2)Exhausted* (2,2)Tabby* | — | 1 Night Bell | +25% Tabby Bee Pollen; Tabby Love lobs 2 Inspires |
| Chain Of Stars | (1,1)Diamond* (2,1)Basic* (3,1)Photon* (4,1)Rad* | — | 1 Star Jelly | Inspire has a 25% chance to spawn a Shooting Star |
| Cosmic Coconuts | (1,1)Looker* (1,2)Fuzzy* (1,3)Carpenter* | — | 10 Coconut | Catching a Coconut has a 50% chance to spawn a Shooting Star |
| Epic Winners | (1,1)Frosty* (2,1)Commander* (3,1)Honey* (4,1)Exhausted* (5,1)Rage* | — | 1 Star Jelly | Epic Bees have a 5% chance to lob Inspire when gathering |
| Fervent Wish | (1,2)Fire* (1,3)Spicy* (2,1)Diamond* (3,2)Spicy* | Ability Rate | 1 Caustic Wax | +10% Dark Flame Pollen; Dark Flames have a 5% chance to summon a Shooting Star when spawned |
| Floating Wish | (1,1)Tadpole* (1,3)Buoyant* (2,1)Bumble* (2,2)Shocked* | Ability Rate | 1 Black Balloon | +10% Capacity; Hitting a Balloon with a Tidal Wave spawns a Shooting Star |
| Flower Power | (1,1)Shy* (1,2)Fuzzy* (2,1)Baby* (3,1)Fuzzy* (3,2)Shy* | — | 3 Bloom Shaker | Blooms may summon a Shooting Star. Chance increases with Bloom level. |
| Forever Young | (1,2)Basic* (2,1)Baby* (2,2)Basic* (2,3)Diamond* (3,2)Basic* | Ability Rate | 1 Swirled Wax | Gifted Basic Bees with Ability Rate Mutations lob Inspire when gathering; x0.75 Pollen; x0.75 Inspire Duration; x0.75 Lob Size |
| Happy Cat | (1,2)Tabby* (2,1)Rascal* (2,2)Fuzzy* | — | 1 Atomic Treat | Scratch Pollinates flowers; Scratch lobs Inspire |
| Leader's Wish | (1,1)Carpenter* (1,2)Bucko* (2,2)Commander* (3,1)Lion* (3,2)Riley* | — | 3 Glue | x1.2 Tool Pollen; Every 40th Collector Swing spawns a Shooting Star |
| Pentamarks | (1,1)Vector* (1,2)Stubborn* (2,1)Basic* (3,1)Hasty* (3,2)Vector* | Gather Amount | 1 Loaded Dice | +5% Mark Ability Pollen; Catching 5 or more Marks in a Triangulate spawns a Shooting Star |
| Rock Star | (1,2)Buoyant* (1,3)Spicy* (1,4)Vector* (2,1)Music* (2,2)Music* | Critical Chance | 1 Star Jelly | Melody grants +25% Super-Crit Power; Melody has a 50% chance to spawn a Shooting Star |
| Sip Of Life | (1,2)Shy* (2,1)Gummy* (3,2)Shy* | Gather Amount | 1 Ticket Planter | +5% Honey Per Goo; Bees have a 10% chance to lob Inspire when sipping from Planters |
| Teddy Toss | (1,2)Shy* (2,1)Exhausted* (2,2)Bear* (3,2)Baby* | — | 10 Jelly Beans | Bear Morph lobs Inspire |
| Timmy's Wish | (1,1)Lion* (2,1)Lion* (2,2)Lion* | — | 1 Star Jelly | Lion Bees have a 10% chance to spawn a Shooting Star when gathering |
| Tri-Top Triad | (1,1)Bucko* (2,1)Vector* (3,1)Riley* | — | 1 Purple Potion | Triangulates spawn a Shooting Star for every Red or Blue Boost they collect |
| Wish Upon A Star | (1,2)Music* (1,3)Music* (2,1)Music* | — | 1 Glitter | Melody has a 25% chance to spawn a Shooting Star |
| Wish Upon a Mark | (1,1)Stubborn* (1,2)Shocked* (1,3)Cool* (1,4)Carpenter* | — | 1 Glitter | +10% White Pollen; Standing in a Mark for 5 seconds spawns a Shooting Star |
| Wishful Wealth | (1,1)Honey* (2,1)Honey* (3,2)Honey* | — | 50 Honeysuckle | Honey Gifts spawns a Shooting Star |

## Nectar (6)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Brilliant Blend | (1,3)Fuzzy (2,1)Commander (2,2)Diamond | Ability Rate | 1 Motivating Vial | +5% Motivating Nectar |
| Meal Replacement | (1,1)Rad (1,2)Honey (2,2)Fuzzy | Convert Amount | 1 Satisfying Vial | +5% Satisfying Nectar |
| Nectar Of The Gods | (1,1)Shy* (2,1)Fuzzy* (3,1)Shy* | Convert Amount | 1 Nectar Shower Vial | +5% Nectar |
| Pre-Workout | (1,1)Fuzzy (2,1)Rage (2,2)Lion | Attack | 1 Invigorating Vial | +5% Invigorating Nectar |
| Sleepy-Time Tea | (1,3)Baby (2,1)Exhausted (2,2)Fuzzy | Convert Amount | 1 Night Bell | +5% Comforting Nectar |
| Soda Sippers | (1,2)Bubble (1,3)Stubborn (2,1)Fuzzy | Convert Amount | 1 Refreshing Vial | +5% Refreshing Nectar |

## Tokens & utility (76)

| Name | Shape `(c,r)Bee` | Mutation | Discovery reward | Effect |
| --- | --- | --- | --- | --- |
| Balloon Barrage | (1,1)Bomber (2,1)Buoyant (3,2)Exhausted | Gather Amount | 5 Whirligig | +10% Bomb Pollen; +10% Lob Pollen; Hitting a Balloon with a Tidal Wave always lobs a Buzz Bomb+ |
| Blitzkrieg Pop | (1,2)Demo (1,3)Precise (2,1)Tadpole (2,2)Ninja (3,2)Hasty | Movespeed | 1 Black Balloon | Haste lobs Buzz Bomb; Haste spawns a Bubble on the Field |
| Blue Barrage | (1,1)Buoyant (1,2)Demo (1,3)Buoyant | Gather Amount | 3 Blue Extract | +10% Bomb Pollen; +10% Blue Bomb Pollen; Balloons lobs Blue Bomb when hit by a Lob |
| Blue Buds | (1,1)Bucko (1,2)Bumble (1,3)Shy | — | 1 Bloom Shaker | Blooms lob Blue Bomb+ |
| Bluems | (1,2)Basic (2,1)Cool (2,2)Shy | — | 1 Bloom Shaker | Blooms lob Blue Boost |
| Boom, Boom, Boom, Boom!! | (1,1)Commander* (2,1)Buoyant (3,2)Bomber* (4,2)Demo* | — | 1 Black Balloon | +10% Bomb Pollen; +10% Unique Instant Bomb Conversion; Bombs lob small copies of themselves |
| Boosted Bombs | (1,2)Bucko (2,1)Demo (3,2)Riley | Ability Rate | 3 Smooth Dice | +10% Bomb Pollen; Buzz Bombs have a 25-75% chance to lob Red or Blue Boost at random. Chance scales with bee lvl. |
| Bounce Brigade | (1,2)Buoyant (1,3)Demo (2,1)Bomber (2,2)Precise | — | 5 Jelly Beans | +2 Lob Bounces; +20% Lob Pollen |
| Boundary Bouncers | (1,2)Rascal (2,1)Carpenter (3,1)Exhausted | — | 5 Jelly Beans | +1 Lob Field Boundary Bounce; +20% Lob Pollen |
| Brave Bomber | (1,1)Brave (1,2)Demo (2,1)Demo (2,2)Brave | — | 5 Field Dice | Brave Bee lobs Buzz Bomb+ when Gathering |
| Brilliant Bombs | (1,2)Demo* (2,1)Bucko* (2,2)Diamond* | — | 1 Glitter | +10% Blue Pollen; +10% Bomb Pollen; Honey Gift lobs Buzz Bomb+ |
| Bubblegum Grenades | (1,2)Bubble (2,1)Stubborn* (2,2)Gummy (3,2)Demo | — | 1 Glue | +5% Honey Per Goo; Bubbles popped over Goo are empowered. They consume the Goo to collect more pollen, lob a Buzz Bomb+, and deal damage to nearby enemies. |
| Buzz Buds | (1,3)Shy (2,1)Shocked (2,2)Demo | — | 1 Bloom Shaker | Blooms lob Buzz Bomb+ |
| Buzzble Buddies | (1,2)Demo (1,3)Bubble (2,1)Bubble (2,2)Demo | — | 5 Field Dice | Bubbles have a 5% chance to lob Buzz Bomb+ |
| Call of The Pride | (1,1)Lion (2,1)Tabby (3,2)Lion | — | 3 Smooth Dice | Scratch causes every Lion Bee to lob a Buzz Bomb+ |
| Chain Of Command | (1,2)Commander* (2,1)Shocked* (3,1)Commander* | — | 1 Tropical Drink | Token Links lob Buzz Bomb |
| Cool Catchers | (1,1)Puppy (2,1)Cool (2,2)Frosty | — | 3 Jelly Beans | +1 Lob Bounce; +10% Lob Size; -10% Lob Speed |
| Crystal Snowballs | (1,1)Diamond (1,2)Diamond (2,1)Frosty | Convert Amount | 1 Glitter | +10% Convert Rate; +10% Blue Pollen; Honey Gift lobs Blue Bomb+ |
| Culling Polygons | (1,1)Spicy (2,1)Vector (3,1)Bubble | Energy | 5 Micro-Converter | +20% Triangulate Pollen; Every Flame or Bubble caught in a Triangulate is consumed to lob a Buzz Bomb+ |
| Dazzling Drain | (1,3)Buoyant* (2,2)Diamond* (3,2)Vector* (4,1)Diamond* | — | 1 Glitter | x1.05 Convert Rate; Diamond Drain lobs 3 Blue Bomb+; Diamond Drain lobs 3 Buzz Bomb+; Diamond Drain lobs 3 Inspires |
| Demo Derby | (1,3)Demo (2,1)Hasty (2,2)Demo (2,3)Hasty | — | 5 Field Dice | Haste lobs Buzz Bomb |
| Detonation Marks | (1,1)Demo (1,2)Honey (2,1)Bomber (2,2)Carpenter | — | 5 Micro-Converter | Marks lob Buzz Bomb when first activated |
| Distraction | (1,1)Demo (1,2)Demo (1,3)Looker (2,1)Looker | — | 5 Field Dice | Focus lobs Buzz Bomb |
| Double Time | (1,2)Stubborn* (2,1)Looker* (2,2)Digital* | — | 5 Jelly Beans | All Ability Tokens have a 10% chance to lob copies of themselves; x0.5 Ability Token Lifespan |
| Duping Dippers | (1,2)Digital (2,1)Basic (2,2)Shy | Ability Rate | 1 Caustic Wax | Bees lob one of their abilities when sipping from a Planter |
| Epic Jugglers | (1,1)Shocked (1,2)Frosty (1,3)Exhausted (1,4)Commander | Ability Rate | 1 Loaded Dice | +10% Lob Pollen; +10% Unique Lob Instant Conversion; +100% Epic Bee Ability Rate; Epic Bees lob Abilities instead of making Ability Tokens |
| Explosively Cool | (1,2)Cool (2,1)Bomber (3,2)Cool | — | 2 Blue Extract | +10% chance for Blue Boost to lob Buzz Bomb |
| Fast Fetchers | (1,2)Hasty (2,1)Puppy (3,1)Demo | Movespeed | 3 Oil | +50% Lob Pollen; +25% Lob Speed |
| Fighter Jet | (1,4)Vector* (2,1)Commander* (2,2)Carpenter* (2,3)Precise* (3,4)Vector* | Movespeed | 1 White Balloon | +10% White Pollen; +10% White Field Capacity; +10% Unique Instant Conversion; Triangulates lob Buzz Bomb+ |
| Flames of Fury | (1,1)Spicy* (2,1)Rage* (3,1)Spicy* | Critical Chance | 3 Red Balloon | +10% Flame Pollen; Inferno lobs Rage; Rage grants +10% Flame Pollen per stack |
| Frisbee Team | (1,1)Bucko (2,1)Commander (3,1)Puppy | — | 1 Atomic Treat | +20% chance for Blue Boost to lob Buzz Bomb |
| Frog's Farewell | (1,1)Tadpole (1,2)Tadpole (2,1)Tadpole (2,2)Bomber | Gather Amount | 1 Swirled Wax | +10% Bubble Pollen; +10% Bomb Pollen; Frogs lob Blue Bomb+ when they despawn; Gifted Frogs have a 5% chance to lob Inspire when they despawn |
| Furry Frenzy | (1,1)Fuzzy (2,1)Bear (3,1)Lion | — | 1 Bloom Shaker | +20% chance for Buzz Bomb to lob Buzz Bomb |
| Gummy Force | (1,2)Commander* (1,3)Precise* (2,1)Bomber* (2,3)Gummy* | — | 3 Glue | +5% Honey Per Goo; Bombs lob Globs |
| Honey Buds | (1,3)Shy (2,1)Stubborn (2,2)Honey | — | 3 Enzymes | +10% Honey From Tokens; Blooms lob Honey Gift |
| Honey Fountain | (1,1)Carpenter (2,1)Stubborn (2,2)Honey | — | 3 Oil | Honey Marks lob Honey Gift when first activated |
| Hot Potato | (1,2)Demon* (1,3)Fire* (2,1)Fuzzy* (2,2)Demon* | — | 3 Red Extract | Fuzz Bombs lob Inferno |
| Hyper Pop | (1,2)Tadpole* (1,3)Stubborn* (2,1)Music* | Energy | 5 Pink Balloon | +10% Bubble Pollen; Melody spawns 2 Bubbles on the field |
| Jugglers | (1,1)Bomber (1,2)Puppy (1,3)Bomber | — | 1 Atomic Treat | +1 Lob Bounce; Fetch lobs Buzz Bomb |
| Knock On Wood | (1,1)Carpenter (2,1)Commander (2,2)Basic | — | 10 Coconut | +10% Bomb Pollen; Catching a Coconut lobs a Buzz Bomb+ |
| Leafy Landmines | (1,1)Bomber (1,2)Looker (2,1)Rascal | — | 3 Jelly Beans | Leaves lob Buzz Bomb+ |
| Liquid Gold | (1,1)Diamond* (2,1)Tadpole* (2,2)Honey* | — | 2 Oil | +1 Lob Field Boundary Bounce; Golden Bubbles lob Honey Gift |
| Lobbing Links | (1,3)Rage (2,1)Exhausted (2,2)Music (3,3)Shocked | — | 5 Whirligig | Token Link lobs Buzz Bomb |
| Lobflation | (1,1)Buoyant (1,2)Honey (2,2)Buoyant | — | 1 White Balloon | +10% Capacity; +25% Lob Size |
| Mischief Maker | (1,1)Rascal (1,2)Rascal (2,1)Rascal | — | 1 Red Balloon | +1 Lob Bounce; Defeating an enemy on a field lobs a Red Bomb |
| Molotovers | (1,2)Rascal (2,1)Demo (3,2)Demon | — | 1 Loaded Dice | +20% chance for Red Bomb to lob Red Bomb |
| Money Mark | (1,1)Honey (1,2)Stubborn (1,3)Honey | — | 10 Honeysuckle | Pollen Marks lob Honey Gift when first activated |
| My Mixtape | (1,2)Spicy (1,3)Fire (2,1)Music | — | 3 Red Balloon | Melody has a 5% chance to lob Inferno |
| Myth-O-Logy | (1,2)Precise (1,3)Tadpole (2,1)Fuzzy (2,3)Vector (3,2)Buoyant (3,3)Spicy | — | 1 Super Smoothie | x1.1 Capacity; Mythic Bees have a 5% chance to lob copies of their ability when spawning an Ability Token |
| Natural Disaster | (1,1)Demo (2,1)Demon (2,2)Windy | — | 5 Stinger | Tornado lobs Buzz Bombs+ |
| On The Mark | (1,1)Carpenter* (2,1)Carpenter* (3,2)Fuzzy* | — | 3 Glue | Hitting a Mark with a Petal Shuriken, Gummyball, or Tidal Wave lobs Buzz Bomb |
| Out Of Reach | (1,1)Shocked* (1,2)Exhausted* (2,2)Rage* | — | 1 Atomic Treat | +25% Lob Pollen; Token Link no longer collects Tokens; Token Link lobs Buzz Bomb+ twice |
| Peekaboo | (1,2)Shocked (2,1)Baby (3,1)Looker | — | 5 Field Dice | Baby Love lobs Buzz Bomb |
| Petals in the Wind | (1,1)Fuzzy* (1,2)Shy* (2,2)Windy* | — | 1 Bloom Shaker | Blooms have a 5%-75% chance to lob White Boost. Chance increases with Bloom Level. |
| Prairie Dogs | (1,1)Looker (1,2)Commander (1,3)Puppy | — | 1 Atomic Treat | Fetch lobs Focus |
| Pyronado | (1,1)Demon (2,1)Windy (2,2)Fire (3,1)Spicy | — | 1 Atomic Treat | Flames hit by Tornado lob Red Bombs |
| Rascal Traps | (1,1)Rascal (1,2)Shy (2,1)Basic | — | 1 Bloom Shaker | +1 Lob Field Boundary Bounce; +10% Red Bomb Pollen; Blooms lob Red Bomb |
| Ray Of Light | (1,1)Fuzzy (1,2)Photon* (1,3)Fuzzy | — | 2 Glue | Beamstorm fully Pollinates hit flowers |
| Red Buds | (1,1)Riley (1,2)Rad (1,3)Shy | — | 1 Bloom Shaker | Blooms lob Red Boost |
| Red Riches | (1,1)Diamond (2,1)Diamond (3,2)Riley | Convert Amount | 3 Red Balloon | +10% Red Pollen; +10% Honey From Tokens; Honey Gift lobs Red Boost |
| Secret Assault | (1,1)Ninja (1,2)Ninja (2,2)Ninja | — | 5 Stinger | Ninja Bees have a 50% chance to lob Blue Bomb when gathering |
| Shuriken Shards | (1,1)Ninja* (2,1)Bubble* (3,2)Ninja* | — | 3 Blue Extract | Popping a Bubble with a Petal Shuriken or Tidal Wave lobs a Blue Bomb |
| Snowball Fighters | (1,1)Bumble (2,1)Frosty (3,1)Ninja | — | 3 Blue Extract | +20% chance for Blue Bomb to lob Blue Bomb |
| Spelunky Pup | (1,1)Honey (2,1)Puppy (3,1)Rascal | — | 1 Atomic Treat | Puppy Love lobs Treats |
| Stuck In Our Ways | (1,2)Stubborn (2,1)Demo (3,1)Stubborn | — | 1 Glue | Pollen Marks lob Buzz Bomb+ when first activated |
| Super Rangers | (1,2)Crimson* (2,1)Photon* (3,2)Cobalt* | — | 1 Super Smoothie | Photon Bee learns Colorless Pulse; Colorless Pulse lobs Red and Blue Pulse; +25% Instant Pulse Conversion |
| The Handsome | (1,2)Honey (2,1)Honey (3,1)Honey | — | 25 Honeysuckle | Honey Gift has a 75% chance to lob Honey Gift |
| The Kindlers | (1,3)Shy* (2,1)Carpenter* (2,2)Fire* | Gather Amount | 3 Red Balloon | Catching a Bloom Petal has a 50% chance to spawn a Flame on the field |
| The Pluckers | (1,3)Shy* (2,1)Tadpole (2,2)Tadpole (3,1)Stubborn* | — | 5 Pink Balloon | +10% Bubble Pollen; Catching a Bloom Petal spawns a Bubble on the field |
| Tiny Dancers | (1,2)Precise (2,1)Baby (3,1)Bomber | Gather Amount | 1 Tropical Drink | +50% Lob Pollen; -40% Lob Size |
| Tis The Season | (1,2)Frosty* (2,1)Frosty* (2,2)Festive* (3,2)Frosty* | — | 10 Snowflake | Festive Gift lobs Snowflakes (during Beesmas Only) |
| Traitor | (1,2)Demon (2,1)Riley (3,1)Bubble | — | 3 Hard Wax | Bubbles have a 10% chance to lob Red Bomb |
| Trampoline | (1,1)Vector (1,2)Demo (1,3)Vector | — | 10 Coconut | +1 Lob Field Boundary Bounce; +10% Triangulate Pollen; Lobs bounce off of Triangulates |
| Tri-Toss | (1,1)Demo (1,2)Vector (2,1)Commander | — | 1 Loaded Dice | +10% White Pollen; Buzz Bombs collected with Triangulate lob Buzz Bomb+ |
| Winds Of Wealth | (1,1)Honey* (1,2)Windy* (1,3)Diamond* | — | 1 Glitter | Honey Gift lobs White Boost |
| Yellow Magic Orchestra | (1,2)Hasty (1,3)Honey (2,1)Music | — | 3 Enzymes | Melody grants +25% Honey From Tokens; Melody has a 25% chance to lob Honey Gift |
