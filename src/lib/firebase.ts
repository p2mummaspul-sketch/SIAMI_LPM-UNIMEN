import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  User,
} from 'firebase/auth';
import {
  initializeFirestore,
  enableNetwork,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  limit,
  serverTimestamp,
  getDocFromServer,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  WAREK_UNIT_SCOPES,
  isWarekRole,
  type AccountStatus,
  type AuditActivityLog,
  type AuditEntryFieldKey,
  type AuditEntryRecord,
  type AuditSessionMeta,
  type AuditScore,
  type AuthProviderKind,
  type FindingStatus,
  type OfficialSignatoriesMap,
  type OfficialSignatory,
  type RequestedRole,
  type RtmReviewRecord,
  type RtmStatus,
  type SessionStatus,
  type UserProfile,
  type UserRole,
  type WarekRole,
} from '../types/audit';

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(
  app,
  {
    experimentalAutoDetectLongPolling: true,
  },
  firebaseConfig.firestoreDatabaseId
);
export const auth = getAuth(app);

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => {
    void enableNetwork(db)
      .then(() => testConnection())
      .catch(() => {});
  });
}

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAPPED_KETUA_EMAIL = 'p2mummaspul@gmail.com';
const PENDING_INTENT_KEY = 'si_ami_pending_registration_v1';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function isTransientOfflineError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    msg.includes('client is offline') ||
    msg.includes('unavailable') ||
    msg.includes('deadline-exceeded') ||
    msg.includes('network')
  );
}

async function withNetworkRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (!isTransientOfflineError(err) || attempt === maxRetries) {
        throw err;
      }
      await enableNetwork(db).catch(() => {});
      await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
    }
  }
  throw lastError;
}

let connectionTested = false;
export async function testConnection(): Promise<void> {
  if (connectionTested) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return;
  }
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export function subscribeAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// Validation helpers synchronized verbatim with firebase-blueprint.json
const ID_REGEX = /^[a-zA-Z0-9_-]+$/;
const VALID_SCORES: AuditScore[] = ['', '0', '1', '2', '3', '4', 'N/A'];
const VALID_FINDINGS: FindingStatus[] = [
  '',
  'Sesuai',
  'Observasi',
  'Ketidaksesuaian Minor',
  'Ketidaksesuaian Mayor',
];
const VALID_STATUSES: SessionStatus[] = ['draft', 'in_review', 'completed'];
const VALID_RTM_STATUSES: RtmStatus[] = ['belum_dilaksanakan', 'berjalan', 'selesai'];
const VALID_ROLES: UserRole[] = [
  'pending',
  'auditor',
  'auditee',
  'admin_lpm',
  'ketua_lpm',
  'rektor',
  'warek_1',
  'warek_2',
  'warek_3',
];
const VALID_REQUESTED_ROLES: RequestedRole[] = ['auditor', 'auditee', 'admin_lpm', 'ketua_lpm'];
const VALID_ACCOUNT_STATUSES: AccountStatus[] = ['pending', 'active', 'suspended'];
const VALID_ENTRY_FIELDS: AuditEntryFieldKey[] = [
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

function clampText(val: string | undefined, max: number): string {
  return (val ?? '').trim().slice(0, max);
}

function sanitizeId(raw: string, max: number): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, max);
  return ID_REGEX.test(cleaned) ? cleaned : 'default_id';
}

export interface RegistrationIntent {
  displayName?: string;
  requestedRole: RequestedRole;
  requestedUnitId: string;
}

export function savePendingRegistrationIntent(intent: RegistrationIntent) {
  try {
    localStorage.setItem(PENDING_INTENT_KEY, JSON.stringify(intent));
  } catch {
    // ignore storage errors
  }
}

export function loadPendingRegistrationIntent(): RegistrationIntent | null {
  try {
    const raw = localStorage.getItem(PENDING_INTENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as RegistrationIntent;
  } catch {
    return null;
  }
}

export function clearPendingRegistrationIntent() {
  try {
    localStorage.removeItem(PENDING_INTENT_KEY);
  } catch {
    // ignore
  }
}

export async function registerWithEmail(params: {
  email: string;
  password: string;
  displayName: string;
  requestedRole: RequestedRole;
  requestedUnitId: string;
}): Promise<User> {
  const cred = await createUserWithEmailAndPassword(
    auth,
    params.email.trim(),
    params.password
  );
  const cleanName = clampText(params.displayName, 120) || params.email.split('@')[0];
  await updateProfile(cred.user, { displayName: cleanName });
  savePendingRegistrationIntent({
    displayName: cleanName,
    requestedRole: params.requestedRole,
    requestedUnitId: params.requestedUnitId,
  });
  await sendEmailVerification(cred.user);
  return cred.user;
}

async function ensureFreshVerifiedToken(user: User): Promise<void> {
  if (!user.emailVerified) return;
  try {
    const tokenRes = await user.getIdTokenResult();
    if (!tokenRes.claims.email_verified) {
      await user.getIdToken(true);
    }
  } catch {
    await user.getIdToken(true).catch(() => {});
  }
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  if (cred.user.emailVerified) {
    await ensureFreshVerifiedToken(cred.user);
    const intent = loadPendingRegistrationIntent();
    await ensureUserProfile(cred.user, 'email', intent || undefined);
    clearPendingRegistrationIntent();
  }
  return cred.user;
}

export async function sendPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim());
}

export async function resendVerificationEmail(): Promise<void> {
  if (!auth.currentUser) throw new Error('Tidak ada pengguna yang sedang masuk.');
  await sendEmailVerification(auth.currentUser);
}

