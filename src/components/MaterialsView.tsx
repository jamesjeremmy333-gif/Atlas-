import { useMemo, useState } from 'react';
import { AlertTriangle, Search } from 'lucide-react';
import {
  MATERIAL_KINDS,
  MATERIAL_SOURCES,
  NEEDS_VERIFICATION,
  PLANTER_DROPS,
  PLANTER_INFO,
  SourceKind,
} from '../data/materialsData';
import { PlayerSnapshot } from '../lib/progressionEngine';
import { SpriteIcon } from './SpriteIcon';

interface MaterialsViewProps {
  snapshot: PlayerSnapshot;
  onUpdateMaterialCount: (key: string, value: number | null) => void;
}

type SubTab = 'sources' | 'drops' | 'planters';

export function MaterialsView({ snapshot, onUpdateMaterialCount }: MaterialsViewProps) {
  const [subTab, setSubTab] = useState<SubTab>('sources');
  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'All' | SourceKind>('All');
  const [planterFilter, setPlanterFilter] = useState('All');

  const filteredMaterials = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MATERIAL_SOURCES.filter((item) => {
      if (kindFilter !== 'All' && !item.kinds.includes(kindFilter)) return false;
      if (
        q &&
        !item.key.toLowerCase().includes(q) &&
        !item.sources.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, kindFilter]);

  const planterNames = useMemo(
    () => ['All', ...Array.from(new Set(PLANTER_DROPS.map((d) => d.planter)))],
    []
  );

  const filteredDrops = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLANTER_DROPS.filter((d) => {
      if (planterFilter !== 'All' && d.planter !== planterFilter) return false;
      if (
        q &&
        !d.planter.toLowerCase().includes(q) &&
        !d.drop.toLowerCase().includes(q) &&
        !d.fields.join(' ').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, planterFilter]);

  return (
    <div className="space-y-5">
      {/* Header Controls */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#242c3b] bg-[#141923] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 rounded-lg border border-[#222a38] bg-[#0e1116] p-1">
          <button
            onClick={() => setSubTab('sources')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              subTab === 'sources'
                ? 'bg-[#294a7a] text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Material Sources ({MATERIAL_SOURCES.length})
          </button>
          <button
            onClick={() => setSubTab('drops')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              subTab === 'drops'
                ? 'bg-[#294a7a] text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Planter Drops ({PLANTER_DROPS.length})
          </button>
          <button
            onClick={() => setSubTab('planters')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
              subTab === 'planters'
                ? 'bg-[#294a7a] text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Planter Multipliers ({PLANTER_INFO.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[210px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search item, field, or planter..."
              className="w-full rounded-lg border border-[#242c3b] bg-[#0e1116] py-1.5 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-[#3b82f6] focus:outline-none"
            />
          </div>

          {subTab === 'sources' && (
            <select
              value={kindFilter}
              onChange={(e) => setKindFilter(e.target.value as 'All' | SourceKind)}
              className="rounded-lg border border-[#242c3b] bg-[#0e1116] px-2.5 py-1.5 text-xs text-slate-200 focus:border-[#3b82f6] focus:outline-none"
            >
              <option value="All">All Kinds</option>
              {MATERIAL_KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          )}

          {subTab === 'drops' && (
            <select
              value={planterFilter}
              onChange={(e) => setPlanterFilter(e.target.value)}
              className="rounded-lg border border-[#242c3b] bg-[#0e1116] px-2.5 py-1.5 text-xs text-slate-200 focus:border-[#3b82f6] focus:outline-none"
            >
              {planterNames.map((name) => (
                <option key={name} value={name}>
                  {name === 'All' ? 'All Planters' : name}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Sources Table */}
      {subTab === 'sources' && (
        <div className="overflow-x-auto rounded-xl border border-[#242c3b] bg-[#141923]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#222a38] bg-[#10141c] text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">Item Key</th>
                <th className="px-4 py-3 font-medium">Kind</th>
                <th className="px-4 py-3 font-medium">Stock (Local)</th>
                <th className="px-4 py-3 font-medium">Sources</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1d2432]">
              {filteredMaterials.map((item) => {
                const count = snapshot.materials[item.key];
                return (
                  <tr key={item.key} className="hover:bg-[#18202c]/70">
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <div className="flex items-center gap-2.5 font-medium text-white">
                        <SpriteIcon itemKey={item.key} size={22} />
                        <span>{item.key}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {item.kinds.map((k) => (
                          <span
                            key={k}
                            className="rounded border border-[#283347] bg-[#0e1116] px-1.5 py-0.5 text-[11px] text-slate-300"
                          >
                            {k}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <input
                        type="number"
                        min={0}
                        value={count ?? ''}
                        placeholder="—"
                        onChange={(e) =>
                          onUpdateMaterialCount(
                            item.key,
                            e.target.value === '' ? null : Math.max(0, Number(e.target.value))
                          )
                        }
                        className="w-20 rounded border border-[#283244] bg-[#0e1116] px-2 py-1 font-mono text-xs text-slate-100 focus:border-[#3b82f6] focus:outline-none"
                      />
                    </td>
                    <td className="px-4 py-2.5 text-slate-300 leading-relaxed max-w-2xl">
                      {item.sources}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredMaterials.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-500">
              No materials match your filter.
            </div>
          )}
        </div>
      )}

      {/* Special Drops Table + Needs Verification */}
      {subTab === 'drops' && (
        <div className="space-y-5">
          <div className="overflow-x-auto rounded-xl border border-[#242c3b] bg-[#141923]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#222a38] bg-[#10141c] text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Planter</th>
                  <th className="px-4 py-3 font-medium">Guaranteed Special Drop</th>
                  <th className="px-4 py-3 font-medium">Field Chain (In Order)</th>
                  <th className="px-4 py-3 font-medium">Cooldown</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1d2432]">
                {filteredDrops.map((d, idx) => (
                  <tr key={`${d.planter}-${d.drop}-${idx}`} className="hover:bg-[#18202c]/70">
                    <td className="px-4 py-2.5 font-medium text-white whitespace-nowrap">
                      {d.planter}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-amber-200 whitespace-nowrap">
                      {d.drop}
                    </td>
                    <td className="px-4 py-2.5 text-slate-300">
                      {d.fields.join(' → ')}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-slate-400 whitespace-nowrap">
                      {d.cooldown}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-200">
              <AlertTriangle className="h-4 w-4" />
              Needs Verification (from docs/material-sources.md)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="text-amber-200/70">
                  <tr>
                    <th className="py-1.5 pr-4 font-medium">Planter</th>
                    <th className="py-1.5 pr-4 font-medium">Reported Entry</th>
                    <th className="py-1.5 font-medium">Tracker Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-500/15">
                  {NEEDS_VERIFICATION.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-2 pr-4 font-medium text-amber-100">{item.planter}</td>
                      <td className="py-2 pr-4 text-slate-300">{item.entry}</td>
                      <td className="py-2 font-mono text-amber-200/80">{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Planter Multipliers */}
      {subTab === 'planters' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {PLANTER_INFO.map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 space-y-2"
            >
              <div className="flex items-center gap-3">
                <SpriteIcon itemKey={p.spriteKey} size={32} />
                <div className="font-semibold text-white">{p.name}</div>
              </div>
              <div className="text-xs text-slate-400">
                <span className="text-slate-500">Nectar multiplier: </span>
                <span className="text-sky-200">{p.nectarMultiplier}</span>
              </div>
              <div className="text-xs text-slate-400">
                <span className="text-slate-500">Bonus growth fields: </span>
                <span className="text-slate-200">{p.growthFields}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
