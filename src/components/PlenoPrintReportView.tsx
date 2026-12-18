import React, { useEffect, useMemo, useState } from 'react';
import { FileDown, Printer, X } from 'lucide-react';
import type { AmiUnit, UnitCategory } from '../data/amiUnits';
import type {
  AuditEntryRecord,
  AuditSessionMeta,
  FindingStatus,
  OfficialSignatoriesMap,
} from '../types/audit';
import {
  computeSnDiktiSummaries,
  computeUnitSummary,
  getPredicateLabel,
} from '../utils/auditMetrics';
import { exportCampusSummaryPdf } from '../utils/exportPdf';
import { loadCleanUnimenLogoDataUrl, UNIMEN_LOGO_URL } from '../utils/logoAsset';
import { generateQrSignatureDataUrl } from '../utils/qrSignature';

interface PlenoPrintReportViewProps {
  units: AmiUnit[];
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
  sessionsByUnit: Record<string, AuditSessionMeta>;
  exportedBy?: string;
  signatories?: OfficialSignatoriesMap;
  onClose: () => void;
}

function formatFindingShort(status: FindingStatus): string {
  if (status === 'Ketidaksesuaian Mayor') return 'KTS Mayor';
  if (status === 'Ketidaksesuaian Minor') return 'KTS Minor';
  if (status === 'Observasi') return 'OBS';
  if (status === 'Sesuai') return 'KDB';
  return '—';
}

function statusLabel(status?: string): string {
  if (status === 'completed') return 'Selesai';
  if (status === 'in_review') return 'Tinjauan';
  return 'Draft';
}

