import type { jsPDF as JsPdfInstance } from 'jspdf';
import type { AmiUnit, UnitCategory } from '../data/amiUnits';
import type {
  AuditEntryRecord,
  AuditSessionMeta,
  FindingStatus,
  OfficialSignatoriesMap,
} from '../types/audit';
import {
  computeAreaSummaries,
  computeSnDiktiSummaries,
  computeUnitSummary,
  getPredicateLabel,
} from './auditMetrics';
import { loadCleanUnimenLogoDataUrl } from './logoAsset';
import { generateQrSignatureDataUrl } from './qrSignature';

interface DocWithAutoTable extends JsPdfInstance {
  lastAutoTable?: {
    finalY?: number;
  };
}

// Standard Type1 Helvetica in jsPDF supports Latin-1; normalize Unicode punctuation
function pdfSafe(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/\u2022|\u00b7/g, ' - ')
    .replace(/\u2265/g, '>=')
    .replace(/\u2264/g, '<=')
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u00a0/g, ' ')
    .replace(/[^\x09\x0a\x0d\x20-\x7e\xa1-\xff]/g, '');
}

function formatFindingShort(status: FindingStatus): string {
  if (status === 'Ketidaksesuaian Mayor') return 'KTS Mayor';
  if (status === 'Ketidaksesuaian Minor') return 'KTS Minor';
  if (status === 'Observasi') return 'OBS';
  if (status === 'Sesuai') return 'KDB (Sesuai)';
  return '-';
}

function formatSessionStatus(status?: string): string {
  if (status === 'completed') return 'Selesai (Terkunci)';
  if (status === 'in_review') return 'Dalam Tinjauan';
  return 'Draft';
}

function formatDateId(iso?: string): string {
  if (!iso) {
    return new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return pdfSafe(iso);
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function drawOfficialHeader(
  doc: JsPdfInstance,
  title: string,
  subtitle: string,
  metaTag: string,
  logoDataUrl: string | null
): number {
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 14;
  const logoSize = 22;
  const hasLogo = Boolean(logoDataUrl);

  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'PNG', marginX, 10, logoSize, logoSize);
    } catch {
      // Proceed cleanly with text header if image embedding fails
    }
  }

  const textLeft = hasLogo ? marginX + logoSize + 4 : marginX;
  const textWidth = pageWidth - marginX - textLeft;
  const textCenterX = textLeft + textWidth / 2;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 118, 110); // Teal-700
  doc.text('UNIVERSITAS MUHAMMADIYAH ENREKANG (UNIMEN)', textCenterX, 13.5, { align: 'center' });

  doc.setFontSize(8.2);
  doc.setTextColor(71, 85, 105); // Slate-600
  doc.text(
    'LEMBAGA PENJAMINAN MUTU (LPM) - SISTEM INFORMASI AUDIT MUTU INTERNAL (SI-AMI)',
    textCenterX,
    18,
    { align: 'center' }
  );

  doc.setFontSize(11.8);
  doc.setTextColor(15, 23, 42); // Slate-900
  const titleLines = doc.splitTextToSize(pdfSafe(title), textWidth);
  doc.text(titleLines, textCenterX, 24, { align: 'center' });

  let y = 24 + titleLines.length * 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(51, 65, 85);
  const subLines = doc.splitTextToSize(pdfSafe(subtitle), textWidth);
  doc.text(subLines, textCenterX, y, { align: 'center' });
  y += subLines.length * 4;

  doc.setFontSize(7.6);
  doc.setTextColor(100, 116, 139);
  doc.text(pdfSafe(metaTag), textCenterX, y + 0.3, { align: 'center' });
  y += 3.5;

  const ruleY = hasLogo ? Math.max(y, 10 + logoSize + 2) : y;

  // Double institutional rule line
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.6);
  doc.line(marginX, ruleY, pageWidth - marginX, ruleY);
  doc.setLineWidth(0.2);
  doc.line(marginX, ruleY + 1.1, pageWidth - marginX, ruleY + 1.1);

  return ruleY + 5.5;
}

