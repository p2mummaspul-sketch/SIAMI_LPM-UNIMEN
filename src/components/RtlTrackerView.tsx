import React, { useMemo, useState } from 'react';
import { ArrowRight, ClipboardCheck, RotateCcw, Search } from 'lucide-react';
import type { AmiAuditItem, AmiUnit } from '../data/amiUnits';
import {
  EMPTY_ENTRY,
  ROLE_LABELS,
  isLeadershipRole,
  type AuditEntryRecord,
  type AuditSessionMeta,
  type FindingStatus,
  type UserRole,
} from '../types/audit';

interface RtlTrackerViewProps {
  units: AmiUnit[];
  selectedUnitId: string;
  userRole: UserRole;
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
  sessionsByUnit: Record<string, AuditSessionMeta>;
  onUpdateEntry: (unitId: string, itemId: string, patch: Partial<AuditEntryRecord>) => void;
  onJumpToMatrix: (unitId: string) => void;
}

type FindingFilterCode = 'all' | 'KTS' | 'OBS' | 'KDB';
type KtsSubFilter = 'all' | 'Ketidaksesuaian Mayor' | 'Ketidaksesuaian Minor';

interface RtlRow {
  unit: AmiUnit;
  item: AmiAuditItem;
  entry: AuditEntryRecord;
  locked: boolean;
}

function getFindingCode(status: FindingStatus): Exclude<FindingFilterCode, 'all'> | null {
  if (status === 'Ketidaksesuaian Mayor' || status === 'Ketidaksesuaian Minor') return 'KTS';
  if (status === 'Observasi') return 'OBS';
  if (status === 'Sesuai') return 'KDB';
  return null;
}

function formatFindingDisplay(status: FindingStatus): { label: string; colorClass: string } | null {
  if (status === 'Ketidaksesuaian Mayor') {
    return { label: 'KTS · Ketidaksesuaian Mayor', colorClass: 'text-rose-700' };
  }
  if (status === 'Ketidaksesuaian Minor') {
    return { label: 'KTS · Ketidaksesuaian Minor', colorClass: 'text-orange-700' };
  }
  if (status === 'Observasi') {
    return { label: 'OBS · Observasi', colorClass: 'text-amber-700' };
  }
  if (status === 'Sesuai') {
    return { label: 'KDB · Kondisi Baik / Sesuai', colorClass: 'text-emerald-700' };
  }
  return null;
}

