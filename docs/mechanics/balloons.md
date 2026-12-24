# Hive balloon

## Reading the balloon

- Balloons live in `workspace.Balloons.HiveBalloons` (43529, 45275).
  Confidence: Confirmed (client).
- Own balloon: `BalloonRoot.Position.X == LocalPlayer.SpawnPos.Value.Position.X`
  (43532, 45289). Confidence: Confirmed (client).
- Balloon pollen: `BalloonBody.GuiAttach.Gui.Bar.TextLabel.Text` with commas
  stripped and `tonumber` (43534–43536, 45293–45294). Confidence: Confirmed (client).
- Balloon Blessing stacks: second value of
  `BuffTile.GetBuffInfo("Balloon Blessing")` (43527, 43542).
  Confidence: Confirmed (client).

## Formula used by Atlas

- Webhook line: `Pollen: <pollen>` and `Blessing: x<stacks>` (43542).
  Confidence: Confirmed (client).
- Balloon conversion in Atlas (Model): convert when pollen reaches
  `Capacity - balloon` or `convertHiveBalloonAt` percent (`t12.convert`:
  `convertHiveBalloon`, `convertHiveBalloonAt`, `alwaysConvertBalloon`,
  `convert6xBubbleBloat`, `useEnzymesBalloon`). Confidence: Confirmed (client)
  for the settings; Model for the threshold math.

## Unknowns

- Balloon capacity formula and Blessing multiplier per stack: not in the repo.
  Confidence: unknown.
