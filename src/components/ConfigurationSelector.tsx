import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  GitCompare,
  LayoutGrid,
  Sliders,
  Table2,
  Users,
  Gauge,
  Route,
  X,
  XCircle,
} from 'lucide-react';
import { AIRCRAFT_CONFIGURATIONS } from '../data/aircraftConfigurations';
import {
  CertTone,
  COMMERCIAL_MODEL_MAP,
  COMMERCIAL_MODELS,
  CommercialAircraftModel,
  CommercialModelId,
} from '../data/commercialModels';
import { AircraftConfigId, FlightMode } from '../types/aircraft';

interface ConfigurationSelectorProps {
  activeConfig: AircraftConfigId;
  activeCommercialId: CommercialModelId | null;
  onSelectConfig: (id: AircraftConfigId) => void;
  onSelectCommercialModel: (id: CommercialModelId) => void;
  flightMode: FlightMode;
  isRunning: boolean;
  crashed: boolean;
  isStalled: boolean;
  warningCount: number;
  activeScenarioTitle: string | null;
  onOpenComparison: () => void;
  onOpenParams: () => void;
  onOpenGuide: () => void;
}

const CONFIG_ORDER: AircraftConfigId[] = [
  'lift-cruise',
  'quadplane',
  'tilt-rotor',
  'tilt-wing',
];

const CERT_BADGE_STYLE: Record<CertTone, string> = {
  emerald: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/40',
  cyan: 'bg-cyan-500/15 text-cyan-300 ring-cyan-500/40',
  amber: 'bg-amber-500/15 text-amber-300 ring-amber-500/40',
  slate: 'bg-violet-500/15 text-violet-300 ring-violet-500/40',
};

type CommercialFilter = 'all' | 'tilt-rotor' | 'lift-cruise' | 'quadplane';

const COMMERCIAL_FILTERS: { id: CommercialFilter; label: string }[] = [
  { id: 'all', label: 'All (6)' },
  { id: 'tilt-rotor', label: 'Tilt-Rotor (3)' },
  { id: 'lift-cruise', label: 'Lift + Cruise (2)' },
  { id: 'quadplane', label: 'Multicopter (1)' },
];

function ConfigMiniIcon({ id }: { id: AircraftConfigId }) {
  switch (id) {
    case 'lift-cruise':
      return (
        <svg viewBox="0 0 28 20" className="h-5 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
          <line x1="3" y1="10" x2="24" y2="10" />
          <line x1="12" y1="3" x2="12" y2="17" />
          <circle cx="8" cy="5" r="2" />
          <circle cx="16" cy="5" r="2" />
          <circle cx="8" cy="15" r="2" />
          <circle cx="16" cy="15" r="2" />
          <line x1="25" y1="7" x2="25" y2="13" strokeWidth="2" />
        </svg>
      );
    case 'quadplane':
      return (
        <svg viewBox="0 0 28 20" className="h-5 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
          <line x1="4" y1="10" x2="23" y2="10" />
          <line x1="14" y1="3" x2="14" y2="17" />
          <circle cx="7" cy="4.5" r="2.2" />
          <circle cx="20" cy="4.5" r="2.2" />
          <circle cx="7" cy="15.5" r="2.2" />
          <circle cx="20" cy="15.5" r="2.2" />
          <line x1="3" y1="7" x2="3" y2="13" strokeWidth="2" />
        </svg>
      );
    case 'tilt-rotor':
      return (
        <svg viewBox="0 0 28 20" className="h-5 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
          <line x1="5" y1="10" x2="23" y2="10" />
          <line x1="14" y1="4" x2="14" y2="16" />
          <rect x="3" y="2.5" width="4" height="3" rx="1" />
          <rect x="3" y="14.5" width="4" height="3" rx="1" />
          <path d="M5 1.5v5M5 13.5v5" />
        </svg>
      );
    case 'tilt-wing':
      return (
        <svg viewBox="0 0 28 20" className="h-5 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
          <line x1="4" y1="10" x2="24" y2="10" />
          <path d="M11 4 L17 16" strokeWidth="2.4" />
          <circle cx="11.5" cy="5" r="1.8" />
          <circle cx="16.5" cy="15" r="1.8" />
          <circle cx="14" cy="10" r="1.6" fill="currentColor" />
        </svg>
      );
  }
}

