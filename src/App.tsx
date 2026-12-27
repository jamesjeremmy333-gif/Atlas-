import { useEffect, useMemo, useRef, useState } from 'react';
import { Calculator, GitBranch, PackageSearch, Shield } from 'lucide-react';
import {
  buildProgressionModel,
  computeHistoryDiff,
  DEFAULT_SETTINGS,
  DEFAULT_SNAPSHOT,
  EMPTY_SNAPSHOT,
  HistoryEntry,
  PlayerSnapshot,
  ProgressModel,
  ProgressSettings,
} from './lib/progressionEngine';
import { ProgressView } from './components/ProgressView';
import { MaterialsView } from './components/MaterialsView';
import { MechanicsView } from './components/MechanicsView';
import { BuildReferenceView } from './components/BuildReferenceView';
import { TaskFlowPreview } from './components/TaskFlowPreview';

type AppTab = 'flow' | 'progress' | 'materials' | 'mechanics' | 'reference';

const SNAPSHOT_KEY = 'atlas_web_snapshot_v1';
const SETTINGS_KEY = 'atlas_web_settings_v1';
const HISTORY_KEY = 'atlas_web_history_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

function loadArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('flow');
  const [snapshot, setSnapshot] = useState<PlayerSnapshot>(() =>
    loadJson<PlayerSnapshot>(SNAPSHOT_KEY, DEFAULT_SNAPSHOT)
  );
  const [settings, setSettings] = useState<ProgressSettings>(() =>
    loadJson<ProgressSettings>(SETTINGS_KEY, DEFAULT_SETTINGS)
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    loadArray<HistoryEntry>(HISTORY_KEY)
  );

  const model = useMemo(
    () => buildProgressionModel(snapshot, settings),
    [snapshot, settings]
  );

  const prevSnapshotRef = useRef<PlayerSnapshot | null>(null);
  const prevModelRef = useRef<ProgressModel | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota errors
    }
  }, [snapshot]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  useEffect(() => {
    if (settings.history && prevSnapshotRef.current && prevModelRef.current) {
      const diffEvents = computeHistoryDiff(
        prevSnapshotRef.current,
        snapshot,
        prevModelRef.current,
        model
      );
      if (diffEvents.length > 0) {
        const now = Date.now();
        setHistory((prev) => {
          const added = diffEvents.map((text) => ({ t: now, text }));
          return [...prev, ...added].slice(-settings.historyLimit);
        });
      }
    }
    prevSnapshotRef.current = snapshot;
    prevModelRef.current = model;
  }, [snapshot, model, settings.history, settings.historyLimit]);

  const handleUpdateSettings = (patch: Partial<ProgressSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleUpdateMaterialCount = (key: string, value: number | null) => {
    setSnapshot((prev) => ({
      ...prev,
      materials: { ...prev.materials, [key]: value },
    }));
  };

  const handleResetSnapshot = (empty = false) => {
    setSnapshot(empty ? EMPTY_SNAPSHOT : DEFAULT_SNAPSHOT);
  };

  const navItems: Array<{ id: AppTab; label: string; icon: typeof GitBranch }> = [
    { id: 'flow', label: 'Task Flow Preview', icon: GitBranch },
    { id: 'progress', label: 'Progress Tracker', icon: GitBranch },
    { id: 'materials', label: 'Materials & Drops', icon: PackageSearch },
    { id: 'mechanics', label: 'Calculators', icon: Calculator },
    { id: 'reference', label: 'Build & Audit', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-[#0e1116] text-[#eef2f8] flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#202736] bg-[#0e1116]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#294a7a] font-mono text-sm font-bold text-white">
              A
            </div>
            <div>
              <h1 className="text-sm font-semibold tracking-tight text-white">
                Atlas 1.2 — BSS Progress Companion
              </h1>
              <p className="text-[11px] text-slate-400">
                Task Flow Preview · Material Sources · Mechanics Calculators
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1 rounded-lg border border-[#222a38] bg-[#141923] p-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-[#294a7a] text-white'
                      : 'text-slate-400 hover:bg-[#1c2432] hover:text-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6">
        {activeTab === 'flow' && <TaskFlowPreview />}
        {activeTab === 'progress' && (
          <ProgressView
            snapshot={snapshot}
            settings={settings}
            model={model}
            history={history}
            onUpdateSnapshot={setSnapshot}
            onResetSnapshot={handleResetSnapshot}
            onUpdateSettings={handleUpdateSettings}
            onClearHistory={() => setHistory([])}
          />
        )}
        {activeTab === 'materials' && (
          <MaterialsView
            snapshot={snapshot}
            onUpdateMaterialCount={handleUpdateMaterialCount}
          />
        )}
        {activeTab === 'mechanics' && <MechanicsView />}
        {activeTab === 'reference' && <BuildReferenceView />}
      </main>
    </div>
  );
}
