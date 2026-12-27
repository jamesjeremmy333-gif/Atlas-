import { ShieldCheck, Layers, CheckCircle2, MinusCircle } from 'lucide-react';
import {
  ATLAS_UI_TABS,
  LEGIT_BUILD_CHANGES,
  REPLICATED_VS_EXECUTOR,
} from '../data/buildAuditData';

export function BuildReferenceView() {
  return (
    <div className="space-y-6">
      {/* Scope & Runtime Note */}
      <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-white">
            Web Companion Scope vs. Roblox Executor Script
          </h2>
          <p className="text-sm text-slate-400">
            The imported repository (<span className="font-mono text-slate-300">atlas1.2.lua</span>,{' '}
            <span className="font-mono text-slate-300">main.lua</span>,{' '}
            <span className="font-mono text-slate-300">loader.lua</span>) targets Roblox Bee Swarm Simulator
            and requires an executor runtime. All original Lua files and docs remain preserved untouched in the repo.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {REPLICATED_VS_EXECUTOR.map((item) => {
            const isRep = item.status === 'Replicated';
            return (
              <div
                key={item.area}
                className={`rounded-lg border p-3.5 ${
                  isRep
                    ? 'border-emerald-500/25 bg-emerald-500/6'
                    : 'border-[#2a3345] bg-[#0e1116]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-white">{item.area}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                      isRep ? 'text-emerald-300' : 'text-slate-400'
                    }`}
                  >
                    {isRep ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <MinusCircle className="h-3.5 w-3.5" />
                    )}
                    {item.status}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legit Build & Security Cleanup */}
      <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-sky-400" />
          <h3 className="text-sm font-semibold text-white">
            Legit Build & Security Audit Summary
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#222a38] text-slate-400">
              <tr>
                <th className="py-2 pr-4 font-medium">Component</th>
                <th className="py-2 pr-4 font-medium">Before</th>
                <th className="py-2 font-medium">After (atlas1.2.lua)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1d2432]">
              {LEGIT_BUILD_CHANGES.map((row) => (
                <tr key={row.component}>
                  <td className="py-3 pr-4 font-medium text-white whitespace-nowrap align-top">
                    {row.component}
                  </td>
                  <td className="py-3 pr-4 text-slate-400 align-top">{row.before}</td>
                  <td className="py-3 text-emerald-200/90 align-top">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 11-Tab UI Layout Map */}
      <div className="rounded-xl border border-[#242c3b] bg-[#141923] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-sky-400" />
          <h3 className="text-sm font-semibold text-white">
            Atlas 1.2 UI Layout Reference (11 Tabs)
          </h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ATLAS_UI_TABS.map((tab) => (
            <div
              key={tab.slot}
              className="rounded-lg border border-[#222a38] bg-[#0e1116] p-3.5 space-y-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-white">
                  {tab.slot}. {tab.name}
                </span>
              </div>
              {tab.note && <p className="text-[11px] text-amber-300/80">{tab.note}</p>}
              <div className="flex flex-wrap gap-1.5">
                {tab.folders.map((folder) => (
                  <span
                    key={folder}
                    className="rounded border border-[#232c3d] bg-[#141923] px-2 py-0.5 text-[11px] text-slate-300"
                  >
                    {folder}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
