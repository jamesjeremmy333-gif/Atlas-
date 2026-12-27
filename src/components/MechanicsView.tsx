import { useMemo, useState } from 'react';
import { formatShortNumber } from '../data/atlasData';
import {
  BOND_THRESHOLDS,
  calcNectarBuff,
  NECTAR_PRESETS,
  NECTAR_SPECS,
  PROBABILITY_PRESETS,
} from '../data/mechanicsData';

type CalcTab = 'nectar' | 'prob' | 'honey' | 'bond' | 'craft';

export function MechanicsView() {
  const [tab, setTab] = useState<CalcTab>('nectar');

  // Nectar scaling state (0.25h steps matching atlas1.2.lua sliders)
  const [nectarHours, setNectarHours] = useState<Record<string, number>>({
    Comforting: 18,
    Motivating: 12,
    Satisfying: 16,
    Refreshing: 10,
    Invigorating: 8,
  });

  // Probability state
  const [probP, setProbP] = useState<number>(1 / 250);
  const [probN, setProbN] = useState<number>(250);
  const [probTarget, setProbTarget] = useState<number>(0.9);
  const [probCostPerTry, setProbCostPerTry] = useState<number>(1000000);

  // Honey & Instant Conversion state
  const [pollenInput, setPollenInput] = useState<number>(1000000);
  const [hppPercent, setHppPercent] = useState<number>(110);
  const [regularIC, setRegularIC] = useState<number>(35);
  const [uniqueICList, setUniqueICList] = useState<string>('50, 20');

  // Bond & Treat cost state
  const [bondPerBee, setBondPerBee] = useState<number>(10);
  const [numBees, setNumBees] = useState<number>(50);
  const [treatsInInv, setTreatsInInv] = useState<number>(0);
  const [hasGiftedPuppy, setHasGiftedPuppy] = useState<boolean>(false);
  const [hasMoonAmulet, setHasMoonAmulet] = useState<boolean>(false);
  const [hasReindeerAntlers, setHasReindeerAntlers] = useState<boolean>(false);

  // Craft batch calculator (Model formula from docs/mechanics/crafting.md)
  const [craftAmount, setCraftAmount] = useState<number>(50);
  const [craftPerBatch, setCraftPerBatch] = useState<number>(1);
  const [craftIngredientPerBatch, setCraftIngredientPerBatch] = useState<number>(50);
  const [craftIngredientStock, setCraftIngredientStock] = useState<number>(1200);
  const [craftSecondsPerBatch, setCraftSecondsPerBatch] = useState<number>(300);

  const probResults = useMemo(() => {
    const p = Math.max(0, Math.min(1, probP));
    const n = Math.max(0, Math.floor(probN));
    const target = Math.max(0.0001, Math.min(0.9999, probTarget));
    if (p <= 0) {
      return { chance: 0, expected: Infinity, required: Infinity, cost: Infinity };
    }
    if (p >= 1) {
      return { chance: 1, expected: 1, required: 1, cost: probCostPerTry };
    }
    const chance = 1 - Math.pow(1 - p, n);
    const expected = 1 / p;
    const required = Math.ceil(Math.log(1 - target) / Math.log(1 - p));
    const cost = expected * probCostPerTry;
    return { chance, expected, required, cost };
  }, [probP, probN, probTarget, probCostPerTry]);

  const icResults = useMemo(() => {
    const uniqueParts = uniqueICList
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((v) => Number.isFinite(v) && v >= 0 && v <= 100);
    const uniqueCombined =
      (1 - uniqueParts.reduce((acc, pct) => acc * (1 - pct / 100), 1)) * 100;
    const x = Math.min(99.9, Math.max(0, regularIC));
    const extraCapFactor = x / (100 - x);
    return {
      honey: pollenInput * (hppPercent / 100),
      uniqueCombined,
      extraCapFactor,
    };
  }, [pollenInput, hppPercent, regularIC, uniqueICList]);

  const bondResults = useMemo(() => {
    const bonusMult =
      1 + (hasGiftedPuppy ? 0.2 : 0) + (hasMoonAmulet ? 0.1 : 0) + (hasReindeerAntlers ? 0.03 : 0);
    const treatsNeeded = (10 * bondPerBee * numBees) / bonusMult - treatsInInv;
    const cost = Math.max(0, treatsNeeded) * 10000;
    return { bonusMult, treatsNeeded: Math.max(0, treatsNeeded), cost };
  }, [bondPerBee, numBees, treatsInInv, hasGiftedPuppy, hasMoonAmulet, hasReindeerAntlers]);

  const craftResults = useMemo(() => {
    const perBatch = Math.max(1, craftPerBatch);
    const batches = Math.ceil(Math.max(0, craftAmount) / perBatch);
    const totalIngredientNeed = batches * craftIngredientPerBatch;
    const missingIngredient = Math.max(0, totalIngredientNeed - craftIngredientStock);
    const totalSeconds = batches * craftSecondsPerBatch;
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return {
      batches,
      totalIngredientNeed,
      missingIngredient,
      timeLabel: `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`,
    };
  }, [craftAmount, craftPerBatch, craftIngredientPerBatch, craftIngredientStock, craftSecondsPerBatch]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1 rounded-xl border border-[#242c3b] bg-[#141923] p-2">
        {(
          [
            ['nectar', 'Nectar Scaling'],
            ['prob', 'Probabilities'],
            ['honey', 'Honey & Instant Conv.'],
            ['bond', 'Bond & Treat Cost'],
            ['craft', 'Craft Batching'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              tab === id ? 'bg-[#294a7a] text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Nectar Scaling */}
      {tab === 'nectar' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Nectar Scaling Formula</h3>
              <p className="font-mono text-xs text-sky-300 mt-0.5">
                Buff = min + (max − min) × (t / 86400)^0.7
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-slate-400">
              <span>Priority presets:</span>
              {(['Blue', 'Red', 'White'] as const).map((hive) => (
                <span
                  key={hive}
                  title={NECTAR_PRESETS[hive].join(' > ')}
                  className="rounded border border-[#283347] bg-[#0e1116] px-2 py-0.5 text-slate-300 cursor-help"
                >
                  {hive}: {NECTAR_PRESETS[hive][0]} first
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {NECTAR_SPECS.map((spec) => {
              const hours = nectarHours[spec.name] ?? 0;
              const seconds = hours * 3600;
              return (
                <div
                  key={spec.name}
                  className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: spec.accent }}
                        />
                        {spec.name} Nectar
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {spec.fields.join(', ')}
                      </div>
                    </div>
                    <span className="font-mono text-sm font-semibold text-white">
                      {hours.toFixed(2)} h
                    </span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={24}
                    step={0.25}
                    value={hours}
                    onChange={(e) =>
                      setNectarHours((prev) => ({
                        ...prev,
                        [spec.name]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#3b82f6]"
                  />

                  <div className="space-y-1.5 border-t border-[#202736] pt-2.5">
                    {spec.buffs.map((buff) => {
                      const val = calcNectarBuff(buff.min, buff.max, seconds);
                      return (
                        <div
                          key={buff.label}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-slate-400">{buff.label}</span>
                          <span className="font-mono font-medium text-slate-100">
                            {buff.unit === 'x' ? `×${val.toFixed(3)}` : `+${val.toFixed(2)}%`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Probabilities */}
      {tab === 'prob' && (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-white">Drop & Roll Probability Calculator</h3>
              <p className="font-mono text-xs text-sky-300 mt-0.5">
                P = 1 − (1 − p)^N · E[N] = 1/p · Req = ceil(ln(1 − Target) / ln(1 − p))
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1 text-xs text-slate-400">
                <span>Success chance per try (p, 0–1)</span>
                <input
                  type="number"
                  step="0.0001"
                  value={probP}
                  onChange={(e) => setProbP(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs text-slate-400">
                <span>Number of tries (N)</span>
                <input
                  type="number"
                  min={0}
                  value={probN}
                  onChange={(e) => setProbN(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs text-slate-400">
                <span>Target chance (0–0.9999)</span>
                <input
                  type="number"
                  step="0.01"
                  min={0.01}
                  max={0.9999}
                  value={probTarget}
                  onChange={(e) => setProbTarget(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs text-slate-400">
                <span>Honey / Cost per try</span>
                <input
                  type="number"
                  min={0}
                  value={probCostPerTry}
                  onChange={(e) => setProbCostPerTry(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-[#202736] pt-4">
              <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                <div className="text-[11px] text-slate-500">At least 1 in N tries</div>
                <div className="mt-1 font-mono text-lg font-semibold text-emerald-300">
                  {(probResults.chance * 100).toFixed(2)}%
                </div>
              </div>
              <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                <div className="text-[11px] text-slate-500">Mean tries (1/p)</div>
                <div className="mt-1 font-mono text-lg font-semibold text-white">
                  {Number.isFinite(probResults.expected)
                    ? Math.round(probResults.expected).toLocaleString()
                    : '—'}
                </div>
              </div>
              <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                <div className="text-[11px] text-slate-500">
                  Tries for {Math.round(probTarget * 100)}%
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-sky-300">
                  {Number.isFinite(probResults.required)
                    ? probResults.required.toLocaleString()
                    : '—'}
                </div>
              </div>
              <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                <div className="text-[11px] text-slate-500">Expected cost</div>
                <div className="mt-1 font-mono text-lg font-semibold text-amber-300">
                  {Number.isFinite(probResults.cost) ? formatShortNumber(probResults.cost) : '—'}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Wiki Odds Presets
            </h4>
            <div className="max-h-80 space-y-1.5 overflow-y-auto pr-1">
              {PROBABILITY_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => {
                    setProbP(preset.p);
                    setProbN(Math.round(1 / preset.p));
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-lg border border-[#222a38] bg-[#0e1116] px-3 py-2 text-left text-xs transition hover:border-[#3b82f6]"
                >
                  <span className="text-slate-200">{preset.label}</span>
                  <span className="font-mono text-sky-300 whitespace-nowrap">{preset.note}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Honey & Instant Conversion */}
      {tab === 'honey' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Honey Per Pollen</h3>
              <p className="font-mono text-xs text-sky-300 mt-0.5">Honey = Pollen × (HPP / 100)</p>
            </div>
            <label className="block space-y-1 text-xs text-slate-400">
              <span>Pollen collected</span>
              <input
                type="number"
                min={0}
                value={pollenInput}
                onChange={(e) => setPollenInput(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <label className="block space-y-1 text-xs text-slate-400">
              <span>Honey Per Pollen (%)</span>
              <input
                type="number"
                min={100}
                value={hppPercent}
                onChange={(e) => setHppPercent(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/8 p-3 flex items-center justify-between">
              <span className="text-xs text-amber-200">Estimated Honey</span>
              <span className="font-mono text-lg font-semibold text-amber-300">
                {formatShortNumber(icResults.honey)}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Instant Conversion</h3>
              <p className="font-mono text-xs text-sky-300 mt-0.5">
                Extra effective capacity = x / (100 − x)
              </p>
            </div>
            <label className="block space-y-1 text-xs text-slate-400">
              <span>Total Instant Conversion (%)</span>
              <input
                type="number"
                min={0}
                max={99}
                value={regularIC}
                onChange={(e) => setRegularIC(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">Extra effective capacity</span>
              <span className="font-mono text-base font-semibold text-emerald-300">
                +{(icResults.extraCapFactor * 100).toFixed(1)}%
              </span>
            </div>

            <label className="block space-y-1 text-xs text-slate-400 border-t border-[#202736] pt-3">
              <span>Unique IC sources (comma-separated %, multiplicative)</span>
              <input
                type="text"
                value={uniqueICList}
                onChange={(e) => setUniqueICList(e.target.value)}
                placeholder="50, 50"
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">Combined Unique IC</span>
              <span className="font-mono text-base font-semibold text-sky-300">
                {icResults.uniqueCombined.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Bond & Treat Cost */}
      {tab === 'bond' && (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Bond & Treat Cost Calculator</h3>
              <p className="font-mono text-xs text-sky-300 mt-0.5">
                Cost = (10 × BondForNextLevel × Bees / BondFromTreats − Treats) × 10,000
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="space-y-1 text-xs text-slate-400">
                <span>Bond for next level (per bee)</span>
                <input
                  type="number"
                  min={0}
                  value={bondPerBee}
                  onChange={(e) => setBondPerBee(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs text-slate-400">
                <span>Number of bees</span>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={numBees}
                  onChange={(e) => setNumBees(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs text-slate-400">
                <span>Treats in inventory</span>
                <input
                  type="number"
                  min={0}
                  value={treatsInInv}
                  onChange={(e) => setTreatsInInv(Number(e.target.value))}
                  className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-3 text-xs text-slate-300">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={hasGiftedPuppy}
                  onChange={(e) => setHasGiftedPuppy(e.target.checked)}
                  className="accent-[#3b82f6]"
                />
                Gifted Puppy Bee (+20%)
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={hasMoonAmulet}
                  onChange={(e) => setHasMoonAmulet(e.target.checked)}
                  className="accent-[#3b82f6]"
                />
                Moon Amulet (+10%)
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={hasReindeerAntlers}
                  onChange={(e) => setHasReindeerAntlers(e.target.checked)}
                  className="accent-[#3b82f6]"
                />
                Reindeer Antlers (+3%)
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-[#202736] pt-4">
              <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                <div className="text-[11px] text-slate-500">Bond multiplier</div>
                <div className="mt-1 font-mono text-lg font-semibold text-sky-300">
                  {Math.round(bondResults.bonusMult * 100)}%
                </div>
              </div>
              <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                <div className="text-[11px] text-slate-500">Treats to buy</div>
                <div className="mt-1 font-mono text-lg font-semibold text-white">
                  {formatShortNumber(bondResults.treatsNeeded)}
                </div>
              </div>
              <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                <div className="text-[11px] text-slate-500">Honey cost (10k/ea)</div>
                <div className="mt-1 font-mono text-lg font-semibold text-amber-300">
                  {formatShortNumber(bondResults.cost)}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Documented Bond Thresholds
            </h4>
            <table className="w-full text-left text-xs">
              <thead className="text-slate-500">
                <tr>
                  <th className="py-1">Level</th>
                  <th className="py-1 text-right">Bond</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e2633]">
                {BOND_THRESHOLDS.map((row) => (
                  <tr
                    key={row.level}
                    onClick={() => row.bond !== null && setBondPerBee(row.bond)}
                    className="cursor-pointer hover:bg-[#1a2230]"
                  >
                    <td className="py-1.5 text-slate-200">
                      Lvl {row.level}
                      {row.note ? <div className="text-[10px] text-slate-500">{row.note}</div> : null}
                    </td>
                    <td className="py-1.5 text-right font-mono text-sky-300">
                      {row.bond !== null ? row.bond.toLocaleString() : 'Unknown'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Craft Batching */}
      {tab === 'craft' && (
        <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-5 max-w-3xl">
          <div>
            <h3 className="text-sm font-semibold text-white">Blender Craft Batch Calculator</h3>
            <p className="font-mono text-xs text-sky-300 mt-0.5">
              batches = ceil(amount / resultPerBatch) · need = batches × perBatch − stock
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Exact per-recipe ingredient tables live inside Roblox client BlenderRecipes, so enter recipe values directly.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="space-y-1 text-xs text-slate-400">
              <span>Target amount to craft</span>
              <input
                type="number"
                min={0}
                value={craftAmount}
                onChange={(e) => setCraftAmount(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <label className="space-y-1 text-xs text-slate-400">
              <span>Output per batch</span>
              <input
                type="number"
                min={1}
                value={craftPerBatch}
                onChange={(e) => setCraftPerBatch(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <label className="space-y-1 text-xs text-slate-400">
              <span>Seconds per batch</span>
              <input
                type="number"
                min={0}
                value={craftSecondsPerBatch}
                onChange={(e) => setCraftSecondsPerBatch(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <label className="space-y-1 text-xs text-slate-400">
              <span>Ingredient per batch</span>
              <input
                type="number"
                min={0}
                value={craftIngredientPerBatch}
                onChange={(e) => setCraftIngredientPerBatch(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
            <label className="space-y-1 text-xs text-slate-400">
              <span>Ingredient in stock</span>
              <input
                type="number"
                min={0}
                value={craftIngredientStock}
                onChange={(e) => setCraftIngredientStock(Number(e.target.value))}
                className="w-full rounded-lg border border-[#263042] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-[#202736] pt-4">
            <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
              <div className="text-[11px] text-slate-500">Batches</div>
              <div className="mt-1 font-mono text-lg font-semibold text-white">
                {craftResults.batches.toLocaleString()}
              </div>
            </div>
            <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
              <div className="text-[11px] text-slate-500">Total ingredient need</div>
              <div className="mt-1 font-mono text-lg font-semibold text-slate-200">
                {craftResults.totalIngredientNeed.toLocaleString()}
              </div>
            </div>
            <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
              <div className="text-[11px] text-slate-500">Missing ingredient</div>
              <div
                className={`mt-1 font-mono text-lg font-semibold ${
                  craftResults.missingIngredient === 0 ? 'text-emerald-300' : 'text-orange-300'
                }`}
              >
                {craftResults.missingIngredient.toLocaleString()}
              </div>
            </div>
            <div className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
              <div className="text-[11px] text-slate-500">Craft time (HH:MM:SS)</div>
              <div className="mt-1 font-mono text-lg font-semibold text-sky-300">
                {craftResults.timeLabel}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
