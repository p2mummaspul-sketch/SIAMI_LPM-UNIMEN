import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  FileDown,
  FileText,
  History,
  Link2,
  Lock,
  Pencil,
  Printer,
  Save,
  Search,
  CheckCircle2,
  Unlock,
  X,
} from 'lucide-react';
import type { AmiAuditItem, AmiUnit } from '../data/amiUnits';
import {
  EMPTY_ENTRY,
  ROLE_LABELS,
  SCORE_LABELS,
  isLeadershipRole,
  type AuditActivityLog,
  type AuditEntryRecord,
  type AuditScore,
  type AuditSessionMeta,
  type FindingStatus,
  type UserRole,
} from '../types/audit';
import { computeAreaSummaries, computeUnitSummary, getPredicateLabel } from '../utils/auditMetrics';
import { extractGoogleLinksFromText, parseGoogleEvidenceLink } from '../utils/googleLinks';

interface AuditMatrixViewProps {
  unit: AmiUnit;
  meta: AuditSessionMeta;
  entries: Record<string, AuditEntryRecord>;
  userRole: UserRole;
  activityLogsByItem: Record<string, AuditActivityLog[]>;
  loadingLogsByItem: Record<string, boolean>;
  onLoadItemLogs: (itemId: string) => void;
  onUpdateMeta: (patch: Partial<AuditSessionMeta>) => void;
  onUpdateEntry: (
    itemId: string,
    patch: Partial<AuditEntryRecord>,
    options?: { immediate?: boolean }
  ) => void;
  onExportCsv: () => void;
  onExportPdf: () => void;
  onOpenPrint: () => void;
}

const SCORE_OPTIONS: Exclude<AuditScore, ''>[] = ['0', '1', '2', '3', '4', 'N/A'];
const FINDING_OPTIONS: FindingStatus[] = [
  '',
  'Sesuai',
  'Observasi',
  'Ketidaksesuaian Minor',
  'Ketidaksesuaian Mayor',
];

function formatLogTimestamp(ms: number): string {
  try {
    return new Date(ms).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '-';
  }
}

