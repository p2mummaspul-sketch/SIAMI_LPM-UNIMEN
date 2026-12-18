import React, { useMemo, useState } from 'react';
import { BarChart3, Radar as RadarIcon } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AmiUnit } from '../data/amiUnits';
import { WAREK_UNIT_SCOPES, type AuditEntryRecord } from '../types/audit';
import {
  RECTOR_STANDARD_OPTIONS,
  computeUnitSummaryForStandard,
  getPredicateLabel,
  type RectorStandardFilter,
} from '../utils/auditMetrics';

interface RectorUnitComparisonChartProps {
  units: AmiUnit[];
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
  onSelectUnit?: (unitId: string) => void;
}

interface UnitChartDatum {
  unitId: string;
  shortName: string;
  fullName: string;
  warekLabel: string;
  standardLabel: string;
  avgScore: number;
  targetScore: number;
  hasScore: boolean;
  compliancePct: number;
  completionPct: number;
  answeredCount: number;
  totalItems: number;
  issuesCount: number;
  predicateLabel: string;
}

function getUnitWarekLabel(unitId: string): string {
  if (WAREK_UNIT_SCOPES.warek_1.includes(unitId)) return 'Wakil Rektor I';
  if (WAREK_UNIT_SCOPES.warek_2.includes(unitId)) return 'Wakil Rektor II';
  if (WAREK_UNIT_SCOPES.warek_3.includes(unitId)) return 'Wakil Rektor III';
  return 'Unit Kerja';
}

function getBarColor(hasScore: boolean, avgScore: number): string {
  if (!hasScore) return '#CBD5E1';
  if (avgScore >= 3.5) return '#006837';
  if (avgScore >= 2.75) return '#0369A1';
  if (avgScore >= 2.0) return '#D97706';
  return '#DC2626';
}

interface ComparisonTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: UnitChartDatum }>;
}

const UnitComparisonTooltip: React.FC<ComparisonTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-3 text-xs space-y-1.5 min-w-[245px] max-w-[300px]">
      <div>
        <div className="font-semibold text-slate-900">{row.shortName}</div>
        <div className="text-[11px] text-slate-500 line-clamp-2">{row.fullName}</div>
        <div className="text-[11px] font-medium text-[#006837] mt-0.5">
          {row.warekLabel} · {row.standardLabel}
        </div>
      </div>
      <div className="pt-1.5 border-t border-slate-100 space-y-1 font-mono tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500 font-sans">Skor Standar AMI:</span>
          <span className="font-bold text-[#006837]">
            {row.hasScore ? `${row.avgScore.toFixed(2)} / 4.00` : 'Belum dinilai'}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500 font-sans">Capaian & Predikat:</span>
          <span className="font-semibold text-slate-900">
            {row.hasScore ? `${row.compliancePct}% · ${row.predicateLabel}` : '—'}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500 font-sans">Butir Standar Terfilter:</span>
          <span className="text-slate-700">
            {row.answeredCount}/{row.totalItems} ({row.completionPct}%)
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-500 font-sans">Temuan KTS:</span>
          <span className={row.issuesCount > 0 ? 'font-semibold text-rose-700' : 'text-slate-700'}>
            {row.issuesCount} butir
          </span>
        </div>
      </div>
    </div>
  );
};

