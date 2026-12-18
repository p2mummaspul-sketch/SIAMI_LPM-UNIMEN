export type UserRole =
  | 'pending'
  | 'auditor'
  | 'auditee'
  | 'admin_lpm'
  | 'ketua_lpm'
  | 'rektor'
  | 'warek_1'
  | 'warek_2'
  | 'warek_3';
export type RequestedRole = 'auditor' | 'auditee' | 'admin_lpm' | 'ketua_lpm';
export type SelfRegisterRole = 'auditor' | 'admin_lpm' | 'auditee';
export type WarekRole = 'warek_1' | 'warek_2' | 'warek_3';
export type LeadershipRole = 'rektor' | WarekRole;
export type AccountStatus = 'pending' | 'active' | 'suspended';
export type AuthProviderKind = 'email' | 'google';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  authProvider: AuthProviderKind;
  role: UserRole;
  requestedRole: RequestedRole;
  status: AccountStatus;
  assignedUnitIds: string[];
  requestedUnitId: string;
  activatedBy: string;
  photoUrl?: string;
  nuptk?: string;
  jabatan?: string;
  createdAtIso?: string;
  updatedAtIso?: string;
}

export interface OfficialSignatory {
  roleId: 'ketua_lpm' | 'rektor';
  displayName: string;
  nuptk: string;
  jabatan: string;
}

export interface OfficialSignatoriesMap {
  ketua_lpm?: OfficialSignatory;
  rektor?: OfficialSignatory;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  pending: 'Menunggu Aktivasi',
  auditor: 'Auditor Mutu Internal',
  auditee: 'Auditee (Unit Kerja)',
  admin_lpm: 'Staf LPM',
  ketua_lpm: 'Ketua LPM',
  rektor: 'Rektor',
  warek_1: 'Wakil Rektor I',
  warek_2: 'Wakil Rektor II',
  warek_3: 'Wakil Rektor III',
};

export const REGISTRATION_ROLE_OPTIONS: Array<{ value: SelfRegisterRole; label: string }> = [
  { value: 'auditor', label: 'Auditor' },
  { value: 'admin_lpm', label: 'Staf LPM' },
  { value: 'auditee', label: 'Auditee' },
];

export const REQUESTED_ROLE_LABELS: Record<RequestedRole, string> = {
  auditor: 'Auditor',
  auditee: 'Auditee',
  admin_lpm: 'Staf LPM',
  ketua_lpm: 'Ketua LPM',
};

export const ACCOUNT_STATUS_LABELS: Record<AccountStatus, string> = {
  pending: 'Menunggu Aktivasi',
  active: 'Aktif',
  suspended: 'Dinonaktifkan',
};

export const WAREK_UNIT_SCOPES: Record<WarekRole, string[]> = {
  warek_1: ['LPPM', 'LPIP', 'P4', 'BAA-SDM', 'Laboratorium', 'PTI-PDPT', 'Perpustakaan'],
  warek_2: ['PIIBHC', 'BAUKSPK', 'Sekretariat-Univ'],
  warek_3: ['LPB-KUI', 'LP2AIK', 'BKA', 'PBK-PKA'],
};

export const WAREK_PORTFOLIO_DESCRIPTIONS: Record<LeadershipRole, string> = {
  rektor: 'Memantau ketercapaian standar seluruh 14 Lembaga, Biro, Pusat, dan Unit UNIMEN.',
  warek_1:
    'Memantau ketercapaian standar dan melaksanakan RTM untuk LPPM, LPIP, P4, BAA-SDM, Laboratorium, PTI & PDPT, dan Perpustakaan.',
  warek_2:
    'Memantau ketercapaian standar dan melaksanakan RTM untuk PIIBHC, BAUKSPK, dan Sekretariat Universitas.',
  warek_3:
    'Memantau ketercapaian standar dan melaksanakan RTM untuk LPB-KUI, LP2AIK, BKA, dan PBK-PKA.',
};

export function isWarekRole(role: UserRole): role is WarekRole {
  return role === 'warek_1' || role === 'warek_2' || role === 'warek_3';
}