export async function reloadCurrentUser(): Promise<User | null> {
  if (!auth.currentUser) return null;
  await auth.currentUser.reload();
  if (auth.currentUser.emailVerified) {
    // Force-refresh ID token so Firestore Security Rules immediately see email_verified: true
    await auth.currentUser.getIdToken(true);
    const intent = loadPendingRegistrationIntent();
    const provider: AuthProviderKind = auth.currentUser.providerData.some(
      (p) => p.providerId === 'google.com'
    )
      ? 'google'
      : 'email';
    await ensureUserProfile(auth.currentUser, provider, intent || undefined);
    clearPendingRegistrationIntent();
  }
  return auth.currentUser;
}

export async function signInWithGoogle(intent?: RegistrationIntent): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  await ensureFreshVerifiedToken(result.user);
  await ensureUserProfile(result.user, 'google', intent);
  clearPendingRegistrationIntent();
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  clearPendingRegistrationIntent();
  await signOut(auth);
}

function docToUserProfile(id: string, d: Record<string, unknown>): UserProfile {
  return {
    uid: String(d.uid || id),
    displayName: String(d.displayName || 'Pengguna UNIMEN'),
    email: String(d.email || ''),
    authProvider: d.authProvider === 'email' ? 'email' : 'google',
    role: VALID_ROLES.includes(d.role as UserRole) ? (d.role as UserRole) : 'pending',
    requestedRole: VALID_REQUESTED_ROLES.includes(d.requestedRole as RequestedRole)
      ? (d.requestedRole as RequestedRole)
      : 'auditor',
    status: VALID_ACCOUNT_STATUSES.includes(d.status as AccountStatus)
      ? (d.status as AccountStatus)
      : 'pending',
    assignedUnitIds: Array.isArray(d.assignedUnitIds)
      ? d.assignedUnitIds.map((x) => String(x)).slice(0, 14)
      : [],
    requestedUnitId: String(d.requestedUnitId || ''),
    activatedBy: String(d.activatedBy || ''),
    photoUrl: typeof d.photoUrl === 'string' ? d.photoUrl : '',
    nuptk: typeof d.nuptk === 'string' ? d.nuptk : '',
    jabatan: typeof d.jabatan === 'string' ? d.jabatan : '',
  };
}

export async function reconnectFirestore(): Promise<void> {
  await enableNetwork(db).catch(() => {});
}

const inFlightEnsureProfile = new Map<string, Promise<UserProfile>>();

