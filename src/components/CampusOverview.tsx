import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, FileDown, Printer, Search } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AMI_DRIVE_FOLDER_URL, type AmiUnit, type UnitCategory } from '../data/amiUnits';
import {
  WAREK_PORTFOLIO_DESCRIPTIONS,
  WAREK_UNIT_SCOPES,
  type AuditEntryRecord,
  type AuditSessionMeta,
  type UserRole,
  type WarekRole,
} from '../types/audit';
import {
  computeSnDiktiSummaries,
  computeUnitSummary,
  getPredicateLabel,
  type SnDiktiComputedSummary,
} from '../utils/auditMetrics';

import { RectorUnitComparisonChart } from './RectorUnitComparisonChart';
import { UnimenLogo } from './UnimenLogo';

interface CampusOverviewProps {
  units: AmiUnit[];
  userRole?: UserRole;
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
  sessionsByUnit: Record<string, AuditSessionMeta>;
  onOpenUnitMatrix: (unitId: string) => void;
  onOpenUnitGuides: (unitId: string) => void;
  onExportPdf: () => void;
  onOpenPlenoPrint: () => void;
}

function getBarFill(row: SnDiktiComputedSummary): string {
  if (row.scoredNumericCount === 0) return '#CBD5E1';
  if (row.scorePct >= 75) return '#006837';
  if (row.scorePct >= 50) return '#0369A1';
  if (row.scorePct >= 25) return '#D97706';
  return '#DC2626';
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: SnDiktiComputedSummary }>;
}

const SnDiktiTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-3 text-xs space-y-1.5 min-w-[220px]">
      <div className="font-semibold text-slate-900">{row.standard}</div>
      <div className="text-[11px] text-slate-500">Rumpun {row.cluster}</div>
      <div className="pt-1 border-t border-slate-100 space-y-1 font-mono tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500 font-sans">Capaian Skor:</span>
          <span className="font-bold text-[#006837]">
            {row.scoredNumericCount > 0 ? `${row.scorePct}%` : 'Belum dinilai'}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500 font-sans">Rerata (0–4):</span>
          <span className="font-semibold text-slate-900">
            {row.avgScore !== null ? `${row.avgScore.toFixed(2)} / 4.00` : '—'}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500 font-sans">Butir Dinilai:</span>
          <span className="text-slate-700">
            {row.scoredNumericCount} / {row.totalItems} ({row.completionPct}%)
          </span>
        </div>
      </div>
    </div>
  );
};

