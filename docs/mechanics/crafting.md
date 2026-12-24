# Crafting

## Blender recipes

- Recipe table: `t11.BlenderRecipes` (`ReplicatedStorage.BlenderRecipes`,
  `GetBlenderRecipe` = `.Get`). Confidence: Confirmed (client).
- Recipe names known to Atlas (`atlas1.2.lua` 54553–54558):
  RedExtract, BlueExtract, Enzymes, Oil, Glue, TropicalDrink, Gumdrops,
  MoonCharm, Glitter, StarJelly, PurplePotion, SoftWax, HardWax, SwirledWax,
  CausticWax, FieldDice, SmoothDice, LoadedDice, SuperSmoothie, Turpentine.
  Confidence: Confirmed (client).
- Queue row rule: recipe name in the list, `Count` integer 1…2147483647
  (`blender.valid`, 54561–54564). Confidence: Confirmed (client).

## Progress and time

- Active job: `stats.BlenderState`. Time left via
  `t3.blender.progress(stats, job)` → `done, left` seconds (65666–65672,
  54699+). Confidence: Confirmed (client).
- Timer is shown as `Recipe done/count HH:MM:SS` (65670–65671).
  Confidence: Confirmed (client).
- Craft time estimate covers new batches only and includes offline progress
  (`docs/code.md`). Confidence: Confirmed (client).

## Craft chain

- Craft Chain expands a recipe or equipment into steps, using stock and
  expected results of queued orders; shared ingredients go first
  (`t3.blender.catalog.plan`, 65026–65133). Confidence: Confirmed (client).
- Missing raw materials are shown; queue steps still wait for supplies.
  Confidence: Confirmed (client).
- Counting rule: numeric `Eggs` counts, other packages via
  `ItemPackages.PlayerHas` (`docs/code.md`). Confidence: Confirmed (client).

## Formulas for the calculator

- Steps: `batches = ceil(amount / resultPerBatch)` (Model).
- Ingredient need: `need = batches × perBatch − stock` (Model).
- Total time: `sum(batches × secondsPerBatch)` (Model).
- Confidence: Model; coefficients come from `BlenderRecipes` at runtime.

## Unknowns

- Per-recipe craft seconds and output counts: read from `t11.BlenderRecipes`.
  Confidence: client data.
