import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Building2,
  ClipboardCheck,
  ExternalLink,
  FileCheck2,
  Search,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import { AMI_DRIVE_FOLDER_URL, type AmiUnit, type UnitCategory } from '../data/amiUnits';
import {
  ROLE_LABELS,
  isLeadershipRole,
  type AuditEntryRecord,
  type UserRole,
} from '../types/audit';
import { computeUnitSummary } from '../utils/auditMetrics';
import { UnimenLogo } from './UnimenLogo';

export type WorkspaceTab = 'overview' | 'matrix' | 'rtl' | 'rtm' | 'guides' | 'users' | 'profile';

interface SidebarProps {
  units: AmiUnit[];
  selectedUnitId: string;
  activeTab: WorkspaceTab;
  userRole: UserRole;
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectTab: (tab: WorkspaceTab) => void;
  onSelectUnit: (unitId: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  units,
  selectedUnitId,
  activeTab,
  userRole,
  entriesByUnit,
  mobileOpen,
  onCloseMobile,
  onSelectTab,
  onSelectUnit,
}) => {
  const [unitSearch, setUnitSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | UnitCategory>('Semua');

  const isLpmStaff = userRole === 'admin_lpm' || userRole === 'ketua_lpm';
  const canAccessRtm = isLpmStaff || isLeadershipRole(userRole);

  const filteredUnits = useMemo(() => {
    const q = unitSearch.trim().toLowerCase();
    return units.filter((u) => {
      if (categoryFilter !== 'Semua' && u.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        u.shortName.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q) ||
        u.sotkRef.toLowerCase().includes(q)
      );
    });
  }, [units, unitSearch, categoryFilter]);

  const navItems: { id: WorkspaceTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Ringkasan Unit', icon: <Building2 className="w-4 h-4 shrink-0" /> },
    { id: 'matrix', label: 'Matriks Audit', icon: <ClipboardCheck className="w-4 h-4 shrink-0" /> },
    { id: 'rtl', label: 'Pelacak RTL & Temuan', icon: <AlertCircle className="w-4 h-4 shrink-0" /> },
    ...(canAccessRtm
      ? [{ id: 'rtm' as const, label: 'Rapat Tinjauan (RTM)', icon: <FileCheck2 className="w-4 h-4 shrink-0" /> }]
      : []),
    { id: 'guides', label: 'Panduan & Regulasi', icon: <BookOpen className="w-4 h-4 shrink-0" /> },
    { id: 'profile', label: 'Profil Saya', icon: <UserCircle className="w-4 h-4 shrink-0" /> },
    ...(isLpmStaff
      ? [{ id: 'users' as const, label: 'Manajemen Pengguna', icon: <Users className="w-4 h-4 shrink-0" /> }]
      : []),
  ];

  const content = (
    <aside className="w-[276px] h-full bg-[#06281B] text-slate-100 border-r border-[#0B3B28] flex flex-col shrink-0">
      {/* UNIMEN Institutional Top Bar Accent */}
      <div className="h-1 w-full flex shrink-0">
        <div className="flex-1 bg-[#007A3D]" />
        <div className="w-16 bg-[#EAB308]" />
        <div className="w-10 bg-[#581C87]" />
      </div>

      {/* Brand Header */}
      <div className="h-14 px-4 border-b border-white/10 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <UnimenLogo className="w-8 h-8" />
          <span className="font-display font-bold text-base tracking-tight text-white whitespace-nowrap truncate">
            SI-AMI UNIMEN
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 text-emerald-200 hover:text-white rounded-md"
          aria-label="Tutup menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Active Role Summary */}
      <div className="px-4 py-2.5 border-b border-white/10 bg-[#041D13]/70 text-xs flex items-center justify-between gap-2 shrink-0">
        <span className="text-emerald-200/75">Peran Aktif</span>
        <span className="font-semibold text-amber-300 truncate">{ROLE_LABELS[userRole]}</span>
      </div>

      {/* Primary Workspace Navigation */}
      <nav className="p-3 border-b border-white/10 space-y-1 shrink-0" aria-label="Navigasi Utama">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[#006837] text-white border border-emerald-500/40'
                  : 'text-emerald-100/80 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Unit Selector Header */}
      <div className="px-3 pt-3 pb-2 space-y-2 border-b border-white/10 shrink-0">
        <div className="flex items-center justify-between text-xs text-emerald-200/80 px-1">
          <span className="font-semibold text-white">
            {isLeadershipRole(userRole) || isLpmStaff
              ? 'Unit Kerja Terpantau'
              : 'Unit Kerja Ditugaskan'}
          </span>
          <span className="font-mono tabular-nums text-amber-300">
            {filteredUnits.length}/{units.length}
          </span>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-emerald-300/60 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={unitSearch}
            onChange={(e) => setUnitSearch(e.target.value)}
            placeholder="Cari unit kerja..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#041D13] border border-white/15 rounded-md text-white placeholder:text-emerald-200/45 focus:outline-none focus:border-amber-400"
          />
        </div>

        {units.length > 3 && (
          <div className="grid grid-cols-4 gap-1 p-0.5 bg-[#041D13] rounded-md border border-white/10">
            {(['Semua', 'Lembaga', 'Biro', 'UPT / Pusat'] as const).map((cat) => {
              const label = cat === 'UPT / Pusat' ? 'UPT' : cat;
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#006837] text-white'
                      : 'text-emerald-100/70 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Scrollable Units List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {filteredUnits.map((unit) => {
          const summary = computeUnitSummary(unit, entriesByUnit[unit.id]);
          const isSelected =
            unit.id === selectedUnitId &&
            activeTab !== 'overview' &&
            activeTab !== 'users' &&
            activeTab !== 'profile';
          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => {
                onSelectUnit(unit.id);
                if (activeTab === 'overview' || activeTab === 'users' || activeTab === 'profile') {
                  onSelectTab('matrix');
                }
                onCloseMobile();
              }}
              className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors border ${
                isSelected
                  ? 'bg-[#0C3F2B] border-amber-400/50 text-white'
                  : 'bg-transparent border-transparent hover:bg-white/5 text-emerald-50/90'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold truncate">{unit.shortName}</span>
                <span className="text-[11px] font-mono tabular-nums text-emerald-200/80 shrink-0">
                  {summary.answeredCount}/{summary.totalItems}
                </span>
              </div>
              <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-emerald-200/65">
                <span className="truncate">{unit.category}</span>
                <span className="font-mono tabular-nums shrink-0 text-amber-300">
                  {summary.avgScore !== null ? summary.avgScore.toFixed(2) : '—'}
                </span>
              </div>
              <div className="mt-1.5 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-200"
                  style={{ width: `${summary.completionPct}%` }}
                />
              </div>
            </button>
          );
        })}
        {filteredUnits.length === 0 && (
          <div className="px-3 py-6 text-center text-xs text-emerald-200/65">
            Belum ada unit yang ditugaskan.
          </div>
        )}
      </div>

      {/* Drive Source Reference Footer */}
      <div className="p-3 border-t border-white/10 bg-[#041D13]/50 shrink-0">
        <a
          href={AMI_DRIVE_FOLDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-2 px-2.5 py-2 text-xs font-medium text-emerald-100/85 hover:text-amber-300 hover:bg-white/5 rounded-md transition-colors"
        >
          <span className="truncate">Folder Drive AMI Lembaga</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block h-full">{content}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
};
