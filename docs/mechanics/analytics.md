# Atlas analytics formulas

All formulas here are **Model** unless a line says Confirmed.

## Definitions

- `ElapsedSeconds = os.time() − startTime` (use `os.clock()` for short spans).
- `HoneyGained = HoneyNow − HoneyAtStart`.
- `HoneySpent`: sum of negative honey deltas in the session.
- `PollenGained`: sum of positive `CoreStats.Pollen` deltas.
- Keep history bounded (for example 120 samples). Confidence: Model.

## Formulas

| Metric | Formula |
| --- | --- |
| HoneyPerHour | `HoneyGained / (ElapsedSeconds / 3600)` |
| HoneyPerMinute | `HoneyGained / (ElapsedSeconds / 60)` |
| PollenPerSecond | `PollenGained / ElapsedSeconds` |
| NetHoney | `HoneyGained − HoneySpent` |
| BackpackFill | `PollenNow / Capacity × 100` |
| GoalProgress | `Current / Target × 100` |
| GoalETA | `(Target − Current) / AverageIncomePerSecond` |
| EfficiencyGain | `(NewRate − OldRate) / OldRate × 100` |
| ResourcePerHour | `ResourceGained / (ElapsedSeconds / 3600)` |

## Guards

- Zero or missing divisor → show `--`, never divide.
- `ElapsedSeconds < 5` → show `--` for rates (session too short).
- Negative honey deltas count as spent, not as negative gain.
- Capacity `<= 0` → fill `--`.
- OldRate `<= 0` → efficiency `--`.
- Clamp percentages to 0…100 where the UI shows a bar.

Confidence: Model.

## Existing code lines

- `Session Honey = Honey.Value − Value` (71453), `Value` set at 71438.
- `Honey Per Hour` on Home: `v5083 / v5082 * 3600` (71458).
- Webhook session fields: `session_total = HoneyNow − Value`,
  `session_time = os.time() − start` (44937–44938).
- Backpack fill: `floor(Pollen / Capacity × 100)`, clamped to 100
  (45188–45192).
- `honey_average` and `hour_increase`: 44939–44944.

Confidence: Confirmed (client).

## Activity buckets

- Existing buckets: `status_changes` values 1 gather, 2 convert, 3 other;
  times summed per hour (`atlas1.2.lua` 45060–45076).
- Planned categories: gather, convert, travel, combat, planters, quests,
  crafting, idle, other. Source of classification: `t1.task1.name` and
  player movement. Confidence: Model (estimate, not a game fact).

## History

- One record per finished session: time, seconds, honey, HPH, pollen,
  items. Limit 30. Confidence: Model.
