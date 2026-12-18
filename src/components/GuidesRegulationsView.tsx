import React from 'react';
import { ExternalLink } from 'lucide-react';
import { AMI_DRIVE_FOLDER_URL, type AmiUnit } from '../data/amiUnits';
import { SCORE_LABELS } from '../types/audit';

interface GuidesRegulationsViewProps {
  unit: AmiUnit;
}

export const GuidesRegulationsView: React.FC<GuidesRegulationsViewProps> = ({ unit }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500">
            {unit.category} · {unit.sotkRef}
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 mt-0.5">
            Panduan, Dasar Regulasi & Kewenangan — {unit.shortName}
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={unit.driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"
          >
            <span>Sheet {unit.shortName}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={AMI_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors"
          >
            <span>Folder Drive AMI</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Standard AMI Scoring Rubric */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Rubrik Skala Penilaian AMI UNIMEN (0–4 & N/A)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(['0', '1', '2', '3', '4', 'N/A'] as const).map((code) => (
            <div
              key={code}
              className="border border-slate-200 rounded-lg p-3 bg-slate-50/70 space-y-1"
            >
              <div className="font-mono text-xs font-bold text-[#006837]">Skor {code}</div>
              <div className="text-xs font-medium text-slate-800">{SCORE_LABELS[code]}</div>
              <div className="text-[11px] text-slate-500">
                {code === '0' && 'Dokumen, mekanisme, atau bukti pelaksanaan belum tersedia.'}
                {code === '1' && 'Masih dalam tahap rintisan/draf awal tanpa bukti implementasi konsisten.'}
                {code === '2' && 'Sebagian kriteria terpenuhi namun belum menyeluruh atau terdokumentasi utuh.'}
                {code === '3' && 'Kriteria terpenuhi penuh sesuai standar dan disertai bukti objektif yang sah.'}
                {code === '4' && 'Melampaui standar minimal, terukur dampaknya, dan dievaluasi berkelanjutan.'}
                {code === 'N/A' && 'Di luar mandat periode berjalan atau tidak relevan; tidak dihitung dalam pembagi rerata.'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Unit-Specific Guides from Spreadsheet */}
      {unit.guides.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Petunjuk Penggunaan Instrumen ({unit.shortName})
          </h2>
          <ul className="space-y-2 text-xs text-slate-700 leading-relaxed list-disc pl-5">
            {unit.guides.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Unit-Specific Regulations */}
      {unit.regulations.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200">
            <h2 className="text-sm font-semibold text-slate-900">
              Dasar Regulasi & Rujukan Normatif ({unit.shortName})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                  <th className="py-2.5 px-5 w-1/3">Peraturan / Dokumen Acuan</th>
                  <th className="py-2.5 px-5">Substansi yang Digunakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {unit.regulations.map((r, i) => (
                  <tr key={i}>
                    <td className="py-3 px-5 font-semibold text-slate-800 align-top">{r.doc}</td>
                    <td className="py-3 px-5 text-slate-600 leading-relaxed align-top">
                      {r.substance}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Authority Boundaries (e.g. LP2AIK Penegasan Kewenangan) */}
      {unit.authorityNotes.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200">
            <h2 className="text-sm font-semibold text-slate-900">
              Penegasan Batas Kewenangan dalam Audit ({unit.shortName})
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-600">
                  <th className="py-2.5 px-5 w-1/3">Aspek / Butir</th>
                  <th className="py-2.5 px-5">Batas Kewenangan & Penerapan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {unit.authorityNotes.map((n, i) => (
                  <tr key={i}>
                    <td className="py-3 px-5 font-semibold text-slate-800 align-top">{n.aspect}</td>
                    <td className="py-3 px-5 text-slate-600 leading-relaxed align-top">
                      {n.boundary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Areas Summary List */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Daftar Area Audit {unit.shortName} ({unit.areas.length} Area · {unit.items.length} Butir)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {unit.areas.map((area, idx) => {
            const count = unit.items.filter((it) => it.area === area).length;
            return (
              <div
                key={area}
                className="flex items-center justify-between gap-3 px-3 py-2 bg-slate-50 border border-slate-200/80 rounded-lg"
              >
                <span className="font-medium text-slate-800">
                  {idx + 1}. {area}
                </span>
                <span className="font-mono tabular-nums text-slate-500 shrink-0">
                  {count} butir
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
