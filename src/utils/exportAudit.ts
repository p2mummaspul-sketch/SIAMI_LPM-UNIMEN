import type { AmiUnit } from '../data/amiUnits';
import type { AuditEntryRecord, AuditSessionMeta } from '../types/audit';

function csvEscape(val: string | undefined): string {
  const s = (val ?? '').replace(/\r?\n/g, ' ');
  if (s.includes(',') || s.includes('"') || s.includes(';')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportUnitCsv(
  unit: AmiUnit,
  meta: AuditSessionMeta,
  entries: Record<string, AuditEntryRecord> | undefined
): void {
  const headers = [
    'No',
    ...(unit.id === 'Laboratorium' ? ['Tingkat Audit', 'Laboratorium', 'Kode'] : []),
    'Area Audit',
    'Pertanyaan/Kriteria Audit',
    'Bukti yang Diperiksa',
    'Acuan Regulasi/Organisasi',
    'Standar Internal UNIMEN',
    'Skor (0-4/N/A)',
    'Status Temuan',
    'Fakta/Bukti Aktual',
    'Temuan/Catatan Auditor',
    'Akar Masalah',
    'Rencana Tindak Lanjut (RTL)',
    'PIC',
    'Tenggat',
    'Verifikasi',
  ];

  const rows = unit.items.map((item) => {
    const rec = entries?.[item.id];
    const base = [
      item.no,
      ...(unit.id === 'Laboratorium'
        ? [item.auditLevel || '', item.labUnit || '', item.itemCode || '']
        : []),
      item.area,
      item.question,
      item.evidenceGuide,
      item.regulationRef,
      item.internalStandard || '',
      rec?.score || '',
      rec?.findingStatus || '',
      rec?.actualEvidence || '',
      rec?.findingNotes || '',
      rec?.rootCause || '',
      rec?.rtl || '',
      rec?.pic || '',
      rec?.deadline || '',
      rec?.verification || '',
    ];
    return base.map(csvEscape).join(',');
  });

  const metaHeader = [
    `# MATRIKS HASIL AUDIT MUTU INTERNAL (AMI) UNIMEN — ${unit.shortName}`,
    `# Unit: ${unit.fullName}`,
    `# Periode: ${meta.periode} | Auditor: ${meta.auditorName || '-'} | Auditee: ${meta.auditeeName || '-'} | Tanggal: ${meta.auditDate || '-'} | Status: ${meta.status}`,
    '',
  ];

  const csvContent = '\uFEFF' + [...metaHeader, headers.map(csvEscape).join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AMI_UNIMEN_${unit.id}_${meta.periode.replace(/[^a-zA-Z0-9_-]/g, '_')}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