export const RectorUnitComparisonChart: React.FC<RectorUnitComparisonChartProps> = ({
  units,
  entriesByUnit,
  onSelectUnit,
}) => {
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');
  const [sortBy, setSortBy] = useState<'default' | 'score_desc'>('default');
  const [standardFilter, setStandardFilter] = useState<RectorStandardFilter>('all');

  const activeStandardMeta = useMemo(
    () => RECTOR_STANDARD_OPTIONS.find((o) => o.id === standardFilter) || RECTOR_STANDARD_OPTIONS[0],
    [standardFilter]
  );

  const standardCounts = useMemo(() => {
    const out: Record<RectorStandardFilter, { unitsCount: number; itemsCount: number }> = {
      all: { unitsCount: 0, itemsCount: 0 },
      pendidikan: { unitsCount: 0, itemsCount: 0 },
      penelitian: { unitsCount: 0, itemsCount: 0 },
      pkm: { unitsCount: 0, itemsCount: 0 },
      aik: { unitsCount: 0, itemsCount: 0 },
    };

    for (const opt of RECTOR_STANDARD_OPTIONS) {
      let unitsCount = 0;
      let itemsCount = 0;
      for (const unit of units) {
        const sum = computeUnitSummaryForStandard(unit, entriesByUnit[unit.id], opt.id);
        if (sum.totalItems > 0) {
          unitsCount += 1;
          itemsCount += sum.totalItems;
        }
      }
      out[opt.id] = { unitsCount, itemsCount };
    }
    return out;
  }, [units, entriesByUnit]);

  const chartData = useMemo<UnitChartDatum[]>(() => {
    const rows: UnitChartDatum[] = [];

    for (const unit of units) {
      const summary = computeUnitSummaryForStandard(unit, entriesByUnit[unit.id], standardFilter);
      if (summary.totalItems === 0) continue;

      const hasScore = summary.avgScore !== null;
      const avgScore =
        hasScore && summary.avgScore !== null ? Number(summary.avgScore.toFixed(2)) : 0;
      const predicate = getPredicateLabel(summary.avgScore);
      const issuesCount =
        summary.findingDist['Ketidaksesuaian Mayor'] +
        summary.findingDist['Ketidaksesuaian Minor'];

      rows.push({
        unitId: unit.id,
        shortName: unit.shortName,
        fullName: unit.fullName,
        warekLabel: getUnitWarekLabel(unit.id),
        standardLabel: activeStandardMeta.label,
        avgScore,
        targetScore: 3.5,
        hasScore,
        compliancePct: summary.compliancePct,
        completionPct: summary.completionPct,
        answeredCount: summary.answeredCount,
        totalItems: summary.totalItems,
        issuesCount,
        predicateLabel: predicate.label,
      });
    }

    if (sortBy === 'score_desc') {
      return [...rows].sort((a, b) => {
        if (a.hasScore !== b.hasScore) return a.hasScore ? -1 : 1;
        if (b.avgScore !== a.avgScore) return b.avgScore - a.avgScore;
        return b.completionPct - a.completionPct;
      });
    }

    return rows;
  }, [units, entriesByUnit, standardFilter, activeStandardMeta.label, sortBy]);

  const hasAnyScoredUnit = useMemo(() => chartData.some((d) => d.hasScore), [chartData]);

  const summaryHighlights = useMemo(() => {
    const scored = chartData.filter((d) => d.hasScore);
    if (scored.length === 0) return null;
    const sorted = [...scored].sort((a, b) => b.avgScore - a.avgScore);
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];
    const meetingTarget = scored.filter((d) => d.avgScore >= 3.5).length;
    return {
      scoredCount: scored.length,
      highest,
      lowest,
      meetingTarget,
    };
  }, [chartData]);

  if (units.length === 0) return null;

  const activeStdStats = standardCounts[standardFilter];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Perbandingan Skor Standar AMI Antar Unit Kerja (Rektor)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Komparasi rerata skor ketercapaian standar mutu (skala 0–4) antar {chartData.length}{' '}
            unit kerja pada <strong>{activeStandardMeta.label}</strong> terhadap ambang predikat
            Sangat Baik (3.50)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {chartType === 'bar' && (
            <div
              role="group"
              aria-label="Urutan unit grafik"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setSortBy('default')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  sortBy === 'default'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Urutan Unit
              </button>
              <button
                type="button"
                onClick={() => setSortBy('score_desc')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  sortBy === 'score_desc'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Peringkat Skor
              </button>
            </div>
          )}

          <div
            role="group"
            aria-label="Pilih jenis grafik perbandingan"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setChartType('bar')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                chartType === 'bar'
                  ? 'bg-[#006837] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Grafik Batang</span>
            </button>
            <button
              type="button"
              onClick={() => setChartType('radar')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                chartType === 'radar'
                  ? 'bg-[#006837] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <RadarIcon className="w-3.5 h-3.5" />
              <span>Grafik Radar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter Standar Mutu (Pendidikan, Penelitian, PKM, AIK) */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 space-y-2">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
              Filter Standar Mutu:
            </span>
            <div
              role="group"
              aria-label="Filter standar mutu grafik rektor"
              className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg"
            >
              {RECTOR_STANDARD_OPTIONS.map((opt) => {
                const counts = standardCounts[opt.id];
                const disabled = counts.unitsCount === 0;
                const active = standardFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setStandardFilter(opt.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap font-mono tabular-nums disabled:opacity-45 disabled:cursor-not-allowed ${
                      active
                        ? 'bg-[#006837] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className="font-sans">{opt.label}</span> ({counts.unitsCount})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] font-mono tabular-nums text-slate-500 whitespace-nowrap">
            {activeStdStats.unitsCount} unit · {activeStdStats.itemsCount} butir kriteria
          </div>
        </div>

        <p className="text-[11px] text-slate-600">{activeStandardMeta.description}</p>
      </div>

      {chartData.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-6 text-center text-xs text-slate-600">
          Tidak terdapat butir audit pada <strong>{activeStandardMeta.label}</strong> untuk cakupan
          unit yang sedang dipilih.{' '}
          <button
            type="button"
            onClick={() => setStandardFilter('all')}
            className="font-semibold text-[#006837] hover:underline ml-1"
          >
            Tampilkan Semua Standar
          </button>
        </div>
      ) : (
        <>
          {!hasAnyScoredUnit && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-600">
              Belum ada unit kerja yang memiliki skor numerik (0–4) pada{' '}
              <strong>{activeStandardMeta.label}</strong>. Setelah Auditor melakukan penilaian pada
              matriks audit unit, grafik perbandingan akan terisi otomatis.
            </div>
          )}

          {chartType === 'bar' ? (
            <>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#006837] inline-block" />
                  Sangat Baik (≥3.50)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#0369A1] inline-block" />
                  Baik (2.75–3.49)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706] inline-block" />
                  Cukup (2.00–2.74)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#DC2626] inline-block" />
                  Kurang (&lt;2.00)
                </span>
              </div>

              <div className="w-full h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 24, right: 16, left: 0, bottom: 38 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis
                      dataKey="shortName"
                      tick={{ fontSize: 11, fill: '#475569' }}
                      axisLine={{ stroke: '#CBD5E1' }}
                      tickLine={false}
                      interval={0}
                      angle={-25}
                      textAnchor="end"
                      height={64}
                    />
                    <YAxis
                      domain={[0, 4]}
                      ticks={[0, 1, 2, 2.75, 3.5, 4]}
                      tickFormatter={(v) => Number(v).toFixed(2)}
                      tick={{ fontSize: 11, fill: '#64748B' }}
                      axisLine={false}
                      tickLine={false}
                      width={44}
                    />
                    <Tooltip
                      content={<UnitComparisonTooltip />}
                      cursor={{ fill: 'rgba(241, 245, 249, 0.7)' }}
                    />
                    <ReferenceLine
                      y={3.5}
                      stroke="#006837"
                      strokeDasharray="4 4"
                      strokeOpacity={0.65}
                    />
                    <ReferenceLine
                      y={2.75}
                      stroke="#D97706"
                      strokeDasharray="3 3"
                      strokeOpacity={0.55}
                    />
                    <Bar
                      dataKey="avgScore"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={44}
                      className={onSelectUnit ? 'cursor-pointer' : undefined}
                      onClick={(entry) => {
                        const unitId = (entry as unknown as { unitId?: string })?.unitId;
                        if (unitId && onSelectUnit) {
                          onSelectUnit(unitId);
                        }
                      }}
                    >
                      {chartData.map((entry) => (
                        <Cell
                          key={entry.unitId}
                          fill={getBarColor(entry.hasScore, entry.avgScore)}
                        />
                      ))}
                      <LabelList
                        dataKey="avgScore"
                        position="top"
                        formatter={(v: unknown) => {
                          const num = Number(v);
                          return num > 0 ? num.toFixed(2) : '';
                        }}
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          fill: '#334155',
                          fontFamily: 'JetBrains Mono',
                        }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : chartData.length < 3 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 text-center space-y-2.5">
              <p className="text-xs text-slate-700">
                Pada filter <strong>{activeStandardMeta.label}</strong> hanya terdapat{' '}
                <strong>{chartData.length} unit kerja</strong> ({chartData.map((d) => d.shortName).join(', ')}
                ), sedangkan visualisasi poligon Grafik Radar membutuhkan minimal 3 unit kerja.
              </p>
              <button
                type="button"
                onClick={() => setChartType('bar')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Tampilkan dalam Grafik Batang</span>
              </button>
            </div>
          ) : (
            <div className="w-full h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="74%" data={chartData}>
                  <PolarGrid stroke="#E2E8F0" />
                  <PolarAngleAxis
                    dataKey="shortName"
                    tick={{ fontSize: 11, fill: '#334155', fontWeight: 500 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 4]}
                    tickCount={5}
                    tick={{ fontSize: 10, fill: '#64748B' }}
                  />
                  <Radar
                    name="Target Sangat Baik (3.50)"
                    dataKey="targetScore"
                    stroke="#D97706"
                    fill="#D97706"
                    fillOpacity={0.05}
                    strokeWidth={1.75}
                    strokeDasharray="5 4"
                  />
                  <Radar
                    name={`Skor ${activeStandardMeta.label} (0–4)`}
                    dataKey="avgScore"
                    stroke="#006837"
                    fill="#006837"
                    fillOpacity={0.28}
                    strokeWidth={2}
                  />
                  <Tooltip content={<UnitComparisonTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}

          {summaryHighlights && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2.5">
                <div className="text-[11px] text-slate-500">
                  Capaian Tertinggi ({activeStandardMeta.shortLabel})
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-900 truncate">
                    {summaryHighlights.highest.shortName}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-[#006837]">
                    {summaryHighlights.highest.avgScore.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2.5">
                <div className="text-[11px] text-slate-500">
                  Perlu Perhatian Khusus ({activeStandardMeta.shortLabel})
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-900 truncate">
                    {summaryHighlights.lowest.shortName}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-amber-700">
                    {summaryHighlights.lowest.avgScore.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2.5">
                <div className="text-[11px] text-slate-500">
                  Mencapai Sangat Baik (≥3.50)
                </div>
                <div className="mt-0.5 font-mono tabular-nums font-bold text-slate-900">
                  {summaryHighlights.meetingTarget} / {summaryHighlights.scoredCount} unit dinilai
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
