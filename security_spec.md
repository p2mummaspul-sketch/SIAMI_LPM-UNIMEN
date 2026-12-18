# Security Specification — AMI UNIMEN 4-Role RBAC Firestore Rules

## 1. Data Invariants
1. **Self-Assigned Role Prevention**: Self-registration via Email or Google creates `/users/{uid}` strictly with `role: 'pending'`, `status: 'pending'`, and `assignedUnitIds: []` (except bootstrapped Ketua LPM `p2mummaspul@gmail.com`).
2. **Role Activation & Assignment Boundaries**:
   - **Ketua LPM (`ketua_lpm`)**: Can activate/suspend any role (`auditor`, `auditee`, `admin_lpm`, `ketua_lpm`) and assign `assignedUnitIds` for Auditee (Lembaga/Biro/UPT) and Auditor.
   - **Admin / Staf LPM (`admin_lpm`)**: Can ONLY activate/suspend and assign units to `auditor` accounts (`existing().role in ['pending', 'auditor'] && incoming().role == 'auditor'`). Cannot modify `auditee` assignments or promote users to `admin_lpm`/`ketua_lpm`.
3. **Unit-Scoped Collaborative Access**:
   - `auditSessions/{sessionId}` is keyed by unit & period (`LPB-KUI_AMI_2025_2026`).
   - `auditor` can read/evaluate units in `assignedUnitIds` (or all if unrestricted).
   - `auditee` can read ONLY units in `assignedUnitIds`, initialize a `draft` session (`answeredCount: 0`, `avgScore: 0`, `status: 'draft'`) for their assigned unit if not yet created, and update only Auditee response fields (`actualEvidence`, `rootCause`, `rtl`, `pic`, `deadline`), never `score`, `findingStatus`, `findingNotes`, or `verification`.
4. **Master Gate & Terminal State Locking**: Subcollection `entries/{itemId}` derives unit authorization and `status != 'completed'` locking from parent `auditSessions/{sessionId}`.
5. **PII Isolation & Verified Users**: `/users/{userId}` is readable only by owner or active LPM (`admin_lpm` / `ketua_lpm`). All writes require `email_verified == true`.
6. **Auditee Google-Link Evidence Enforcement**: When an `auditee` sets or updates `actualEvidence`, Firestore rules enforce `isValidGoogleEvidenceUrl` (`https://` under `google.com`, `goo.gl`, `g.co`, or `forms.gle`).
7. **Official Signatories Sync (`/signatories/{roleId}`)**: Non-PII Nama and NUPTK for `ketua_lpm` and `rektor` are stored separately from `/users` so any verified campus user can render official QR signatures on AMI reports without exposing user PII.
