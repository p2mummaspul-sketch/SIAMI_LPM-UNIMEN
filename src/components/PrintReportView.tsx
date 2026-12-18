import React, { useEffect, useState } from 'react';
import { FileDown, Printer, X } from 'lucide-react';
import type { AmiUnit } from '../data/amiUnits';
import type {
  AuditEntryRecord,
  AuditSessionMeta,
  OfficialSignatoriesMap,
} from '../types/audit';
import { computeAreaSummaries, computeUnitSummary, getPredicateLabel } from '../utils/auditMetrics';
import { exportUnitAuditPdf } from '../utils/exportPdf';
import { loadCleanUnimenLogoDataUrl, UNIMEN_LOGO_URL } from '../utils/logoAsset';
import { generateQrSignatureDataUrl } from '../utils/qrSignature';

interface PrintReportViewProps {
  unit: AmiUnit;
  meta: AuditSessionMeta;
  entries: Record<string, AuditEntryRecord>;
  signatories?: OfficialSignatoriesMap;
  onClose: () => void;
}

export const PrintReportView: React.FC<PrintReportViewProps> = ({
  unit,
  meta,
  entries,
  signatories,
  onClose,
}) => {
  const [logoSrc, setLogoSrc] = useState<string>(UNIMEN_LOGO_URL);
  const [qrMap, setQrMap] = useState<{
    auditor: string;
    auditee: string;
    lpm: string;
  }>({ auditor: '', auditee: '', lpm: '' });

  const kepalaLpmName = signatories?.ketua_lpm?.displayName || '';
  const kepalaLpmNuptk = signatories?.ketua_lpm?.nuptk || '-';
  const auditorName = meta.auditorName || '';
  const auditorNuptk = meta.auditorNuptk || '-';
  const auditeeName = meta.auditeeName || '';
  const auditeeNuptk = meta.auditeeNuptk || '-';

  useEffect(() => {
    let active = true;
    loadCleanUnimenLogoDataUrl().then((clean) => {
      if (active && clean) setLogoSrc(clean);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const unitLabel = `${unit.shortName} - ${unit.fullName}`;
    const dateLabel = meta.auditDate || '-';
    Promise.all([
      generateQrSignatureDataUrl({
        roleLabel: 'Auditor Mutu Internal',
        name: auditorName,
        nuptk: auditorNuptk,
        unitLabel,
        periode: meta.periode,
        dateLabel,
      }),
      generateQrSignatureDataUrl({
        roleLabel: 'Pimpinan Unit / Auditee',
        name: auditeeName,
        nuptk: auditeeNuptk,
        unitLabel,
        periode: meta.periode,
        dateLabel,
      }),
      generateQrSignatureDataUrl({
        roleLabel: 'Kepala Lembaga Penjaminan Mutu (LPM) UNIMEN',
        name: kepalaLpmName,
        nuptk: kepalaLpmNuptk,
        unitLabel,
        periode: meta.periode,
        dateLabel,
      }),
    ]).then(([auditor, auditee, lpm]) => {
      if (active) {
        setQrMap({ auditor, auditee, lpm });
      }
    });
    return () => {
      active = false;
    };
  }, [
    auditorName,
    auditorNuptk,
    auditeeName,
    auditeeNuptk,
    kepalaLpmName,
    kepalaLpmNuptk,
    unit.shortName,
    unit.fullName,
    meta.periode,
    meta.auditDate,
  ]);

  const summary = computeUnitSummary(unit, entries);
  const areas = computeAreaSummaries(unit, entries);
  const pred = getPredicateLabel(summary.avgScore);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 overflow-y-auto p-4 md:p-8 print:static print:inset-auto print:overflow-visible print:p-0 print:bg-white">
      <div className="max-w-4xl mx-auto bg-white rounded-xl border border-slate-200 shadow-lg print:max-w-none print:border-0 print:shadow-none print:rounded-none">
        {/* Screen Action Bar */}
        <div className="no-print px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">
            Pratinjau Laporan & Berita Acara AMI — {unit.shortName}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak</span>
            </button>
            <button
              type="button"
              onClick={() => exportUnitAuditPdf({ unit, meta, entries, signatories })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Unduh PDF Resmi</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
              aria-label="Tutup pratinjau"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div className="p-8 print:p-0 space-y-6 text-slate-900">
          <div className="border-b-4 border-double border-slate-900 pb-4 flex items-center gap-5">
            <img
              src={logoSrc}
              alt="Logo Universitas Muhammadiyah Enrekang"
              className="w-20 h-20 object-contain shrink-0"
            />
            <div className="flex-1 text-center space-y-1">
              <div className="text-xs font-bold tracking-wide text-[#006837]">
                UNIVERSITAS MUHAMMADIYAH ENREKANG (UNIMEN)
              </div>
              <div className="text-[11px] font-semibold text-slate-600">
                LEMBAGA PENJAMINAN MUTU (LPM) · SISTEM INFORMASI AUDIT MUTU INTERNAL
              </div>
              <h1 className="text-base md:text-lg font-bold text-slate-900">
                LAPORAN & BERITA ACARA AUDIT MUTU INTERNAL (AMI)
              </h1>
              <div className="text-sm font-medium text-slate-700">
                {unit.shortName} — {unit.fullName}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs border border-slate-200 rounded-lg p-4">
            <div>
              <span className="text-slate-500">Periode Audit: </span>
              <span className="font-semibold">{meta.periode}</span>
            </div>
            <div>
              <span className="text-slate-500">Tanggal Audit: </span>
              <span className="font-semibold">{meta.auditDate || '-'}</span>
            </div>
            <div>
              <span className="text-slate-500">Auditor: </span>
              <span className="font-semibold">{meta.auditorName || '-'}</span>
              {meta.auditorNuptk && (
                <span className="text-slate-500"> (NUPTK: {meta.auditorNuptk})</span>
              )}
            </div>
            <div>
              <span className="text-slate-500">Auditee / Pimpinan Unit: </span>
              <span className="font-semibold">{meta.auditeeName || '-'}</span>
              {meta.auditeeNuptk && (
                <span className="text-slate-500"> (NUPTK: {meta.auditeeNuptk})</span>
              )}
            </div>
            <div>
              <span className="text-slate-500">Rujukan SOTK: </span>
              <span className="font-semibold">{unit.sotkRef}</span>
            </div>
            <div>
              <span className="text-slate-500">Rerata Skor / Predikat: </span>
              <span className="font-semibold font-mono tabular-nums">
                {summary.avgScore !== null ? summary.avgScore.toFixed(2) : '—'} ({pred.label})
              </span>
            </div>
          </div>

          {/* Area Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-800">
              A. Ringkasan Capaian per Area Audit
            </h3>
            <table className="w-full border-collapse border border-slate-300 text-xs">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 py-1.5 px-2.5 text-left">Area Audit</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Butir</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Dinilai</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Rerata</th>
                  <th className="border border-slate-300 py-1.5 px-2.5 text-right">Temuan</th>
                </tr>
              </thead>
              <tbody>
                {areas.map((a) => (
                  <tr key={a.area}>
                    <td className="border border-slate-300 py-1.5 px-2.5">{a.area}</td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {a.totalItems}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {a.scoredNumericCount}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {a.avgScore !== null ? a.avgScore.toFixed(2) : '—'}
                    </td>
                    <td className="border border-slate-300 py-1.5 px-2.5 text-right font-mono tabular-nums">
                      {a.minorOrMayorCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detailed Items */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-800">
              B. Ringkasan Hasil Evaluasi & Rencana Tindak Lanjut
            </h3>
            <table className="w-full border-collapse border border-slate-300 text-[11px]">
              <thead>
                <tr className="bg-slate-100">
                  <th className="border border-slate-300 py-1.5 px-2 w-8">No</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-left">Kriteria & Temuan</th>
                  <th className="border border-slate-300 py-1.5 px-2 w-14 text-center">Skor</th>
                  <th className="border border-slate-300 py-1.5 px-2 w-28 text-left">Status</th>
                  <th className="border border-slate-300 py-1.5 px-2 text-left">RTL / PIC / Tenggat</th>
                </tr>
              </thead>
              <tbody>
                {unit.items.map((item) => {
                  const rec = entries[item.id];
                  return (
                    <tr key={item.id}>
                      <td className="border border-slate-300 py-1.5 px-2 text-center font-mono tabular-nums align-top">
                        {item.no}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top space-y-1">
                        <div className="font-medium">{item.question}</div>
                        {rec?.actualEvidence && (
                          <div className="text-slate-600 break-all">Bukti: {rec.actualEvidence}</div>
                        )}
                        {rec?.findingNotes && (
                          <div className="text-slate-700">Catatan: {rec.findingNotes}</div>
                        )}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 text-center font-mono tabular-nums font-bold align-top">
                        {rec?.score || '—'}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top">
                        {rec?.findingStatus || '—'}
                      </td>
                      <td className="border border-slate-300 py-1.5 px-2 align-top space-y-0.5">
                        <div>{rec?.rtl || '—'}</div>
                        {(rec?.pic || rec?.deadline) && (
                          <div className="text-slate-500">
                            {rec.pic || '-'} · {rec.deadline || '-'}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 3-Column QR Signatures */}
          <div className="pt-6 print:break-inside-avoid">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-center">
              <div className="flex flex-col items-center space-y-2">
                <div>
                  <div>Auditor Mutu Internal,</div>
                  <div className="font-bold">Tim Auditor AMI</div>
                </div>
                {qrMap.auditor ? (
                  <img
                    src={qrMap.auditor}
                    alt="QR Tanda Tangan Auditor"
                    className="w-20 h-20 object-contain border border-slate-200 rounded p-0.5 bg-white"
                  />
                ) : (
                  <div className="w-20 h-20 border border-dashed border-slate-200 rounded" />
                )}
                <div className="space-y-0.5">
                  <div className="font-semibold underline">
                    {auditorName || '____________________'}
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono">
                    NUPTK: {auditorNuptk}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <div>
                  <div>Pimpinan Unit / Auditee,</div>
                  <div className="font-bold">{unit.shortName}</div>
                </div>
                {qrMap.auditee ? (
                  <img
                    src={qrMap.auditee}
                    alt="QR Tanda Tangan Auditee"
                    className="w-20 h-20 object-contain border border-slate-200 rounded p-0.5 bg-white"
                  />
                ) : (
                  <div className="w-20 h-20 border border-dashed border-slate-200 rounded" />
                )}
                <div className="space-y-0.5">
                  <div className="font-semibold underline">
                    {auditeeName || '____________________'}
                  </div>
                  <div className="text-[11px] text-slate-600 font-mono">
                    NUPTK: {auditeeNuptk}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <div>
                  <div>Mengetahui,</div>
                  <div className="font-bold">Kepala LPM UNIMEN</div>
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
                    {kepalaLpmName || '____________________'}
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
