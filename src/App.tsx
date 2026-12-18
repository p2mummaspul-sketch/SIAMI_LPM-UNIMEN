import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Menu, LogOut, Cloud, Users, FileCheck2, RefreshCw } from 'lucide-react';
import type { User } from 'firebase/auth';
import { AMI_UNITS } from './data/amiUnits';
import {
  EMPTY_ENTRY,
  ROLE_LABELS,
  WAREK_UNIT_SCOPES,
  isLeadershipRole,
  isWarekRole,
  type AuditActivityLog,
  type AuditEntryRecord,
  type AuditSessionMeta,
  type OfficialSignatoriesMap,
  type RtmReviewRecord,
  type UserProfile,
} from './types/audit';
import {
  buildUnitSessionId,
  clearPendingRegistrationIntent,
  createCloudActivityLog,
  ensureUserProfile,
  fetchMyUserProfile,
  loadItemActivityLogs,
  loadOfficialSignatories,
  loadPendingRegistrationIntent,
  loadRoleAuditSessions,
  loadRoleRtmReviews,
  reconnectFirestore,
  saveCloudAuditEntry,
  saveCloudRtmReview,
  saveCloudSessionMeta,
  signOutAccount,
  subscribeAuth,
  subscribeUnitAuditSession,
  syncOfficialSignatory,
} from './lib/firebase';
import { buildEntryChangeDiff } from './utils/auditDiff';
import { computeUnitSummary } from './utils/auditMetrics';
import { exportUnitCsv } from './utils/exportAudit';
import { exportCampusSummaryPdf, exportUnitAuditPdf } from './utils/exportPdf';
import { Sidebar, type WorkspaceTab } from './components/Sidebar';
import { CampusOverview } from './components/CampusOverview';
import { AuditMatrixView } from './components/AuditMatrixView';
import { RtlTrackerView } from './components/RtlTrackerView';
import { RtmWorkspaceView } from './components/RtmWorkspaceView';
import { GuidesRegulationsView } from './components/GuidesRegulationsView';
import { PrintReportView } from './components/PrintReportView';
import { PlenoPrintReportView } from './components/PlenoPrintReportView';
import { LoginDashboard } from './components/LoginDashboard';
import { UserManagementPanel } from './components/UserManagementPanel';
import { UserProfileView } from './components/UserProfileView';
import { ErrorBoundary } from './components/ErrorBoundary';