export const CampusOverview: React.FC<CampusOverviewProps> = ({
  units,
  userRole,
  entriesByUnit,
  sessionsByUnit,
  onOpenUnitMatrix,
  onOpenUnitGuides,
  onExportPdf,
  onOpenPlenoPrint,
}) => {
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<'Semua' | UnitCategory>('Semua');
  const [warekFilter, setWarekFilter] = useState<'all' | WarekRole>('all');

  const warekOptions = useMemo(() => {
    const defs: Array<{ id: WarekRole; label: string; shortLabel: string }> = [
      { id: 'warek_1', label: 'Wakil Rektor I', shortLabel: 'Warek I' },
      { id: 'warek_2', label: 'Wakil Rektor II', shortLabel: 'Warek II' },
      { id: 'warek_3', label: 'Wakil Rektor III', shortLabel: 'Warek III' },
    ];
    return defs
      .map((d) => ({
        ...d,
        count: units.filter((u) => WAREK_UNIT_SCOPES[d.id].includes(u.id)).length,
      }))
      .filter((d) => d.count > 0);
  }, [units]);

  const getUnitWarekLabel = (unitId: string): string | null => {
    if (WAREK_UNIT_SCOPES.warek_1.includes(unitId)) return 'Warek I';
    if (WAREK_UNIT_SCOPES.warek_2.includes(unitId)) return 'Warek II';
    if (WAREK_UNIT_SCOPES.warek_3.includes(unitId)) return 'Warek III';
    return null;
  };

  const scopedUnits = useMemo(() => {
    if (warekFilter === 'all') return units;
    const scope = WAREK_UNIT_SCOPES[warekFilter];
    return units.filter((u) => scope.includes(u.id));
  }, [units, warekFilter]);

  const unitSummaries = useMemo(() => {
    return scopedUnits.map((unit) => ({
      unit,
      summary: computeUnitSummary(unit, entriesByUnit[unit.id]),
      meta: sessionsByUnit[unit.id],
    }));
  }, [scopedUnits, entriesByUnit, sessionsByUnit]);

  const snDiktiData = useMemo(
    () => computeSnDiktiSummaries(scopedUnits, entriesByUnit),
    [scopedUnits, entriesByUnit]
  );

  const hasAnyNumericScore = useMemo(
    () => snDiktiData.some((d) => d.scoredNumericCount > 0),
    [snDiktiData]
  );

  const campusStats = useMemo(() => {
    let totalItems = 0;
    let totalAnswered = 0;
    let totalNumeric = 0;
    let sumAvgWeighted = 0;
    let totalMinor = 0;
    let totalMayor = 0;
    let totalRtl = 0;
    let unitsStarted = 0;

    for (const { summary } of unitSummaries) {
      totalItems += summary.totalItems;
      totalAnswered += summary.answeredCount;
      if (summary.answeredCount > 0) unitsStarted += 1;
      if (summary.avgScore !== null) {
        totalNumeric += summary.scoredNumericCount;
        sumAvgWeighted += summary.avgScore * summary.scoredNumericCount;
      }
      totalMinor += summary.findingDist['Ketidaksesuaian Minor'];
      totalMayor += summary.findingDist['Ketidaksesuaian Mayor'];
      totalRtl += summary.rtlCount;
    }

    const overallAvg = totalNumeric > 0 ? sumAvgWeighted / totalNumeric : null;
    const completionPct = totalItems > 0 ? Math.round((totalAnswered / totalItems) * 100) : 0;

    return {
      totalUnits: scopedUnits.length,
      unitsStarted,
      totalItems,
      totalAnswered,
      completionPct,
      overallAvg,
      totalMinor,
      totalMayor,
      totalRtl,
    };
  }, [unitSummaries, scopedUnits.length]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return unitSummaries.filter(({ unit }) => {
      if (catFilter !== 'Semua' && unit.category !== catFilter) return false;
      if (!q) return true;
      return (
        unit.shortName.toLowerCase().includes(q) ||
        unit.fullName.toLowerCase().includes(q) ||
        unit.sotkRef.toLowerCase().includes(q)
      );
    });
  }, [unitSummaries, search, catFilter]);

  const statusLabel = (status?: string) => {
    if (status === 'completed') return 'Selesai';
    if (status === 'in_review') return 'Tinjauan';
    return 'Draft';
  };

  return (
    <div className="space-y-6">
      {/* Institutional Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4 max-w-3xl">
          <UnimenLogo className="w-12 h-12 hidden sm:block mt-0.5" />
          <div className="space-y-1">
            <div className="text-xs font-medium text-[#006837]">
              Lembaga Penjaminan Mutu · Universitas Muhammadiyah Enrekang
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Audit Mutu Internal (AMI) Lembaga & Unit Kerja
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Konsolidasi matriks instrumen AMI berdasarkan SOTK 2024, IKU 2024–2028, dan Permendiktisaintek 39/2025. Pilih unit kerja untuk penilaian skor, pencatatan bukti objektif, dan tindak lanjut.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={AMI_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Sumber Drive (14 Matriks)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onOpenPlenoPrint}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak Ringkasan Pleno</span>
          </button>
          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Ekspor Laporan PDF</span>
          </button>
        </div>
      </div>

      {/* Quick Filter: Lingkup Tanggung Jawab Wakil Rektor I, II, III */}
      {warekOptions.length > 1 && (
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 space-y-2">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                Filter Lingkup Wakil Rektor:
              </span>
              <div
                role="group"
                aria-label="Filter cepat lingkup Wakil Rektor"
                className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
              >
                <button
                  type="button"
                  onClick={() => setWarekFilter('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap font-mono tabular-nums ${
                    warekFilter === 'all'
                      ? 'bg-[#006837] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Semua ({units.length})
                </button>
                {warekOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWarekFilter(opt.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap font-mono tabular-nums ${
                      warekFilter === opt.id
                        ? 'bg-[#006837] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label} ({opt.count})
                  </button>
                ))}
              </div>
            </div>

            {warekFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setWarekFilter('all')}
                className="text-xs font-medium text-[#006837] hover:underline self-start lg:self-auto whitespace-nowrap"
              >
                Tampilkan Semua Unit
              </button>
            )}
          </div>

          {warekFilter !== 'all' && (
            <div className="text-[11px] text-slate-600 bg-emerald-50/60 border border-emerald-200/70 rounded-lg px-3 py-2">
              {WAREK_PORTFOLIO_DESCRIPTIONS[warekFilter]}
            </div>
          )}
        </div>
      )}

      {/* 4-Column Institutional KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500">Cakupan Unit Kerja</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
              {campusStats.totalUnits}
            </span>
            <span className="text-xs text-slate-500">Lembaga, Biro & UPT</span>
          </div>
          <div className="mt-2 text-xs text-slate-600 font-mono tabular-nums">
            {campusStats.unitsStarted} unit mulai diaudit
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500">Total Butir Instrumen</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
              {campusStats.totalItems}
            </span>
            <span className="text-xs text-slate-500">Kriteria Audit</span>
          </div>
          <div className="mt-2 text-xs text-slate-600 font-mono tabular-nums">
            {campusStats.totalAnswered} terisi ({campusStats.completionPct}%)
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500">Rerata Skor Mutu</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-[#006837]">
              {campusStats.overallAvg !== null ? campusStats.overallAvg.toFixed(2) : '0.00'}
            </span>
            <span className="text-xs text-slate-500">/ 4.00</span>
          </div>
          <div className="mt-2 text-xs text-slate-600">
            {getPredicateLabel(campusStats.overallAvg).label}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs font-medium text-slate-500">Temuan & Rencana Tindak Lanjut</div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
              {campusStats.totalMayor + campusStats.totalMinor}
            </span>
            <span className="text-xs text-slate-500">Mayor / Minor</span>
          </div>
          <div className="mt-2 text-xs text-slate-600 font-mono tabular-nums">
            {campusStats.totalMayor} Mayor · {campusStats.totalMinor} Minor · {campusStats.totalRtl} RTL
          </div>
        </div>
      </div>

      {/* Executive Bar/Radar Comparison Chart for Rektor */}
      {userRole === 'rektor' && (
        <RectorUnitComparisonChart
          units={scopedUnits}
          entriesByUnit={entriesByUnit}
          onSelectUnit={onOpenUnitMatrix}
        />
      )}

      {/* Recharts Bar Chart: Average Score Percentage per SN Dikti Standard */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Persentase Skor Rata-Rata per Standar SN Dikti
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Agregasi nilai butir audit (skala 0–4 dikonversi ke 0–100%) berdasarkan Standar Nasional Pendidikan Tinggi (Permendikbudristek 53/2023 & Permendiktisaintek 39/2025)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#006837] inline-block" />
              Sangat Baik (≥75%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#0369A1] inline-block" />
              Cukup (50–74%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706] inline-block" />
              Perlu Perbaikan (&lt;50%)
            </span>
          </div>
        </div>

        {!hasAnyNumericScore && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-600">
            Belum ada butir audit yang diberi skor numerik (0–4). Nilai butir pada halaman{' '}
            <strong className="text-slate-800">Matriks Audit</strong> untuk melihat grafik batang
            persentase capaian masing-masing standar SN Dikti.
          </div>
        )}

        <div className="w-full h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={snDiktiData}
              margin={{ top: 22, right: 16, left: 0, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="shortLabel"
                tick={{ fontSize: 11, fill: '#475569' }}
                axisLine={{ stroke: '#CBD5E1' }}
                tickLine={false}
                interval={0}
                angle={-15}
                textAnchor="end"
                height={48}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                tickFormatter={(v) => `${v}%`}
                tick={{ fontSize: 11, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
                width={44}
              />
              <Tooltip content={<SnDiktiTooltip />} cursor={{ fill: 'rgba(241, 245, 249, 0.7)' }} />
              <ReferenceLine
                y={75}
                stroke="#006837"
                strokeDasharray="4 4"
                strokeOpacity={0.55}
              />
              <Bar dataKey="scorePct" radius={[6, 6, 0, 0]} maxBarSize={44}>
                {snDiktiData.map((entry) => (
                  <Cell key={entry.standard} fill={getBarFill(entry)} />
                ))}
                <LabelList
                  dataKey="scorePct"
                  position="top"
                  formatter={(v: unknown) => (Number(v) > 0 ? `${v}%` : '')}
                  style={{ fontSize: 11, fontWeight: 600, fill: '#334155', fontFamily: 'JetBrains Mono' }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Compact Tabular Breakdown Below Chart */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-slate-100">
          {snDiktiData.map((row) => (
            <div
              key={row.standard}
              className="px-2.5 py-2 rounded-lg bg-slate-50 border border-slate-200/70"
            >
              <div className="text-[11px] font-medium text-slate-700 truncate" title={row.standard}>
                {row.shortLabel}
              </div>
              <div className="mt-0.5 flex items-baseline justify-between gap-1 font-mono tabular-nums">
                <span className="text-xs font-bold text-slate-900">
                  {row.scoredNumericCount > 0 ? `${row.scorePct}%` : '—'}
                </span>
                <span className="text-[10px] text-slate-500">
                  {row.scoredNumericCount}/{row.totalItems}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparative Progress Across Units */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Peta Kesiapan & Capaian Audit Unit Kerja
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan persentase kelengkapan penilaian dan rerata skor per unit (skala 0–4)
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#006837] inline-block" />
              Kelengkapan (%)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706] inline-block" />
              Capaian Skor (0–4)
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {unitSummaries.map(({ unit, summary }) => {
            const scorePct = summary.avgScore !== null ? (summary.avgScore / 4) * 100 : 0;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onOpenUnitMatrix(unit.id)}
                className="text-left group py-1.5 rounded-md hover:bg-slate-50 px-2 -mx-2 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800 group-hover:text-[#006837] truncate">
                    {unit.shortName}
                  </span>
                  <span className="font-mono tabular-nums text-slate-600 shrink-0">
                    {summary.answeredCount}/{summary.totalItems} ({summary.completionPct}%) · Skor{' '}
                    {summary.avgScore !== null ? summary.avgScore.toFixed(2) : '—'}
                  </span>
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#006837] transition-all duration-200"
                      style={{ width: `${summary.completionPct}%` }}
                    />
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D97706] transition-all duration-200"
                      style={{ width: `${scorePct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Master Directory Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            {(['Semua', 'Lembaga', 'Biro', 'UPT / Pusat'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  catFilter === cat
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter nama unit atau pasal SOTK..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#006837] focus:bg-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-semibold text-slate-600">
                <th className="py-2.5 px-4">Unit Kerja / Lembaga</th>
                <th className="py-2.5 px-3">Kategori & Acuan</th>
                <th className="py-2.5 px-3 text-right">Butir</th>
                <th className="py-2.5 px-3 text-right">Terisi</th>
                <th className="py-2.5 px-3 text-right">Rerata Skor</th>
                <th className="py-2.5 px-3 text-right">Temuan</th>
                <th className="py-2.5 px-3">Status Sesi</th>
                <th className="py-2.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredRows.length > 0 ? (
                filteredRows.map(({ unit, summary, meta }) => {
                  const pred = getPredicateLabel(summary.avgScore);
                  const issues =
                    summary.findingDist['Ketidaksesuaian Mayor'] +
                    summary.findingDist['Ketidaksesuaian Minor'];
                  const warekLabel = getUnitWarekLabel(unit.id);
                  return (
                    <tr key={unit.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{unit.shortName}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                          {unit.fullName}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-600">
                        <div>
                          {unit.category}
                          {warekLabel && (
                            <span className="text-[#006837] font-medium"> · {warekLabel}</span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{unit.sotkRef}</div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                        {summary.totalItems}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                        {summary.answeredCount} ({summary.completionPct}%)
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="font-mono tabular-nums font-semibold text-slate-900">
                          {summary.avgScore !== null ? summary.avgScore.toFixed(2) : '—'}
                        </div>
                        <div className="text-[11px] text-slate-500">{pred.label}</div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums">
                        <span className={issues > 0 ? 'text-rose-700 font-semibold' : 'text-slate-500'}>
                          {issues}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-700 whitespace-nowrap">
                        {statusLabel(meta?.status)}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenUnitGuides(unit.id)}
                            className="px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md hover:bg-white transition-colors"
                          >
                            Panduan
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenUnitMatrix(unit.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-md transition-colors"
                          >
                            <span>Audit</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <a
                            href={unit.driveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Buka Google Sheet asli"
                            className="p-1 text-slate-400 hover:text-slate-700"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="py-8 px-4 text-center text-xs text-slate-500">
                    Tidak ada unit kerja yang cocok dengan filter aktif.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setWarekFilter('all');
                        setCatFilter('Semua');
                        setSearch('');
                      }}
                      className="font-semibold text-[#006837] hover:underline ml-1"
                    >
                      Reset Filter
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
