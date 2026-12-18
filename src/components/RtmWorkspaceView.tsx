import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Save,
} from 'lucide-react';
import type { AmiUnit } from '../data/amiUnits';
import {
  ROLE_LABELS,
  RTM_STATUS_LABELS,
  WAREK_PORTFOLIO_DESCRIPTIONS,
  WAREK_UNIT_SCOPES,
  isLeadershipRole,
  isWarekRole,
  type AuditEntryRecord,
  type AuditSessionMeta,
  type RtmReviewRecord,
  type RtmStatus,
  type UserProfile,
} from '../types/audit';
import { buildUnitRtmId } from '../lib/firebase';
import {
  computeAreaSummaries,
  computeUnitSummary,
  getPredicateLabel,
} from '../utils/auditMetrics';
import { RectorUnitComparisonChart } from './RectorUnitComparisonChart';

interface RtmWorkspaceViewProps {
  units: AmiUnit[];
  selectedUnitId: string;
  onSelectUnit: (unitId: string) => void;
  userProfile: UserProfile;
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
  sessionsByUnit: Record<string, AuditSessionMeta>;
  rtmReviewsByUnit: Record<string, RtmReviewRecord>;
  onSaveRtmReview: (
    review: Omit<RtmReviewRecord, 'updatedByName' | 'updatedByRole' | 'updatedAtMs'>
  ) => Promise<void>;
  onOpenUnitMatrix: (unitId: string) => void;
  onOpenUnitRtl: (unitId: string) => void;
}

function createEmptyDraft(unit: AmiUnit, profile: UserProfile): RtmReviewRecord {
  const defaultLeader = isWarekRole(profile.role)
    ? `${profile.displayName} (${ROLE_LABELS[profile.role]})`
    : '';
  return {
    reviewId: buildUnitRtmId(unit.id),
    unitId: unit.id,
    periode: 'AMI 2025/2026',
    tanggalRtm: new Date().toISOString().slice(0, 10),
    pimpinanRtm: defaultLeader,
    pesertaRtm: '',
    statusRtm: 'belum_dilaksanakan',
    ringkasanKetercapaian: '',
    keputusanRtm: '',
    tindakLanjutPimpinan: '',
    updatedByName: '',
    updatedByRole: isWarekRole(profile.role) ? profile.role : 'ketua_lpm',
  };
}

function getRtmStatusTone(status: RtmStatus): string {
  if (status === 'selesai') return 'text-emerald-800 bg-emerald-50 border-emerald-200';
  if (status === 'berjalan') return 'text-amber-800 bg-amber-50 border-amber-200';
  return 'text-slate-600 bg-slate-100 border-slate-200';
}

