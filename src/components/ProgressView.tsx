import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Clock,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import {
  AMULET_NAMES,
  formatShortNumber,
  GATE_NAMES,
  GEAR_ITEMS,
  MILESTONES,
  NECTARS,
  PROFILE_LIST,
  STAGES,
  STATUS_LIST,
  STATUS_META,
  TRACK_ORDER,
  TRACK_TITLES,
  VIEW_LIST,
} from '../data/atlasData';
import {
  GraphNode,
  HistoryEntry,
  nodePassesFilters,
  PlayerSnapshot,
  ProgressModel,
  ProgressSettings,
} from '../lib/progressionEngine';
import { SpriteIcon } from './SpriteIcon';
import { StatusBadge } from './StatusBadge';

interface ProgressViewProps {
  snapshot: PlayerSnapshot;
  settings: ProgressSettings;
  model: ProgressModel;
  history: HistoryEntry[];
  onUpdateSnapshot: (next: PlayerSnapshot) => void;
  onResetSnapshot: (empty?: boolean) => void;
  onUpdateSettings: (patch: Partial<ProgressSettings>) => void;
  onClearHistory: () => void;
}

export function ProgressView({
  snapshot,
  settings,
  model,
  history,
  onUpdateSnapshot,
  onResetSnapshot,
  onUpdateSettings,
  onClearHistory,
}: ProgressViewProps) {
  const [selectedId, setSelectedId] = useState<string>('branch:Gear Progression');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'branch:Gear Progression': true,
    'track:tools': true,
    'branch:Endgame Goals': true,
  });
  const [editorOpen, setEditorOpen] = useState(false);

  const selectedNode: GraphNode | undefined =
    model.nodes[selectedId] ?? model.nodes[model.branches[0]];

  const toggleExpand = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectBranchAndFlow = (branchId: string) => {
    setSelectedId(branchId);
    setExpanded((prev) => ({ ...prev, [branchId]: true }));
    onUpdateSettings({ view: 'Flow' });
  };

  const toggleGear = (item: string) => {
    const exists = snapshot.ownedGear.includes(item);
    onUpdateSnapshot({
      ...snapshot,
      ownedGear: exists
        ? snapshot.ownedGear.filter((g) => g !== item)
        : [...snapshot.ownedGear, item],
    });
  };

  const toggleAmulet = (item: string) => {
    const exists = snapshot.amulets.includes(item);
    onUpdateSnapshot({
      ...snapshot,
      amulets: exists
        ? snapshot.amulets.filter((a) => a !== item)
        : [...snapshot.amulets, item],
    });
  };

  const compactNodes = useMemo(() => {
    return model.order
      .map((id) => model.nodes[id])
      .filter((n) => (n.kind === 'goal' || n.kind === 'material') && nodePassesFilters(n, settings));
  }, [model, settings]);

  // Ring items for Goal view (capped at 12 per docs/AUTO_PROGRESS_V2.md)
  const ringData = useMemo(() => {
    if (!selectedNode) return { items: [] as Array<{ node: GraphNode; rel: string }>, hidden: 0 };
    const rels: Array<{ node: GraphNode; rel: string }> = [];
    if (selectedNode.parent && model.nodes[selectedNode.parent]) {
      rels.push({ node: model.nodes[selectedNode.parent], rel: 'Parent' });
    }
    for (const dep of selectedNode.deps) {
      if (model.nodes[dep]) rels.push({ node: model.nodes[dep], rel: 'Needs' });
    }
    for (const cid of selectedNode.children) {
      if (model.nodes[cid]) rels.push({ node: model.nodes[cid], rel: 'Child' });
    }
    // Reverse deps: crafting nodes that use this material
    if (selectedNode.kind === 'material') {
      for (const id of model.order) {
        const candidate = model.nodes[id];
        if (candidate.deps.includes(selectedNode.id)) {
          rels.push({ node: candidate, rel: 'Used by' });
        }
      }
    }
    const items = rels.slice(0, 12);
    return { items, hidden: Math.max(0, rels.length - 12) };
  }, [selectedNode, model]);

  return (
    <div className="space-y-6">
      {/* Top Overview Bar */}
      <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold tracking-tight text-white">
                {model.stage.title}
              </h2>
              <span className="rounded border border-[#294a7a]/60 bg-[#294a7a]/25 px-2.5 py-0.5 text-xs font-medium text-sky-200">
                Profile: {settings.profile}
              </span>
              <span className="font-mono text-xs text-slate-400">
                Local snapshot (editable)
              </span>
            </div>
            <p className="text-sm text-slate-400">
              {snapshot.bees ?? '?'} bees · {snapshot.slots ?? '?'} slots · Avg lvl{' '}
              {snapshot.avgLevel ?? '?'} · {snapshot.gifted ?? '?'} gifted · Honey{' '}
              <span className="font-mono text-amber-300">
                {snapshot.honey !== null ? formatShortNumber(snapshot.honey) : '?'}
              </span>
              {model.nextGear ? (
                <>
                  {' · Next gear: '}
                  <button
                    onClick={() => setSelectedId(model.nextGear!.id)}
                    className="font-medium text-sky-300 underline decoration-sky-500/40 underline-offset-2 hover:text-sky-200"
                  >
                    {model.nextGear.title}
                  </button>
                </>
              ) : null}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setEditorOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#324360] bg-[#1e293b] px-3.5 py-2 text-sm font-medium text-slate-100 transition hover:bg-[#294a7a]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {editorOpen ? 'Hide Snapshot Editor' : 'Edit Snapshot'}
            </button>
            <button
              onClick={() => onResetSnapshot(false)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#242c3b] bg-[#0e1116] px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
              title="Reset to sample snapshot"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sample
            </button>
            <button
              onClick={() => onResetSnapshot(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#242c3b] bg-[#0e1116] px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-rose-500/50 hover:text-rose-200"
              title="Set all values to Unknown (nil)"
            >
              Clear to Unknown
            </button>
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
            <span>Overall Completion (excluding Endgame alias rollup)</span>
            <span className="font-mono font-semibold text-slate-200">
              {model.done} / {model.total} ({model.overall}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0e1116]">
            <div
              className="h-full rounded-full bg-[#3b82f6] transition-all duration-300"
              style={{ width: `${model.overall}%` }}
            />
          </div>
        </div>

        {/* Clickable Branch Bars */}
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {model.branches.map((branchId) => {
            const b = model.nodes[branchId];
            const isSelected = selectedId === branchId;
            return (
              <button
                key={branchId}
                onClick={() => selectBranchAndFlow(branchId)}
                className={`rounded-lg border p-2.5 text-left transition ${
                  isSelected
                    ? 'border-[#3b82f6]/70 bg-[#1a2436]'
                    : 'border-[#202736] bg-[#10141c] hover:border-[#324360]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-medium text-slate-200">
                    {b.title}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {b.done}/{b.total}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1d2432]">
                  <div
                    className={`h-full rounded-full ${STATUS_META[b.status].dot}`}
                    style={{ width: `${b.progress}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Snapshot Editor */}
      {editorOpen && (
        <div className="rounded-xl border border-[#2d3d57] bg-[#121824] p-5 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Local Snapshot Editor</h3>
              <p className="text-xs text-slate-400">
                Replaces Roblox ClientStatCache reads. Blank fields stay Unknown (never coerced to 0).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {(
              [
                ['bees', 'Bees'],
                ['slots', 'Hive Slots'],
                ['avgLevel', 'Avg Level'],
                ['gifted', 'Gifted Types'],
                ['mythic', 'Mythics'],
                ['event', 'Event Bees'],
                ['badgeTotal', 'Badge Tiers'],
                ['honey', 'Honey'],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="space-y-1 text-xs text-slate-400">
                <span>{label}</span>
                <input
                  type="number"
                  value={snapshot[key] ?? ''}
                  placeholder="Unknown"
                  onChange={(e) => {
                    const raw = e.target.value;
                    onUpdateSnapshot({
                      ...snapshot,
                      [key]: raw === '' ? null : Number(raw),
                    });
                  }}
                  className="w-full rounded border border-[#283244] bg-[#0e1116] px-2.5 py-1.5 font-mono text-xs text-white focus:border-[#3b82f6] focus:outline-none"
                />
              </label>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* Gates & Nectars */}
            <div className="space-y-4">
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Zone Gates
                </h4>
                <div className="flex flex-wrap gap-2">
                  {GATE_NAMES.map((gate) => {
                    const val = snapshot.gates[gate];
                    return (
                      <button
                        key={gate}
                        onClick={() => {
                          const nextVal = val === null ? true : val === true ? false : null;
                          onUpdateSnapshot({
                            ...snapshot,
                            gates: { ...snapshot.gates, [gate]: nextVal },
                          });
                        }}
                        className={`rounded border px-2.5 py-1 text-xs font-medium transition ${
                          val === true
                            ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                            : val === false
                              ? 'border-rose-500/40 bg-rose-500/15 text-rose-200'
                              : 'border-slate-600/40 bg-slate-700/20 text-slate-300'
                        }`}
                      >
                        {gate}: {val === null ? 'Unknown' : val ? 'Open' : 'Locked'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Nectar Bars (%)
                </h4>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {NECTARS.map((n) => (
                    <div key={n} className="flex items-center gap-2 rounded border border-[#222a38] bg-[#0e1116] px-2.5 py-1.5">
                      <span className="w-24 text-xs text-slate-300">{n}</span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={snapshot.nectar[n] ?? 0}
                        onChange={(e) =>
                          onUpdateSnapshot({
                            ...snapshot,
                            nectar: { ...snapshot.nectar, [n]: Number(e.target.value) },
                          })
                        }
                        className="flex-1 accent-[#3b82f6]"
                      />
                      <span className="w-10 text-right font-mono text-xs text-slate-300">
                        {snapshot.nectar[n] === null ? '—' : `${snapshot.nectar[n]}%`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Amulets
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {AMULET_NAMES.map((name) => {
                    const active = snapshot.amulets.includes(name);
                    return (
                      <button
                        key={name}
                        onClick={() => toggleAmulet(name)}
                        className={`rounded border px-2 py-1 text-xs transition ${
                          active
                            ? 'border-sky-500/50 bg-sky-500/20 text-sky-200'
                            : 'border-[#252e3f] bg-[#0e1116] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Owned Gear toggles */}
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Owned Gear ({snapshot.ownedGear.length} items)
              </h4>
              <div className="max-h-64 space-y-2 overflow-y-auto rounded-lg border border-[#222a38] bg-[#0e1116] p-3">
                {TRACK_ORDER.map((trackKey) => (
                  <div key={trackKey}>
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      {TRACK_TITLES[trackKey]}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {GEAR_ITEMS[trackKey].map((item) => {
                        const owned = snapshot.ownedGear.includes(item);
                        return (
                          <button
                            key={item}
                            onClick={() => toggleGear(item)}
                            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs transition ${
                              owned
                                ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-200'
                                : 'border-[#222a38] bg-[#141923] text-slate-400 hover:border-slate-500 hover:text-slate-200'
                            }`}
                          >
                            <SpriteIcon itemKey={item} size={14} />
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Split: Left (Views + Controls) | Right (Node Details + History + Diagnostics) */}
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-4 min-w-0">
          {/* Controls bar */}
          <div className="flex flex-col gap-3 rounded-xl border border-[#242c3b] bg-[#141923] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1 rounded-lg border border-[#222a38] bg-[#0e1116] p-1">
                {VIEW_LIST.map((v) => (
                  <button
                    key={v}
                    onClick={() => onUpdateSettings({ view: v })}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                      settings.view === v
                        ? 'bg-[#294a7a] text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={settings.profile}
                  onChange={(e) =>
                    onUpdateSettings({ profile: e.target.value as ProgressSettings['profile'] })
                  }
                  className="rounded-lg border border-[#242c3b] bg-[#0e1116] px-2.5 py-1.5 text-xs text-slate-200 focus:border-[#3b82f6] focus:outline-none"
                >
                  {PROFILE_LIST.map((p) => (
                    <option key={p} value={p}>
                      Profile: {p}
                    </option>
                  ))}
                </select>
                <select
                  value={settings.statusFilter}
                  onChange={(e) =>
                    onUpdateSettings({
                      statusFilter: e.target.value as ProgressSettings['statusFilter'],
                    })
                  }
                  className="rounded-lg border border-[#242c3b] bg-[#0e1116] px-2.5 py-1.5 text-xs text-slate-200 focus:border-[#3b82f6] focus:outline-none"
                >
                  {STATUS_LIST.map((s) => (
                    <option key={s} value={s}>
                      Status: {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={settings.search}
                  onChange={(e) => onUpdateSettings({ search: e.target.value })}
                  placeholder="Filter by node title or id (e.g. Diamond, gear:, mat:)..."
                  className="w-full rounded-lg border border-[#242c3b] bg-[#0e1116] py-1.5 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-[#3b82f6] focus:outline-none"
                />
              </div>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={settings.showLocked}
                  onChange={(e) => onUpdateSettings({ showLocked: e.target.checked })}
                  className="accent-[#3b82f6]"
                />
                Show Locked
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={settings.showUnknown}
                  onChange={(e) => onUpdateSettings({ showUnknown: e.target.checked })}
                  className="accent-[#3b82f6]"
                />
                Show Unknown
              </label>
            </div>

            {settings.profile === 'Custom' && (
              <div className="space-y-1 border-t border-[#202736] pt-3">
                <label className="text-xs text-slate-400">
                  Custom priority items (comma-separated, sorted first inside tracks)
                </label>
                <input
                  type="text"
                  value={settings.customItems.join(', ')}
                  onChange={(e) =>
                    onUpdateSettings({
                      customItems: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Petal Wand, Diamond Mask, Coconut Canister"
                  className="w-full rounded-lg border border-[#242c3b] bg-[#0e1116] px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-[#3b82f6] focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Active View Canvas */}
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 min-h-[420px]">
            {settings.view === 'Flow' && (
              <div className="space-y-3 overflow-x-auto pb-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Task Flow Board — click a branch or track to expand children.</span>
                  <span className="font-mono text-[11px]">Read-only model view</span>
                </div>
                <div className="flex items-start gap-6 min-w-max py-2">
                  {/* Profile Root Node */}
                  <div className="w-44 shrink-0 rounded-lg border border-[#3b82f6]/50 bg-[#1a2436] p-3">
                    <div className="text-[11px] uppercase tracking-wider text-sky-300">
                      Active Profile
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {settings.profile}
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-400">
                      {model.overall}% complete
                    </div>
                  </div>

                  {/* Branch Column */}
                  <div className="flex flex-col gap-2.5 w-60 shrink-0">
                    {model.branches.map((branchId) => {
                      const branch = model.nodes[branchId];
                      const isOpen = !!expanded[branchId];
                      return (
                        <div key={branchId} className="flex items-start gap-3">
                          <button
                            onClick={() => {
                              setSelectedId(branchId);
                              toggleExpand(branchId);
                            }}
                            className={`w-full rounded-lg border p-2.5 text-left transition ${
                              selectedId === branchId
                                ? 'border-[#3b82f6] bg-[#1e2a3f]'
                                : 'border-[#252e3f] bg-[#0e1116] hover:border-slate-500'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-100">
                                {isOpen ? (
                                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                                ) : (
                                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                                )}
                                {branch.title}
                              </span>
                              <span className="font-mono text-[11px] text-slate-400">
                                {branch.done}/{branch.total}
                              </span>
                            </div>
                            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#1d2432]">
                              <div
                                className={`h-full rounded-full ${STATUS_META[branch.status].dot}`}
                                style={{ width: `${branch.progress}%` }}
                              />
                            </div>
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Expanded Children Column */}
                  <div className="flex flex-col gap-3 w-72 shrink-0">
                    {model.branches
                      .filter((bid) => expanded[bid])
                      .map((bid) => {
                        const branch = model.nodes[bid];
                        const children = branch.children
                          .map((cid) => model.nodes[cid])
                          .filter((c) => c.kind === 'track' || nodePassesFilters(c, settings));
                        return (
                          <div
                            key={bid}
                            className="rounded-lg border border-[#222a38] bg-[#10141c] p-2.5 space-y-1.5"
                          >
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                              {branch.title} ({children.length})
                            </div>
                            <div className="max-h-72 space-y-1 overflow-y-auto pr-1">
                              {children.map((child) => {
                                const trackOpen = !!expanded[child.id];
                                return (
                                  <div key={child.id} className="space-y-1">
                                    <button
                                      onClick={() => {
                                        setSelectedId(child.id);
                                        if (child.kind === 'track') toggleExpand(child.id);
                                      }}
                                      className={`flex w-full items-center justify-between gap-2 rounded border px-2 py-1.5 text-left text-xs transition ${
                                        selectedId === child.id
                                          ? 'border-[#3b82f6] bg-[#1b273b] text-white'
                                          : 'border-[#1f2634] bg-[#141923] text-slate-300 hover:border-slate-600'
                                      }`}
                                    >
                                      <span className="flex min-w-0 items-center gap-1.5">
                                        {child.kind === 'track' ? (
                                          trackOpen ? (
                                            <ChevronDown className="h-3 w-3 shrink-0 text-slate-400" />
                                          ) : (
                                            <ChevronRight className="h-3 w-3 shrink-0 text-slate-400" />
                                          )
                                        ) : (
                                          <span
                                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_META[child.status].dot}`}
                                          />
                                        )}
                                        <SpriteIcon itemKey={child.spriteKey} size={16} />
                                        <span className="truncate">{child.title}</span>
                                      </span>
                                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                                        {child.kind === 'track'
                                          ? `${child.done}/${child.total}`
                                          : child.progress > 0
                                            ? `${child.progress}%`
                                            : ''}
                                      </span>
                                    </button>
                                    {child.kind === 'track' && trackOpen && (
                                      <div className="ml-4 space-y-1 border-l border-[#263042] pl-2">
                                        {child.children
                                          .map((gid) => model.nodes[gid])
                                          .filter((g) => nodePassesFilters(g, settings))
                                          .map((g) => (
                                            <button
                                              key={g.id}
                                              onClick={() => setSelectedId(g.id)}
                                              className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-left text-xs transition ${
                                                selectedId === g.id
                                                  ? 'bg-[#294a7a]/50 text-white'
                                                  : 'text-slate-300 hover:bg-[#1a2230]'
                                              }`}
                                            >
                                              <span
                                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_META[g.status].dot}`}
                                              />
                                              <SpriteIcon itemKey={g.spriteKey} size={16} />
                                              <span className="truncate">{g.title}</span>
                                            </button>
                                          ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                              {children.length === 0 && (
                                <p className="py-2 text-xs text-slate-500">
                                  No items match current filters.
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            )}

            {settings.view === 'Goal' && selectedNode && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>
                    Goal Ring — center shows selected node, ring shows up to 12 relations.
                  </span>
                  {ringData.hidden > 0 && (
                    <span className="font-mono text-amber-300">
                      +{ringData.hidden} hidden (use Tree or Compact for full list)
                    </span>
                  )}
                </div>

                <div className="relative mx-auto flex h-[380px] max-w-[640px] items-center justify-center rounded-lg border border-[#202736] bg-[#0e1116] overflow-hidden">
                  {/* Center node */}
                  <div className="z-10 flex w-44 flex-col items-center gap-1.5 rounded-xl border-2 border-[#3b82f6] bg-[#172133] p-3 text-center shadow-lg">
                    <SpriteIcon itemKey={selectedNode.spriteKey} size={32} />
                    <div className="text-xs font-semibold text-white">{selectedNode.title}</div>
                    <StatusBadge status={selectedNode.status} compact />
                  </div>

                  {/* Ring items */}
                  {ringData.items.map((entry, idx) => {
                    const angle = (idx / ringData.items.length) * Math.PI * 2 - Math.PI / 2;
                    const rx = 215;
                    const ry = 135;
                    const x = Math.cos(angle) * rx;
                    const y = Math.sin(angle) * ry;
                    return (
                      <button
                        key={`${entry.rel}-${entry.node.id}`}
                        onClick={() => setSelectedId(entry.node.id)}
                        style={{
                          transform: `translate(${x}px, ${y}px)`,
                        }}
                        className="absolute z-10 flex w-36 items-center gap-1.5 rounded-lg border border-[#2a3448] bg-[#151c28] px-2 py-1.5 text-left text-[11px] text-slate-200 transition hover:border-[#3b82f6]"
                      >
                        <SpriteIcon itemKey={entry.node.spriteKey} size={18} />
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-medium">{entry.node.title}</div>
                          <div className="text-[10px] text-slate-400">{entry.rel}</div>
                        </div>
                      </button>
                    );
                  })}

                  {ringData.items.length === 0 && (
                    <div className="absolute bottom-4 text-xs text-slate-500">
                      No parent, dependency, or child links for this node.
                    </div>
                  )}
                </div>
              </div>
            )}

            {settings.view === 'Tree' && (
              <div className="space-y-2">
                {model.branches.map((branchId) => {
                  const b = model.nodes[branchId];
                  const isOpen = !!expanded[branchId];
                  return (
                    <div key={branchId} className="rounded-lg border border-[#222a38] bg-[#0e1116]">
                      <button
                        onClick={() => {
                          setSelectedId(branchId);
                          toggleExpand(branchId);
                        }}
                        className="flex w-full items-center justify-between px-3 py-2.5 text-left hover:bg-[#141a24]"
                      >
                        <span className="flex items-center gap-2 text-sm font-medium text-white">
                          {isOpen ? (
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          )}
                          {b.title}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-slate-400">
                            {b.done}/{b.total} ({b.progress}%)
                          </span>
                          <StatusBadge status={b.status} />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#1e2633] px-4 py-2 space-y-1.5">
                          {b.children.map((cid) => {
                            const c = model.nodes[cid];
                            if (c.kind !== 'track' && !nodePassesFilters(c, settings)) return null;
                            const trackOpen = !!expanded[c.id];
                            return (
                              <div key={c.id} className="space-y-1">
                                <button
                                  onClick={() => {
                                    setSelectedId(c.id);
                                    if (c.kind === 'track') toggleExpand(c.id);
                                  }}
                                  className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition ${
                                    selectedId === c.id
                                      ? 'bg-[#294a7a]/40 text-white'
                                      : 'text-slate-300 hover:bg-[#161c26]'
                                  }`}
                                >
                                  <span className="flex items-center gap-2">
                                    {c.kind === 'track' &&
                                      (trackOpen ? (
                                        <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                                      ) : (
                                        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                                      ))}
                                    <SpriteIcon itemKey={c.spriteKey} size={18} />
                                    <span className="font-medium">{c.title}</span>
                                  </span>
                                  <StatusBadge status={c.status} compact />
                                </button>

                                {c.kind === 'track' && trackOpen && (
                                  <div className="ml-6 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3 py-1">
                                    {c.children
                                      .map((gid) => model.nodes[gid])
                                      .filter((g) => nodePassesFilters(g, settings))
                                      .map((g) => (
                                        <button
                                          key={g.id}
                                          onClick={() => setSelectedId(g.id)}
                                          className={`flex items-center justify-between gap-2 rounded border px-2.5 py-1.5 text-left text-xs transition ${
                                            selectedId === g.id
                                              ? 'border-[#3b82f6] bg-[#1a2538] text-white'
                                              : 'border-[#1d2432] bg-[#121721] text-slate-300 hover:border-slate-600'
                                          }`}
                                        >
                                          <span className="flex min-w-0 items-center gap-2">
                                            <SpriteIcon itemKey={g.spriteKey} size={20} />
                                            <span className="truncate">{g.title}</span>
                                          </span>
                                          <span
                                            className={`h-2 w-2 shrink-0 rounded-full ${STATUS_META[g.status].dot}`}
                                          />
                                        </button>
                                      ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {settings.view === 'Timeline' && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Progression Stages (8)
                  </h4>
                  {STAGES.map((stage) => {
                    const reached = (snapshot.bees ?? 0) >= stage.minBees && snapshot.bees !== null;
                    const isCurrent = model.stage.id === stage.id && snapshot.bees !== null;
                    return (
                      <div
                        key={stage.id}
                        className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                          isCurrent
                            ? 'border-[#3b82f6] bg-[#19253a]'
                            : reached
                              ? 'border-emerald-500/30 bg-emerald-500/8'
                              : 'border-[#202736] bg-[#0e1116]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <CircleCheck
                            className={`h-4 w-4 ${
                              reached ? 'text-emerald-400' : 'text-slate-600'
                            }`}
                          />
                          <div>
                            <div className="text-sm font-medium text-white">{stage.title}</div>
                            <div className="text-xs text-slate-400">
                              {stage.minBees}+ bees
                            </div>
                          </div>
                        </div>
                        {isCurrent && (
                          <span className="rounded bg-[#294a7a] px-2 py-0.5 text-[11px] font-medium text-sky-100">
                            Current
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Bee Milestones (8)
                  </h4>
                  {MILESTONES.map((m) => {
                    const current = snapshot.bees ?? 0;
                    const reached = snapshot.bees !== null && current >= m.bees;
                    const pct = snapshot.bees === null ? 0 : Math.min(100, Math.round((current / m.bees) * 100));
                    return (
                      <div
                        key={m.title}
                        className="rounded-lg border border-[#202736] bg-[#0e1116] px-3.5 py-2.5"
                      >
                        <div className="flex items-center justify-between text-sm">
                          <span className={reached ? 'font-medium text-emerald-300' : 'text-slate-200'}>
                            {m.title}
                          </span>
                          <span className="font-mono text-xs text-slate-400">
                            {snapshot.bees === null ? '—' : `${Math.min(current, m.bees)}/${m.bees}`}
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1d2432]">
                          <div
                            className={`h-full rounded-full ${reached ? 'bg-emerald-400' : 'bg-[#3b82f6]'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {settings.view === 'Compact' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Filter className="h-3.5 w-3.5" />
                    Showing {compactNodes.length} matching goal/material nodes
                  </span>
                </div>
                <div className="max-h-[520px] overflow-y-auto rounded-lg border border-[#222a38]">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 bg-[#10141c] text-slate-400">
                      <tr>
                        <th className="px-3 py-2 font-medium">Node</th>
                        <th className="px-3 py-2 font-medium">Category</th>
                        <th className="px-3 py-2 font-medium">Status</th>
                        <th className="px-3 py-2 text-right font-medium">Progress</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1c2330]">
                      {compactNodes.map((n) => (
                        <tr
                          key={n.id}
                          onClick={() => setSelectedId(n.id)}
                          className={`cursor-pointer transition ${
                            selectedId === n.id ? 'bg-[#1a2538]' : 'hover:bg-[#121722]'
                          }`}
                        >
                          <td className="px-3 py-2">
                            <div className="flex items-center gap-2 text-slate-100">
                              <SpriteIcon itemKey={n.spriteKey} size={18} />
                              <span>{n.title}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2 text-slate-400">{n.category}</td>
                          <td className="px-3 py-2">
                            <StatusBadge status={n.status} compact />
                          </td>
                          <td className="px-3 py-2 text-right font-mono text-slate-300">
                            {n.progress}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Node Details, History, Diagnostics */}
        <div className="space-y-4">
          {/* Node Details */}
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Node Details
            </h3>
            {selectedNode ? (
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <SpriteIcon itemKey={selectedNode.spriteKey} size={40} className="mt-0.5" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-base font-semibold text-white">
                      {selectedNode.title}
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 break-all">
                      {selectedNode.id}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={selectedNode.status} />
                  <span className="rounded border border-[#263042] bg-[#0e1116] px-2 py-0.5 text-xs text-slate-300 capitalize">
                    {selectedNode.kind}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Progress</span>
                    <span className="font-mono text-slate-200">
                      {selectedNode.done}/{selectedNode.total} ({selectedNode.progress}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#0e1116]">
                    <div
                      className={`h-full rounded-full ${STATUS_META[selectedNode.status].dot}`}
                      style={{ width: `${selectedNode.progress}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-300">{selectedNode.desc}</p>

                {selectedNode.id.startsWith('gear:') && (
                  <button
                    onClick={() => toggleGear(selectedNode.title)}
                    className="w-full rounded-lg border border-[#324360] bg-[#1c2638] py-1.5 text-xs font-medium text-sky-200 transition hover:bg-[#294a7a]"
                  >
                    {snapshot.ownedGear.includes(selectedNode.title)
                      ? 'Mark as Not Owned'
                      : 'Mark as Owned'}
                  </button>
                )}

                {selectedNode.parent && model.nodes[selectedNode.parent] && (
                  <div className="border-t border-[#202736] pt-2 text-xs">
                    <span className="text-slate-500">Parent: </span>
                    <button
                      onClick={() => setSelectedId(selectedNode.parent!)}
                      className="text-sky-300 hover:underline"
                    >
                      {model.nodes[selectedNode.parent].title}
                    </button>
                  </div>
                )}

                {selectedNode.deps.length > 0 && (
                  <div className="border-t border-[#202736] pt-2 text-xs space-y-1">
                    <div className="text-slate-500">Dependencies:</div>
                    <div className="flex flex-wrap gap-1">
                      {selectedNode.deps.map((depId) => (
                        <button
                          key={depId}
                          onClick={() => setSelectedId(depId)}
                          className="rounded border border-[#283347] bg-[#0e1116] px-2 py-0.5 text-xs text-slate-200 hover:border-[#3b82f6]"
                        >
                          {model.nodes[depId]?.title ?? depId}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-500">Select any node to inspect details.</p>
            )}
          </div>

          {/* Local History */}
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                History ({history.length})
              </h3>
              <button
                onClick={onClearHistory}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-300"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={settings.history}
                  onChange={(e) => onUpdateSettings({ history: e.target.checked })}
                  className="accent-[#3b82f6]"
                />
                Record changes
              </label>
              <label className="inline-flex items-center gap-1.5">
                Limit
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={settings.historyLimit}
                  onChange={(e) =>
                    onUpdateSettings({
                      historyLimit: Math.max(5, Math.min(200, Number(e.target.value) || 30)),
                    })
                  }
                  className="w-14 rounded border border-[#263042] bg-[#0e1116] px-1.5 py-0.5 text-right font-mono text-xs text-white"
                />
              </label>
            </div>

            <div className="max-h-48 space-y-1.5 overflow-y-auto pr-1">
              {history.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Changes to bees, slots, gifted, mythics, stage, or completed goals appear here.
                </p>
              ) : (
                [...history].reverse().map((entry, idx) => (
                  <div
                    key={`${entry.t}-${idx}`}
                    className="rounded border border-[#202736] bg-[#0e1116] px-2.5 py-1.5 text-xs"
                  >
                    <div className="text-slate-200">{entry.text}</div>
                    <div className="font-mono text-[10px] text-slate-500">
                      {new Date(entry.t).toLocaleString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Diagnostics */}
          <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-4 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Progress Diagnostics
            </h3>
            <dl className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded border border-[#202736] bg-[#0e1116] p-2">
                <dt className="text-slate-500">Nodes</dt>
                <dd className="font-mono text-sm font-semibold text-white">
                  {model.order.length}
                </dd>
              </div>
              <div className="rounded border border-[#202736] bg-[#0e1116] p-2">
                <dt className="text-slate-500">Build Time</dt>
                <dd className="font-mono text-sm font-semibold text-white">
                  {model.buildMs} ms
                </dd>
              </div>
              <div className="rounded border border-[#202736] bg-[#0e1116] p-2">
                <dt className="text-slate-500">Dep Cycles</dt>
                <dd
                  className={`font-mono text-sm font-semibold ${
                    model.cycles.length === 0 ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {model.cycles.length}
                </dd>
              </div>
              <div className="rounded border border-[#202736] bg-[#0e1116] p-2">
                <dt className="text-slate-500">FPS Cap</dt>
                <dd className="font-mono text-xs text-slate-400">N/A (browser)</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