export async function ensureUserProfile(
  user: User,
  providerHint?: AuthProviderKind,
  intent?: RegistrationIntent
): Promise<UserProfile> {
  const uid = sanitizeId(user.uid, 128);
  const existingTask = inFlightEnsureProfile.get(uid);
  if (existingTask) {
    return existingTask;
  }

  const task = (async (): Promise<UserProfile> => {
    const path = `users/${uid}`;
    const ref = doc(db, 'users', uid);

    const authProvider: AuthProviderKind =
      providerHint ||
      (user.providerData.some((p) => p.providerId === 'google.com') ? 'google' : 'email');

    try {
      await ensureFreshVerifiedToken(user);
      const snap = await withNetworkRetry(() => getDoc(ref));
      const fallbackName = user.email?.split('@')[0] || 'Pengguna UNIMEN';
      const email = clampText(user.email || 'user@unimen.ac.id', 180);
      const isBootstrappedKetua =
        user.emailVerified && email.toLowerCase() === BOOTSTRAPPED_KETUA_EMAIL;

      if (!snap.exists()) {
        const displayName = clampText(
          intent?.displayName || user.displayName || fallbackName,
          120
        );
        const requestedRole: RequestedRole = isBootstrappedKetua
          ? 'ketua_lpm'
          : VALID_REQUESTED_ROLES.includes(intent?.requestedRole as RequestedRole)
          ? (intent?.requestedRole as RequestedRole)
          : 'auditor';
        const requestedUnitId = clampText(intent?.requestedUnitId, 40);

        const initialPhotoUrl =
          user.photoURL && user.photoURL.startsWith('https://')
            ? clampText(user.photoURL, 65000)
            : '';
        const payload = {
          uid,
          displayName,
          email,
          authProvider,
          role: (isBootstrappedKetua ? 'ketua_lpm' : 'pending') as UserRole,
          requestedRole,
          status: (isBootstrappedKetua ? 'active' : 'pending') as AccountStatus,
          assignedUnitIds: [] as string[],
          requestedUnitId,
          activatedBy: isBootstrappedKetua ? 'Sistem LPM (Ketua Utama)' : '',
          photoUrl: initialPhotoUrl,
          nuptk: '',
          jabatan: isBootstrappedKetua ? 'Kepala LPM UNIMEN' : '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(ref, payload);
        return {
          uid,
          displayName,
          email,
          authProvider,
          role: payload.role,
          requestedRole: payload.requestedRole,
          status: payload.status,
          assignedUnitIds: [],
          requestedUnitId,
          activatedBy: payload.activatedBy,
          photoUrl: payload.photoUrl,
          nuptk: payload.nuptk,
          jabatan: payload.jabatan,
        };
      }

      const prev = snap.data();
      const existingProfile = docToUserProfile(uid, prev);
      const displayName = clampText(
        intent?.displayName || existingProfile.displayName || user.displayName || fallbackName,
        120
      );
      const nextRequestedRole: RequestedRole = isBootstrappedKetua
        ? 'ketua_lpm'
        : intent?.requestedRole || existingProfile.requestedRole;
      const nextRequestedUnitId =
        intent?.requestedUnitId !== undefined
          ? clampText(intent.requestedUnitId, 40)
          : existingProfile.requestedUnitId;

      const hasAllRequiredFields =
        'uid' in prev &&
        'status' in prev &&
        'authProvider' in prev &&
        'role' in prev &&
        'requestedRole' in prev &&
        'assignedUnitIds' in prev &&
        'requestedUnitId' in prev &&
        'activatedBy' in prev &&
        'createdAt' in prev;

      // If bootstrapped Ketua LPM is still pending/legacy, promote & backfill all fields
      if (
        isBootstrappedKetua &&
        (existingProfile.role !== 'ketua_lpm' ||
          existingProfile.status !== 'active' ||
          !hasAllRequiredFields)
      ) {
        if (!hasAllRequiredFields) {
          await setDoc(ref, {
            uid,
            displayName,
            email,
            authProvider,
            role: 'ketua_lpm',
            requestedRole: 'ketua_lpm',
            status: 'active',
            assignedUnitIds: existingProfile.assignedUnitIds,
            requestedUnitId: existingProfile.requestedUnitId,
            activatedBy: 'Sistem LPM (Ketua Utama)',
            createdAt: prev.createdAt || serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(ref, {
            displayName,
            email,
            authProvider,
            role: 'ketua_lpm',
            requestedRole: 'ketua_lpm',
            status: 'active',
            assignedUnitIds: existingProfile.assignedUnitIds,
            requestedUnitId: existingProfile.requestedUnitId,
            activatedBy: 'Sistem LPM (Ketua Utama)',
            updatedAt: serverTimestamp(),
          });
        }
        return {
          ...existingProfile,
          displayName,
          email,
          authProvider,
          role: 'ketua_lpm',
          requestedRole: 'ketua_lpm',
          status: 'active',
          activatedBy: 'Sistem LPM (Ketua Utama)',
        };
      }

      if (!hasAllRequiredFields) {
        await setDoc(ref, {
          uid,
          displayName,
          email,
          authProvider,
          role: 'pending',
          requestedRole: nextRequestedRole,
          status: 'pending',
          assignedUnitIds: [],
          requestedUnitId: nextRequestedUnitId,
          activatedBy: '',
          createdAt: prev.createdAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return {
          ...existingProfile,
          displayName,
          email,
          authProvider,
          role: 'pending',
          requestedRole: nextRequestedRole,
          status: 'pending',
          assignedUnitIds: [],
          requestedUnitId: nextRequestedUnitId,
          activatedBy: '',
        };
      }

      const needsProfilePatch =
        displayName !== existingProfile.displayName ||
        email !== existingProfile.email ||
        authProvider !== existingProfile.authProvider ||
        nextRequestedRole !== existingProfile.requestedRole ||
        nextRequestedUnitId !== existingProfile.requestedUnitId;

      if (needsProfilePatch) {
        await updateDoc(ref, {
          displayName,
          email,
          authProvider,
          requestedRole: nextRequestedRole,
          requestedUnitId: nextRequestedUnitId,
          updatedAt: serverTimestamp(),
        });
      }

      return {
        ...existingProfile,
        displayName,
        email,
        authProvider,
        requestedRole: nextRequestedRole,
        requestedUnitId: nextRequestedUnitId,
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  })();

  inFlightEnsureProfile.set(uid, task);
  try {
    return await task;
  } finally {
    inFlightEnsureProfile.delete(uid);
  }
}

export async function fetchMyUserProfile(uid: string): Promise<UserProfile | null> {
  const safeUid = sanitizeId(uid, 128);
  const path = `users/${safeUid}`;
  try {
    if (auth.currentUser && auth.currentUser.uid === safeUid) {
      await ensureFreshVerifiedToken(auth.currentUser);
    }
    const snap = await withNetworkRetry(() => getDoc(doc(db, 'users', safeUid)));
    if (!snap.exists()) return null;
    const data = snap.data();
    if (!('status' in data) || !('authProvider' in data) || !('createdAt' in data)) {
      return null;
    }
    return docToUserProfile(safeUid, data);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function listAllUserProfiles(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await withNetworkRetry(() => getDocs(q));
    return snap.docs.map((d) => docToUserProfile(d.id, d.data()));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateUserAssignment(
  targetUid: string,
  patch: {
    role: UserRole;
    status: AccountStatus;
    assignedUnitIds: string[];
    activatedBy: string;
  }
): Promise<void> {
  const safeUid = sanitizeId(targetUid, 128);
  const path = `users/${safeUid}`;
  try {
    await updateDoc(doc(db, 'users', safeUid), {
      role: patch.role,
      status: patch.status,
      assignedUnitIds: patch.assignedUnitIds.map((u) => sanitizeId(u, 40)).slice(0, 14),
      activatedBy: clampText(patch.activatedBy, 180),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

function sanitizePhotoUrl(raw: string | undefined): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return '';
  if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed.slice(0, 65000);
  }
  if (trimmed.startsWith('https://')) {
    return trimmed.slice(0, 65000);
  }
  return '';
}

export async function syncOfficialSignatory(
  uid: string,
  profile: UserProfile
): Promise<OfficialSignatory | null> {
  if (profile.status !== 'active') return null;
  if (profile.role !== 'ketua_lpm' && profile.role !== 'rektor') return null;

  const safeUid = sanitizeId(uid, 128);
  const roleId: 'ketua_lpm' | 'rektor' = profile.role;
  const path = `signatories/${roleId}`;
  const defaultJabatan =
    roleId === 'ketua_lpm'
      ? 'Kepala Lembaga Penjaminan Mutu (LPM) UNIMEN'
      : 'Rektor Universitas Muhammadiyah Enrekang';
  const payload = {
    roleId,
    ownerId: safeUid,
    displayName: clampText(profile.displayName || 'Pimpinan UNIMEN', 120) || 'Pimpinan UNIMEN',
    nuptk: clampText(profile.nuptk, 40),
    jabatan: clampText(profile.jabatan || defaultJabatan, 120) || defaultJabatan,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'signatories', roleId), payload);
    return {
      roleId,
      displayName: payload.displayName,
      nuptk: payload.nuptk,
      jabatan: payload.jabatan,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadOfficialSignatories(): Promise<OfficialSignatoriesMap> {
  const roles: Array<'ketua_lpm' | 'rektor'> = ['ketua_lpm', 'rektor'];
  const result: OfficialSignatoriesMap = {};

  await Promise.all(
    roles.map(async (roleId) => {
      const path = `signatories/${roleId}`;
      try {
        const snap = await withNetworkRetry(() => getDoc(doc(db, 'signatories', roleId)));
        if (snap.exists()) {
          const d = snap.data();
          result[roleId] = {
            roleId,
            displayName: String(d.displayName || ''),
            nuptk: String(d.nuptk || ''),
            jabatan: String(d.jabatan || ''),
          };
        }
      } catch (err) {
        const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
        if (!msg.includes('permission')) {
          handleFirestoreError(err, OperationType.GET, path);
        }
      }
    })
  );

  return result;
}

export async function updateMyUserProfile(
  firebaseUser: User,
  currentProfile: UserProfile,
  patch: {
    displayName: string;
    nuptk: string;
    jabatan: string;
    photoUrl: string;
  }
): Promise<UserProfile> {
  const safeUid = sanitizeId(firebaseUser.uid, 128);
  const path = `users/${safeUid}`;
  const cleanName = clampText(patch.displayName, 120);
  if (!cleanName) {
    throw new Error('Nama lengkap wajib diisi.');
  }
  const cleanNuptk = clampText(patch.nuptk, 40);
  const cleanJabatan = clampText(patch.jabatan, 120);
  const cleanPhotoUrl = sanitizePhotoUrl(patch.photoUrl);

  try {
    await updateDoc(doc(db, 'users', safeUid), {
      displayName: cleanName,
      nuptk: cleanNuptk,
      jabatan: cleanJabatan,
      photoUrl: cleanPhotoUrl,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }

  await updateProfile(firebaseUser, { displayName: cleanName }).catch(() => {});

  const nextProfile: UserProfile = {
    ...currentProfile,
    displayName: cleanName,
    nuptk: cleanNuptk,
    jabatan: cleanJabatan,
    photoUrl: cleanPhotoUrl,
  };

  if (nextProfile.role === 'ketua_lpm' || nextProfile.role === 'rektor') {
    await syncOfficialSignatory(safeUid, nextProfile).catch(() => {});
  }

  // Propagate synced Name & NUPTK to existing active auditSessions within user's scope
  if (
    nextProfile.status === 'active' &&
    (nextProfile.role === 'auditor' || nextProfile.role === 'auditee')
  ) {
    const unitIds = nextProfile.assignedUnitIds;
    if (unitIds.length > 0) {
      await Promise.all(
        unitIds.map(async (unitId) => {
          const sessionId = buildUnitSessionId(unitId);
          const sref = doc(db, 'auditSessions', sessionId);
          try {
            const ssnap = await getDoc(sref);
            if (!ssnap.exists()) return;
            const sdata = ssnap.data();
            if (sdata.status === 'completed') return;
            if (nextProfile.role === 'auditor') {
              await updateDoc(sref, {
                auditorName: cleanName,
                auditorNuptk: cleanNuptk,
                updatedAt: serverTimestamp(),
              });
            } else if (nextProfile.role === 'auditee') {
              await updateDoc(sref, {
                auditeeName: cleanName,
                auditeeNuptk: cleanNuptk,
                updatedAt: serverTimestamp(),
              });
            }
          } catch {
            // Best-effort sync to session metadata
          }
        })
      );
    }
  }

  return nextProfile;
}

export async function changeMyPassword(
  firebaseUser: User,
  oldPassword: string,
  newPassword: string
): Promise<void> {
  const hasPasswordProvider = firebaseUser.providerData.some(
    (p) => p.providerId === 'password'
  );
  if (!hasPasswordProvider || !firebaseUser.email) {
    throw new Error(
      'Akun Anda terhubung melalui Google (Gmail) tanpa kata sandi lokal. Silakan kelola kata sandi melalui akun Google Anda.'
    );
  }
  if (!oldPassword) {
    throw new Error('Password lama wajib diisi.');
  }
  if (newPassword.length < 6) {
    throw new Error('Password baru minimal terdiri dari 6 karakter.');
  }
  const credential = EmailAuthProvider.credential(firebaseUser.email, oldPassword);
  await reauthenticateWithCredential(firebaseUser, credential);
  await updatePassword(firebaseUser, newPassword);
}

export function buildUnitSessionId(unitId: string): string {
  return sanitizeId(`${unitId}_AMI_2025_2026`, 128);
}

export async function loadRoleAuditSessions(profile: UserProfile): Promise<{
  sessions: Record<string, AuditSessionMeta>;
  entriesByUnit: Record<string, Record<string, AuditEntryRecord>>;
}> {
  const sessionsPath = 'auditSessions';
  try {
    const docsList: Array<{ id: string; data: () => Record<string, unknown> }> = [];

    if (
      profile.role === 'ketua_lpm' ||
      profile.role === 'admin_lpm' ||
      profile.role === 'rektor' ||
      (profile.role === 'auditor' && profile.assignedUnitIds.length === 0)
    ) {
      const q = query(collection(db, sessionsPath), limit(50));
      const snap = await withNetworkRetry(() => getDocs(q));
      snap.docs.forEach((d) => docsList.push(d));
    } else {
      const scopedUnitIds = isWarekRole(profile.role)
        ? WAREK_UNIT_SCOPES[profile.role]
        : profile.assignedUnitIds;
      if (scopedUnitIds.length > 0) {
        // Chunk by 10 to stay well within Firestore `in` query limits
        for (let i = 0; i < scopedUnitIds.length; i += 10) {
          const chunk = scopedUnitIds.slice(i, i + 10);
          const q = query(
            collection(db, sessionsPath),
            where('unitId', 'in', chunk),
            limit(50)
          );
          const snap = await withNetworkRetry(() => getDocs(q));
          snap.docs.forEach((d) => docsList.push(d));
        }
      }
    }

    const sessions: Record<string, AuditSessionMeta> = {};
    const entriesByUnit: Record<string, Record<string, AuditEntryRecord>> = {};

    await Promise.all(
      docsList.map(async (sdoc) => {
        const d = sdoc.data();
        const unitId = String(d.unitId || '');
        if (!unitId) return;
        sessions[unitId] = {
          sessionId: sdoc.id,
          unitId,
          periode: String(d.periode || 'AMI 2025/2026'),
          auditorName: String(d.auditorName || ''),
          auditorNuptk: String(d.auditorNuptk || ''),
          auditeeName: String(d.auditeeName || ''),
          auditeeNuptk: String(d.auditeeNuptk || ''),
          auditDate: String(d.auditDate || ''),
          status: VALID_STATUSES.includes(d.status as SessionStatus)
            ? (d.status as SessionStatus)
            : 'draft',
        };

        const entriesPath = `auditSessions/${sdoc.id}/entries`;
        try {
          const eq = query(collection(db, entriesPath), limit(100));
          const esnap = await withNetworkRetry(() => getDocs(eq));
          const map: Record<string, AuditEntryRecord> = {};
          esnap.docs.forEach((edoc) => {
            const ed = edoc.data();
            const keyId = String(ed.itemId || edoc.id);
            map[keyId] = {
              itemId: keyId,
              score: VALID_SCORES.includes(ed.score as AuditScore)
                ? (ed.score as AuditScore)
                : '',
              findingStatus: VALID_FINDINGS.includes(ed.findingStatus as FindingStatus)
                ? (ed.findingStatus as FindingStatus)
                : '',
              actualEvidence: String(ed.actualEvidence || ''),
              findingNotes: String(ed.findingNotes || ''),
              rootCause: String(ed.rootCause || ''),
              rtl: String(ed.rtl || ''),
              pic: String(ed.pic || ''),
              deadline: String(ed.deadline || ''),
              verification: String(ed.verification || ''),
            };
          });
          entriesByUnit[unitId] = map;
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, entriesPath);
        }
      })
    );

    return { sessions, entriesByUnit };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, sessionsPath);
  }
}

export function subscribeUnitAuditSession(
  unitId: string,
  callbacks: {
    onSession: (meta: AuditSessionMeta | null) => void;
    onEntries: (entries: Record<string, AuditEntryRecord>) => void;
    onError?: (err: Error) => void;
  }
): () => void {
  const safeUnitId = sanitizeId(unitId, 40);
  const sessionId = buildUnitSessionId(safeUnitId);
  const sessionPath = `auditSessions/${sessionId}`;
  const entriesPath = `${sessionPath}/entries`;

  let unsubEntries: (() => void) | null = null;
  let disposed = false;

  const stopEntries = () => {
    if (unsubEntries) {
      unsubEntries();
      unsubEntries = null;
    }
  };

  const attachEntriesListener = () => {
    if (unsubEntries || disposed) return;
    const eq = query(collection(db, entriesPath), limit(100));
    unsubEntries = onSnapshot(
      eq,
      (esnap) => {
        if (disposed) return;
        const map: Record<string, AuditEntryRecord> = {};
        esnap.docs.forEach((edoc) => {
          const ed = edoc.data();
          const keyId = String(ed.itemId || edoc.id);
          map[keyId] = {
            itemId: keyId,
            score: VALID_SCORES.includes(ed.score as AuditScore)
              ? (ed.score as AuditScore)
              : '',
            findingStatus: VALID_FINDINGS.includes(ed.findingStatus as FindingStatus)
              ? (ed.findingStatus as FindingStatus)
              : '',
            actualEvidence: String(ed.actualEvidence || ''),
            findingNotes: String(ed.findingNotes || ''),
            rootCause: String(ed.rootCause || ''),
            rtl: String(ed.rtl || ''),
            pic: String(ed.pic || ''),
            deadline: String(ed.deadline || ''),
            verification: String(ed.verification || ''),
          };
        });
        callbacks.onEntries(map);
      },
      (err) => {
        if (disposed) return;
        callbacks.onError?.(err);
      }
    );
  };

  const unsubSession = onSnapshot(
    doc(db, 'auditSessions', sessionId),
    (sdoc) => {
      if (disposed) return;
      if (!sdoc.exists()) {
        stopEntries();
        callbacks.onSession(null);
        callbacks.onEntries({});
        return;
      }
      const d = sdoc.data();
      const docUnitId = String(d.unitId || safeUnitId);
      callbacks.onSession({
        sessionId: sdoc.id,
        unitId: docUnitId,
        periode: String(d.periode || 'AMI 2025/2026'),
        auditorName: String(d.auditorName || ''),
        auditorNuptk: String(d.auditorNuptk || ''),
        auditeeName: String(d.auditeeName || ''),
        auditeeNuptk: String(d.auditeeNuptk || ''),
        auditDate: String(d.auditDate || ''),
        status: VALID_STATUSES.includes(d.status as SessionStatus)
          ? (d.status as SessionStatus)
          : 'draft',
      });
      attachEntriesListener();
    },
    (err) => {
      if (disposed) return;
      callbacks.onError?.(err);
    }
  );

  return () => {
    disposed = true;
    stopEntries();
    unsubSession();
  };
}

export async function saveCloudSessionMeta(
  uid: string,
  meta: AuditSessionMeta,
  answeredCount: number,
  avgScore: number,
  role: UserRole
): Promise<string> {
  const safeUid = sanitizeId(uid, 128);
  const safeUnitId = sanitizeId(meta.unitId, 40);
  const sessionId = sanitizeId(meta.sessionId || buildUnitSessionId(safeUnitId), 128);
  const path = `auditSessions/${sessionId}`;
  const ref = doc(db, 'auditSessions', sessionId);

  try {
    const snap = await withNetworkRetry(() => getDoc(ref));
    const boundedCount = Math.max(0, Math.min(200, Math.round(answeredCount)));
    const boundedAvg = Number.isFinite(avgScore)
      ? Math.max(0, Math.min(4, Number(avgScore.toFixed(2))))
      : 0;

    if (!snap.exists()) {
      if (role === 'auditee') {
        await setDoc(ref, {
          ownerId: safeUid,
          unitId: safeUnitId,
          periode: clampText(meta.periode || 'AMI 2025/2026', 60) || 'AMI 2025/2026',
          auditorName: '',
          auditorNuptk: '',
          auditeeName: clampText(meta.auditeeName, 120),
          auditeeNuptk: clampText(meta.auditeeNuptk, 40),
          auditDate: clampText(meta.auditDate, 20),
          status: 'draft',
          answeredCount: 0,
          avgScore: 0,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          ownerId: safeUid,
          unitId: safeUnitId,
          periode: clampText(meta.periode || 'AMI 2025/2026', 60) || 'AMI 2025/2026',
          auditorName: clampText(meta.auditorName, 120),
          auditorNuptk: clampText(meta.auditorNuptk, 40),
          auditeeName: clampText(meta.auditeeName, 120),
          auditeeNuptk: clampText(meta.auditeeNuptk, 40),
          auditDate: clampText(meta.auditDate, 20),
          status: VALID_STATUSES.includes(meta.status) ? meta.status : 'draft',
          answeredCount: boundedCount,
          avgScore: boundedAvg,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      const existingData = snap.data();
      if (existingData.status === 'completed' && role !== 'ketua_lpm') {
        throw new Error(
          'Sesi audit unit ini telah difinalisasi. Hanya Ketua LPM yang dapat mengubah sesi selesai.'
        );
      }
      if (role === 'auditee') {
        const nextAuditeeName = clampText(meta.auditeeName, 120);
        const nextAuditeeNuptk = clampText(meta.auditeeNuptk, 40);
        const curAuditeeName = String(existingData.auditeeName || '');
        const curAuditeeNuptk = String(existingData.auditeeNuptk || '');
        if (nextAuditeeName !== curAuditeeName || nextAuditeeNuptk !== curAuditeeNuptk) {
          await updateDoc(ref, {
            auditeeName: nextAuditeeName,
            auditeeNuptk: nextAuditeeNuptk,
            updatedAt: serverTimestamp(),
          });
        }
      } else {
        await updateDoc(ref, {
          periode: clampText(meta.periode || 'AMI 2025/2026', 60) || 'AMI 2025/2026',
          auditorName: clampText(meta.auditorName, 120),
          auditorNuptk: clampText(meta.auditorNuptk, 40),
          auditeeName: clampText(meta.auditeeName, 120),
          auditeeNuptk: clampText(meta.auditeeNuptk, 40),
          auditDate: clampText(meta.auditDate, 20),
          status: VALID_STATUSES.includes(meta.status) ? meta.status : 'draft',
          answeredCount: boundedCount,
          avgScore: boundedAvg,
          updatedAt: serverTimestamp(),
        });
      }
    }
    return sessionId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCloudAuditEntry(
  uid: string,
  sessionId: string,
  entry: AuditEntryRecord,
  role: UserRole
): Promise<void> {
  const safeUid = sanitizeId(uid, 128);
  const safeSessionId = sanitizeId(sessionId, 128);
  const safeItemId = sanitizeId(entry.itemId, 60);
  const path = `auditSessions/${safeSessionId}/entries/${safeItemId}`;
  const ref = doc(db, 'auditSessions', safeSessionId, 'entries', safeItemId);

  try {
    const snap = await withNetworkRetry(() => getDoc(ref));
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: safeUid,
        sessionId: safeSessionId,
        itemId: safeItemId,
        score: role === 'auditee' ? '' : VALID_SCORES.includes(entry.score) ? entry.score : '',
        findingStatus:
          role === 'auditee'
            ? ''
            : VALID_FINDINGS.includes(entry.findingStatus)
            ? entry.findingStatus
            : '',
        actualEvidence: role === 'auditee' ? clampText(entry.actualEvidence, 3000) : '',
        findingNotes: role === 'auditee' ? '' : clampText(entry.findingNotes, 3000),
        rootCause: clampText(entry.rootCause, 2000),
        rtl: clampText(entry.rtl, 2000),
        pic: clampText(entry.pic, 150),
        deadline: clampText(entry.deadline, 40),
        verification: role === 'auditee' ? '' : clampText(entry.verification, 500),
        updatedAt: serverTimestamp(),
      });
    } else if (role === 'auditee') {
      await updateDoc(ref, {
        actualEvidence: clampText(entry.actualEvidence, 3000),
        rootCause: clampText(entry.rootCause, 2000),
        rtl: clampText(entry.rtl, 2000),
        pic: clampText(entry.pic, 150),
        deadline: clampText(entry.deadline, 40),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        score: VALID_SCORES.includes(entry.score) ? entry.score : '',
        findingStatus: VALID_FINDINGS.includes(entry.findingStatus) ? entry.findingStatus : '',
        findingNotes: clampText(entry.findingNotes, 3000),
        rootCause: clampText(entry.rootCause, 2000),
        rtl: clampText(entry.rtl, 2000),
        pic: clampText(entry.pic, 150),
        deadline: clampText(entry.deadline, 40),
        verification: clampText(entry.verification, 500),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function createCloudActivityLog(params: {
  uid: string;
  sessionId: string;
  itemId: string;
  actorName: string;
  actorRole: UserRole;
  actionType: 'created' | 'updated';
  changedFields: AuditEntryFieldKey[];
  summary: string;
}): Promise<AuditActivityLog | null> {
  if (params.actorRole === 'pending') return null;

  const safeUid = sanitizeId(params.uid, 128);
  const safeSessionId = sanitizeId(params.sessionId, 128);
  const safeItemId = sanitizeId(params.itemId, 60);
  const logId = sanitizeId(
    `log_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    64
  );
  const path = `auditSessions/${safeSessionId}/activityLogs/${logId}`;

  const allowedSet =
    params.actorRole === 'auditee' ? AUDITEE_ENTRY_FIELDS : VALID_ENTRY_FIELDS;
  const cleanFields = params.changedFields
    .filter((f): f is AuditEntryFieldKey => allowedSet.includes(f))
    .slice(0, 10);
  if (cleanFields.length === 0) return null;

  const cleanActorName = clampText(params.actorName || 'Pengguna UNIMEN', 120) || 'Pengguna UNIMEN';
  const cleanSummary = clampText(params.summary || 'Perubahan butir audit', 1200) || 'Perubahan butir audit';

  try {
    await setDoc(doc(db, 'auditSessions', safeSessionId, 'activityLogs', logId), {
      ownerId: safeUid,
      sessionId: safeSessionId,
      itemId: safeItemId,
      actorName: cleanActorName,
      actorRole: params.actorRole,
      actionType: params.actionType,
      changedFields: cleanFields,
      summary: cleanSummary,
      createdAt: serverTimestamp(),
    });

    return {
      id: logId,
      sessionId: safeSessionId,
      itemId: safeItemId,
      actorUid: safeUid,
      actorName: cleanActorName,
      actorRole: params.actorRole,
      actionType: params.actionType,
      changedFields: cleanFields,
      summary: cleanSummary,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function loadItemActivityLogs(
  sessionId: string,
  itemId: string
): Promise<AuditActivityLog[]> {
  const safeSessionId = sanitizeId(sessionId, 128);
  const safeItemId = sanitizeId(itemId, 60);
  const path = `auditSessions/${safeSessionId}/activityLogs`;
  try {
    const q = query(
      collection(db, 'auditSessions', safeSessionId, 'activityLogs'),
      where('itemId', '==', safeItemId),
      limit(50)
    );
    const snap = await withNetworkRetry(() => getDocs(q));
    const logs: AuditActivityLog[] = snap.docs.map((d) => {
      const data = d.data();
      const ts = data.createdAt as { toMillis?: () => number; seconds?: number } | undefined;
      const createdAtMs =
        typeof ts?.toMillis === 'function'
          ? ts.toMillis()
          : typeof ts?.seconds === 'number'
          ? ts.seconds * 1000
          : Date.now();
      const rawRole = String(data.actorRole || 'auditor');
      const actorRole: Exclude<UserRole, 'pending'> =
        rawRole === 'auditee' ||
        rawRole === 'admin_lpm' ||
        rawRole === 'ketua_lpm' ||
        rawRole === 'auditor'
          ? rawRole
          : 'auditor';

      return {
        id: d.id,
        sessionId: String(data.sessionId || safeSessionId),
        itemId: String(data.itemId || safeItemId),
        actorUid: String(data.ownerId || ''),
        actorName: String(data.actorName || 'Pengguna UNIMEN'),
        actorRole,
        actionType: data.actionType === 'created' ? 'created' : 'updated',
        changedFields: Array.isArray(data.changedFields)
          ? (data.changedFields.filter((f) =>
              VALID_ENTRY_FIELDS.includes(f as AuditEntryFieldKey)
            ) as AuditEntryFieldKey[])
          : [],
        summary: String(data.summary || ''),
        createdAtMs,
      };
    });

    return logs.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function buildUnitRtmId(unitId: string): string {
  return sanitizeId(`${unitId}_RTM_2025_2026`, 128);
}

export async function loadRoleRtmReviews(
  profile: UserProfile
): Promise<Record<string, RtmReviewRecord>> {
  const path = 'rtmReviews';
  try {
    const docsList: Array<{ id: string; data: () => Record<string, unknown> }> = [];

    if (
      profile.role === 'ketua_lpm' ||
      profile.role === 'admin_lpm' ||
      profile.role === 'rektor' ||
      (profile.role === 'auditor' && profile.assignedUnitIds.length === 0)
    ) {
      const q = query(collection(db, path), limit(50));
      const snap = await withNetworkRetry(() => getDocs(q));
      snap.docs.forEach((d) => docsList.push(d));
    } else {
      const scopedUnitIds = isWarekRole(profile.role)
        ? WAREK_UNIT_SCOPES[profile.role]
        : profile.assignedUnitIds;
      if (scopedUnitIds.length > 0) {
        for (let i = 0; i < scopedUnitIds.length; i += 10) {
          const chunk = scopedUnitIds.slice(i, i + 10);
          const q = query(collection(db, path), where('unitId', 'in', chunk), limit(50));
          const snap = await withNetworkRetry(() => getDocs(q));
          snap.docs.forEach((d) => docsList.push(d));
        }
      }
    }

    const reviewsByUnit: Record<string, RtmReviewRecord> = {};
    docsList.forEach((rdoc) => {
      const d = rdoc.data();
      const unitId = String(d.unitId || '');
      if (!unitId) return;
      const ts = d.updatedAt as { toMillis?: () => number; seconds?: number } | undefined;
      const updatedAtMs =
        typeof ts?.toMillis === 'function'
          ? ts.toMillis()
          : typeof ts?.seconds === 'number'
          ? ts.seconds * 1000
          : undefined;
      const rawUpdatedRole = String(d.updatedByRole || 'ketua_lpm');
      const updatedByRole: 'ketua_lpm' | WarekRole =
        rawUpdatedRole === 'warek_1' ||
        rawUpdatedRole === 'warek_2' ||
        rawUpdatedRole === 'warek_3' ||
        rawUpdatedRole === 'ketua_lpm'
          ? rawUpdatedRole
          : 'ketua_lpm';

      reviewsByUnit[unitId] = {
        reviewId: rdoc.id,
        unitId,
        periode: String(d.periode || 'AMI 2025/2026'),
        tanggalRtm: String(d.tanggalRtm || ''),
        pimpinanRtm: String(d.pimpinanRtm || ''),
        pesertaRtm: String(d.pesertaRtm || ''),
        statusRtm: VALID_RTM_STATUSES.includes(d.statusRtm as RtmStatus)
          ? (d.statusRtm as RtmStatus)
          : 'belum_dilaksanakan',
        ringkasanKetercapaian: String(d.ringkasanKetercapaian || ''),
        keputusanRtm: String(d.keputusanRtm || ''),
        tindakLanjutPimpinan: String(d.tindakLanjutPimpinan || ''),
        updatedByName: String(d.updatedByName || ''),
        updatedByRole,
        updatedAtMs,
      };
    });

    return reviewsByUnit;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCloudRtmReview(
  uid: string,
  profile: UserProfile,
  review: Omit<RtmReviewRecord, 'updatedByName' | 'updatedByRole' | 'updatedAtMs'>
): Promise<RtmReviewRecord> {
  if (profile.role !== 'ketua_lpm' && !isWarekRole(profile.role)) {
    throw new Error('Hanya Wakil Rektor terkait atau Ketua LPM yang dapat menetapkan hasil RTM.');
  }

  const safeUid = sanitizeId(uid, 128);
  const safeUnitId = sanitizeId(review.unitId, 40);
  const reviewId = sanitizeId(review.reviewId || buildUnitRtmId(safeUnitId), 128);
  const path = `rtmReviews/${reviewId}`;
  const ref = doc(db, 'rtmReviews', reviewId);

  const actorName = clampText(profile.displayName || 'Pimpinan UNIMEN', 120) || 'Pimpinan UNIMEN';
  const actorRole: 'ketua_lpm' | WarekRole = profile.role;
  const payloadFields = {
    periode: clampText(review.periode || 'AMI 2025/2026', 60) || 'AMI 2025/2026',
    tanggalRtm: clampText(review.tanggalRtm, 20),
    pimpinanRtm: clampText(review.pimpinanRtm, 120),
    pesertaRtm: clampText(review.pesertaRtm, 500),
    statusRtm: VALID_RTM_STATUSES.includes(review.statusRtm)
      ? review.statusRtm
      : 'belum_dilaksanakan',
    ringkasanKetercapaian: clampText(review.ringkasanKetercapaian, 3000),
    keputusanRtm: clampText(review.keputusanRtm, 3000),
    tindakLanjutPimpinan: clampText(review.tindakLanjutPimpinan, 2000),
    updatedByName: actorName,
    updatedByRole: actorRole,
  };

  try {
    const snap = await withNetworkRetry(() => getDoc(ref));
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: safeUid,
        unitId: safeUnitId,
        ...payloadFields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        ...payloadFields,
        updatedAt: serverTimestamp(),
      });
    }

    return {
      reviewId,
      unitId: safeUnitId,
      ...payloadFields,
      updatedAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}