export const ConfigurationSelector: React.FC<ConfigurationSelectorProps> = ({
  activeConfig,
  activeCommercialId,
  onSelectConfig,
  onSelectCommercialModel,
  flightMode,
  isRunning,
  crashed,
  isStalled,
  warningCount,
  activeScenarioTitle,
  onOpenComparison,
  onOpenParams,
  onOpenGuide,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [filter, setFilter] = useState<CommercialFilter>('all');
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  const modeLabel = flightMode.replace(/_/g, ' ');
  const activeCommercial: CommercialAircraftModel | null = activeCommercialId
    ? COMMERCIAL_MODEL_MAP[activeCommercialId]
    : null;

  const filteredModels =
    filter === 'all'
      ? COMMERCIAL_MODELS
      : COMMERCIAL_MODELS.filter((m) => m.baseConfigId === filter);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handlePickCommercial = (id: CommercialModelId) => {
    onSelectCommercialModel(id);
    setMenuOpen(false);
  };

  return (
    <header className="relative z-30 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-950/95 px-3 py-2 backdrop-blur-md">
      {/* Brand + Status */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400 ring-1 ring-cyan-500/35">
            <Activity className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide text-slate-100">
              AERO-VTOL <span className="text-cyan-400">SIM</span>
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Multi-Configuration Flight Lab
            </p>
          </div>
        </div>

        {/* Status Pill */}
        <div className="hidden items-center gap-1.5 sm:flex">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
              crashed
                ? 'bg-red-500/20 text-red-300 ring-1 ring-red-500/40'
                : isStalled
                  ? 'bg-red-500/20 text-red-300 ring-1 ring-red-500/40 animate-pulse'
                  : warningCount > 0
                    ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/40'
                    : isRunning
                      ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/35'
                      : 'bg-slate-800 text-slate-300 ring-1 ring-slate-700'
            }`}
          >
            {crashed ? (
              <XCircle className="h-3 w-3" />
            ) : isStalled || warningCount > 0 ? (
              <AlertTriangle className="h-3 w-3" />
            ) : (
              <span className={`h-1.5 w-1.5 rounded-full ${isRunning ? 'bg-emerald-400' : 'bg-slate-400'}`} />
            )}
            {crashed ? 'CRASHED' : !isRunning ? 'PAUSED' : modeLabel}
          </span>

          {activeScenarioTitle && (
            <span className="rounded-md bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-300 ring-1 ring-amber-500/30">
              Scenario: {activeScenarioTitle}
            </span>
          )}
        </div>
      </div>

      {/* 4-Configuration Architecture Switcher + Commercial Models Menu */}
      <div ref={menuContainerRef} className="relative">
        <nav
          aria-label="Aircraft Configuration Selector"
          className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-900/90 p-1 ring-1 ring-slate-800"
        >
          {CONFIG_ORDER.map((id) => {
            const cfg = AIRCRAFT_CONFIGURATIONS[id];
            const isBaseActive = id === activeConfig && !activeCommercialId;
            const isArchetypeOfCommercial = id === activeConfig && !!activeCommercialId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onSelectConfig(id);
                }}
                title={
                  isArchetypeOfCommercial
                    ? `${cfg.tagline} (active physics archetype for ${activeCommercial?.shortLabel})`
                    : cfg.tagline
                }
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                  isBaseActive
                    ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/60 shadow-sm shadow-cyan-500/20'
                    : isArchetypeOfCommercial
                      ? 'bg-slate-800/90 text-cyan-300/90 ring-1 ring-cyan-500/30'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                }`}
              >
                <ConfigMiniIcon id={id} />
                <span>{cfg.shortName}</span>
              </button>
            );
          })}

          <span className="mx-0.5 hidden h-5 w-px bg-slate-700/80 sm:block" aria-hidden="true" />

          {/* Commercial Models Dropdown Trigger */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen((o) => !o)}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
              activeCommercial
                ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/60 shadow-sm shadow-cyan-500/20'
                : menuOpen
                  ? 'bg-slate-800 text-cyan-200 ring-1 ring-cyan-500/40'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-cyan-200'
            }`}
          >
            <Building2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
            <span>{activeCommercial ? activeCommercial.shortLabel : 'Commercial'}</span>
            {!activeCommercial && (
              <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-cyan-300">
                {COMMERCIAL_MODELS.length}
              </span>
            )}
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </nav>

        {/* Commercial eVTOL Popover */}
        {menuOpen && (
          <div
            role="dialog"
            aria-label="Commercial eVTOL Aircraft Models"
            className="fixed left-3 right-3 top-[60px] z-50 mx-auto flex max-h-[82vh] max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-700/90 bg-slate-950/98 shadow-2xl shadow-black/60 backdrop-blur-xl sm:absolute sm:left-1/2 sm:right-auto sm:top-[calc(100%+8px)] sm:w-[min(94vw,980px)] sm:-translate-x-1/2"
          >
            {/* Popover Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-2.5">
              <div>
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-100">
                  <Building2 className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Commercial eVTOL Models</span>
                  <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] font-semibold normal-case tracking-normal text-cyan-300 ring-1 ring-cyan-500/35">
                    Late 2026
                  </span>
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Select a real-world aircraft to load its scaled flight envelope, specs, and matching physics archetype
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* View Toggle */}
                <div className="flex items-center rounded-lg bg-slate-950 p-0.5 ring-1 ring-slate-800">
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                      viewMode === 'cards'
                        ? 'bg-cyan-500/20 text-cyan-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <LayoutGrid className="h-3 w-3" />
                    Cards
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                      viewMode === 'table'
                        ? 'bg-cyan-500/20 text-cyan-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Table2 className="h-3 w-3" />
                    Table
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close commercial models menu"
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Filter Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-950/80 px-4 py-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {COMMERCIAL_FILTERS.map((f) => {
                  const isActive = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-500/45'
                          : 'bg-slate-900 text-slate-400 ring-1 ring-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
              {activeCommercial && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSelectConfig(activeConfig);
                  }}
                  className="text-[11px] font-medium text-slate-400 hover:text-cyan-300"
                >
                  Reset to base {AIRCRAFT_CONFIGURATIONS[activeConfig].shortName}
                </button>
              )}
            </div>

            {/* Popover Body */}
            <div className="flex-1 overflow-auto p-3">
              {viewMode === 'cards' ? (
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                  {filteredModels.map((m) => {
                    const selected = m.id === activeCommercialId;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handlePickCommercial(m.id)}
                        className={`group flex h-full flex-col rounded-xl border p-3 text-left transition-all ${
                          selected
                            ? 'border-cyan-400/70 bg-cyan-500/10 shadow-sm shadow-cyan-500/15'
                            : 'border-slate-800 bg-slate-900/70 hover:border-cyan-500/45 hover:bg-slate-900'
                        }`}
                      >
                        {/* Top row: Company / Model + Cert Badge */}
                        <div className="flex w-full items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: m.accentHex }}
                              />
                              <span className="truncate text-xs font-bold text-slate-100 group-hover:text-cyan-200">
                                {m.displayName}
                              </span>
                              {selected && (
                                <span className="inline-flex items-center gap-0.5 rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] font-bold text-cyan-200">
                                  <Check className="h-2.5 w-2.5" /> Active
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-400">{m.configuration}</p>
                          </div>

                          <span
                            className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ring-1 ${CERT_BADGE_STYLE[m.certTone]}`}
                          >
                            {m.certBadge}
                          </span>
                        </div>

                        {/* Key metrics strip */}
                        <div className="mt-2.5 grid w-full grid-cols-3 gap-1.5 rounded-lg bg-slate-950/80 px-2.5 py-1.5 text-[11px] ring-1 ring-slate-800/80">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                              <Users className="h-2.5 w-2.5" /> Seats
                            </div>
                            <div className="truncate font-semibold text-slate-200">{m.seats}</div>
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                              <Route className="h-2.5 w-2.5" /> Range
                            </div>
                            <div className="truncate font-semibold text-emerald-300">{m.rangeApprox}</div>
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                              <Gauge className="h-2.5 w-2.5" /> Speed
                            </div>
                            <div className="truncate font-semibold text-cyan-300">{m.speedDisplay}</div>
                          </div>
                        </div>

                        {/* Cert + Strengths + Notes */}
                        <div className="mt-2 space-y-1 text-[11px] leading-snug text-slate-400">
                          <div>
                            <span className="font-semibold text-slate-300">Cert (late 2026): </span>
                            {m.certStatus}
                          </div>
                          <div>
                            <span className="font-semibold text-slate-300">Strengths: </span>
                            {m.strengths}
                          </div>
                          <div className="flex items-center justify-between gap-2 pt-0.5 text-[10px] text-slate-500">
                            <span className="italic">{m.notes}</span>
                            <span className="shrink-0 rounded bg-slate-800/90 px-1.5 py-0.5 font-semibold text-slate-300">
                              {AIRCRAFT_CONFIGURATIONS[m.baseConfigId].shortName} sim
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-800">
                  <table className="w-full min-w-[820px] border-collapse text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/90 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        <th className="px-3 py-2">Company / Aircraft</th>
                        <th className="px-2.5 py-2">Configuration</th>
                        <th className="px-2.5 py-2">Seats</th>
                        <th className="px-2.5 py-2">Range (approx.)</th>
                        <th className="px-2.5 py-2">Cruise / Top Speed</th>
                        <th className="px-2.5 py-2">Certification Status (late 2026)</th>
                        <th className="px-2.5 py-2">Strengths</th>
                        <th className="px-2.5 py-2">Notes</th>
                        <th className="px-2.5 py-2 text-right">Sim</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredModels.map((m) => {
                        const selected = m.id === activeCommercialId;
                        return (
                          <tr
                            key={m.id}
                            onClick={() => handlePickCommercial(m.id)}
                            className={`cursor-pointer transition-colors ${
                              selected
                                ? 'bg-cyan-500/10'
                                : 'bg-slate-950/60 hover:bg-slate-900/90'
                            }`}
                          >
                            <td className="px-3 py-2 align-top font-bold text-slate-100">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className="h-2 w-2 shrink-0 rounded-full"
                                  style={{ backgroundColor: m.accentHex }}
                                />
                                <span>{m.displayName}</span>
                              </div>
                              <div className="mt-0.5 text-[10px] font-normal text-slate-500">
                                Physics: {AIRCRAFT_CONFIGURATIONS[m.baseConfigId].shortName}
                              </div>
                            </td>
                            <td className="px-2.5 py-2 align-top text-slate-300">{m.configuration}</td>
                            <td className="whitespace-nowrap px-2.5 py-2 align-top text-slate-200">{m.seats}</td>
                            <td className="px-2.5 py-2 align-top font-medium text-emerald-300">{m.rangeApprox}</td>
                            <td className="whitespace-nowrap px-2.5 py-2 align-top font-medium text-cyan-300">
                              {m.speedDisplay}
                            </td>
                            <td className="px-2.5 py-2 align-top text-slate-300">
                              <span
                                className={`mb-1 inline-block rounded px-1.5 py-0.5 text-[9px] font-semibold ring-1 ${CERT_BADGE_STYLE[m.certTone]}`}
                              >
                                {m.certBadge}
                              </span>
                              <div>{m.certStatus}</div>
                            </td>
                            <td className="px-2.5 py-2 align-top text-slate-300">{m.strengths}</td>
                            <td className="px-2.5 py-2 align-top italic text-slate-400">{m.notes}</td>
                            <td className="px-2.5 py-2 text-right align-top">
                              <span
                                className={`inline-flex items-center rounded-md px-2 py-1 text-[10px] font-semibold ring-1 ${
                                  selected
                                    ? 'bg-cyan-500/25 text-cyan-200 ring-cyan-400/60'
                                    : 'bg-slate-900 text-cyan-300 ring-cyan-500/35'
                                }`}
                              >
                                {selected ? 'Active' : 'Load'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Footer Note */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900/60 px-4 py-2 text-[10px] text-slate-400">
              <span>
                Commercial presets map onto the closest simulator physics archetype using scaled demonstrator parameters.
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenComparison();
                }}
                className="font-semibold text-cyan-300 hover:underline"
              >
                Open Full Comparison Matrix →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Engineering Modals / Drawers */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onOpenComparison}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800 hover:ring-cyan-500/40"
        >
          <GitCompare className="h-3.5 w-3.5 text-cyan-400" />
          <span className="hidden md:inline">Compare</span>
        </button>

        <button
          type="button"
          onClick={onOpenParams}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800 hover:ring-cyan-500/40"
        >
          <Sliders className="h-3.5 w-3.5 text-emerald-400" />
          <span className="hidden md:inline">Parameters</span>
        </button>

        <button
          type="button"
          onClick={onOpenGuide}
          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600/20 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-500/45 hover:bg-cyan-600/30"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Guide & Scenarios</span>
        </button>
      </div>
    </header>
  );
};

