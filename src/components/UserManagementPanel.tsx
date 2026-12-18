import React, { useEffect, useMemo, useState } from 'react';
import { Check, RefreshCw, Search, ShieldCheck, UserCheck, UserX } from 'lucide-react';
import { AMI_UNITS } from '../data/amiUnits';
import {
  ACCOUNT_STATUS_LABELS,
  ROLE_LABELS,
  WAREK_PORTFOLIO_DESCRIPTIONS,
  WAREK_UNIT_SCOPES,
  isLeadershipRole,
  isWarekRole,
  type AccountStatus,
  type UserProfile,
  type UserRole,
} from '../types/audit';
import { listAllUserProfiles, updateUserAssignment } from '../lib/firebase';

interface UserManagementPanelProps {
  currentUserProfile: UserProfile;
}

interface DraftAssignment {
  role: UserRole;
  status: AccountStatus;
  assignedUnitIds: string[];
}

export const UserManagementPanel: React.FC<UserManagementPanelProps> = ({
  currentUserProfile,
}) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<'all' | 'pending' | 'auditor' | 'auditee' | 'lpm'>('all');
  const [search, setSearch] = useState('');
  const [drafts, setDrafts] = useState<Record<string, DraftAssignment>>({});
  const [savingUid, setSavingUid] = useState<string | null>(null);
  const [savedNoticeUid, setSavedNoticeUid] = useState<string | null>(null);

  const isKetuaLpm = currentUserProfile.role === 'ketua_lpm';

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await listAllUserProfiles();
      setUsers(list);
      const nextDrafts: Record<string, DraftAssignment> = {};
      for (const u of list) {
        nextDrafts[u.uid] = {
          role: u.role === 'pending' ? u.requestedRole : u.role,
          status: u.status,
          assignedUnitIds: u.assignedUnitIds.length
            ? u.assignedUnitIds
            : u.requestedUnitId && (u.role === 'pending' || u.requestedRole === 'auditee')
            ? [u.requestedUnitId]
            : [],
        };
      }
      setDrafts(nextDrafts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat daftar pengguna.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchUsers();
  }, []);

  const stats = useMemo(() => {
    let pending = 0;
    let auditor = 0;
    let auditee = 0;
    let lpm = 0;
    for (const u of users) {
      if (u.status === 'pending' || u.role === 'pending') pending += 1;
      else if (u.role === 'auditor') auditor += 1;
      else if (u.role === 'auditee') auditee += 1;
      else if (
        u.role === 'admin_lpm' ||
        u.role === 'ketua_lpm' ||
        isLeadershipRole(u.role)
      ) {
        lpm += 1;
      }
    }
    return { total: users.length, pending, auditor, auditee, lpm };
  }, [users]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (filterTab === 'pending' && u.status !== 'pending' && u.role !== 'pending') return false;
      if (filterTab === 'auditor' && u.role !== 'auditor' && !(u.role === 'pending' && u.requestedRole === 'auditor')) return false;
      if (filterTab === 'auditee' && u.role !== 'auditee' && !(u.role === 'pending' && u.requestedRole === 'auditee')) return false;
      if (
        filterTab === 'lpm' &&
        u.role !== 'admin_lpm' &&
        u.role !== 'ketua_lpm' &&
        !isLeadershipRole(u.role)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.requestedUnitId.toLowerCase().includes(q) ||
        u.assignedUnitIds.join(' ').toLowerCase().includes(q)
      );
    });
  }, [users, filterTab, search]);

  const canManageUser = (target: UserProfile): boolean => {
    if (isKetuaLpm) return true;
    // Staf LPM (admin_lpm) can only activate/manage Auditor accounts
    return (
      target.role === 'auditor' ||
      (target.role === 'pending' && target.requestedRole === 'auditor')
    );
  };

  const updateDraft = (uid: string, patch: Partial<DraftAssignment>) => {
    setDrafts((prev) => ({
      ...prev,
      [uid]: {
        ...(prev[uid] || { role: 'auditor', status: 'pending', assignedUnitIds: [] }),
        ...patch,
      },
    }));
  };

  const toggleUnitInDraft = (uid: string, unitId: string) => {
    const cur = drafts[uid]?.assignedUnitIds || [];
    const next = cur.includes(unitId) ? cur.filter((x) => x !== unitId) : [...cur, unitId];
    updateDraft(uid, { assignedUnitIds: next });
  };

  const handleSaveUser = async (target: UserProfile, overrideStatus?: AccountStatus) => {
    const draft = drafts[target.uid];
    if (!draft) return;

    const effectiveRole: UserRole = isKetuaLpm ? draft.role : 'auditor';
    const effectiveStatus: AccountStatus = overrideStatus || draft.status;
    const effectiveUnitIds = isWarekRole(effectiveRole)
      ? WAREK_UNIT_SCOPES[effectiveRole]
      : effectiveRole === 'rektor'
      ? []
      : draft.assignedUnitIds;

    if (effectiveRole === 'auditee' && effectiveUnitIds.length === 0 && effectiveStatus === 'active') {
      setError(`Pilih minimal 1 unit kerja (Lembaga / Biro / UPT) untuk akun Auditee ${target.displayName}.`);
      return;
    }

    setSavingUid(target.uid);
    setError(null);
    try {
      await updateUserAssignment(target.uid, {
        role: effectiveRole,
        status: effectiveStatus,
        assignedUnitIds: effectiveUnitIds,
        activatedBy: `${currentUserProfile.displayName} (${ROLE_LABELS[currentUserProfile.role]})`,
      });
      await fetchUsers();
      setSavedNoticeUid(target.uid);
      window.setTimeout(() => setSavedNoticeUid(null), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan penugasan pengguna.');
    } finally {
      setSavingUid(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Manajemen Pengguna, Aktivasi & Penugasan Unit
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            {isKetuaLpm
              ? 'Sebagai Ketua LPM, Anda berwenang mengaktifkan Auditor, menetapkan unit Auditee, serta mengelola akun Staf LPM dan Pimpinan (Rektor, Wakil Rektor I, II, III).'
              : 'Sebagai Staf LPM, Anda berwenang mengaktifkan akun Auditor dan menugaskan unit auditnya. Penugasan Auditee dan Pimpinan dikelola oleh Ketua LPM.'}
          </p>
        </div>

        <button
          type="button"
          onClick={fetchUsers}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Muat Ulang Daftar</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="text-[11px] text-slate-500">Total Terdaftar</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
            {stats.total}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="text-[11px] text-slate-500">Menunggu Aktivasi</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-amber-700">
            {stats.pending}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="text-[11px] text-slate-500">Auditor Aktif</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-[#006837]">
            {stats.auditor}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="text-[11px] text-slate-500">Auditee Aktif</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-sky-800">
            {stats.auditee}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <div className="text-[11px] text-slate-500">Pimpinan & LPM</div>
          <div className="mt-1 text-xl font-bold font-mono tabular-nums text-slate-900">
            {stats.lpm}
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
          {error}
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
          {(
            [
              { id: 'all', label: 'Semua' },
              { id: 'pending', label: 'Menunggu Aktivasi' },
              { id: 'auditor', label: 'Auditor' },
              { id: 'auditee', label: 'Auditee' },
              { id: 'lpm', label: 'Pimpinan & LPM' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filterTab === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, email, atau unit..."
            className="w-full h-8 pl-8 pr-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
          />
        </div>
      </div>

      {/* Users List */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Memuat daftar pengguna terdaftar...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Tidak ada pengguna yang sesuai filter.
          </div>
        ) : (
          filteredUsers.map((u) => {
            const draft = drafts[u.uid] || {
              role: u.role === 'pending' ? u.requestedRole : u.role,
              status: u.status,
              assignedUnitIds: u.assignedUnitIds,
            };
            const editable = canManageUser(u);
            const isSelf = u.uid === currentUserProfile.uid;

            return (
              <div key={u.uid} className="p-4 space-y-3">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 overflow-hidden flex items-center justify-center shrink-0 text-xs font-bold text-[#006837]">
                      {u.photoUrl ? (
                        <img
                          src={u.photoUrl}
                          alt={u.displayName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{u.displayName.slice(0, 2).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-semibold text-slate-900">
                          {u.displayName}
                        </span>
                        <span className="text-xs text-slate-500">({u.email})</span>
                        {isSelf && (
                          <span className="text-[11px] font-semibold text-[#006837]">· Akun Anda</span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                        {u.nuptk && (
                          <>
                            <span className="font-mono text-slate-700">NUPTK: {u.nuptk}</span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        {u.jabatan && (
                          <>
                            <span className="text-slate-700">{u.jabatan}</span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span>Metode: {u.authProvider === 'google' ? 'Gmail' : 'Email'}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Status:{' '}
                          <strong
                            className={
                              u.status === 'active'
                                ? 'text-emerald-700'
                                : u.status === 'suspended'
                                ? 'text-rose-700'
                                : 'text-amber-700'
                            }
                          >
                            {ACCOUNT_STATUS_LABELS[u.status]}
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Peran Aktif: {ROLE_LABELS[u.role]}</span>
                        {u.requestedRole && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Pengajuan: {ROLE_LABELS[u.requestedRole]}</span>
                          </>
                        )}
                        {u.requestedUnitId && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Usulan Unit: {u.requestedUnitId}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  {editable ? (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={isKetuaLpm ? draft.role : 'auditor'}
                        disabled={!isKetuaLpm || isSelf}
                        aria-label={`Peran untuk ${u.displayName}`}
                        onChange={(e) => {
                          const nextRole = e.target.value as UserRole;
                          const nextUnits = isWarekRole(nextRole)
                            ? WAREK_UNIT_SCOPES[nextRole]
                            : nextRole === 'rektor' || nextRole === 'admin_lpm' || nextRole === 'ketua_lpm'
                            ? []
                            : draft.assignedUnitIds;
                          updateDraft(u.uid, { role: nextRole, assignedUnitIds: nextUnits });
                        }}
                        className="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#006837] disabled:opacity-60"
                      >
                        <option value="auditor">Auditor Mutu Internal</option>
                        <option value="auditee">Auditee (Unit Kerja)</option>
                        <option value="admin_lpm">Staf LPM</option>
                        <option value="ketua_lpm">Ketua LPM</option>
                        <option value="rektor">Rektor</option>
                        <option value="warek_1">Wakil Rektor I</option>
                        <option value="warek_2">Wakil Rektor II</option>
                        <option value="warek_3">Wakil Rektor III</option>
                      </select>

                      <select
                        value={draft.status}
                        disabled={isSelf}
                        aria-label={`Status untuk ${u.displayName}`}
                        onChange={(e) =>
                          updateDraft(u.uid, { status: e.target.value as AccountStatus })
                        }
                        className="h-8 px-2.5 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-[#006837] disabled:opacity-60"
                      >
                        <option value="pending">Menunggu Aktivasi</option>
                        <option value="active">Aktif</option>
                        <option value="suspended">Nonaktif</option>
                      </select>

                      {u.status !== 'active' && !isSelf && (
                        <button
                          type="button"
                          disabled={savingUid === u.uid}
                          onClick={() => handleSaveUser(u, 'active')}
                          className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-md disabled:opacity-60 transition-colors"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>Aktifkan</span>
                        </button>
                      )}

                      {u.status === 'active' && !isSelf && (
                        <button
                          type="button"
                          disabled={savingUid === u.uid}
                          onClick={() => handleSaveUser(u)}
                          className="h-8 px-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded-md disabled:opacity-60"
                        >
                          {savedNoticeUid === u.uid ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Tersimpan</span>
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>Simpan</span>
                            </>
                          )}
                        </button>
                      )}

                      {u.status === 'active' && !isSelf && (
                        <button
                          type="button"
                          disabled={savingUid === u.uid}
                          onClick={() => handleSaveUser(u, 'suspended')}
                          className="h-8 px-2.5 inline-flex items-center gap-1 text-xs font-medium text-rose-700 bg-white border border-rose-200 hover:bg-rose-50 rounded-md"
                          title="Nonaktifkan akun"
                        >
                          <UserX className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-500 italic">
                      Penugasan peran ini dikelola oleh Ketua LPM
                    </div>
                  )}
                </div>

                {/* Leadership Fixed Portfolio Scope Info */}
                {editable && isLeadershipRole(draft.role) && (
                  <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-lg p-3 space-y-1.5 text-xs">
                    <div className="font-semibold text-[#006837]">
                      Cakupan Otomatis {ROLE_LABELS[draft.role]}
                    </div>
                    <p className="text-[11px] text-slate-700">
                      {WAREK_PORTFOLIO_DESCRIPTIONS[draft.role]}
                    </p>
                  </div>
                )}

                {/* Unit Assignment Picker for Auditor & Auditee */}
                {editable && (draft.role === 'auditor' || draft.role === 'auditee') && (
                  <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-slate-700">
                        {draft.role === 'auditee'
                          ? 'Penugasan Unit Kerja Auditee (Wajib pilih unit — ditetapkan Ketua LPM):'
                          : 'Penugasan Unit Kerja Auditor (Kosongkan untuk akses seluruh 14 unit):'}
                      </span>
                      {draft.assignedUnitIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => updateDraft(u.uid, { assignedUnitIds: [] })}
                          className="text-slate-500 hover:text-slate-900 underline"
                        >
                          Kosongkan
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {AMI_UNITS.map((unit) => {
                        const selected = draft.assignedUnitIds.includes(unit.id);
                        return (
                          <button
                            key={unit.id}
                            type="button"
                            onClick={() => toggleUnitInDraft(u.uid, unit.id)}
                            className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors ${
                              selected
                                ? 'bg-[#006837] text-white border-[#006837]'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {unit.shortName}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