export const RtlTrackerView: React.FC<RtlTrackerViewProps> = ({
  units,
  selectedUnitId,
  userRole,
  entriesByUnit,
  sessionsByUnit,
  onUpdateEntry,
  onJumpToMatrix,
}) => {
  const [unitScope, setUnitScope] = useState<'all' | string>('all');
  const [statusFilter, setStatusFilter] = useState<FindingFilterCode>('all');
  const [ktsSubFilter, setKtsSubFilter] = useState<KtsSubFilter>('all');
  const [search, setSearch] = useState('');

  const isKetuaLpm = userRole === 'ketua_lpm';
  const isAuditee = userRole === 'auditee';
  const isMonitoringRole = isLeadershipRole(userRole);

  // All eligible records within the selected unit scope (used for category counts & base filtering)
  const scopedBaseRows = useMemo<RtlRow[]>(() => {
    const out: RtlRow[] = [];
    const targetUnits = unitScope === 'all' ? units : units.filter((u) => u.id === unitScope);

    for (const unit of targetUnits) {
      const unitEntries = entriesByUnit[unit.id] || {};
      const locked =
        isMonitoringRole || (sessionsByUnit[unit.id]?.status === 'completed' && !isKetuaLpm);

      for (const item of unit.items) {
        const rec = unitEntries[item.id];
        if (!rec) continue;
        const hasFindingStatus =
          rec.findingStatus === 'Ketidaksesuaian Mayor' ||
          rec.findingStatus === 'Ketidaksesuaian Minor' ||
          rec.findingStatus === 'Observasi' ||
          rec.findingStatus === 'Sesuai';
        const isTrackedItem =
          hasFindingStatus ||
          Boolean(rec.rtl?.trim()) ||
          rec.score === '0' ||
          rec.score === '1';

        if (!isTrackedItem) continue;

        out.push({ unit, item, entry: rec || EMPTY_ENTRY(item.id), locked });
      }
    }
    return out;
  }, [units, unitScope, entriesByUnit, sessionsByUnit, isKetuaLpm, isMonitoringRole]);

  const counts = useMemo(() => {
    let mayor = 0;
    let minor = 0;
    let obs = 0;
    let kdb = 0;
    let verified = 0;
    for (const r of scopedBaseRows) {
      if (r.entry.findingStatus === 'Ketidaksesuaian Mayor') mayor += 1;
      else if (r.entry.findingStatus === 'Ketidaksesuaian Minor') minor += 1;
      else if (r.entry.findingStatus === 'Observasi') obs += 1;
      else if (r.entry.findingStatus === 'Sesuai') kdb += 1;
      if (r.entry.verification?.trim()) verified += 1;
    }
    const kts = mayor + minor;
    return { total: scopedBaseRows.length, kts, mayor, minor, obs, kdb, verified };
  }, [scopedBaseRows]);

  const rows = useMemo<RtlRow[]>(() => {
    const q = search.trim().toLowerCase();
    return scopedBaseRows.filter(({ unit, item, entry }) => {
      const code = getFindingCode(entry.findingStatus);
      if (statusFilter !== 'all') {
        if (code !== statusFilter) return false;
        if (
          statusFilter === 'KTS' &&
          ktsSubFilter !== 'all' &&
          entry.findingStatus !== ktsSubFilter
        ) {
          return false;
        }
      }

      if (q) {
        const hay = [
          unit.shortName,
          item.question,
          item.area,
          entry.findingStatus,
          entry.findingNotes,
          entry.rtl,
          entry.pic,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [scopedBaseRows, statusFilter, ktsSubFilter, search]);

  const hasActiveFilters =
    unitScope !== 'all' || statusFilter !== 'all' || search.trim().length > 0;

  const resetFilters = () => {
    setUnitScope('all');
    setStatusFilter('all');
    setKtsSubFilter('all');
    setSearch('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Pelacak Temuan & Rencana Tindak Lanjut (RTL)
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Pemantauan status temuan KTS (Ketidaksesuaian Mayor/Minor), OBS (Observasi), KDB (Kondisi Baik / Sesuai), PIC, tenggat, dan verifikasi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-slate-600">
          <span>
            KTS: {counts.kts} ({counts.mayor} Mayor / {counts.minor} Minor)
          </span>
          <span>OBS: {counts.obs}</span>
          <span>KDB: {counts.kdb}</span>
          <span>Terverifikasi: {counts.verified}</span>
        </div>
      </div>

      {isMonitoringRole && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-xs text-emerald-950">
          <strong>Mode Pemantauan ({ROLE_LABELS[userRole]}):</strong> Daftar temuan KTS, OBS, KDB,
          dan tindak lanjut ditampilkan dalam mode baca untuk mendukung evaluasi standar dan Rapat
          Tinjauan Manajemen (RTM).
        </div>
      )}

      {/* Filters */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={unitScope}
            onChange={(e) => setUnitScope(e.target.value)}
            aria-label="Filter unit kerja"
            className="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837]"
          >
            <option value="all">Semua Unit Terakses ({units.length})</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.shortName}
              </option>
            ))}
          </select>

          <div
            role="group"
            aria-label="Filter status temuan"
            className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg"
          >
            {(
              [
                { id: 'all', label: `Semua (${counts.total})`, title: 'Semua status temuan & RTL' },
                {
                  id: 'KTS',
                  label: `KTS (${counts.kts})`,
                  title: 'Ketidaksesuaian Mayor & Minor',
                },
                { id: 'OBS', label: `OBS (${counts.obs})`, title: 'Observasi' },
                { id: 'KDB', label: `KDB (${counts.kdb})`, title: 'Kondisi Baik / Sesuai' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                title={tab.title}
                onClick={() => {
                  setStatusFilter(tab.id);
                  if (tab.id !== 'KTS') setKtsSubFilter('all');
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 font-mono tabular-nums ${
                  statusFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {statusFilter === 'KTS' && (
            <div
              role="group"
              aria-label="Filter tingkat ketidaksesuaian"
              className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg"
            >
              {(
                [
                  { id: 'all', label: 'Semua KTS' },
                  { id: 'Ketidaksesuaian Mayor', label: `Mayor (${counts.mayor})` },
                  { id: 'Ketidaksesuaian Minor', label: `Minor (${counts.minor})` },
                ] as const
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setKtsSubFilter(sub.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 font-mono tabular-nums ${
                    ktsSubFilter === sub.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="relative w-full xl:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari temuan, RTL, atau PIC..."
            className="w-full h-8 pl-8 pr-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
          />
        </div>
      </div>

      {/* Results List */}
      {rows.length > 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {rows.map(({ unit, item, entry, locked }) => {
            const findingBadge = formatFindingDisplay(entry.findingStatus);
            return (
              <div key={item.id} className="p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{unit.shortName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">Butir #{item.no}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.area}</span>
                    {entry.score && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">
                          Skor {entry.score}
                        </span>
                      </>
                    )}
                    {findingBadge && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className={`font-semibold ${findingBadge.colorClass}`}>
                          {findingBadge.label}
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToMatrix(unit.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#006837] hover:text-[#004523] whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>Lihat di Matriks</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-sm font-medium text-slate-900">{item.question}</p>

                {entry.findingNotes && (
                  <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2">
                    <span className="font-semibold text-slate-700">Catatan Auditor: </span>
                    {entry.findingNotes}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-1">
                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Rencana Tindak Lanjut (RTL)
                    </label>
                    <input
                      type="text"
                      disabled={locked}
                      value={entry.rtl}
                      onChange={(e) => onUpdateEntry(unit.id, item.id, { rtl: e.target.value })}
                      placeholder={
                        entry.findingStatus === 'Sesuai'
                          ? 'Opsional: rencana peningkatan mutu / keberlanjutan...'
                          : 'Isi rencana perbaikan...'
                      }
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      PIC & Tenggat
                    </label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        disabled={locked}
                        value={entry.pic}
                        onChange={(e) => onUpdateEntry(unit.id, item.id, { pic: e.target.value })}
                        placeholder="PIC"
                        className="w-1/2 px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
                      />
                      <input
                        type="date"
                        disabled={locked}
                        value={entry.deadline}
                        onChange={(e) =>
                          onUpdateEntry(unit.id, item.id, { deadline: e.target.value })
                        }
                        className="w-1/2 px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Verifikasi
                    </label>
                    <input
                      type="text"
                      disabled={locked || isAuditee}
                      value={entry.verification}
                      onChange={(e) =>
                        onUpdateEntry(unit.id, item.id, { verification: e.target.value })
                      }
                      placeholder={isAuditee ? 'Diverifikasi Auditor/LPM' : 'Status verifikasi...'}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <ClipboardCheck className="w-8 h-8 text-slate-400 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">
              {hasActiveFilters && scopedBaseRows.length > 0
                ? 'Tidak ada butir yang cocok dengan filter aktif'
                : 'Belum ada catatan temuan atau RTL yang tercatat'}
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {hasActiveFilters && scopedBaseRows.length > 0
                ? 'Ubah filter status temuan (KTS, OBS, KDB), cakupan unit, atau kata kunci pencarian untuk melihat butir lainnya.'
                : 'Butir audit yang diberi status KTS (Ketidaksesuaian Mayor/Minor), OBS (Observasi), KDB (Sesuai/Kondisi Baik), skor 0–1, atau memiliki Rencana Tindak Lanjut akan muncul otomatis di sini.'}
            </p>
          </div>
          <div className="flex items-center justify-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filter</span>
              </button>
            )}
            {units.length > 0 && (
              <button
                type="button"
                onClick={() => onJumpToMatrix(selectedUnitId)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Buka Matriks Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