export const AuditMatrixView: React.FC<AuditMatrixViewProps> = ({
  unit,
  meta,
  entries,
  userRole,
  activityLogsByItem,
  loadingLogsByItem,
  onLoadItemLogs,
  onUpdateMeta,
  onUpdateEntry,
  onExportCsv,
  onExportPdf,
  onOpenPrint,
}) => {
  const [areaFilter, setAreaFilter] = useState<string>('Semua');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'with_evidence' | 'unanswered' | 'low' | 'issues'
  >('all');
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [historyIds, setHistoryIds] = useState<Record<string, boolean>>({});
  const [evidenceDrafts, setEvidenceDrafts] = useState<Record<string, string>>({});
  const [editingEvidenceIds, setEditingEvidenceIds] = useState<Record<string, boolean>>({});
  const [evidenceErrors, setEvidenceErrors] = useState<Record<string, string | null>>({});
  const [showAreaTable, setShowAreaTable] = useState(false);
  const [confirmFinalizeOpen, setConfirmFinalizeOpen] = useState(false);

  const summary = useMemo(() => computeUnitSummary(unit, entries), [unit, entries]);
  const areaSummaries = useMemo(() => computeAreaSummaries(unit, entries), [unit, entries]);
  const predicate = getPredicateLabel(summary.avgScore);

  const isKetuaLpm = userRole === 'ketua_lpm';
  const isAuditee = userRole === 'auditee';
  const isMonitoringRole = isLeadershipRole(userRole);
  const isLocked = isMonitoringRole || (meta.status === 'completed' && !isKetuaLpm);
  const canEditScoring = !isLocked && !isAuditee && !isMonitoringRole;
  const canEditAuditeeFields = !isLocked && !isMonitoringRole;
  const canEditEvidence = !isLocked && isAuditee;

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return unit.items.filter((item) => {
      if (areaFilter !== 'Semua' && item.area !== areaFilter) return false;
      const rec = entries[item.id];
      if (statusFilter === 'with_evidence' && !rec?.actualEvidence?.trim()) return false;
      if (statusFilter === 'unanswered' && rec?.score) return false;
      if (statusFilter === 'low') {
        if (rec?.score !== '0' && rec?.score !== '1' && rec?.score !== '2') return false;
      }
      if (statusFilter === 'issues') {
        if (
          rec?.findingStatus !== 'Observasi' &&
          rec?.findingStatus !== 'Ketidaksesuaian Minor' &&
          rec?.findingStatus !== 'Ketidaksesuaian Mayor'
        ) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.area.toLowerCase().includes(q) ||
        item.evidenceGuide.toLowerCase().includes(q) ||
        item.regulationRef.toLowerCase().includes(q) ||
        (item.itemCode?.toLowerCase().includes(q) ?? false) ||
        (item.labUnit?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [unit.items, areaFilter, statusFilter, search, entries]);

  const toggleExpand = (itemId: string) => {
    setExpandedIds((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const toggleHistory = (itemId: string) => {
    setHistoryIds((prev) => {
      const nextOpen = !prev[itemId];
      if (nextOpen) {
        onLoadItemLogs(itemId);
      }
      return { ...prev, [itemId]: nextOpen };
    });
  };

  const expandAllVisible = () => {
    const next: Record<string, boolean> = { ...expandedIds };
    const allOpen = filteredItems.every((i) => expandedIds[i.id]);
    for (const item of filteredItems) {
      next[item.id] = !allOpen;
    }
    setExpandedIds(next);
  };

  const getScoreButtonStyle = (opt: Exclude<AuditScore, ''>, current: AuditScore) => {
    const active = opt === current;
    if (!active) {
      return 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900';
    }
    if (opt === '4') return 'bg-emerald-700 text-white border-emerald-700';
    if (opt === '3') return 'bg-[#006837] text-white border-[#006837]';
    if (opt === '2') return 'bg-amber-600 text-white border-amber-600';
    if (opt === '1') return 'bg-orange-600 text-white border-orange-600';
    if (opt === '0') return 'bg-rose-700 text-white border-rose-700';
    return 'bg-slate-700 text-white border-slate-700';
  };

  const getFindingTone = (f: FindingStatus) => {
    if (f === 'Sesuai') return 'text-emerald-800 border-emerald-300 bg-emerald-50';
    if (f === 'Observasi') return 'text-amber-800 border-amber-300 bg-amber-50';
    if (f === 'Ketidaksesuaian Minor') return 'text-orange-800 border-orange-300 bg-orange-50';
    if (f === 'Ketidaksesuaian Mayor') return 'text-rose-800 border-rose-300 bg-rose-50';
    return 'text-slate-700 border-slate-200 bg-white';
  };

  const startEditEvidence = (itemId: string, currentValue: string) => {
    setEvidenceDrafts((prev) => ({ ...prev, [itemId]: currentValue }));
    setEvidenceErrors((prev) => ({ ...prev, [itemId]: null }));
    setEditingEvidenceIds((prev) => ({ ...prev, [itemId]: true }));
  };

  const cancelEditEvidence = (itemId: string, currentValue: string) => {
    setEvidenceDrafts((prev) => ({ ...prev, [itemId]: currentValue }));
    setEvidenceErrors((prev) => ({ ...prev, [itemId]: null }));
    setEditingEvidenceIds((prev) => ({ ...prev, [itemId]: false }));
  };

  const saveEvidence = (itemId: string, rawDraft: string) => {
    if (!canEditEvidence) return;
    const trimmed = rawDraft.trim();
    if (!trimmed) {
      setEvidenceErrors((prev) => ({ ...prev, [itemId]: null }));
      onUpdateEntry(itemId, { actualEvidence: '' }, { immediate: true });
      setEvidenceDrafts((prev) => ({ ...prev, [itemId]: '' }));
      setEditingEvidenceIds((prev) => ({ ...prev, [itemId]: false }));
      return;
    }

    const parsed = parseGoogleEvidenceLink(trimmed);
    if (!parsed.isValid) {
      setEvidenceErrors((prev) => ({
        ...prev,
        [itemId]: parsed.error || 'Tautan harus berupa link Google yang valid.',
      }));
      return;
    }
    setEvidenceErrors((prev) => ({ ...prev, [itemId]: null }));
    onUpdateEntry(itemId, { actualEvidence: parsed.normalizedUrl }, { immediate: true });
    setEvidenceDrafts((prev) => ({ ...prev, [itemId]: parsed.normalizedUrl }));
    setEditingEvidenceIds((prev) => ({ ...prev, [itemId]: false }));
  };

  const renderItemRow = (item: AmiAuditItem) => {
    const rec = entries[item.id] || EMPTY_ENTRY(item.id);
    const expanded = !!expandedIds[item.id];
    const historyOpen = !!historyIds[item.id];
    const itemLogs = activityLogsByItem[item.id] || [];
    const loadingItemLogs = !!loadingLogsByItem[item.id];
    const googleLinks = extractGoogleLinksFromText(rec.actualEvidence);
    const parsedDirectGoogle = parseGoogleEvidenceLink(rec.actualEvidence);
    const previewLinks = parsedDirectGoogle.isValid ? [parsedDirectGoogle] : googleLinks;
    const savedEvidence = rec.actualEvidence.trim();
    const isEditingEvidence = canEditEvidence && (editingEvidenceIds[item.id] ?? false);
    const evidenceDraft = evidenceDrafts[item.id] ?? rec.actualEvidence;
    const evidenceError = evidenceErrors[item.id];
    const hasDetails = Boolean(
      rec.actualEvidence ||
        rec.findingNotes ||
        rec.rootCause ||
        rec.rtl ||
        rec.pic ||
        rec.deadline ||
        rec.verification
    );

    return (
      <div
        key={item.id}
        className="border-b border-slate-200 last:border-b-0 bg-white hover:bg-slate-50/40 transition-colors"
      >
        <div className="p-4 flex flex-col xl:flex-row xl:items-start gap-4">
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start gap-3">
              <span className="font-mono tabular-nums text-xs font-semibold text-slate-500 pt-0.5 w-7 shrink-0">
                {item.no}
              </span>
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                  <span className="font-medium text-[#006837]">{item.area}</span>
                  {item.auditLevel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{item.auditLevel}</span>
                    </>
                  )}
                  {item.labUnit && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Lab {item.labUnit}</span>
                    </>
                  )}
                  {item.itemCode && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{item.itemCode}</span>
                    </>
                  )}
                </div>

                <p className="text-sm font-medium text-slate-900 leading-relaxed whitespace-pre-line">
                  {item.question}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 text-xs text-slate-600">
                  {item.evidenceGuide && (
                    <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2">
                      <span className="font-semibold text-slate-700">Bukti yang diperiksa: </span>
                      <span>{item.evidenceGuide}</span>
                    </div>
                  )}
                  {(item.regulationRef || item.internalStandard) && (
                    <div className="bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-2 space-y-1">
                      {item.regulationRef && (
                        <div>
                          <span className="font-semibold text-slate-700">Acuan: </span>
                          <span>{item.regulationRef}</span>
                        </div>
                      )}
                      {item.internalStandard && (
                        <div>
                          <span className="font-semibold text-slate-700">Standar UNIMEN: </span>
                          <span>{item.internalStandard}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Direct Evidence Document Preview Bar (visible to Auditor before scoring) */}
                {previewLinks.length > 0 ? (
                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    {previewLinks.map((link) => (
                      <a
                        key={link.normalizedUrl}
                        href={link.normalizedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#006837] bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors max-w-full"
                        title={link.normalizedUrl}
                      >
                        <Link2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="font-semibold shrink-0">
                          Bukti Auditee ({link.serviceLabel})
                        </span>
                        <span className="text-emerald-800/80 truncate max-w-[240px]">
                          {link.normalizedUrl}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>
                ) : savedEvidence ? (
                  <div className="pt-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-slate-700 bg-slate-100 border border-slate-200 rounded-lg max-w-full">
                      <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span className="truncate">Bukti aktual: {savedEvidence}</span>
                    </div>
                  </div>
                ) : canEditScoring ? (
                  <div className="pt-0.5 text-[11px] text-slate-400">
                    Belum ada tautan dokumen Google dari Auditee untuk butir ini.
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          <div className="xl:w-[340px] shrink-0 flex flex-col gap-2.5 pl-10 xl:pl-0">
            <div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                <span>Skor (0–4 / N/A)</span>
                {rec.score && (
                  <span className="font-medium text-slate-700">{SCORE_LABELS[rec.score]}</span>
                )}
              </div>
              <div className="grid grid-cols-6 gap-1">
                {SCORE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={!canEditScoring}
                    onClick={() =>
                      onUpdateEntry(item.id, {
                        score: rec.score === opt ? '' : opt,
                      })
                    }
                    className={`h-8 text-xs font-mono font-semibold border rounded-md transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${getScoreButtonStyle(
                      opt,
                      rec.score
                    )}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={rec.findingStatus}
                disabled={!canEditScoring}
                aria-label={`Status temuan butir ${item.no}`}
                onChange={(e) =>
                  onUpdateEntry(item.id, { findingStatus: e.target.value as FindingStatus })
                }
                className={`flex-1 h-8 px-2.5 text-xs font-medium border rounded-md focus:outline-none focus:border-[#006837] disabled:opacity-60 ${getFindingTone(
                  rec.findingStatus
                )}`}
              >
                <option value="">Status Temuan...</option>
                {FINDING_OPTIONS.filter(Boolean).map((opt) => {
                  const label =
                    opt === 'Sesuai'
                      ? 'KDB — Sesuai / Kondisi Baik'
                      : opt === 'Observasi'
                      ? 'OBS — Observasi'
                      : opt === 'Ketidaksesuaian Minor'
                      ? 'KTS Minor — Ketidaksesuaian Minor'
                      : 'KTS Mayor — Ketidaksesuaian Mayor';
                  return (
                    <option key={opt} value={opt}>
                      {label}
                    </option>
                  );
                })}
              </select>

              <button
                type="button"
                onClick={() => toggleExpand(item.id)}
                className={`h-8 px-2.5 inline-flex items-center gap-1 text-xs font-medium border rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  expanded || hasDetails
                    ? 'bg-emerald-50 text-[#006837] border-emerald-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {expanded ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
                <span>{hasDetails ? 'Catatan Terisi' : isAuditee ? 'Isi Bukti & RTL' : 'Detail & RTL'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleHistory(item.id)}
                title="Lihat histori perubahan Auditor dan Auditee"
                className={`h-8 px-2.5 inline-flex items-center gap-1 text-xs font-medium border rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  historyOpen
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span>
                  Histori{itemLogs.length > 0 ? ` (${itemLogs.length})` : ''}
                </span>
              </button>
            </div>
          </div>
        </div>

        {expanded && (
          <div className="px-4 pb-4 pl-14 bg-slate-50/70 border-t border-slate-100 pt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <label className="block text-[11px] font-semibold text-slate-700">
                  Fakta / Bukti Aktual{' '}
                  {isAuditee ? (
                    <span className="font-normal text-sky-700">(Khusus Link Google)</span>
                  ) : (
                    <span className="font-normal text-slate-500">(Diunggah oleh Auditee)</span>
                  )}
                </label>
                {canEditEvidence && savedEvidence && !isEditingEvidence && (
                  <button
                    type="button"
                    onClick={() => startEditEvidence(item.id, rec.actualEvidence)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium text-[#006837] bg-emerald-50 border border-emerald-200 rounded hover:bg-emerald-100 transition-colors"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                )}
              </div>

              {savedEvidence && (!canEditEvidence || !isEditingEvidence) ? (
                <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
                  {previewLinks.length > 0 ? (
                    <div className="space-y-2">
                      {previewLinks.map((link) => (
                        <div
                          key={link.normalizedUrl}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-emerald-50/70 border border-emerald-200 rounded-md px-3 py-2"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#006837]">
                              Pratinjau Dokumen · {link.serviceLabel}
                            </div>
                            <div className="text-xs text-slate-700 truncate font-mono">
                              {link.normalizedUrl}
                            </div>
                          </div>
                          <a
                            href={link.normalizedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-md whitespace-nowrap shrink-0 transition-colors"
                          >
                            <span>Buka Dokumen</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-800 whitespace-pre-line break-words">
                      {savedEvidence}
                    </div>
                  )}
                </div>
              ) : canEditEvidence ? (
                <div className="space-y-2">
                  <input
                    type="url"
                    value={evidenceDraft}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEvidenceDrafts((prev) => ({ ...prev, [item.id]: val }));
                      if (evidenceError) {
                        setEvidenceErrors((prev) => ({ ...prev, [item.id]: null }));
                      }
                    }}
                    placeholder="https://drive.google.com/... atau https://docs.google.com/..."
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837]"
                  />

                  {evidenceError && (
                    <div className="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-2.5 py-1.5">
                      {evidenceError}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500">
                      Wajib menggunakan tautan Google (Drive, Docs, Sheets, Slides, Forms).
                    </span>
                    <div className="flex items-center gap-1.5">
                      {savedEvidence && (
                        <button
                          type="button"
                          onClick={() => cancelEditEvidence(item.id, rec.actualEvidence)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-50"
                        >
                          <X className="w-3 h-3" />
                          <span>Batal</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => saveEvidence(item.id, evidenceDraft)}
                        className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-md transition-colors"
                      >
                        <Save className="w-3 h-3" />
                        <span>Simpan & Pratinjau</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="px-3 py-2 text-xs text-slate-500 bg-slate-100 border border-slate-200 rounded-lg">
                  Belum ada tautan dokumen Google yang diunggah oleh Auditee untuk butir ini.
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Temuan / Catatan Auditor
              </label>
              <textarea
                rows={2}
                disabled={!canEditScoring}
                value={rec.findingNotes}
                onChange={(e) => onUpdateEntry(item.id, { findingNotes: e.target.value })}
                placeholder="Diisi oleh Auditor / LPM..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Akar Masalah
              </label>
              <textarea
                rows={2}
                disabled={!canEditAuditeeFields}
                value={rec.rootCause}
                onChange={(e) => onUpdateEntry(item.id, { rootCause: e.target.value })}
                placeholder="Identifikasi penyebab utama jika terdapat gap/temuan..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                Rencana Tindak Lanjut (RTL / Rekomendasi)
              </label>
              <textarea
                rows={2}
                disabled={!canEditAuditeeFields}
                value={rec.rtl}
                onChange={(e) => onUpdateEntry(item.id, { rtl: e.target.value })}
                placeholder="Langkah perbaikan terukur beserta target keluaran..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
              />
            </div>

            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  PIC (Penanggung Jawab)
                </label>
                <input
                  type="text"
                  disabled={!canEditAuditeeFields}
                  value={rec.pic}
                  onChange={(e) => onUpdateEntry(item.id, { pic: e.target.value })}
                  placeholder="Nama / Jabatan PIC"
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Tenggat Penyelesaian
                </label>
                <input
                  type="date"
                  disabled={!canEditAuditeeFields}
                  value={rec.deadline}
                  onChange={(e) => onUpdateEntry(item.id, { deadline: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                  Verifikasi Tindak Lanjut
                </label>
                <input
                  type="text"
                  disabled={!canEditScoring}
                  value={rec.verification}
                  onChange={(e) => onUpdateEntry(item.id, { verification: e.target.value })}
                  placeholder="Diverifikasi oleh Auditor / LPM"
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837] disabled:bg-slate-100"
                />
              </div>
            </div>
          </div>
        )}

        {historyOpen && (
          <div className="px-4 pb-4 pl-14 bg-white border-t border-slate-100 pt-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-slate-800">
                Catatan Histori Perubahan Auditor & Auditee
              </div>
              <span className="text-[11px] font-mono tabular-nums text-slate-500">
                {loadingItemLogs
                  ? 'Memuat...'
                  : `${itemLogs.length} aktivitas tercatat`}
              </span>
            </div>

            {loadingItemLogs && itemLogs.length === 0 ? (
              <div className="text-xs text-slate-500 py-2">
                Memuat log aktivitas perubahan butir #{item.no}...
              </div>
            ) : itemLogs.length > 0 ? (
              <div className="border border-slate-200 rounded-lg divide-y divide-slate-200/80 bg-slate-50/50">
                {itemLogs.map((log) => {
                  const roleTone =
                    log.actorRole === 'auditee'
                      ? 'text-sky-800'
                      : log.actorRole === 'auditor'
                      ? 'text-[#006837]'
                      : 'text-slate-700';
                  return (
                    <div key={log.id} className="px-3 py-2.5 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
                        <span className="font-semibold text-slate-900">{log.actorName}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className={`font-medium ${roleTone}`}>
                          {ROLE_LABELS[log.actorRole]}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="font-mono tabular-nums text-slate-500">
                          {formatLogTimestamp(log.createdAtMs)}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-slate-500">
                          {log.actionType === 'created' ? 'Input Awal' : 'Pembaruan'}
                        </span>
                      </div>
                      <div className="text-xs text-slate-700 leading-relaxed">
                        {log.summary}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-xs text-slate-500 border border-slate-200/80 rounded-lg px-3 py-2.5 bg-slate-50/50">
                Belum ada log aktivitas tersimpan untuk butir ini. Setiap perubahan skor, status
                temuan, bukti aktual, atau RTL oleh Auditor dan Auditee akan terekam otomatis
                setelah tersimpan.
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {isMonitoringRole && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-xs text-emerald-950">
          <strong>Mode Pemantauan ({ROLE_LABELS[userRole]}):</strong> Matriks audit unit{' '}
          <strong>{unit.shortName}</strong> ditampilkan dalam mode baca untuk pemantauan
          ketercapaian standar dan bukti objektif. Pengisian dan penilaian dilakukan oleh Auditor
          serta Auditee.
        </div>
      )}

      {isAuditee && (
        <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-3 text-xs text-sky-900">
          <strong>Mode Akun Auditee:</strong> Anda dapat mengisi <strong>Fakta / Bukti Aktual</strong>,{' '}
          <strong>Akar Masalah</strong>, <strong>Rencana Tindak Lanjut (RTL)</strong>,{' '}
          <strong>PIC</strong>, dan <strong>Tenggat</strong> untuk unit {unit.shortName}. Penilaian skor
          dan verifikasi temuan dikelola oleh Auditor dan LPM.
        </div>
      )}

      {/* Unit Header + Actions */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span>{unit.category}</span>
              <span aria-hidden="true">·</span>
              <span>{unit.sotkRef}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{unit.items.length} Butir Audit</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {unit.shortName} — {unit.fullName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={unit.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <span>Sheet Asli</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh CSV</span>
            </button>
            <button
              type="button"
              onClick={onOpenPrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Pratinjau Cetak</span>
            </button>
            <button
              type="button"
              onClick={onExportPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Ekspor PDF</span>
            </button>
          </div>
        </div>

        {/* Live Unit Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
          <div>
            <div className="text-[11px] text-slate-500">Kelengkapan Penilaian</div>
            <div className="mt-0.5 text-base font-bold font-mono tabular-nums text-slate-900">
              {summary.answeredCount}/{summary.totalItems}{' '}
              <span className="text-xs font-normal text-slate-500">({summary.completionPct}%)</span>
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500">Rerata Skor (0–4)</div>
            <div className="mt-0.5 text-base font-bold font-mono tabular-nums text-[#006837]">
              {summary.avgScore !== null ? summary.avgScore.toFixed(2) : '—'}{' '}
              <span className="text-xs font-normal text-slate-500">({summary.compliancePct}%)</span>
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500">Predikat Mutu</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900">{predicate.label}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500">Temuan Mayor / Minor</div>
            <div className="mt-0.5 text-base font-bold font-mono tabular-nums text-slate-900">
              {summary.findingDist['Ketidaksesuaian Mayor']} /{' '}
              {summary.findingDist['Ketidaksesuaian Minor']}{' '}
              <span className="text-xs font-normal text-slate-500">
                ({summary.findingDist.Observasi} Obs)
              </span>
            </div>
          </div>
        </div>

        {/* Session Identity & Locking Controls */}
        <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">
              Periode Audit
            </label>
            <input
              type="text"
              disabled={!canEditScoring}
              value={meta.periode}
              onChange={(e) => onUpdateMeta({ periode: e.target.value })}
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">
              Nama Auditor
            </label>
            <input
              type="text"
              disabled={!canEditScoring}
              value={meta.auditorName}
              onChange={(e) => onUpdateMeta({ auditorName: e.target.value })}
              placeholder="Ketua / Anggota Tim AMI"
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">
              NUPTK Auditor
            </label>
            <input
              type="text"
              disabled={!canEditScoring}
              value={meta.auditorNuptk || ''}
              onChange={(e) => onUpdateMeta({ auditorNuptk: e.target.value })}
              placeholder="Tersinkron dari profil"
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">
              Auditee / Pimpinan Unit
            </label>
            <input
              type="text"
              disabled={isLocked}
              value={meta.auditeeName}
              onChange={(e) => onUpdateMeta({ auditeeName: e.target.value })}
              placeholder="Kepala Lembaga / Biro"
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">
              NUPTK Auditee
            </label>
            <input
              type="text"
              disabled={isLocked}
              value={meta.auditeeNuptk || ''}
              onChange={(e) => onUpdateMeta({ auditeeNuptk: e.target.value })}
              placeholder="Tersinkron dari profil"
              className="w-full px-2.5 py-1.5 text-xs font-mono bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-slate-500 mb-1">
              Tanggal Audit
            </label>
            <input
              type="date"
              disabled={!canEditScoring}
              value={meta.auditDate}
              onChange={(e) => onUpdateMeta({ auditDate: e.target.value })}
              className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:bg-white focus:outline-none focus:border-[#006837] disabled:opacity-60"
            />
          </div>
          <div className="flex flex-col justify-end">
            {meta.status === 'completed' ? (
              <div className="flex items-center gap-2">
                <span className="flex-1 inline-flex items-center justify-center gap-1.5 h-8 px-2.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Audit Terkunci</span>
                </span>
                {isKetuaLpm && (
                  <button
                    type="button"
                    onClick={() => onUpdateMeta({ status: 'in_review' })}
                    className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50"
                    title="Buka kunci (Ketua LPM)"
                  >
                    <Unlock className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <select
                value={meta.status}
                disabled={!canEditScoring}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === 'completed') {
                    setConfirmFinalizeOpen(true);
                  } else {
                    onUpdateMeta({ status: v as 'draft' | 'in_review' });
                  }
                }}
                className="h-8 px-2.5 text-xs font-medium bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#006837] disabled:opacity-60"
              >
                <option value="draft">Status: Draft</option>
                <option value="in_review">Status: Dalam Tinjauan</option>
                <option value="completed">Finalisasi & Kunci</option>
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Collapsible Rekapitulasi Per Area */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAreaTable((v) => !v)}
          className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            {showAreaTable ? (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-500" />
            )}
            <span className="text-sm font-semibold text-slate-900">
              Rekapitulasi Skor per Area Audit ({areaSummaries.length} Area)
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Klik untuk {showAreaTable ? 'menutup' : 'melihat'} rincian
          </span>
        </button>

        {showAreaTable && (
          <div className="border-t border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                  <th className="py-2 px-4">Area Audit</th>
                  <th className="py-2 px-3 text-right">Butir</th>
                  <th className="py-2 px-3 text-right">Dinilai</th>
                  <th className="py-2 px-3 text-right">N/A</th>
                  <th className="py-2 px-3 text-right">Rerata Skor</th>
                  <th className="py-2 px-3 text-right">Capaian</th>
                  <th className="py-2 px-4 text-right">Temuan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {areaSummaries.map((a) => (
                  <tr
                    key={a.area}
                    onClick={() => setAreaFilter(a.area)}
                    className="hover:bg-slate-50 cursor-pointer"
                  >
                    <td className="py-2 px-4 font-medium text-slate-800">{a.area}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">{a.totalItems}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">
                      {a.scoredNumericCount}
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">{a.naCount}</td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums font-semibold text-[#006837]">
                      {a.avgScore !== null ? a.avgScore.toFixed(2) : '—'}
                    </td>
                    <td className="py-2 px-3 text-right font-mono tabular-nums">
                      {a.avgScore !== null ? `${a.compliancePct}%` : '—'}
                    </td>
                    <td className="py-2 px-4 text-right font-mono tabular-nums">
                      {a.minorOrMayorCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Filter & Search Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            aria-label="Filter area audit"
            className="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-[#006837] max-w-xs"
          >
            <option value="Semua">Semua Area ({unit.areas.length})</option>
            {unit.areas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>

          <div className="flex flex-wrap items-center gap-1 p-0.5 bg-slate-100 rounded-lg">
            {(
              [
                { id: 'all', label: 'Semua' },
                { id: 'with_evidence', label: 'Ada Bukti' },
                { id: 'unanswered', label: 'Belum Dinilai' },
                { id: 'low', label: 'Skor 0–2' },
                { id: 'issues', label: 'Ada Temuan' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  statusFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari butir, bukti, atau pasal..."
              className="w-full h-8 pl-8 pr-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
            />
          </div>
          <button
            type="button"
            onClick={expandAllVisible}
            className="h-8 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            Buka/Tutup Detail
          </button>
        </div>
      </div>

      {/* Audit Items Matrix */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filteredItems.length > 0 ? (
          filteredItems.map(renderItemRow)
        ) : (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-medium text-slate-800">
              Tidak ada butir audit yang sesuai dengan filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setAreaFilter('Semua');
                setStatusFilter('all');
                setSearch('');
              }}
              className="px-3 py-1.5 text-xs font-medium text-[#006837] bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {/* Finalize Confirmation Modal */}
      {confirmFinalizeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#006837] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-slate-900">
                  Finalisasi & Kunci Sesi Audit {unit.shortName}?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Setelah dikunci sebagai <strong>Selesai</strong>, skor dan catatan temuan pada sesi
                  ini hanya dapat dibuka kembali oleh Ketua LPM untuk menjaga integritas Berita
                  Acara AMI.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmFinalizeOpen(false)}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateMeta({ status: 'completed' });
                  setConfirmFinalizeOpen(false);
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg"
              >
                Ya, Finalisasi & Kunci
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
