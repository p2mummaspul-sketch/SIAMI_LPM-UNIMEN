import type { AmiAuditItem, AmiUnit } from '../data/amiUnits';
import type {
  AreaComputedSummary,
  AuditEntryRecord,
  AuditScore,
  FindingStatus,
  UnitComputedSummary,
} from '../types/audit';

export type SnDiktiStandardName =
  | 'Standar Kompetensi Lulusan'
  | 'Standar Isi Pembelajaran'
  | 'Standar Proses Pembelajaran'
  | 'Standar Penilaian'
  | 'Standar Dosen & Tendik'
  | 'Standar Sarana & Prasarana'
  | 'Standar Pengelolaan'
  | 'Standar Pembiayaan'
  | 'Standar Penelitian'
  | 'Standar Pengabdian (PkM)';

export interface SnDiktiStandardMeta {
  standard: SnDiktiStandardName;
  shortLabel: string;
  cluster: 'Pendidikan' | 'Penelitian & PkM';
}

export const SN_DIKTI_STANDARDS: SnDiktiStandardMeta[] = [
  { standard: 'Standar Kompetensi Lulusan', shortLabel: 'Kompetensi', cluster: 'Pendidikan' },
  { standard: 'Standar Isi Pembelajaran', shortLabel: 'Isi', cluster: 'Pendidikan' },
  { standard: 'Standar Proses Pembelajaran', shortLabel: 'Proses', cluster: 'Pendidikan' },
  { standard: 'Standar Penilaian', shortLabel: 'Penilaian', cluster: 'Pendidikan' },
  { standard: 'Standar Dosen & Tendik', shortLabel: 'Dosen/Tendik', cluster: 'Pendidikan' },
  { standard: 'Standar Sarana & Prasarana', shortLabel: 'Sarpras', cluster: 'Pendidikan' },
  { standard: 'Standar Pengelolaan', shortLabel: 'Pengelolaan', cluster: 'Pendidikan' },
  { standard: 'Standar Pembiayaan', shortLabel: 'Pembiayaan', cluster: 'Pendidikan' },
  { standard: 'Standar Penelitian', shortLabel: 'Penelitian', cluster: 'Penelitian & PkM' },
  { standard: 'Standar Pengabdian (PkM)', shortLabel: 'PkM', cluster: 'Penelitian & PkM' },
];

export interface SnDiktiComputedSummary {
  standard: SnDiktiStandardName;
  shortLabel: string;
  cluster: 'Pendidikan' | 'Penelitian & PkM';
  totalItems: number;
  scoredNumericCount: number;
  naCount: number;
  answeredCount: number;
  avgScore: number | null;
  scorePct: number;
  completionPct: number;
}