function addPageFooters(doc: JsPdfInstance, footerLeft: string): void {
  const totalPages = doc.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;

  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(marginX, pageHeight - 12, pageWidth - marginX, pageHeight - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(pdfSafe(footerLeft), marginX, pageHeight - 7.5);
    doc.text(`Halaman ${i} dari ${totalPages}`, pageWidth - marginX, pageHeight - 7.5, {
      align: 'right',
    });
  }
}

export async function exportCampusSummaryPdf(params: {
  units: AmiUnit[];
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
  sessionsByUnit: Record<string, AuditSessionMeta>;
  signatories?: OfficialSignatoriesMap;
  exportedBy?: string;
}): Promise<void> {
  const { units, entriesByUnit, sessionsByUnit, signatories, exportedBy } = params;
  const rektorName = signatories?.rektor?.displayName || '';
  const rektorNuptk = signatories?.rektor?.nuptk || '-';
  const ketuaName = signatories?.ketua_lpm?.displayName || exportedBy || '';
  const ketuaNuptk = signatories?.ketua_lpm?.nuptk || '-';
  const todayDisplay = formatDateId();
  const [{ jsPDF }, { default: autoTable }, logoDataUrl, rektorQr, ketuaQr] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
    loadCleanUnimenLogoDataUrl(),
    generateQrSignatureDataUrl({
      roleLabel: 'Rektor Universitas Muhammadiyah Enrekang',
      name: rektorName,
      nuptk: rektorNuptk,
      unitLabel: `Seluruh Unit UNIMEN (${units.length} Unit)`,
      periode: 'AMI 2025/2026',
      dateLabel: todayDisplay,
    }),
    generateQrSignatureDataUrl({
      roleLabel: 'Kepala Lembaga Penjaminan Mutu (LPM) UNIMEN',
      name: ketuaName,
      nuptk: ketuaNuptk,
      unitLabel: `Seluruh Unit UNIMEN (${units.length} Unit)`,
      periode: 'AMI 2025/2026',
      dateLabel: todayDisplay,
    }),
  ]);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' }) as DocWithAutoTable;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;

  let y = drawOfficialHeader(
    doc,
    'RINGKASAN KOMPREHENSIF AUDIT MUTU INTERNAL (AMI)',
    'Konsolidasi Seluruh Unit Lembaga, Biro, dan UPT - Bahan Rapat Pleno Rektorat & Akreditasi',
    'Rujukan SOTK 2024, IKU 2024-2028, Permendikbudristek 53/2023 & Permendiktisaintek 39/2025',
    logoDataUrl
  );

  // Compute campus-wide aggregates
  const unitRows = units.map((unit) => ({
    unit,
    summary: computeUnitSummary(unit, entriesByUnit[unit.id]),
    meta: sessionsByUnit[unit.id],
  }));

  let totalItems = 0;
  let totalAnswered = 0;
  let totalNumeric = 0;
  let weightedScoreSum = 0;
  let totalMayor = 0;
  let totalMinor = 0;
  let totalObs = 0;
  let totalKdb = 0;
  let totalRtl = 0;
  let unitsStarted = 0;

  for (const { summary } of unitRows) {
    totalItems += summary.totalItems;
    totalAnswered += summary.answeredCount;
    if (summary.answeredCount > 0) unitsStarted += 1;
    if (summary.avgScore !== null) {
      totalNumeric += summary.scoredNumericCount;
      weightedScoreSum += summary.avgScore * summary.scoredNumericCount;
    }
    totalMayor += summary.findingDist['Ketidaksesuaian Mayor'];
    totalMinor += summary.findingDist['Ketidaksesuaian Minor'];
    totalObs += summary.findingDist.Observasi;
    totalKdb += summary.findingDist.Sesuai;
    totalRtl += summary.rtlCount;
  }

  const overallAvg = totalNumeric > 0 ? weightedScoreSum / totalNumeric : null;
  const overallPred = getPredicateLabel(overallAvg);
  const completionPct = totalItems > 0 ? Math.round((totalAnswered / totalItems) * 100) : 0;

  // Identity / Executive Summary Box
  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.2,
      cellPadding: 2.2,
      lineColor: [203, 213, 225],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      0: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 42 },
      1: { cellWidth: 49 },
      2: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 42 },
      3: { cellWidth: 49 },
    },
    body: [
      [
        'Tanggal Laporan',
        pdfSafe(todayDisplay),
        'Cakupan Unit Kerja',
        `${units.length} Unit (${unitsStarted} mulai diaudit)`,
      ],
      [
        'Total Butir Instrumen',
        `${totalAnswered} / ${totalItems} terisi (${completionPct}%)`,
        'Rerata Skor Mutu',
        `${overallAvg !== null ? overallAvg.toFixed(2) : '-'} / 4.00 (${pdfSafe(overallPred.label)})`,
      ],
      [
        'Rekap Status Temuan',
        `KTS: ${totalMayor + totalMinor} (${totalMayor} Mayor, ${totalMinor} Minor)`,
        'OBS / KDB / RTL',
        `OBS: ${totalObs} | KDB: ${totalKdb} | RTL: ${totalRtl}`,
      ],
      [
        'Disiapkan Oleh',
        pdfSafe(exportedBy || 'LPM UNIMEN'),
        'Peruntukan Dokumen',
        'Rapat Pleno Rektorat & Akreditasi',
      ],
    ],
  });

  y = (doc.lastAutoTable?.finalY ?? y) + 6.5;

  // Category Breakdown (Lembaga / Biro / UPT)
  const categories: UnitCategory[] = ['Lembaga', 'Biro', 'UPT / Pusat'];
  const catSummaryBody = categories
    .map((cat) => {
      const subset = unitRows.filter((r) => r.unit.category === cat);
      if (subset.length === 0) return null;
      let cItems = 0;
      let cAns = 0;
      let cNum = 0;
      let cWeight = 0;
      let cMayor = 0;
      let cMinor = 0;
      let cObs = 0;
      for (const { summary } of subset) {
        cItems += summary.totalItems;
        cAns += summary.answeredCount;
        if (summary.avgScore !== null) {
          cNum += summary.scoredNumericCount;
          cWeight += summary.avgScore * summary.scoredNumericCount;
        }
        cMayor += summary.findingDist['Ketidaksesuaian Mayor'];
        cMinor += summary.findingDist['Ketidaksesuaian Minor'];
        cObs += summary.findingDist.Observasi;
      }
      const cAvg = cNum > 0 ? cWeight / cNum : null;
      const cPct = cItems > 0 ? Math.round((cAns / cItems) * 100) : 0;
      return [
        cat,
        String(subset.length),
        `${cAns}/${cItems} (${cPct}%)`,
        cAvg !== null ? cAvg.toFixed(2) : '-',
        pdfSafe(getPredicateLabel(cAvg).label),
        `${cMayor} / ${cMinor}`,
        String(cObs),
      ];
    })
    .filter((r): r is string[] => r !== null);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('A. Rekapitulasi Kelompok Unit (Lembaga, Biro, & UPT)', marginX, y);
  y += 2.5;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [['Kelompok Unit', 'Jumlah Unit', 'Kelengkapan', 'Rerata (0-4)', 'Predikat', 'KTS (M/m)', 'OBS']],
    body: catSummaryBody,
    styles: {
      font: 'helvetica',
      fontSize: 7.8,
      cellPadding: 2,
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 42, fontStyle: 'bold' },
      1: { halign: 'center', cellWidth: 20 },
      2: { halign: 'right', cellWidth: 32 },
      3: { halign: 'right', cellWidth: 22, fontStyle: 'bold' },
      4: { cellWidth: 32 },
      5: { halign: 'center', cellWidth: 20 },
      6: { halign: 'center', cellWidth: 14 },
    },
  });

  y = (doc.lastAutoTable?.finalY ?? y) + 6.5;

  // Section B: SN Dikti Standards Breakdown
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('B. Rekapitulasi Capaian Rata-Rata per Standar SN Dikti', marginX, y);
  y += 2.5;

  const snDikti = computeSnDiktiSummaries(units, entriesByUnit);
  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [['No', 'Standar SN Dikti', 'Rumpun', 'Butir', 'Dinilai', 'Rerata (0-4)', 'Capaian (%)']],
    body: snDikti.map((row, idx) => [
      String(idx + 1),
      pdfSafe(row.standard),
      pdfSafe(row.cluster),
      String(row.totalItems),
      String(row.scoredNumericCount),
      row.avgScore !== null ? row.avgScore.toFixed(2) : '-',
      row.scoredNumericCount > 0 ? `${row.scorePct}%` : 'Belum dinilai',
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7.8,
      cellPadding: 2,
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
    },
    headStyles: {
      fillColor: [15, 118, 110],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { halign: 'center', cellWidth: 10 },
      1: { cellWidth: 64 },
      2: { cellWidth: 28 },
      3: { halign: 'right', cellWidth: 16 },
      4: { halign: 'right', cellWidth: 16 },
      5: { halign: 'right', cellWidth: 22 },
      6: { halign: 'right', cellWidth: 26, fontStyle: 'bold' },
    },
  });

  y = (doc.lastAutoTable?.finalY ?? y) + 6.5;
  if (y > pageHeight - 40) {
    doc.addPage();
    y = 16;
  }

  // Section C: Unit Summary Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('C. Rekapitulasi Capaian Seluruh Unit Kerja (Lembaga, Biro & UPT)', marginX, y);
  y += 2.5;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [
      [
        'No',
        'Unit Kerja & Acuan SOTK',
        'Terisi',
        'Rerata',
        'Predikat Mutu',
        'KTS (M/m)',
        'OBS',
        'Status',
      ],
    ],
    body: unitRows.map(({ unit, summary, meta }, idx) => {
      const pred = getPredicateLabel(summary.avgScore);
      return [
        String(idx + 1),
        pdfSafe(`${unit.shortName} [${unit.category}]\n${unit.fullName} (${unit.sotkRef})`),
        `${summary.answeredCount}/${summary.totalItems} (${summary.completionPct}%)`,
        summary.avgScore !== null ? summary.avgScore.toFixed(2) : '-',
        pdfSafe(pred.label),
        `${summary.findingDist['Ketidaksesuaian Mayor']}/${summary.findingDist['Ketidaksesuaian Minor']}`,
        String(summary.findingDist.Observasi),
        pdfSafe(formatSessionStatus(meta?.status)),
      ];
    }),
    styles: {
      font: 'helvetica',
      fontSize: 7.5,
      cellPadding: 2,
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { halign: 'center', cellWidth: 9 },
      1: { cellWidth: 66 },
      2: { halign: 'right', cellWidth: 23 },
      3: { halign: 'right', cellWidth: 14, fontStyle: 'bold' },
      4: { cellWidth: 26 },
      5: { halign: 'center', cellWidth: 16 },
      6: { halign: 'center', cellWidth: 10 },
      7: { cellWidth: 18 },
    },
  });

  y = (doc.lastAutoTable?.finalY ?? y) + 7;
  if (y > pageHeight - 40) {
    doc.addPage();
    y = 16;
  }

  // Section D: Consolidated Findings (KTS, OBS) & RTL
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('D. Ringkasan Temuan Strategis (KTS / OBS) & Rencana Tindak Lanjut (RTL)', marginX, y);
  y += 2.5;

  const issueRows: string[][] = [];
  for (const { unit } of unitRows) {
    const unitEntries = entriesByUnit[unit.id] || {};
    for (const item of unit.items) {
      const rec = unitEntries[item.id];
      if (!rec) continue;
      const isActionable =
        rec.findingStatus === 'Ketidaksesuaian Mayor' ||
        rec.findingStatus === 'Ketidaksesuaian Minor' ||
        rec.findingStatus === 'Observasi' ||
        Boolean(rec.rtl?.trim()) ||
        rec.score === '0' ||
        rec.score === '1';
      if (!isActionable) continue;
      issueRows.push([
        pdfSafe(`${unit.shortName}\n#${item.no}`),
        pdfSafe(formatFindingShort(rec.findingStatus)),
        pdfSafe(
          `${item.question}${rec.findingNotes ? `\nCatatan: ${rec.findingNotes}` : ''}`
        ),
        pdfSafe(rec.rtl || '-'),
        pdfSafe(`${rec.pic || '-'}${rec.deadline ? `\n${rec.deadline}` : ''}`),
        pdfSafe(rec.verification || '-'),
      ]);
    }
  }

  if (issueRows.length > 0) {
    autoTable(doc, {
      startY: y,
      margin: { left: marginX, right: marginX },
      head: [['Unit', 'Status', 'Kriteria & Catatan Temuan', 'Rencana Tindak Lanjut (RTL)', 'PIC / Tenggat', 'Verifikasi']],
      body: issueRows,
      styles: {
        font: 'helvetica',
        fontSize: 7.3,
        cellPadding: 2,
        lineColor: [226, 232, 240],
        lineWidth: 0.2,
        textColor: [30, 41, 59],
      },
      headStyles: {
        fillColor: [15, 118, 110],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
      },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { cellWidth: 24, fontStyle: 'bold' },
        1: { cellWidth: 20 },
        2: { cellWidth: 54 },
        3: { cellWidth: 42 },
        4: { cellWidth: 22 },
        5: { cellWidth: 20 },
      },
    });
    y = (doc.lastAutoTable?.finalY ?? y) + 10;
  } else {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(100, 116, 139);
    doc.text(
      'Belum terdapat catatan temuan KTS, OBS, atau Rencana Tindak Lanjut (RTL) yang tercatat pada cakupan unit ini.',
      marginX,
      y + 3
    );
    y += 12;
  }

  // Section D: Signature / Pengesahan (QR Code + Nama & NUPTK)
  if (y > pageHeight - 64) {
    doc.addPage();
    y = 20;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  doc.text(`Enrekang, ${pdfSafe(todayDisplay)}`, pageWidth - marginX, y, { align: 'right' });
  y += 6;

  const leftColCenter = marginX + 42;
  const rightColCenter = pageWidth - marginX - 42;

  doc.text('Mengetahui,', leftColCenter, y, { align: 'center' });
  doc.text('Disahkan oleh,', rightColCenter, y, { align: 'center' });
  y += 4.5;
  doc.setFont('helvetica', 'bold');
  doc.text('Rektor UNIMEN', leftColCenter, y, { align: 'center' });
  doc.text('Kepala LPM UNIMEN', rightColCenter, y, { align: 'center' });
  y += 3;

  try {
    doc.addImage(rektorQr, 'PNG', leftColCenter - 11, y, 22, 22);
    doc.addImage(ketuaQr, 'PNG', rightColCenter - 11, y, 22, 22);
  } catch {
    // Fallback cleanly to text signature if QR embed fails
  }
  y += 26;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.3);
  doc.text(pdfSafe(rektorName || '( ____________________________ )'), leftColCenter, y, {
    align: 'center',
  });
  doc.text(pdfSafe(ketuaName || '( ____________________________ )'), rightColCenter, y, {
    align: 'center',
  });
  y += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(71, 85, 105);
  doc.text(`NUPTK: ${pdfSafe(rektorNuptk)}`, leftColCenter, y, { align: 'center' });
  doc.text(`NUPTK: ${pdfSafe(ketuaNuptk)}`, rightColCenter, y, { align: 'center' });

  addPageFooters(doc, `SI-AMI UNIMEN - Rekapitulasi AMI Lembaga (${todayDisplay})`);
  const dateSlug = new Date().toISOString().slice(0, 10);
  doc.save(`Laporan_Resmi_AMI_UNIMEN_${dateSlug}.pdf`);
}