export const RtmWorkspaceView: React.FC<RtmWorkspaceViewProps> = ({
  units,
  selectedUnitId,
  onSelectUnit,
  userProfile,
  entriesByUnit,
  sessionsByUnit,
  rtmReviewsByUnit,
  onSaveRtmReview,
  onOpenUnitMatrix,
  onOpenUnitRtl,
}) => {
  const activeUnit = useMemo(
    () => units.find((u) => u.id === selectedUnitId) || units[0],
    [units, selectedUnitId]
  );

  const canExecuteRtmForActiveUnit = useMemo(() => {
    if (!activeUnit) return false;
    if (userProfile.role === 'ketua_lpm') return true;
    if (isWarekRole(userProfile.role)) {
      return WAREK_UNIT_SCOPES[userProfile.role].includes(activeUnit.id);
    }
    return false;
  }, [activeUnit, userProfile.role]);

  const savedRecord = activeUnit ? rtmReviewsByUnit[activeUnit.id] : undefined;
  const [draft, setDraft] = useState<RtmReviewRecord | null>(() =>
    activeUnit ? savedRecord || createEmptyDraft(activeUnit, userProfile) : null
  );
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!activeUnit) return;
    setDraft(rtmReviewsByUnit[activeUnit.id] || createEmptyDraft(activeUnit, userProfile));
    setSaveNotice(null);
    setSaveError(null);
  }, [activeUnit, rtmReviewsByUnit, userProfile]);

  const portfolioStats = useMemo(() => {
    let scoreSum = 0;
    let scoredUnits = 0;
    let totalKts = 0;
    let totalObs = 0;
    let rtmDone = 0;
    let rtmInProgress = 0;

    for (const u of units) {
      const s = computeUnitSummary(u, entriesByUnit[u.id]);
      if (s.avgScore !== null) {
        scoreSum += s.avgScore;
        scoredUnits += 1;
      }
      totalKts +=
        s.findingDist['Ketidaksesuaian Mayor'] + s.findingDist['Ketidaksesuaian Minor'];
      totalObs += s.findingDist.Observasi;

      const rtmStatus = rtmReviewsByUnit[u.id]?.statusRtm || 'belum_dilaksanakan';
      if (rtmStatus === 'selesai') rtmDone += 1;
      else if (rtmStatus === 'berjalan') rtmInProgress += 1;
    }

    return {
      avgScore: scoredUnits > 0 ? scoreSum / scoredUnits : null,
      scoredUnits,
      totalKts,
      totalObs,
      rtmDone,
      rtmInProgress,
    };
  }, [units, entriesByUnit, rtmReviewsByUnit]);

  const activeSummary = useMemo(
    () => (activeUnit ? computeUnitSummary(activeUnit, entriesByUnit[activeUnit.id]) : null),
    [activeUnit, entriesByUnit]
  );

  const activeAreas = useMemo(
    () => (activeUnit ? computeAreaSummaries(activeUnit, entriesByUnit[activeUnit.id]) : []),
    [activeUnit, entriesByUnit]
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft || !activeUnit || !canExecuteRtmForActiveUnit) return;
    setSaving(true);
    setSaveError(null);
    setSaveNotice(null);
    try {
      await onSaveRtmReview({
        reviewId: draft.reviewId || buildUnitRtmId(activeUnit.id),
        unitId: activeUnit.id,
        periode: draft.periode,
        tanggalRtm: draft.tanggalRtm,
        pimpinanRtm: draft.pimpinanRtm,
        pesertaRtm: draft.pesertaRtm,
        statusRtm: draft.statusRtm,
        ringkasanKetercapaian: draft.ringkasanKetercapaian,
        keputusanRtm: draft.keputusanRtm,
        tindakLanjutPimpinan: draft.tindakLanjutPimpinan,
      });
      setSaveNotice(`Hasil RTM unit ${activeUnit.shortName} berhasil disimpan.`);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Gagal menyimpan keputusan RTM.');
    } finally {
      setSaving(false);
    }
  };

  if (!activeUnit || !draft || !activeSummary) {
    return null;
  }

  const predicate = getPredicateLabel(activeSummary.avgScore);
  const activeMeta = sessionsByUnit[activeUnit.id];

  return (
    <div className="space-y-5">
      {/* Header & Role Portfolio Info */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold text-[#006837] uppercase tracking-wide">
              {ROLE_LABELS[userProfile.role]} · Pemantauan Standar & RTM
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 mt-0.5">
              {userProfile.role === 'rektor'
                ? 'Pemantauan Ketercapaian Standar & Hasil RTM Seluruh Unit'
                : isWarekRole(userProfile.role)
                ? `Pelaksanaan Rapat Tinjauan Manajemen (RTM) — ${ROLE_LABELS[userProfile.role]}`
                : 'Rapat Tinjauan Manajemen (RTM) Unit Kerja UNIMEN'}
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              {isLeadershipRole(userProfile.role)
                ? WAREK_PORTFOLIO_DESCRIPTIONS[userProfile.role]
                : 'Rekapitulasi pelaksanaan RTM dan tindak lanjut pimpinan terhadap hasil Audit Mutu Internal seluruh Lembaga, Biro, Pusat, dan UPT.'}
            </p>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">Cakupan Unit Kerja</div>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900">
              {units.length} Unit
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">Rerata Skor Unit Dinilai</div>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-[#006837]">
              {portfolioStats.avgScore !== null ? portfolioStats.avgScore.toFixed(2) : '—'}{' '}
              <span className="text-xs font-normal text-slate-500">
                ({portfolioStats.scoredUnits}/{units.length})
              </span>
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">Akumulasi KTS / OBS</div>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900">
              {portfolioStats.totalKts} KTS{' '}
              <span className="text-xs font-normal text-slate-500">
                · {portfolioStats.totalObs} OBS
              </span>
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3">
            <div className="text-[11px] text-slate-500">Progres RTM Unit</div>
            <div className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900">
              {portfolioStats.rtmDone}/{units.length}{' '}
              <span className="text-xs font-normal text-slate-500">
                ({portfolioStats.rtmInProgress} berjalan)
              </span>
            </div>
          </div>
        </div>
      </div>

      {userProfile.role === 'rektor' && (
        <RectorUnitComparisonChart
          units={units}
          entriesByUnit={entriesByUnit}
          onSelectUnit={onSelectUnit}
        />
      )}

      {/* Master-Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Units under jurisdiction */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-800">
              Daftar Unit ({units.length})
            </span>
            <span className="text-[11px] font-mono tabular-nums text-slate-500">
              Skor · Status RTM
            </span>
          </div>
          <div className="divide-y divide-slate-100 max-h-[680px] overflow-y-auto">
            {units.map((u) => {
              const sum = computeUnitSummary(u, entriesByUnit[u.id]);
              const rtm = rtmReviewsByUnit[u.id];
              const status: RtmStatus = rtm?.statusRtm || 'belum_dilaksanakan';
              const active = u.id === activeUnit.id;

              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => onSelectUnit(u.id)}
                  className={`w-full text-left px-4 py-3 transition-colors space-y-1.5 ${
                    active ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold truncate ${
                        active ? 'text-[#006837]' : 'text-slate-900'
                      }`}
                    >
                      {u.shortName}
                    </span>
                    <span className="text-xs font-mono tabular-nums font-bold text-slate-900 shrink-0">
                      {sum.avgScore !== null ? sum.avgScore.toFixed(2) : '—'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">{u.fullName}</div>
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 border rounded ${getRtmStatusTone(
                        status
                      )}`}
                    >
                      {RTM_STATUS_LABELS[status]}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-500">
                      {sum.completionPct}% terisi
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Unit Ketercapaian Standar + RTM Form */}
        <div className="lg:col-span-8 space-y-5">
          {/* Unit Achievement Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <div className="text-[11px] text-slate-500">
                  {activeUnit.category} · {activeUnit.sotkRef}
                </div>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                  {activeUnit.shortName} — {activeUnit.fullName}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenUnitMatrix(activeUnit.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-[#006837]" />
                  <span>Lihat Matriks</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenUnitRtl(activeUnit.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                >
                  <span>Temuan & RTL</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-xs">
              <div>
                <div className="text-slate-500">Ketercapaian Skor</div>
                <div className="font-mono tabular-nums font-bold text-base text-[#006837] mt-0.5">
                  {activeSummary.avgScore !== null ? activeSummary.avgScore.toFixed(2) : '—'}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    ({activeSummary.compliancePct}%)
                  </span>
                </div>
              </div>
              <div>
                <div className="text-slate-500">Predikat Mutu</div>
                <div className="font-semibold text-slate-900 mt-1">{predicate.label}</div>
              </div>
              <div>
                <div className="text-slate-500">Progres Instrumen</div>
                <div className="font-mono tabular-nums font-semibold text-slate-900 mt-1">
                  {activeSummary.answeredCount}/{activeSummary.totalItems} ({activeSummary.completionPct}%)
                </div>
              </div>
              <div>
                <div className="text-slate-500">Temuan (KTS / OBS)</div>
                <div className="font-mono tabular-nums font-semibold text-slate-900 mt-1">
                  {activeSummary.findingDist['Ketidaksesuaian Mayor']} Mayor /{' '}
                  {activeSummary.findingDist['Ketidaksesuaian Minor']} Minor /{' '}
                  {activeSummary.findingDist.Observasi} Obs
                </div>
              </div>
            </div>

            {activeMeta && (
              <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 flex flex-wrap gap-x-4 gap-y-1">
                <span>
                  Auditor: <strong className="text-slate-800">{activeMeta.auditorName || '—'}</strong>
                </span>
                <span>
                  Auditee: <strong className="text-slate-800">{activeMeta.auditeeName || '—'}</strong>
                </span>
                <span>
                  Tanggal Audit:{' '}
                  <strong className="text-slate-800 font-mono">{activeMeta.auditDate || '—'}</strong>
                </span>
              </div>
            )}

            {/* Breakdown per Standar / Area Audit */}
            <div className="border border-slate-200 rounded-lg overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                    <th className="py-2 px-3">Standar / Area Audit</th>
                    <th className="py-2 px-2.5 text-right">Dinilai</th>
                    <th className="py-2 px-2.5 text-right">Rerata</th>
                    <th className="py-2 px-2.5 text-right">Capaian</th>
                    <th className="py-2 px-3 text-right">KTS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeAreas.map((a) => (
                    <tr key={a.area}>
                      <td className="py-2 px-3 font-medium text-slate-800">{a.area}</td>
                      <td className="py-2 px-2.5 text-right font-mono tabular-nums text-slate-600">
                        {a.scoredNumericCount}/{a.totalItems}
                      </td>
                      <td className="py-2 px-2.5 text-right font-mono tabular-nums font-semibold text-[#006837]">
                        {a.avgScore !== null ? a.avgScore.toFixed(2) : '—'}
                      </td>
                      <td className="py-2 px-2.5 text-right font-mono tabular-nums text-slate-700">
                        {a.avgScore !== null ? `${a.compliancePct}%` : '—'}
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700">
                        {a.minorOrMayorCount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RTM Execution / Monitoring Form */}
          <form
            onSubmit={handleSave}
            className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#006837]" />
                <h3 className="text-sm font-bold text-slate-900">
                  Catatan & Keputusan Rapat Tinjauan Manajemen (RTM)
                </h3>
              </div>
              <span
                className={`text-[11px] font-medium px-2.5 py-0.5 border rounded self-start sm:self-auto ${getRtmStatusTone(
                  draft.statusRtm
                )}`}
              >
                {RTM_STATUS_LABELS[draft.statusRtm]}
              </span>
            </div>

            {!canExecuteRtmForActiveUnit && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-700">
                <strong>Mode Pemantauan ({ROLE_LABELS[userProfile.role]}):</strong> Pengisian dan
                penetapan hasil RTM unit ini dilaksanakan oleh Wakil Rektor pembina unit atau Ketua
                LPM.
              </div>
            )}

            {saveError && (
              <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
                {saveError}
              </div>
            )}
            {saveNotice && (
              <div className="p-3 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006837] shrink-0" />
                <span>{saveNotice}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Periode Siklus RTM
                </label>
                <input
                  type="text"
                  required
                  disabled={!canExecuteRtmForActiveUnit}
                  value={draft.periode}
                  onChange={(e) => setDraft({ ...draft, periode: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Tanggal Pelaksanaan RTM
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    disabled={!canExecuteRtmForActiveUnit}
                    value={draft.tanggalRtm}
                    onChange={(e) => setDraft({ ...draft, tanggalRtm: e.target.value })}
                    className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Status Pelaksanaan RTM
                </label>
                <select
                  disabled={!canExecuteRtmForActiveUnit}
                  value={draft.statusRtm}
                  onChange={(e) => setDraft({ ...draft, statusRtm: e.target.value as RtmStatus })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
                >
                  <option value="belum_dilaksanakan">Belum Dilaksanakan</option>
                  <option value="berjalan">Dalam Pembahasan RTM</option>
                  <option value="selesai">Selesai / Ditetapkan</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Pimpinan Rapat RTM
                </label>
                <input
                  type="text"
                  disabled={!canExecuteRtmForActiveUnit}
                  value={draft.pimpinanRtm}
                  onChange={(e) => setDraft({ ...draft, pimpinanRtm: e.target.value })}
                  placeholder="Nama Wakil Rektor / Ketua LPM"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
                />
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Peserta / Perwakilan Unit Hadir
                </label>
                <input
                  type="text"
                  disabled={!canExecuteRtmForActiveUnit}
                  value={draft.pesertaRtm}
                  onChange={(e) => setDraft({ ...draft, pesertaRtm: e.target.value })}
                  placeholder="Kepala Unit, Tim Auditor, Staf LPM..."
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Ringkasan Evaluasi Ketercapaian Standar
              </label>
              <textarea
                rows={3}
                disabled={!canExecuteRtmForActiveUnit}
                value={draft.ringkasanKetercapaian}
                onChange={(e) => setDraft({ ...draft, ringkasanKetercapaian: e.target.value })}
                placeholder="Catatan hasil peninjauan ketercapaian standar, capaian IKU, dan efektivitas pengendalian mutu..."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Keputusan & Rekomendasi Strategis RTM
              </label>
              <textarea
                rows={3}
                disabled={!canExecuteRtmForActiveUnit}
                value={draft.keputusanRtm}
                onChange={(e) => setDraft({ ...draft, keputusanRtm: e.target.value })}
                placeholder="Keputusan perbaikan standar, penguatan sumber daya, atau kebijakan pimpinan universitas..."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Arahan Tindak Lanjut & Tenggat Pimpinan
              </label>
              <textarea
                rows={2}
                disabled={!canExecuteRtmForActiveUnit}
                value={draft.tindakLanjutPimpinan}
                onChange={(e) => setDraft({ ...draft, tindakLanjutPimpinan: e.target.value })}
                placeholder="Instruksi tindak lanjut untuk Kepala Unit beserta target waktu penyelesaian..."
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-70"
              />
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[11px] text-slate-500">
                {savedRecord?.updatedByName ? (
                  <span>
                    Terakhir diperbarui oleh{' '}
                    <strong className="text-slate-700">{savedRecord.updatedByName}</strong> (
                    {ROLE_LABELS[savedRecord.updatedByRole]})
                    {savedRecord.updatedAtMs
                      ? ` · ${new Date(savedRecord.updatedAtMs).toLocaleString('id-ID')}`
                      : ''}
                  </span>
                ) : (
                  <span>Belum ada catatan RTM tersimpan untuk unit {activeUnit.shortName}.</span>
                )}
              </div>

              {canExecuteRtmForActiveUnit && (
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors disabled:opacity-60 whitespace-nowrap"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{saving ? 'Menyimpan...' : 'Simpan Keputusan RTM'}</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