export function classifySnDiktiStandard(
  unitId: string,
  item: AmiAuditItem
): SnDiktiStandardName {
  const text = [
    item.internalStandard || '',
    item.regulationRef || '',
    item.area || '',
    item.question || '',
  ]
    .join(' ')
    .toLowerCase();

  if (
    text.includes('penilaian pembelajaran') ||
    text.includes('asesmen') ||
    text.includes('nilai dan hasil studi') ||
    text.includes('evaluasi pembelajaran')
  ) {
    return 'Standar Penilaian';
  }
  if (
    text.includes('kompetensi lulusan') ||
    text.includes('capaian pembelajaran') ||
    (text.includes('lulusan') &&
      !text.includes('kemahasiswaan') &&
      !text.includes('karier') &&
      !text.includes('alumni'))
  ) {
    return 'Standar Kompetensi Lulusan';
  }
  if (text.includes('isi pembelajaran') || text.includes('kurikulum')) {
    return 'Standar Isi Pembelajaran';
  }
  if (
    text.includes('proses pembelajaran') ||
    text.includes('perkuliahan') ||
    text.includes('kalender akademik') ||
    text.includes('penjadwalan') ||
    (text.includes('pembelajaran') &&
      (unitId === 'P4' || unitId === 'LP2AIK' || unitId === 'BAA-SDM'))
  ) {
    return 'Standar Proses Pembelajaran';
  }
  if (
    text.includes('dosen dan tenaga kependidikan') ||
    text.includes('kepegawaian') ||
    text.includes('sdm') ||
    text.includes('tenaga kependidikan') ||
    text.includes('kompetensi instruktur') ||
    text.includes('kompetensi petugas')
  ) {
    return 'Standar Dosen & Tendik';
  }
  if (
    text.includes('sarana') ||
    text.includes('prasarana') ||
    text.includes('laboratorium') ||
    text.includes('perpustakaan') ||
    text.includes('fasilitas') ||
    text.includes('sistem informasi') ||
    text.includes('tik') ||
    text.includes('aset') ||
    text.includes('keamanan') ||
    text.includes('limbah') ||
    text.includes('jaringan') ||
    text.includes('perangkat') ||
    unitId === 'Laboratorium' ||
    unitId === 'Perpustakaan' ||
    unitId === 'PTI-PDPT'
  ) {
    const areaLow = item.area.toLowerCase();
    if (
      areaLow.includes('tata kelola') ||
      areaLow.includes('evaluasi') ||
      areaLow.includes('pelaporan')
    ) {
      return 'Standar Pengelolaan';
    }
    if (text.includes('pembiayaan') || text.includes('anggaran') || text.includes('pendanaan')) {
      return 'Standar Pembiayaan';
    }
    return 'Standar Sarana & Prasarana';
  }
  if (
    text.includes('pembiayaan') ||
    text.includes('keuangan') ||
    text.includes('anggaran') ||
    text.includes('pendanaan') ||
    text.includes('investasi') ||
    text.includes('rkat') ||
    text.includes('biaya') ||
    text.includes('pendapatan')
  ) {
    return 'Standar Pembiayaan';
  }
  if (
    text.includes('penelitian') ||
    text.includes('hki') ||
    text.includes('publikasi') ||
    text.includes('riset') ||
    text.includes('inovasi') ||
    text.includes('inkubasi')
  ) {
    return 'Standar Penelitian';
  }
  if (
    text.includes('pkm') ||
    text.includes('pengabdian') ||
    text.includes('masyarakat') ||
    text.includes('halal') ||
    text.includes('lazismu')
  ) {
    return 'Standar Pengabdian (PkM)';
  }
  return 'Standar Pengelolaan';
}

export function computeSnDiktiSummaries(
  units: AmiUnit[],
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>
): SnDiktiComputedSummary[] {
  const acc: Record<
    SnDiktiStandardName,
    { total: number; numeric: number; sum: number; na: number }
  > = {
    'Standar Kompetensi Lulusan': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Isi Pembelajaran': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Proses Pembelajaran': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Penilaian': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Dosen & Tendik': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Sarana & Prasarana': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Pengelolaan': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Pembiayaan': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Penelitian': { total: 0, numeric: 0, sum: 0, na: 0 },
    'Standar Pengabdian (PkM)': { total: 0, numeric: 0, sum: 0, na: 0 },
  };

  for (const unit of units) {
    const unitEntries = entriesByUnit[unit.id];
    for (const item of unit.items) {
      const std = classifySnDiktiStandard(unit.id, item);
      acc[std].total += 1;
      const s = (unitEntries?.[item.id]?.score || '') as AuditScore;
      if (s === 'N/A') {
        acc[std].na += 1;
      } else if (s === '0' || s === '1' || s === '2' || s === '3' || s === '4') {
        acc[std].numeric += 1;
        acc[std].sum += Number(s);
      }
    }
  }

  return SN_DIKTI_STANDARDS.map((meta) => {
    const bucket = acc[meta.standard];
    const answeredCount = bucket.numeric + bucket.na;
    const avgScore = bucket.numeric > 0 ? bucket.sum / bucket.numeric : null;
    const scorePct = avgScore !== null ? Math.round((avgScore / 4) * 100) : 0;
    const completionPct =
      bucket.total > 0 ? Math.round((answeredCount / bucket.total) * 100) : 0;

    return {
      standard: meta.standard,
      shortLabel: meta.shortLabel,
      cluster: meta.cluster,
      totalItems: bucket.total,
      scoredNumericCount: bucket.numeric,
      naCount: bucket.na,
      answeredCount,
      avgScore,
      scorePct,
      completionPct,
    };
  }).filter((row) => row.totalItems > 0);
}