export async function exportUnitAuditPdf(params: {
  unit: AmiUnit;
  meta: AuditSessionMeta;
  entries: Record<string, AuditEntryRecord>;
  signatories?: OfficialSignatoriesMap;
}): Promise<void> {
  const { unit, meta, entries, signatories } = params;
  const auditorName = meta.auditorName || '';
  const auditorNuptk = meta.auditorNuptk || '-';
  const auditeeName = meta.auditeeName || '';
  const auditeeNuptk = meta.auditeeNuptk || '-';
  const kepalaLpmName = signatories?.ketua_lpm?.displayName || '';
  const kepalaLpmNuptk = signatories?.ketua_lpm?.nuptk || '-';
  const dateDisplay = formatDateId(meta.auditDate);

  const [{ jsPDF }, { default: autoTable }, logoDataUrl, auditorQr, auditeeQr, lpmQr] =
    await Promise.all([
      import('jspdf'),
      import('jspdf-autotable'),
      loadCleanUnimenLogoDataUrl(),
      generateQrSignatureDataUrl({
        roleLabel: 'Auditor Mutu Internal',
        name: auditorName,
        nuptk: auditorNuptk,
        unitLabel: `${unit.shortName} - ${unit.fullName}`,
        periode: meta.periode,
        dateLabel: dateDisplay,
      }),
      generateQrSignatureDataUrl({
        roleLabel: 'Pimpinan Unit / Auditee',
        name: auditeeName,
        nuptk: auditeeNuptk,
        unitLabel: `${unit.shortName} - ${unit.fullName}`,
        periode: meta.periode,
        dateLabel: dateDisplay,
      }),
      generateQrSignatureDataUrl({
        roleLabel: 'Kepala Lembaga Penjaminan Mutu (LPM) UNIMEN',
        name: kepalaLpmName,
        nuptk: kepalaLpmNuptk,
        unitLabel: `${unit.shortName} - ${unit.fullName}`,
        periode: meta.periode,
        dateLabel: dateDisplay,
      }),
    ]);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' }) as DocWithAutoTable;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;

  const summary = computeUnitSummary(unit, entries);
  const areas = computeAreaSummaries(unit, entries);
  const pred = getPredicateLabel(summary.avgScore);

  let y = drawOfficialHeader(
    doc,
    'LAPORAN & BERITA ACARA AUDIT MUTU INTERNAL (AMI)',
    `${unit.shortName} - ${unit.fullName}`,
    `Dokumentasi Resmi Akreditasi - ${unit.category} | ${unit.sotkRef}`,
    logoDataUrl
  );

  // Unit & Session Metadata Table
  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.2,
      cellPadding: 2.2,
      lineColor: [203, 213, 225],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      0: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 40 },
      1: { cellWidth: 51 },
      2: { fontStyle: 'bold', fillColor: [248, 250, 252], cellWidth: 40 },
      3: { cellWidth: 51 },
    },
    body: [
      [
        'Periode Audit',
        pdfSafe(meta.periode),
        'Tanggal Audit',
        pdfSafe(formatDateId(meta.auditDate)),
      ],
      [
        'Auditor Mutu Internal',
        pdfSafe(`${auditorName || '-'}${meta.auditorNuptk ? `\nNUPTK: ${meta.auditorNuptk}` : ''}`),
        'Auditee / Pimpinan Unit',
        pdfSafe(`${auditeeName || '-'}${meta.auditeeNuptk ? `\nNUPTK: ${meta.auditeeNuptk}` : ''}`),
      ],
      [
        'Status Sesi Audit',
        pdfSafe(formatSessionStatus(meta.status)),
        'Kelengkapan Penilaian',
        `${summary.answeredCount} / ${summary.totalItems} butir (${summary.completionPct}%)`,
      ],
      [
        'Rerata Skor Mutu',
        `${summary.avgScore !== null ? summary.avgScore.toFixed(2) : '-'} / 4.00 (${pdfSafe(pred.label)})`,
        'Distribusi Temuan',
        `KTS: ${summary.findingDist['Ketidaksesuaian Mayor']} Mayor, ${summary.findingDist['Ketidaksesuaian Minor']} Minor | OBS: ${summary.findingDist.Observasi} | KDB: ${summary.findingDist.Sesuai}`,
      ],
    ],
  });

  y = (doc.lastAutoTable?.finalY ?? y) + 7;

  // Section A: Per-Area Summary
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('A. Ringkasan Capaian per Area Audit', marginX, y);
  y += 2.5;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [['Area Audit', 'Total Butir', 'Dinilai', 'N/A', 'Rerata (0-4)', 'Capaian (%)', 'Temuan KTS']],
    body: areas.map((a) => [
      pdfSafe(a.area),
      String(a.totalItems),
      String(a.scoredNumericCount),
      String(a.naCount),
      a.avgScore !== null ? a.avgScore.toFixed(2) : '-',
      a.avgScore !== null ? `${a.compliancePct}%` : '-',
      String(a.minorOrMayorCount),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 7.8,
      cellPadding: 2,
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
    },
    headStyles: {
      fillColor: [15, 118, 110],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 74 },
      1: { halign: 'right', cellWidth: 18 },
      2: { halign: 'right', cellWidth: 16 },
      3: { halign: 'right', cellWidth: 14 },
      4: { halign: 'right', cellWidth: 20, fontStyle: 'bold' },
      5: { halign: 'right', cellWidth: 20 },
      6: { halign: 'right', cellWidth: 20 },
    },
  });

  y = (doc.lastAutoTable?.finalY ?? y) + 7;
  if (y > pageHeight - 40) {
    doc.addPage();
    y = 16;
  }

  // Section B: Full Audit Matrix
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text(`B. Matriks Lengkap Hasil Audit Mutu Internal (${unit.items.length} Butir)`, marginX, y);
  y += 2.5;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    showHead: 'everyPage',
    head: [
      [
        'No',
        'Area & Kriteria Audit',
        'Skor',
        'Status',
        'Bukti Aktual & Catatan Auditor',
        'Akar Masalah, RTL, PIC & Verifikasi',
      ],
    ],
    body: unit.items.map((item) => {
      const rec = entries[item.id];
      const itemLabelParts = [
        `[${item.area}]`,
        item.labUnit ? `Lab: ${item.labUnit}` : '',
        item.question,
        item.regulationRef ? `Acuan: ${item.regulationRef}` : '',
      ].filter(Boolean);

      const evidenceParts = [
        rec?.actualEvidence ? `Bukti: ${rec.actualEvidence}` : '',
        rec?.findingNotes ? `Catatan: ${rec.findingNotes}` : '',
      ].filter(Boolean);

      const rtlParts = [
        rec?.rootCause ? `Akar Masalah: ${rec.rootCause}` : '',
        rec?.rtl ? `RTL: ${rec.rtl}` : '',
        rec?.pic || rec?.deadline
          ? `PIC/Tenggat: ${rec?.pic || '-'} (${rec?.deadline || '-'})`
          : '',
        rec?.verification ? `Verifikasi: ${rec.verification}` : '',
      ].filter(Boolean);

      return [
        String(item.no),
        pdfSafe(itemLabelParts.join('\n')),
        pdfSafe(rec?.score || '-'),
        pdfSafe(rec?.findingStatus ? formatFindingShort(rec.findingStatus) : '-'),
        pdfSafe(evidenceParts.length > 0 ? evidenceParts.join('\n') : '-'),
        pdfSafe(rtlParts.length > 0 ? rtlParts.join('\n') : '-'),
      ];
    }),
    styles: {
      font: 'helvetica',
      fontSize: 7.2,
      cellPadding: 1.9,
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
      textColor: [30, 41, 59],
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { halign: 'center', cellWidth: 9 },
      1: { cellWidth: 56 },
      2: { halign: 'center', cellWidth: 11, fontStyle: 'bold' },
      3: { cellWidth: 20 },
      4: { cellWidth: 42 },
      5: { cellWidth: 44 },
    },
  });

  y = (doc.lastAutoTable?.finalY ?? y) + 9;
  if (y > pageHeight - 72) {
    doc.addPage();
    y = 18;
  }

  // Section C: Berita Acara & Signatures (QR Code + Nama & NUPTK)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('C. Berita Acara & Pengesahan', marginX, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(51, 65, 85);
  const statement = pdfSafe(
    `Demikian Berita Acara Audit Mutu Internal (AMI) pada ${unit.shortName} (${unit.fullName}) periode ${meta.periode} disusun dengan sebenar-benarnya berdasarkan pemeriksaan bukti objektif, wawancara, dan observasi lapangan untuk keperluan penjaminan mutu berkelanjutan dan dokumentasi resmi akreditasi.`
  );
  const stmtLines = doc.splitTextToSize(statement, pageWidth - marginX * 2);
  doc.text(stmtLines, marginX, y);
  y += stmtLines.length * 4 + 6;

  const colWidth = (pageWidth - marginX * 2) / 3;
  const col1Center = marginX + colWidth * 0.5;
  const col2Center = marginX + colWidth * 1.5;
  const col3Center = marginX + colWidth * 2.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(30, 41, 59);
  doc.text('Auditor Mutu Internal,', col1Center, y, { align: 'center' });
  doc.text('Pimpinan Unit / Auditee,', col2Center, y, { align: 'center' });
  doc.text('Mengetahui,', col3Center, y, { align: 'center' });
  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.text('Tim Auditor AMI', col1Center, y, { align: 'center' });
  doc.text(pdfSafe(unit.shortName), col2Center, y, { align: 'center' });
  doc.text('Kepala LPM UNIMEN', col3Center, y, { align: 'center' });
  y += 3;

  try {
    doc.addImage(auditorQr, 'PNG', col1Center - 10, y, 20, 20);
    doc.addImage(auditeeQr, 'PNG', col2Center - 10, y, 20, 20);
    doc.addImage(lpmQr, 'PNG', col3Center - 10, y, 20, 20);
  } catch {
    // Fallback cleanly to text signature if QR embed fails
  }
  y += 23.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(pdfSafe(auditorName || '( ____________________ )'), col1Center, y, {
    align: 'center',
    maxWidth: colWidth - 4,
  });
  doc.text(pdfSafe(auditeeName || '( ____________________ )'), col2Center, y, {
    align: 'center',
    maxWidth: colWidth - 4,
  });
  doc.text(pdfSafe(kepalaLpmName || '( ____________________ )'), col3Center, y, {
    align: 'center',
    maxWidth: colWidth - 4,
  });
  y += 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.setTextColor(71, 85, 105);
  doc.text(`NUPTK: ${pdfSafe(auditorNuptk)}`, col1Center, y, { align: 'center' });
  doc.text(`NUPTK: ${pdfSafe(auditeeNuptk)}`, col2Center, y, { align: 'center' });
  doc.text(`NUPTK: ${pdfSafe(kepalaLpmNuptk)}`, col3Center, y, { align: 'center' });

  addPageFooters(
    doc,
    `SI-AMI UNIMEN - Berita Acara AMI ${unit.shortName} (${meta.periode})`
  );

  const safePeriode = meta.periode.replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`Laporan_AMI_UNIMEN_${unit.id}_${safePeriode}.pdf`);
}
