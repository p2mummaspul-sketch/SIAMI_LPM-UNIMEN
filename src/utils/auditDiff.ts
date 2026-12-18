import type {
  AuditEntryFieldKey,
  AuditEntryRecord,
  UserRole,
} from '../types/audit';

const ALL_ENTRY_FIELDS: AuditEntryFieldKey[] = [
  'score',
  'findingStatus',
  'actualEvidence',
  'findingNotes',
  'rootCause',
  'rtl',
  'pic',
  'deadline',
  'verification',
];

const AUDITEE_ENTRY_FIELDS: AuditEntryFieldKey[] = [
  'actualEvidence',
  'rootCause',
  'rtl',
  'pic',
  'deadline',
];

const FIELD_LABELS: Record<AuditEntryFieldKey, string> = {
  score: 'Skor',
  findingStatus: 'Status Temuan',
  actualEvidence: 'Fakta/Bukti Aktual',
  findingNotes: 'Catatan Auditor',
  rootCause: 'Akar Masalah',
  rtl: 'RTL',
  pic: 'PIC',
  deadline: 'Tenggat',
  verification: 'Verifikasi',
};

function clipPreview(text: string, max = 70): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 3)}...`;
}

export interface EntryChangeDiff {
  actionType: 'created' | 'updated';
  changedFields: AuditEntryFieldKey[];
  summary: string;
}

export function buildEntryChangeDiff(
  prev: AuditEntryRecord | undefined,
  next: AuditEntryRecord,
  role: UserRole
): EntryChangeDiff | null {
  const allowedFields = role === 'auditee' ? AUDITEE_ENTRY_FIELDS : ALL_ENTRY_FIELDS;
  const changedFields: AuditEntryFieldKey[] = [];
  const descriptions: string[] = [];

  for (const field of allowedFields) {
    const oldVal = (prev?.[field] ?? '').trim();
    const newVal = (next[field] ?? '').trim();
    if (oldVal === newVal) continue;

    changedFields.push(field);
    const label = FIELD_LABELS[field];

    if (
      field === 'score' ||
      field === 'findingStatus' ||
      field === 'pic' ||
      field === 'deadline'
    ) {
      descriptions.push(`${label}: "${oldVal || '—'}" → "${newVal || '—'}"`);
    } else if (!oldVal && newVal) {
      descriptions.push(`${label} diisi ("${clipPreview(newVal)}")`);
    } else if (oldVal && !newVal) {
      descriptions.push(`${label} dikosongkan`);
    } else {
      descriptions.push(`${label} diperbarui ("${clipPreview(newVal)}")`);
    }
  }

  if (changedFields.length === 0) return null;

  const isBrandNew =
    !prev ||
    ALL_ENTRY_FIELDS.every((f) => !(prev[f] ?? '').trim());

  const summary = descriptions.join(' · ').slice(0, 1180);
  return {
    actionType: isBrandNew ? 'created' : 'updated',
    changedFields: changedFields.slice(0, 10),
    summary,
  };
}