export function computeUnitSummary(
  unit: AmiUnit,
  entries: Record<string, AuditEntryRecord> | undefined
): UnitComputedSummary {
  const totalItems = unit.items.length;
  const scoreDist: Record<'0' | '1' | '2' | '3' | '4' | 'N/A', number> = {
    '0': 0,
    '1': 0,
    '2': 0,
    '3': 0,
    '4': 0,
    'N/A': 0,
  };
  const findingDist: Record<Exclude<FindingStatus, ''>, number> = {
    Sesuai: 0,
    Observasi: 0,
    'Ketidaksesuaian Minor': 0,
    'Ketidaksesuaian Mayor': 0,
  };

  let scoredNumericCount = 0;
  let scoreSum = 0;
  let naCount = 0;
  let unansweredCount = 0;
  let rtlCount = 0;

  for (const item of unit.items) {
    const rec = entries?.[item.id];
    const score = (rec?.score || '') as AuditScore;
    if (score === 'N/A') {
      naCount += 1;
      scoreDist['N/A'] += 1;
    } else if (score === '0' || score === '1' || score === '2' || score === '3' || score === '4') {
      scoredNumericCount += 1;
      scoreSum += Number(score);
      scoreDist[score] += 1;
    } else {
      unansweredCount += 1;
    }

    if (rec?.findingStatus && rec.findingStatus in findingDist) {
      findingDist[rec.findingStatus as Exclude<FindingStatus, ''>] += 1;
    }

    if (rec?.rtl?.trim()) {
      rtlCount += 1;
    }
  }

  const answeredCount = scoredNumericCount + naCount;
  const completionPct = totalItems > 0 ? Math.round((answeredCount / totalItems) * 100) : 0;
  const avgScore = scoredNumericCount > 0 ? scoreSum / scoredNumericCount : null;
  const compliancePct = avgScore !== null ? Math.round((avgScore / 4) * 100) : 0;

  return {
    unitId: unit.id,
    totalItems,
    scoredNumericCount,
    naCount,
    unansweredCount,
    answeredCount,
    completionPct,
    avgScore,
    compliancePct,
    scoreDist,
    findingDist,
    rtlCount,
  };
}

export function computeAreaSummaries(
  unit: AmiUnit,
  entries: Record<string, AuditEntryRecord> | undefined
): AreaComputedSummary[] {
  return unit.areas.map((area) => {
    const areaItems = unit.items.filter((i) => i.area === area);
    let scoredNumericCount = 0;
    let scoreSum = 0;
    let naCount = 0;
    let unansweredCount = 0;
    let minorOrMayorCount = 0;

    for (const item of areaItems) {
      const rec = entries?.[item.id];
      const s = rec?.score || '';
      if (s === 'N/A') {
        naCount += 1;
      } else if (s === '0' || s === '1' || s === '2' || s === '3' || s === '4') {
        scoredNumericCount += 1;
        scoreSum += Number(s);
      } else {
        unansweredCount += 1;
      }

      if (
        rec?.findingStatus === 'Ketidaksesuaian Minor' ||
        rec?.findingStatus === 'Ketidaksesuaian Mayor'
      ) {
        minorOrMayorCount += 1;
      }
    }

    const avgScore = scoredNumericCount > 0 ? scoreSum / scoredNumericCount : null;
    const compliancePct = avgScore !== null ? Math.round((avgScore / 4) * 100) : 0;

    return {
      area,
      totalItems: areaItems.length,
      scoredNumericCount,
      naCount,
      unansweredCount,
      avgScore,
      compliancePct,
      minorOrMayorCount,
    };
  });
}

export function getPredicateLabel(avgScore: number | null): {
  label: string;
  tone: 'emerald' | 'sky' | 'amber' | 'rose' | 'slate';
} {
  if (avgScore === null) return { label: 'Belum Dinilai', tone: 'slate' };
  if (avgScore >= 3.5) return { label: 'Sangat Baik', tone: 'emerald' };
  if (avgScore >= 2.75) return { label: 'Baik', tone: 'sky' };
  if (avgScore >= 2.0) return { label: 'Cukup / Perlu Perbaikan', tone: 'amber' };
  return { label: 'Kurang / Prioritas RTL', tone: 'rose' };
}

