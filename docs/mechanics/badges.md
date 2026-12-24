# Badges

## Sets and tiers

- Sets: `t11.Badges.GetSets()` (`ReplicatedStorage.Badges`).
  Confidence: Confirmed (client).
- Set data: `t11.Badges.GetSetData(set, stats)` returns `LastTier`,
  `NextTier`, `TierName`, `CurrentAmount`, `GoalAmount`, `PercentProgress`
  (44511–44531, 56183–56190). Confidence: Confirmed (client).
- Tier order (Atlas list, index 1…5): Cadet, Hotshot, Ace, Master,
  Grandmaster (44514–44520, 56222–56228). Confidence: Confirmed (client).
- Player state: `stats.Badges[set]` is the tier number; `.Goo >= 2` means Goo
  Hotshot (52550). Confidence: Confirmed (client).
- Claim: `Events.BadgeEvent:FireServer("Collect", set)` when
  `NextTier` exists and `PercentProgress == 1` (56186–56188).
  Confidence: Confirmed (client).

## Rules used by Atlas

- Badge set names mirror fields: `k` with `" Field"`, `" Patch"`,
  `" Forest"` removed maps to the set name (56246–56247).
  Confidence: Confirmed (client).
- Auto farm picks the badge with the lowest pollen needed or the highest
  tier (56253–56260). Confidence: Confirmed (client).
- Gate check for Gummy Bear shop: `bees >= 15` and `Badges.Goo >= 2`
  (52546–52553). Confidence: Confirmed (client).
- Badge bonuses: Goo Badge gives +2–10% Honey Per Pollen (Wiki,
  /wiki/honey-per-pollen/); Cactus Badge gives +5% Instant Conversion
  (Wiki, /wiki/instant-conversion/).
- Total badge count on the wiki: 155 badges including inactive ones.
  Confidence: Wiki.

## Unknowns

- Full set list and per-tier goals: read from the `Badges` module at runtime.
  Confidence: client data.
- Sum of `stats.Badges` values as "total badges": Model. Verify in game.