export const PlenoPrintReportView: React.FC<PlenoPrintReportViewProps> = ({
  units,
  entriesByUnit,
  sessionsByUnit,
  exportedBy,
  signatories,
  onClose,
}) => {
  const [logoSrc, setLogoSrc] = useState<string>(UNIMEN_LOGO_URL);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [qrMap, setQrMap] = useState<{ rektor: string; lpm: string }>({ rektor: '', lpm: '' });

  const rektorName = signatories?.rektor?.displayName || '';
  const rektorNuptk = signatories?.rektor?.nuptk || '-';
  const kepalaLpmName = signatories?.ketua_lpm?.displayName || exportedBy || '';
  const kepalaLpmNuptk = signatories?.ketua_lpm?.nuptk || '-';

  useEffect(() => {
    let active = true;
    loadCleanUnimenLogoDataUrl().then((clean) => {
      if (active && clean) setLogoSrc(clean);
    });
    return () => {
      active = false;
    };
  }, []);

  const todayDisplay = useMemo(
    () =>
      new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    []
  );

  useEffect(() => {
    let active = true;
    Promise.all([
      generateQrSignatureDataUrl({
        roleLabel: 'Rektor Universitas Muhammadiyah Enrekang',
        name: rektorName,
        nuptk: rektorNuptk,
        unitLabel: 'Konsolidasi Seluruh Lembaga, Biro & UPT',
        periode: 'Rapat Pleno AMI UNIMEN',
        dateLabel: todayDisplay,
      }),
      generateQrSignatureDataUrl({
        roleLabel: 'Kepala Lembaga Penjaminan Mutu (LPM) UNIMEN',
        name: kepalaLpmName,
        nuptk: kepalaLpmNuptk,
        unitLabel: 'Konsolidasi Seluruh Lembaga, Biro & UPT',
        periode: 'Rapat Pleno AMI UNIMEN',
        dateLabel: todayDisplay,
      }),
    ]).then(([rektor, lpm]) => {
      if (active) setQrMap({ rektor, lpm });
    });
    return () => {
      active = false;
    };
  }, [rektorName, rektorNuptk, kepalaLpmName, kepalaLpmNuptk, todayDisplay]);

  const unitRows = useMemo(
    () =>
      units.map((unit) => ({
        unit,
        summary: computeUnitSummary(unit, entriesByUnit[unit.id]),
        meta: sessionsByUnit[unit.id],
      })),
    [units, entriesByUnit, sessionsByUnit]
  );

  const campusAgg = useMemo(() => {
    let totalItems = 0;
    let totalAnswered = 0;
    let totalNumeric = 0;
    let weightedSum = 0;
    let mayor = 0;
    let minor = 0;
    let obs = 0;
    let kdb = 0;
    let rtl = 0;
    let started = 0;

    for (const { summary } of unitRows) {
      totalItems += summary.totalItems;
      totalAnswered += summary.answeredCount;
      if (summary.answeredCount > 0) started += 1;
      if (summary.avgScore !== null) {
        totalNumeric += summary.scoredNumericCount;
        weightedSum += summary.avgScore * summary.scoredNumericCount;
      }
      mayor += summary.findingDist['Ketidaksesuaian Mayor'];
      minor += summary.findingDist['Ketidaksesuaian Minor'];
      obs += summary.findingDist.Observasi;
      kdb += summary.findingDist.Sesuai;
      rtl += summary.rtlCount;
    }

    const avg = totalNumeric > 0 ? weightedSum / totalNumeric : null;
    const pct = totalItems > 0 ? Math.round((totalAnswered / totalItems) * 100) : 0;
    return {
      totalItems,
      totalAnswered,
      pct,
      avg,
      pred: getPredicateLabel(avg),
      mayor,
      minor,
      obs,
      kdb,
      rtl,
      started,
    };
  }, [unitRows]);

  const categoryRows = useMemo(() => {
    const cats: UnitCategory[] = ['Lembaga', 'Biro', 'UPT / Pusat'];
    return cats
      .map((category) => {
        const subset = unitRows.filter((r) => r.unit.category === category);
        if (subset.length === 0) return null;
        let items = 0;
        let answered = 0;
        let numeric = 0;
        let weighted = 0;
        let mayor = 0;
        let minor = 0;
        let obs = 0;
        let kdb = 0;
        for (const { summary } of subset) {
          items += summary.totalItems;
          answered += summary.answeredCount;
          if (summary.avgScore !== null) {
            numeric += summary.scoredNumericCount;
            weighted += summary.avgScore * summary.scoredNumericCount;
          }
          mayor += summary.findingDist['Ketidaksesuaian Mayor'];
          minor += summary.findingDist['Ketidaksesuaian Minor'];
          obs += summary.findingDist.Observasi;
          kdb += summary.findingDist.Sesuai;
        }
        const avg = numeric > 0 ? weighted / numeric : null;
        const pct = items > 0 ? Math.round((answered / items) * 100) : 0;
        return {
          category,
          unitCount: subset.length,
          items,
          answered,
          pct,
          avg,
          pred: getPredicateLabel(avg),
          mayor,
          minor,
          obs,
          kdb,
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null);
  }, [unitRows]);

  const snDikti = useMemo(
    () => computeSnDiktiSummaries(units, entriesByUnit),
    [units, entriesByUnit]
  );

  const strategicFindings = useMemo(() => {
    const out: Array<{
      unitShort: string;
      itemNo: string;
      area: string;
      question: string;
      score: string;
      findingStatus: FindingStatus;
      notes: string;
      rootCause: string;
      rtl: string;
      pic: string;
      deadline: string;
      verification: string;
    }> = [];

    for (const { unit } of unitRows) {
      const unitEntries = entriesByUnit[unit.id] || {};
      for (const item of unit.items) {
        const rec = unitEntries[item.id];
        if (!rec) continue;
        const isStrategic =
          rec.findingStatus === 'Ketidaksesuaian Mayor' ||
          rec.findingStatus === 'Ketidaksesuaian Minor' ||
          rec.findingStatus === 'Observasi' ||
          Boolean(rec.rtl?.trim()) ||
          rec.score === '0' ||
          rec.score === '1';
        if (!isStrategic) continue;
        out.push({
          unitShort: unit.shortName,
          itemNo: item.no,
          area: item.area,
          question: item.question,
          score: rec.score || '—',
          findingStatus: rec.findingStatus,
          notes: rec.findingNotes,
          rootCause: rec.rootCause,
          rtl: rec.rtl,
          pic: rec.pic,
          deadline: rec.deadline,
          verification: rec.verification,
        });
      }
    }

    const priority = (s: FindingStatus) => {
      if (s === 'Ketidaksesuaian Mayor') return 0;
      if (s === 'Ketidaksesuaian Minor') return 1;
      if (s === 'Observasi') return 2;
      return 3;
    };
    return out.sort((a, b) => priority(a.findingStatus) - priority(b.findingStatus));
  }, [unitRows, entriesByUnit]);

  const handleDownloadPdf = async () => {
    setExportingPdf(true);
    try {
      await exportCampusSummaryPdf({
        units,
        entriesByUnit,
        sessionsByUnit,
        exportedBy,
        signatories,
      });
    } finally {
      setExportingPdf(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 overflow-y-auto p-4 md:p-8 print:static print:inset-auto print:overflow-visible print:p-0 print:bg-white">
      <div className="max-w-5xl mx-auto bg-white rounded-xl border border-slate-200 shadow-lg print:max-w-none print:border-0 print:shadow-none print:rounded-none">
        {/* Screen Action Bar */}
        <div className="no-print px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sticky top-0 bg-white z-10 rounded-t-xl">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Pratinjau Cetak Ringkasan Komprehensif — Rapat Pleno Rektorat
            </h2>
            <p className="text-xs text-slate-500">
              Konsolidasi seluruh unit Lembaga, Biro, dan UPT Universitas Muhammadiyah Enrekang
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak Laporan Pleno</span>
            </button>
            <button
              type="button"
              disabled={exportingPdf}
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg whitespace-nowrap disabled:opacity-60"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{exportingPdf ? 'Menyiapkan PDF...' : 'Unduh PDF Resmi'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
              aria-label="Tutup pratinjau pleno"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-6 md:p-8 print:p-0 space-y-6 text-slate-900">
          {/* Official Kop Surat with UNIMEN Logo on Left */}
          <div className="border-b-4 border-double border-slate-900 pb-4 flex items-center gap-5">
            <img
              src={logoSrc}
              alt="Logo Universitas Muhammadiyah Enrekang"
              className="w-20 h-20 object-contain shrink-0"
            />
            <div className="flex-1 text-center space-y-0.5">
              <div className="text-xs font-bold tracking-wide text-[#006837]">
                UNIVERSITAS MUHAMMADIYAH ENREKANG (UNIMEN)
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                LEMBAGA PENJAMINAN MUTU (LPM) · SISTEM INFORMASI AUDIT MUTU INTERNAL
              </div>
              <h1 className="text-base md:text-lg font-bold text-slate-900 pt-1">
                RINGKASAN KOMPREHENSIF HASIL AUDIT MUTU INTERNAL (AMI)
              </h1>
              <div className="text-xs font-medium text-slate-700">
                Laporan Konsolidasi Seluruh Unit Lembaga, Biro, dan UPT — Bahan Rapat Pleno Rektorat
              </div>
            </div>
          </div>

          {/* Executive Summary Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs border border-slate-300 rounded-lg p-4 print:rounded-none">
            <div>
              <div className="text-slate-500 text-[11px]">Tanggal Pleno / Cetak</div>
              <div className="font-semibold text-slate-900 mt-0.5">{todayDisplay}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Cakupan Unit Kerja</div>
              <div className="font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                {units.length} Unit ({campusAgg.started} mulai diaudit)
              </div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Kelengkapan & Rerata Mutu</div>
              <div className="font-semibold font-mono tabular-nums text-[#006837] mt-0.5">
                {campusAgg.avg !== null ? campusAgg.avg.toFixed(2) : '—'} / 4.00 ({campusAgg.pct}%)
              </div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Distribusi Temuan</div>
              <div className="font-semibold font-mono tabular-nums text-slate-900 mt-0.5">
                KTS: {campusAgg.mayor + campusAgg.minor} · OBS: {campusAgg.obs} · KDB: {campusAgg.kdb}
              </div>
            </div>
          </div>

          {/* Section A: Group Recap (Lembaga / Biro / UPT) */}
          <div className="space-y-2 print:break-inside-avoid">
            <h3 className="text-xs font-bold text-slate-900">
              A. Rekapitulasi Capaian per Kelompok Unit (Lembaga, Biro, & UPT / Pusat)
            </h3>
            <table className="w-full border-collapse border border-slate-300 text-xs">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 py-1.5 px-2.5 text-left">Kelompok Unit</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Jumlah Unit</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Butir Terisi</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Rerata Skor</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-left">Predikat</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">KTS (M/m)</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">OBS</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">KDB</th>
                </tr>
              </thead>
              <tbody>
                {categoryRows.map((c) => (
                  <tr key={c.category}>
                    <td className="border border-slate-300 py-1.5 px-2.5 font-semibold">
                      {c.category}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {c.unitCount}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {c.answered}/{c.items} ({c.pct}%)
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums font-bold">
                      {c.avg !== null ? c.avg.toFixed(2) : '—'}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5">{c.pred.label}</td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {c.mayor} / {c.minor}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {c.obs}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {c.kdb}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section B: SN Dikti Standards Summary */}
          <div className="space-y-2 print:break-inside-avoid">
            <h3 className="text-xs font-bold text-slate-900">
              B. Capaian Rata-Rata per Standar SN Dikti (Permendikbudristek 53/2023 & Permendiktisaintek 39/2025)
            </h3>
            <table className="w-full border-collapse border border-slate-300 text-xs">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 py-1.5 px-2 w-8 text-center">No</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-left">Standar SN Dikti</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-left">Rumpun</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Butir</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Dinilai</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Rerata (0–4)</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Capaian (%)</th>
                </tr>
              </thead>
              <tbody>
                {snDikti.map((row, idx) => (
                  <tr key={row.standard}>
                    <td className="border border-slate-300 py-1.5 px-2 text-center font-mono tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 font-medium">
                      {row.standard}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-slate-600">
                      {row.cluster}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {row.totalItems}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {row.scoredNumericCount}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {row.avgScore !== null ? row.avgScore.toFixed(2) : '—'}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums font-bold">
                      {row.scoredNumericCount > 0 ? `${row.scorePct}%` : 'Belum dinilai'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Section C: All Units Comprehensive Table */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-900">
              C. Matriks Ringkasan Seluruh Unit Kerja (Lembaga, Biro, & UPT / Pusat)
            </h3>
            <table className="w-full border-collapse border border-slate-300 text-[11px]">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 py-1.5 px-2 w-8 text-center">No</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-left">Unit Kerja & Acuan SOTK</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-left">Kelompok</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-right">Terisi</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-right">Rerata</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-left">Predikat</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-center">KTS (M/m)</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-center">OBS</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-left">Auditor / Status</th>
                </tr>
              </thead>
              <tbody>
                {unitRows.map(({ unit, summary, meta }, idx) => {
                  const pred = getPredicateLabel(summary.avgScore);
                  return (
                    <tr key={unit.id} className="print:break-inside-avoid">
                      <td className="border border-slate-300 py-1.5 px-2 text-center font-mono tabular-nums align-top">
                        {idx + 1}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top">
                        <div className="font-semibold">{unit.shortName}</div>
                        <div className="text-slate-600">{unit.fullName}</div>
                        <div className="text-[10px] text-slate-500">{unit.sotkRef}</div>
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top whitespace-nowrap">
                        {unit.category}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 text-right font-mono tabular-nums align-top whitespace-nowrap">
                        {summary.answeredCount}/{summary.totalItems} ({summary.completionPct}%)
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 text-right font-mono tabular-nums font-bold align-top">
                        {summary.avgScore !== null ? summary.avgScore.toFixed(2) : '—'}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top">
                        {pred.label}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 text-center font-mono tabular-nums align-top">
                        {summary.findingDist['Ketidaksesuaian Mayor']} /{' '}
                        {summary.findingDist['Ketidaksesuaian Minor']}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 text-center font-mono tabular-nums align-top">
                        {summary.findingDist.Observasi}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top">
                        <div>{meta?.auditorName || '—'}</div>
                        <div className="text-[10px] text-slate-500">{statusLabel(meta?.status)}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Section D: Strategic Findings & RTL */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-900">
              D. Daftar Temuan Strategis (KTS & OBS) dan Rencana Tindak Lanjut (RTL) untuk Pleno
            </h3>
            {strategicFindings.length > 0 ? (
              <table className="w-full border-collapse border border-slate-300 text-[11px]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 py-1.5 px-2 text-left w-24">Unit / Butir</th>
                    <th className="border border-slate-300 py-1.5 px-2 text-left w-20">Status</th>
                    <th className="border border-slate-300 py-1.5 px-2 text-left">Kriteria & Catatan Auditor</th>
                    <th className="border border-slate-300 py-1.5 px-2 text-left">RTL, PIC & Tenggat</th>
                    <th className="border border-slate-300 py-1.5 px-2 text-left w-24">Verifikasi</th>
                  </tr>
                </thead>
                <tbody>
                  {strategicFindings.map((f, i) => (
                    <tr key={`${f.unitShort}-${f.itemNo}-${i}`} className="print:break-inside-avoid">
                      <td className="border border-slate-300 py-1.5 px-2 align-top">
                        <div className="font-semibold">{f.unitShort}</div>
                        <div className="font-mono tabular-nums text-[10px] text-slate-500">
                          Butir #{f.itemNo} · Skor {f.score}
                        </div>
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top font-semibold">
                        {formatFindingShort(f.findingStatus)}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top space-y-0.5">
                        <div className="font-medium">{f.question}</div>
                        {f.notes && <div className="text-slate-600">Catatan: {f.notes}</div>}
                        {f.rootCause && (
                          <div className="text-slate-600">Akar Masalah: {f.rootCause}</div>
                        )}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top space-y-0.5">
                        <div>{f.rtl || '—'}</div>
                        {(f.pic || f.deadline) && (
                          <div className="text-[10px] text-slate-500">
                            PIC: {f.pic || '-'} · Tenggat: {f.deadline || '-'}
                          </div>
                        )}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top">
                        {f.verification || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-600">
                Belum terdapat temuan KTS, OBS, atau rencana tindak lanjut yang tercatat pada seluruh unit terakses.
              </div>
            )}
          </div>

          {/* Section E: Pleno Decision Notes & Signatures */}
          <div className="space-y-4 pt-2 print:break-inside-avoid">
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold text-slate-900">
                E. Catatan Keputusan & Arahan Rapat Pleno Rektorat
              </h3>
              <div className="border border-slate-300 rounded-lg h-24 p-3 text-[11px] text-slate-400 print:rounded-none">
                (Diisi pada saat Rapat Pleno Tinjauan Manajemen / Rapat Pimpinan Rektorat UNIMEN)
              </div>
            </div>

            <div className="text-right text-xs text-slate-700 pt-2">
              Enrekang, {todayDisplay}
            </div>

            <div className="grid grid-cols-2 gap-12 pt-2 text-xs text-center">
              <div className="flex flex-col items-center space-y-2">
                <div>
                  <div>Mengetahui,</div>
                  <div className="font-bold">Rektor Universitas Muhammadiyah Enrekang</div>
                </div>
                {qrMap.rektor ? (
                  <img
                    src={qrMap.rektor}
                    alt="QR Tanda Tangan Rektor"
                    className="w-20 h-20 object-contain border border-slate-200 rounded p-0.5 bg-white"
                  />
                ) : (
                  <div className="w-20 h-20 border border-dashed border-slate-200 rounded" />
                )}
                <div className="space-y-0.5">
                  <div className="font-semibold underline">
                    {rektorName || '______________________________'}
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono">
                    NUPTK: {rektorNuptk}
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <div>
                  <div>Disiapkan & Disahkan oleh,</div>
                  <div className="font-bold">Kepala Lembaga Penjaminan Mutu (LPM)</div>
                </div>
                {qrMap.lpm ? (
                  <img
                    src={qrMap.lpm}
                    alt="QR Tanda Tangan Kepala LPM"
                    className="w-20 h-20 object-contain border border-slate-200 rounded p-0.5 bg-white"
                  />
                ) : (
                  <div className="w-20 h-20 border border-dashed border-slate-200 rounded" />
                )}
                <div className="space-y-0.5">
                  <div className="font-semibold underline">
                    {kepalaLpmName || '______________________________'}
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono">
                    NUPTK: {kepalaLpmNuptk}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