export type RectorStandardFilter = 'all' | 'pendidikan' | 'penelitian' | 'pkm' | 'aik';

export interface RectorStandardOption {
  id: RectorStandardFilter;
  label: string;
  shortLabel: string;
  description: string;
}

export const RECTOR_STANDARD_OPTIONS: RectorStandardOption[] = [
  {
    id: 'all',
    label: 'Semua Standar',
    shortLabel: 'Semua',
    description: 'Agregasi seluruh butir kriteria mutu di semua unit kerja.',
  },
  {
    id: 'pendidikan',
    label: 'Standar Pendidikan',
    shortLabel: 'Pendidikan',
    description:
      'Butir tata kelola, pembelajaran, kurikulum, SDM dosen/tendik, sarana, dan layanan pendidikan.',
  },
  {
    id: 'penelitian',
    label: 'Standar Penelitian',
    shortLabel: 'Penelitian',
    description:
      'Butir pengelolaan riset, publikasi ilmiah, jurnal, HKI, inkubasi, dan dukungan penelitian.',
  },
  {
    id: 'pkm',
    label: 'Standar PKM',
    shortLabel: 'PKM',
    description:
      'Butir pengabdian kepada masyarakat (PkM), PPK Ormawa/PKM, serta layanan hilirisasi masyarakat.',
  },
  {
    id: 'aik',
    label: 'Al Islam & Kemuhammadiyahan',
    shortLabel: 'AIK',
    description:
      'Butir pembinaan nilai Al-Islam, Kemuhammadiyahan (AIK), ibadah, serta pengkaderan sivitas.',
  },
];

export function matchesRectorStandardFilter(
  unitId: string,
  item: AmiAuditItem,
  filter: RectorStandardFilter
): boolean {
  if (filter === 'all') return true;
  const txt = [
    item.internalStandard || '',
    item.regulationRef || '',
    item.area || '',
    item.question || '',
  ]
    .join(' ')
    .toLowerCase();

  const isAik =
    unitId === 'LP2AIK' ||
    txt.includes('al-islam') ||
    txt.includes('al islam') ||
    txt.includes('kemuhammadiyahan') ||
    /\baik\b/.test(txt) ||
    txt.includes('ibadah') ||
    txt.includes('tarjih') ||
    txt.includes('muhammadiyah') ||
    txt.includes('ortom') ||
    txt.includes('pengkaderan');

  const isPenelitian =
    txt.includes('penelitian') ||
    txt.includes('riset') ||
    txt.includes('publikasi') ||
    txt.includes('jurnal') ||
    txt.includes('hki') ||
    txt.includes('inkubasi');

  const isPkm =
    /\bpkm\b/.test(txt) ||
    txt.includes('pengabdian') ||
    txt.includes('ppk ormawa') ||
    txt.includes('halal') ||
    txt.includes('pelatihan masyarakat') ||
    txt.includes('pemberdayaan masyarakat');

  if (filter === 'aik') return isAik;
  if (filter === 'penelitian') return isPenelitian;
  if (filter === 'pkm') return isPkm;

  if (unitId === 'LP2AIK') {
    return (
      txt.includes('pembelajaran') ||
      txt.includes('akademik') ||
      txt.includes('kurikulum')
    );
  }

  return (
    (!isPenelitian && !isPkm && !isAik) ||
    txt.includes('pendidikan') ||
    txt.includes('pembelajaran') ||
    txt.includes('akademik') ||
    txt.includes('kurikulum')
  );
}

export function computeUnitSummaryForStandard(
  unit: AmiUnit,
  entries: Record<string, AuditEntryRecord> | undefined,
  filter: RectorStandardFilter
): UnitComputedSummary {
  if (filter === 'all') {
    return computeUnitSummary(unit, entries);
  }
  const filteredItems = unit.items.filter((item) =>
    matchesRectorStandardFilter(unit.id, item, filter)
  );
  return computeUnitSummary({ ...unit, items: filteredItems }, entries);
}