function defaultSessionMeta(unitId: string): AuditSessionMeta {
  return {
    sessionId: buildUnitSessionId(unitId),
    unitId,
    periode: 'AMI 2025/2026',
    auditorName: '',
    auditorNuptk: '',
    auditeeName: '',
    auditeeNuptk: '',
    auditDate: new Date().toISOString().slice(0, 10),
    status: 'draft',
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('overview');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(AMI_UNITS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);
  const [plenoPrintOpen, setPlenoPrintOpen] = useState(false);

  const [sessionsByUnit, setSessionsByUnit] = useState<Record<string, AuditSessionMeta>>({});
  const [entriesByUnit, setEntriesByUnit] = useState<
    Record<string, Record<string, AuditEntryRecord>>
  >({});
  const [rtmReviewsByUnit, setRtmReviewsByUnit] = useState<Record<string, RtmReviewRecord>>({});
  const [activityLogsByKey, setActivityLogsByKey] = useState<Record<string, AuditActivityLog[]>>(
    {}
  );
  const [loadingLogsByKey, setLoadingLogsByKey] = useState<Record<string, boolean>>({});
  const [loadedLogsByKey, setLoadedLogsByKey] = useState<Record<string, boolean>>({});
  const syncedEntriesRef = useRef<Record<string, Record<string, AuditEntryRecord>>>({});

  // Auth & Profile State
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [signatories, setSignatories] = useState<OfficialSignatoriesMap>({});
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [refreshingData, setRefreshingData] = useState(false);
  const [lastRefreshLabel, setLastRefreshLabel] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'saved' | 'error'>('idle');
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const loadProfileAndSessions = useCallback(
    async (firebaseUser: User, options?: { preserveNavigation?: boolean }) => {
      if (!firebaseUser.emailVerified) {
        setUserProfile(null);
        return;
      }
      if (!options?.preserveNavigation) {
        setLoadingProfile(true);
      }
      setSyncMessage(null);
      try {
        let profile = await fetchMyUserProfile(firebaseUser.uid);
        const isBootstrappedKetua =
          firebaseUser.emailVerified &&
          firebaseUser.email?.toLowerCase() === 'p2mummaspul@gmail.com';
        if (
          !profile ||
          (isBootstrappedKetua &&
            (profile.role !== 'ketua_lpm' || profile.status !== 'active'))
        ) {
          const intent = loadPendingRegistrationIntent();
          profile = await ensureUserProfile(firebaseUser, undefined, intent || undefined);
          clearPendingRegistrationIntent();
        }
        setUserProfile(profile);

        if (profile.status === 'active' && profile.role !== 'pending') {
          setSyncState('syncing');
          const [cloud, rtmReviews, loadedSignatories] = await Promise.all([
            loadRoleAuditSessions(profile),
            loadRoleRtmReviews(profile),
            loadOfficialSignatories(),
          ]);

          const nextSignatories: OfficialSignatoriesMap = { ...loadedSignatories };
          if (profile.role === 'ketua_lpm' || profile.role === 'rektor') {
            const existingSig = loadedSignatories[profile.role];
            const needsSigSync =
              !existingSig ||
              existingSig.displayName !== profile.displayName ||
              existingSig.nuptk !== (profile.nuptk || '') ||
              (profile.jabatan && existingSig.jabatan !== profile.jabatan);
            if (needsSigSync) {
              const synced = await syncOfficialSignatory(firebaseUser.uid, profile).catch(
                () => null
              );
              if (synced) {
                nextSignatories[profile.role] = synced;
              }
            }
          }

          setSignatories(nextSignatories);
          setSessionsByUnit(cloud.sessions);
          setEntriesByUnit(cloud.entriesByUnit);
          setRtmReviewsByUnit(rtmReviews);
          syncedEntriesRef.current = { ...cloud.entriesByUnit };
          setActivityLogsByKey({});
          setLoadedLogsByKey({});
          setLoadingLogsByKey({});
          setSyncState('saved');

          if (!options?.preserveNavigation) {
            if (profile.role === 'auditee' && profile.assignedUnitIds.length > 0) {
              setSelectedUnitId(profile.assignedUnitIds[0]);
              if (profile.assignedUnitIds.length === 1) {
                setActiveTab('matrix');
              }
            } else if (profile.role === 'auditor' && profile.assignedUnitIds.length > 0) {
              setSelectedUnitId(profile.assignedUnitIds[0]);
            } else if (isWarekRole(profile.role)) {
              setSelectedUnitId(WAREK_UNIT_SCOPES[profile.role][0]);
            }
          }
        }
      } catch (err) {
        setSyncState('error');
        setSyncMessage(err instanceof Error ? err.message : 'Gagal memuat profil dan data audit.');
      } finally {
        if (!options?.preserveNavigation) {
          setLoadingProfile(false);
        }
      }
    },
    []
  );

  const handleRefreshLatestData = useCallback(async () => {
    if (!user || refreshingData) return;
    setRefreshingData(true);
    setSyncMessage(null);
    try {
      await reconnectFirestore();
      await loadProfileAndSessions(user, { preserveNavigation: true });
      const nowTime = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setLastRefreshLabel(`Diperbarui ${nowTime}`);
    } catch (err) {
      setSyncState('error');
      setSyncMessage(
        err instanceof Error ? err.message : 'Gagal menyegarkan data terbaru dari server.'
      );
    } finally {
      setRefreshingData(false);
    }
  }, [user, refreshingData, loadProfileAndSessions]);

  useEffect(() => {
    const unsub = subscribeAuth(async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (!firebaseUser) {
        setUserProfile(null);
        setSignatories({});
        setSessionsByUnit({});
        setEntriesByUnit({});
        setRtmReviewsByUnit({});
        syncedEntriesRef.current = {};
        setActivityLogsByKey({});
        setLoadedLogsByKey({});
        setLoadingLogsByKey({});
        setLastRefreshLabel(null);
        setSyncState('idle');
        return;
      }
      await loadProfileAndSessions(firebaseUser);
    });
    return unsub;
  }, [loadProfileAndSessions]);

  const accessibleUnits = useMemo(() => {
    if (!userProfile || userProfile.status !== 'active') return [];
    if (
      userProfile.role === 'ketua_lpm' ||
      userProfile.role === 'admin_lpm' ||
      userProfile.role === 'rektor'
    ) {
      return AMI_UNITS;
    }
    if (isWarekRole(userProfile.role)) {
      const scope = WAREK_UNIT_SCOPES[userProfile.role];
      return AMI_UNITS.filter((u) => scope.includes(u.id));
    }
    if (userProfile.role === 'auditor') {
      return userProfile.assignedUnitIds.length > 0
        ? AMI_UNITS.filter((u) => userProfile.assignedUnitIds.includes(u.id))
        : AMI_UNITS;
    }
    if (userProfile.role === 'auditee') {
      return AMI_UNITS.filter((u) => userProfile.assignedUnitIds.includes(u.id));
    }
    return [];
  }, [userProfile]);

  useEffect(() => {
    if (
      accessibleUnits.length > 0 &&
      !accessibleUnits.some((u) => u.id === selectedUnitId)
    ) {
      setSelectedUnitId(accessibleUnits[0].id);
    }
  }, [accessibleUnits, selectedUnitId]);

  // Debounced cloud write queues (Quota-efficient: >= 1200ms debounce, or immediate for explicit save buttons)
  const pendingMetaTimers = useRef<Record<string, number>>({});
  const pendingEntryTimers = useRef<Record<string, number>>({});
  const pendingDirtyFieldsRef = useRef<Record<string, Set<keyof AuditEntryRecord>>>({});

  const queueMetaSync = useCallback(
    (
      uid: string,
      profile: UserProfile,
      meta: AuditSessionMeta,
      entriesForUnit: Record<string, AuditEntryRecord> | undefined
    ) => {
      const key = meta.unitId;
      if (pendingMetaTimers.current[key]) {
        window.clearTimeout(pendingMetaTimers.current[key]);
      }
      setSyncState('syncing');
      pendingMetaTimers.current[key] = window.setTimeout(async () => {
        const unit = AMI_UNITS.find((u) => u.id === meta.unitId);
        const summary = unit ? computeUnitSummary(unit, entriesForUnit) : null;
        try {
          const savedSessionId = await saveCloudSessionMeta(
            uid,
            meta,
            summary?.answeredCount ?? 0,
            summary?.avgScore ?? 0,
            profile.role
          );
          setSessionsByUnit((prev) => ({
            ...prev,
            [meta.unitId]: { ...(prev[meta.unitId] || meta), sessionId: savedSessionId },
          }));
          setSyncState('saved');
        } catch (err) {
          setSyncState('error');
          setSyncMessage(err instanceof Error ? err.message : 'Gagal menyimpan sesi.');
        }
      }, 1200);
    },
    []
  );

  const queueEntrySync = useCallback(
    (
      uid: string,
      profile: UserProfile,
      unitId: string,
      sessionMeta: AuditSessionMeta,
      entry: AuditEntryRecord,
      entriesForUnit: Record<string, AuditEntryRecord>,
      changedKeys: Array<keyof AuditEntryRecord>,
      options?: { immediate?: boolean }
    ) => {
      const key = `${unitId}__${entry.itemId}`;
      if (pendingEntryTimers.current[key]) {
        window.clearTimeout(pendingEntryTimers.current[key]);
        delete pendingEntryTimers.current[key];
      }
      if (!pendingDirtyFieldsRef.current[key]) {
        pendingDirtyFieldsRef.current[key] = new Set();
      }
      for (const fieldKey of changedKeys) {
        pendingDirtyFieldsRef.current[key].add(fieldKey);
      }

      setSyncState('syncing');

      const executeSync = async () => {
        delete pendingEntryTimers.current[key];
        try {
          const unit = AMI_UNITS.find((u) => u.id === unitId);
          const summary = unit ? computeUnitSummary(unit, entriesForUnit) : null;
          const cloudSessionId = buildUnitSessionId(unitId);
          const ensuredSessionId = await saveCloudSessionMeta(
            uid,
            { ...sessionMeta, sessionId: cloudSessionId },
            summary?.answeredCount ?? 0,
            summary?.avgScore ?? 0,
            profile.role
          );
          setSessionsByUnit((prev) =>
            prev[unitId]
              ? prev
              : { ...prev, [unitId]: { ...sessionMeta, sessionId: ensuredSessionId } }
          );
          await saveCloudAuditEntry(uid, ensuredSessionId, entry, profile.role);

          delete pendingDirtyFieldsRef.current[key];

          // Record immutable audit history entry for real field changes
          const prevSynced = syncedEntriesRef.current[unitId]?.[entry.itemId];
          const diff = buildEntryChangeDiff(prevSynced, entry, profile.role);
          syncedEntriesRef.current[unitId] = {
            ...(syncedEntriesRef.current[unitId] || {}),
            [entry.itemId]: entry,
          };
          if (diff) {
            const newLog = await createCloudActivityLog({
              uid,
              sessionId: ensuredSessionId,
              itemId: entry.itemId,
              actorName: profile.displayName,
              actorRole: profile.role,
              actionType: diff.actionType,
              changedFields: diff.changedFields,
              summary: diff.summary,
            });
            if (newLog) {
              setActivityLogsByKey((prev) => ({
                ...prev,
                [key]: [newLog, ...(prev[key] || [])],
              }));
            }
          }

          setSyncState('saved');
        } catch (err) {
          delete pendingDirtyFieldsRef.current[key];
          setSyncState('error');
          setSyncMessage(err instanceof Error ? err.message : 'Gagal menyimpan butir audit.');
        }
      };

      if (options?.immediate) {
        void executeSync();
      } else {
        pendingEntryTimers.current[key] = window.setTimeout(executeSync, 1200);
      }
    },
    []
  );

  const handleLoadItemLogs = useCallback(
    async (unitId: string, itemId: string) => {
      const key = `${unitId}__${itemId}`;
      if (loadedLogsByKey[key] || loadingLogsByKey[key]) return;
      const existingMeta = sessionsByUnit[unitId];
      if (!existingMeta) {
        setLoadedLogsByKey((prev) => ({ ...prev, [key]: true }));
        return;
      }
      setLoadingLogsByKey((prev) => ({ ...prev, [key]: true }));
      try {
        const sessionId = existingMeta.sessionId || buildUnitSessionId(unitId);
        const fetched = await loadItemActivityLogs(sessionId, itemId);
        setActivityLogsByKey((prev) => {
          const existing = prev[key] || [];
          const seen = new Set(fetched.map((l) => l.id));
          const merged = [...existing.filter((l) => !seen.has(l.id)), ...fetched].sort(
            (a, b) => b.createdAtMs - a.createdAtMs
          );
          return { ...prev, [key]: merged };
        });
        setLoadedLogsByKey((prev) => ({ ...prev, [key]: true }));
      } catch (err) {
        setSyncMessage(
          err instanceof Error ? err.message : 'Gagal memuat histori aktivitas butir.'
        );
      } finally {
        setLoadingLogsByKey((prev) => ({ ...prev, [key]: false }));
      }
    },
    [loadedLogsByKey, loadingLogsByKey, sessionsByUnit]
  );

  const selectedUnit = useMemo(
    () => accessibleUnits.find((u) => u.id === selectedUnitId) || accessibleUnits[0] || AMI_UNITS[0],
    [accessibleUnits, selectedUnitId]
  );

  // Live real-time listener on active Matrix unit so Auditee evidence uploads appear immediately for Auditor
  const isUserActive =
    Boolean(user?.emailVerified) &&
    userProfile?.status === 'active' &&
    userProfile.role !== 'pending';
  const liveUnitId = activeTab === 'matrix' && isUserActive && accessibleUnits.length > 0
    ? selectedUnit.id
    : null;

  useEffect(() => {
    if (!liveUnitId) {
      return;
    }
    const unsub = subscribeUnitAuditSession(liveUnitId, {
      onSession: (meta) => {
        if (!meta) return;
        setSessionsByUnit((prev) => ({
          ...prev,
          [liveUnitId]: meta,
        }));
      },
      onEntries: (remoteEntries) => {
        syncedEntriesRef.current[liveUnitId] = { ...remoteEntries };
        setEntriesByUnit((prev) => {
          const localMap = prev[liveUnitId] || {};
          const merged: Record<string, AuditEntryRecord> = { ...remoteEntries };
          for (const [itemId, localEntry] of Object.entries(localMap)) {
            const dirtySet = pendingDirtyFieldsRef.current[`${liveUnitId}__${itemId}`];
            if (dirtySet && dirtySet.size > 0) {
              const base = merged[itemId] || EMPTY_ENTRY(itemId);
              const patched: AuditEntryRecord = { ...base };
              const assignField = <K extends keyof AuditEntryRecord>(fieldKey: K) => {
                patched[fieldKey] = localEntry[fieldKey];
              };
              for (const k of dirtySet) {
                assignField(k);
              }
              merged[itemId] = patched;
            }
          }
          return {
            ...prev,
            [liveUnitId]: merged,
          };
        });
      },
      onError: (err) => {
        const msg = err instanceof Error ? err.message.toLowerCase() : '';
        if (!msg.includes('permission')) {
          setSyncMessage(err.message);
        }
      },
    });

    return () => {
      unsub();
    };
  }, [liveUnitId]);

  const activeMeta = useMemo(() => {
    const base = sessionsByUnit[selectedUnit.id] || defaultSessionMeta(selectedUnit.id);
    if (!userProfile) return base;
    if (userProfile.role === 'auditor') {
      return {
        ...base,
        auditorName: base.auditorName || userProfile.displayName || '',
        auditorNuptk: base.auditorNuptk || userProfile.nuptk || '',
      };
    }
    if (userProfile.role === 'auditee') {
      return {
        ...base,
        auditeeName: base.auditeeName || userProfile.displayName || '',
        auditeeNuptk: base.auditeeNuptk || userProfile.nuptk || '',
      };
    }
    return base;
  }, [sessionsByUnit, selectedUnit.id, userProfile]);

  const activeEntries = useMemo(
    () => entriesByUnit[selectedUnit.id] || {},
    [entriesByUnit, selectedUnit.id]
  );

  const activeLogsByItem = useMemo(() => {
    const prefix = `${selectedUnit.id}__`;
    const map: Record<string, AuditActivityLog[]> = {};
    for (const [k, list] of Object.entries(activityLogsByKey)) {
      if (k.startsWith(prefix)) {
        map[k.slice(prefix.length)] = list;
      }
    }
    return map;
  }, [activityLogsByKey, selectedUnit.id]);

  const activeLoadingLogsByItem = useMemo(() => {
    const prefix = `${selectedUnit.id}__`;
    const map: Record<string, boolean> = {};
    for (const [k, flag] of Object.entries(loadingLogsByKey)) {
      if (k.startsWith(prefix)) {
        map[k.slice(prefix.length)] = flag;
      }
    }
    return map;
  }, [loadingLogsByKey, selectedUnit.id]);

  const handleUpdateMeta = (patch: Partial<AuditSessionMeta>) => {
    if (!user || !userProfile || isLeadershipRole(userProfile.role)) return;
    const unitId = selectedUnit.id;
    const prevMeta = sessionsByUnit[unitId] || activeMeta;
    const nextMeta: AuditSessionMeta = {
      ...prevMeta,
      ...patch,
      sessionId: buildUnitSessionId(unitId),
    };
    setSessionsByUnit((prev) => ({ ...prev, [unitId]: nextMeta }));
    queueMetaSync(user.uid, userProfile, nextMeta, entriesByUnit[unitId]);
  };

  const handleUpdateEntryForUnit = (
    unitId: string,
    itemId: string,
    patch: Partial<AuditEntryRecord>,
    options?: { immediate?: boolean }
  ) => {
    if (!user || !userProfile || isLeadershipRole(userProfile.role)) return;
    const prevUnitMap = entriesByUnit[unitId] || {};
    const prevEntry = prevUnitMap[itemId] || EMPTY_ENTRY(itemId);
    const nextEntry: AuditEntryRecord = {
      ...prevEntry,
      ...patch,
      itemId,
    };
    const nextUnitMap = { ...prevUnitMap, [itemId]: nextEntry };
    setEntriesByUnit((prev) => ({ ...prev, [unitId]: nextUnitMap }));

    const baseMeta = sessionsByUnit[unitId] || defaultSessionMeta(unitId);
    const unitMeta: AuditSessionMeta =
      userProfile.role === 'auditor'
        ? {
            ...baseMeta,
            auditorName: baseMeta.auditorName || userProfile.displayName || '',
            auditorNuptk: baseMeta.auditorNuptk || userProfile.nuptk || '',
          }
        : userProfile.role === 'auditee'
        ? {
            ...baseMeta,
            auditeeName: baseMeta.auditeeName || userProfile.displayName || '',
            auditeeNuptk: baseMeta.auditeeNuptk || userProfile.nuptk || '',
          }
        : baseMeta;

    const changedKeys = Object.keys(patch) as Array<keyof AuditEntryRecord>;
    queueEntrySync(
      user.uid,
      userProfile,
      unitId,
      unitMeta,
      nextEntry,
      nextUnitMap,
      changedKeys,
      options
    );
  };

  const handleSaveRtmReview = async (
    review: Omit<RtmReviewRecord, 'updatedByName' | 'updatedByRole' | 'updatedAtMs'>
  ) => {
    if (!user || !userProfile) return;
    setSyncState('syncing');
    try {
      const saved = await saveCloudRtmReview(user.uid, userProfile, review);
      setRtmReviewsByUnit((prev) => ({ ...prev, [saved.unitId]: saved }));
      setSyncState('saved');
    } catch (err) {
      setSyncState('error');
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan catatan RTM.';
      setSyncMessage(msg);
      throw err;
    }
  };

  // Show loading skeleton briefly until Firebase Auth initializes
  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-sm text-slate-600">Memuat portal SI-AMI UNIMEN...</div>
      </div>
    );
  }

  // Gate unauthenticated, unverified email, or pending/suspended users behind LoginDashboard
  if (
    !user ||
    !user.emailVerified ||
    loadingProfile ||
    !userProfile ||
    userProfile.status !== 'active' ||
    userProfile.role === 'pending'
  ) {
    return (
      <ErrorBoundary>
        <LoginDashboard
          currentUser={user}
          profile={userProfile}
          loadingProfile={loadingProfile}
          profileError={syncMessage}
          onProfileReloaded={async () => {
            await reconnectFirestore();
            if (user) await loadProfileAndSessions(user);
          }}
        />
      </ErrorBoundary>
    );
  }

  const isLpmStaff = userProfile.role === 'admin_lpm' || userProfile.role === 'ketua_lpm';
  const canAccessRtm = isLpmStaff || isLeadershipRole(userProfile.role);

  const breadcrumbTitle =
    activeTab === 'overview'
      ? `Ringkasan (${accessibleUnits.length} Unit)`
      : activeTab === 'matrix'
      ? `Matriks Audit / ${selectedUnit.shortName}`
      : activeTab === 'rtl'
      ? 'Pelacak RTL & Temuan'
      : activeTab === 'rtm'
      ? `Rapat Tinjauan Manajemen / ${selectedUnit.shortName}`
      : activeTab === 'users'
      ? 'Manajemen Pengguna & Penugasan'
      : activeTab === 'profile'
      ? 'Profil Saya & Pengaturan Akun'
      : `Panduan & Regulasi / ${selectedUnit.shortName}`;

  const profileInitials = (userProfile.displayName || 'U')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <ErrorBoundary>
      <div className="h-screen w-full flex overflow-hidden bg-slate-50 text-slate-900 print:h-auto print:overflow-visible print:block print:bg-white">
        <div className="no-print h-full">
          <Sidebar
            units={accessibleUnits}
            selectedUnitId={selectedUnit.id}
            activeTab={activeTab}
            userRole={userProfile.role}
            entriesByUnit={entriesByUnit}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
            onSelectTab={setActiveTab}
            onSelectUnit={(id) => setSelectedUnitId(id)}
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
          <div className="no-print h-1 w-full flex shrink-0">
            <div className="flex-1 bg-[#007A3D]" />
            <div className="w-28 bg-[#EAB308]" />
            <div className="w-16 bg-[#581C87]" />
          </div>
          <header className="no-print h-14 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-md"
                aria-label="Buka menu navigasi"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="text-xs sm:text-sm font-medium text-slate-600 truncate">
                <span className="text-[#006837] font-semibold">SI-AMI UNIMEN</span>
                <span className="mx-2 text-slate-300">/</span>
                <span className="font-semibold text-slate-900">{breadcrumbTitle}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-500 whitespace-nowrap">
                <Cloud className="w-3.5 h-3.5 text-[#006837]" />
                <span>
                  {syncState === 'syncing'
                    ? 'Menyimpan...'
                    : syncState === 'error'
                    ? 'Gagal sinkron'
                    : lastRefreshLabel || 'Tersimpan'}
                </span>
              </div>

              <button
                type="button"
                onClick={handleRefreshLatestData}
                disabled={refreshingData}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap transition-colors disabled:opacity-60"
                title="Muat ulang data audit, bukti, dan tanda tangan terbaru dari server"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[#006837] ${refreshingData ? 'animate-spin' : ''}`}
                />
                <span className="hidden sm:inline">
                  {refreshingData ? 'Menyegarkan...' : 'Refresh Data'}
                </span>
              </button>

              {isLeadershipRole(userProfile.role) && activeTab !== 'rtm' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('rtm')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#006837] bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 whitespace-nowrap transition-colors"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                  <span>{isWarekRole(userProfile.role) ? 'Kelola RTM' : 'Pemantauan RTM'}</span>
                </button>
              )}

              {isLpmStaff && activeTab !== 'users' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('users')}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#006837] bg-emerald-50 border border-emerald-200 rounded-md hover:bg-emerald-100 whitespace-nowrap transition-colors"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Kelola Pengguna</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`inline-flex items-center gap-2 px-2 py-1 rounded-md border transition-colors ${
                  activeTab === 'profile'
                    ? 'border-[#006837] bg-emerald-50/70'
                    : 'border-transparent hover:bg-slate-50 hover:border-slate-200'
                }`}
                title="Buka Profil Saya & Ubah Password"
              >
                {userProfile.photoUrl ? (
                  <img
                    src={userProfile.photoUrl}
                    alt={userProfile.displayName}
                    className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#006837] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                    {profileInitials || 'U'}
                  </div>
                )}
                <div className="hidden xl:flex flex-col items-start leading-tight text-left">
                  <span className="text-xs font-semibold text-slate-800 max-w-[150px] truncate">
                    {userProfile.displayName}
                  </span>
                  <span className="text-[11px] text-slate-500 max-w-[150px] truncate">
                    {userProfile.nuptk
                      ? `${ROLE_LABELS[userProfile.role]} · ${userProfile.nuptk}`
                      : ROLE_LABELS[userProfile.role]}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={signOutAccount}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap transition-colors"
                title="Keluar akun"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          </header>

          {syncMessage && (
            <div className="no-print bg-rose-50 border-b border-rose-200 px-6 py-2 text-xs text-rose-800 flex items-center justify-between">
              <span>{syncMessage}</span>
              <button
                type="button"
                onClick={() => setSyncMessage(null)}
                className="font-semibold underline ml-4"
              >
                Tutup
              </button>
            </div>
          )}

          <main className="no-print flex-1 overflow-y-auto p-4 lg:p-6">
            <div className="max-w-6xl mx-auto">
              {activeTab === 'profile' ? (
                <UserProfileView
                  firebaseUser={user}
                  profile={userProfile}
                  onProfileUpdated={async (updated) => {
                    setUserProfile(updated);
                    if (updated.role === 'ketua_lpm' || updated.role === 'rektor') {
                      const refreshedSigs = await loadOfficialSignatories().catch(
                        () => signatories
                      );
                      setSignatories(refreshedSigs);
                    }
                    if (
                      (updated.role === 'auditor' || updated.role === 'auditee') &&
                      updated.assignedUnitIds.length > 0
                    ) {
                      setSessionsByUnit((prev) => {
                        const next = { ...prev };
                        for (const uidUnit of updated.assignedUnitIds) {
                          const existing = next[uidUnit];
                          if (!existing || existing.status === 'completed') continue;
                          if (updated.role === 'auditor') {
                            next[uidUnit] = {
                              ...existing,
                              auditorName: updated.displayName,
                              auditorNuptk: updated.nuptk || '',
                            };
                          } else {
                            next[uidUnit] = {
                              ...existing,
                              auditeeName: updated.displayName,
                              auditeeNuptk: updated.nuptk || '',
                            };
                          }
                        }
                        return next;
                      });
                    }
                  }}
                />
              ) : activeTab === 'users' && isLpmStaff ? (
                <UserManagementPanel currentUserProfile={userProfile} />
              ) : accessibleUnits.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2 max-w-lg mx-auto mt-10">
                  <h2 className="text-base font-semibold text-slate-900">
                    Unit Kerja Auditee Belum Ditetapkan
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Akun Anda telah aktif sebagai <strong>{ROLE_LABELS[userProfile.role]}</strong>,
                    namun belum memiliki penugasan unit kerja (Lembaga / Biro / UPT). Hubungi{' '}
                    <strong>Ketua LPM</strong> untuk menetapkan unit Anda.
                  </p>
                </div>
              ) : (
                <>
                  {activeTab === 'overview' && (
                    <CampusOverview
                      units={accessibleUnits}
                      userRole={userProfile.role}
                      entriesByUnit={entriesByUnit}
                      sessionsByUnit={sessionsByUnit}
                      onOpenUnitMatrix={(unitId) => {
                        setSelectedUnitId(unitId);
                        setActiveTab('matrix');
                      }}
                      onOpenUnitGuides={(unitId) => {
                        setSelectedUnitId(unitId);
                        setActiveTab('guides');
                      }}
                      onExportPdf={() =>
                        exportCampusSummaryPdf({
                          units: accessibleUnits,
                          entriesByUnit,
                          sessionsByUnit,
                          exportedBy: userProfile.displayName,
                          signatories,
                        })
                      }
                      onOpenPlenoPrint={() => setPlenoPrintOpen(true)}
                    />
                  )}

                  {activeTab === 'matrix' && (
                    <AuditMatrixView
                      unit={selectedUnit}
                      meta={activeMeta}
                      entries={activeEntries}
                      userRole={userProfile.role}
                      activityLogsByItem={activeLogsByItem}
                      loadingLogsByItem={activeLoadingLogsByItem}
                      onLoadItemLogs={(itemId) => handleLoadItemLogs(selectedUnit.id, itemId)}
                      onUpdateMeta={handleUpdateMeta}
                      onUpdateEntry={(itemId, patch, options) =>
                        handleUpdateEntryForUnit(selectedUnit.id, itemId, patch, options)
                      }
                      onExportCsv={() => exportUnitCsv(selectedUnit, activeMeta, activeEntries)}
                      onExportPdf={() =>
                        exportUnitAuditPdf({
                          unit: selectedUnit,
                          meta: activeMeta,
                          entries: activeEntries,
                          signatories,
                        })
                      }
                      onOpenPrint={() => setPrintOpen(true)}
                    />
                  )}

                  {activeTab === 'rtl' && (
                    <RtlTrackerView
                      units={accessibleUnits}
                      selectedUnitId={selectedUnit.id}
                      userRole={userProfile.role}
                      entriesByUnit={entriesByUnit}
                      sessionsByUnit={sessionsByUnit}
                      onUpdateEntry={handleUpdateEntryForUnit}
                      onJumpToMatrix={(unitId) => {
                        setSelectedUnitId(unitId);
                        setActiveTab('matrix');
                      }}
                    />
                  )}

                  {activeTab === 'rtm' && canAccessRtm && (
                    <RtmWorkspaceView
                      units={accessibleUnits}
                      selectedUnitId={selectedUnit.id}
                      onSelectUnit={(unitId) => setSelectedUnitId(unitId)}
                      userProfile={userProfile}
                      entriesByUnit={entriesByUnit}
                      sessionsByUnit={sessionsByUnit}
                      rtmReviewsByUnit={rtmReviewsByUnit}
                      onSaveRtmReview={handleSaveRtmReview}
                      onOpenUnitMatrix={(unitId) => {
                        setSelectedUnitId(unitId);
                        setActiveTab('matrix');
                      }}
                      onOpenUnitRtl={(unitId) => {
                        setSelectedUnitId(unitId);
                        setActiveTab('rtl');
                      }}
                    />
                  )}

                  {activeTab === 'guides' && <GuidesRegulationsView unit={selectedUnit} />}
                </>
              )}
            </div>
          </main>
        </div>

        {printOpen && accessibleUnits.length > 0 && (
          <PrintReportView
            unit={selectedUnit}
            meta={activeMeta}
            entries={activeEntries}
            signatories={signatories}
            onClose={() => setPrintOpen(false)}
          />
        )}

        {plenoPrintOpen && accessibleUnits.length > 0 && (
          <PlenoPrintReportView
            units={accessibleUnits}
            entriesByUnit={entriesByUnit}
            sessionsByUnit={sessionsByUnit}
            exportedBy={userProfile.displayName}
            signatories={signatories}
            onClose={() => setPlenoPrintOpen(false)}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}