export function isLeadershipRole(role: UserRole): role is LeadershipRole {
  return role === 'rektor' || isWarekRole(role);
}

export type RtmStatus = 'belum_dilaksanakan' | 'berjalan' | 'selesai';

export const RTM_STATUS_LABELS: Record<RtmStatus, string> = {
  belum_dilaksanakan: 'Belum Dilaksanakan',
  berjalan: 'Dalam Pembahasan RTM',
  selesai: 'Selesai / Ditetapkan',
};

export interface RtmReviewRecord {
  reviewId: string;
  unitId: string;
  periode: string;
  tanggalRtm: string;
  pimpinanRtm: string;
  pesertaRtm: string;
  statusRtm: RtmStatus;
  ringkasanKetercapaian: string;
  keputusanRtm: string;
  tindakLanjutPimpinan: string;
  updatedByName: string;
  updatedByRole: 'ketua_lpm' | WarekRole;
  updatedAtMs?: number;
}

export type AuditScore = '' | '0' | '1' | '2' | '3' | '4' | 'N/A';

export type FindingStatus =
  | ''
  | 'Sesuai'
  | 'Observasi'
  | 'Ketidaksesuaian Minor'
  | 'Ketidaksesuaian Mayor';

export type SessionStatus = 'draft' | 'in_review' | 'completed';

export type AuditEntryFieldKey =
  | 'score'
  | 'findingStatus'
  | 'actualEvidence'
  | 'findingNotes'
  | 'rootCause'
  | 'rtl'
  | 'pic'
  | 'deadline'
  | 'verification';

export interface AuditActivityLog {
  id: string;
  sessionId: string;
  itemId: string;
  actorUid: string;
  actorName: string;
  actorRole: Exclude<UserRole, 'pending'>;
  actionType: 'created' | 'updated';
  changedFields: AuditEntryFieldKey[];
  summary: string;
  createdAtMs: number;
}

export interface AuditEntryRecord {
  itemId: string;
  score: AuditScore;
  findingStatus: FindingStatus;
  actualEvidence: string;
  findingNotes: string;
  rootCause: string;
  rtl: string;
  pic: string;
  deadline: string;
  verification: string;
  updatedAtIso?: string;
}

export interface AuditSessionMeta {
  sessionId: string;
  unitId: string;
  periode: string;
  auditorName: string;
  auditorNuptk?: string;
  auditeeName: string;
  auditeeNuptk?: string;
  auditDate: string;
  status: SessionStatus;
}

export interface UnitAuditState {
  meta: AuditSessionMeta;
  entries: Record<string, AuditEntryRecord>;
}

export interface UnitComputedSummary {
  unitId: string;
  totalItems: number;
  scoredNumericCount: number;
  naCount: number;
  unansweredCount: number;
  answeredCount: number;
  completionPct: number;
  avgScore: number | null;
  compliancePct: number;
  scoreDist: Record<'0' | '1' | '2' | '3' | '4' | 'N/A', number>;
  findingDist: Record<Exclude<FindingStatus, ''>, number>;
  rtlCount: number;
}

export interface AreaComputedSummary {
  area: string;
  totalItems: number;
  scoredNumericCount: number;
  naCount: number;
  unansweredCount: number;
  avgScore: number | null;
  compliancePct: number;
  minorOrMayorCount: number;
}

export const EMPTY_ENTRY = (itemId: string): AuditEntryRecord => ({
  itemId,
  score: '',
  findingStatus: '',
  actualEvidence: '',
  findingNotes: '',
  rootCause: '',
  rtl: '',
  pic: '',
  deadline: '',
  verification: '',
});

export const SCORE_LABELS: Record<Exclude<AuditScore, ''>, string> = {
  '0': 'Tidak ada bukti',
  '1': 'Tahap awal',
  '2': 'Sebagian terpenuhi',
  '3': 'Terpenuhi',
  '4': 'Melampaui / Optimal',
  'N/A': 'Tidak berlaku',
};
