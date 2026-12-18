import React, { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Save,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { AMI_UNITS } from '../data/amiUnits';
import { changeMyPassword, updateMyUserProfile } from '../lib/firebase';
import { ROLE_LABELS, type UserProfile } from '../types/audit';

interface UserProfileViewProps {
  firebaseUser: User;
  profile: UserProfile;
  onProfileUpdated: (updated: UserProfile) => Promise<void> | void;
}

async function compressAvatarImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File foto harus berupa gambar (JPG, PNG, atau WebP).');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Gagal membaca file gambar.'));
      el.src = objectUrl;
    });

    const targetSize = 192;
    const canvas = document.createElement('canvas');
    canvas.width = targetSize;
    canvas.height = targetSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser tidak mendukung pemrosesan gambar.');
    }

    const minDim = Math.min(img.width, img.height);
    const sx = (img.width - minDim) / 2;
    const sy = (img.height - minDim) / 2;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetSize, targetSize);
    ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, targetSize, targetSize);

    let quality = 0.82;
    let dataUrl = canvas.toDataURL('image/jpeg', quality);
    while (dataUrl.length > 55000 && quality > 0.35) {
      quality -= 0.12;
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }
    if (dataUrl.length > 64000) {
      throw new Error('Ukuran foto setelah kompresi masih terlalu besar. Pilih foto lain.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function translatePasswordError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/wrong-password') || raw.includes('auth/invalid-credential')) {
    return 'Password lama yang Anda masukkan tidak sesuai.';
  }
  if (raw.includes('auth/weak-password')) {
    return 'Password baru terlalu lemah. Gunakan minimal 6 karakter.';
  }
  if (raw.includes('auth/requires-recent-login')) {
    return 'Sesi masuk perlu diperbarui. Silakan keluar dan masuk kembali sebelum mengganti password.';
  }
  if (raw.includes('auth/too-many-requests')) {
    return 'Terlalu banyak percobaan. Tunggu beberapa menit sebelum mencoba lagi.';
  }
  return raw;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  firebaseUser,
  profile,
  onProfileUpdated,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [displayName, setDisplayName] = useState(profile.displayName);
  const [nuptk, setNuptk] = useState(profile.nuptk || '');
  const [jabatan, setJabatan] = useState(profile.jabatan || '');
  const [photoUrl, setPhotoUrl] = useState(profile.photoUrl || '');

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPw, setShowOldPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(profile.displayName);
    setNuptk(profile.nuptk || '');
    setJabatan(profile.jabatan || '');
    setPhotoUrl(profile.photoUrl || '');
  }, [profile]);

  const hasPasswordProvider = firebaseUser.providerData.some(
    (p) => p.providerId === 'password'
  );

  const assignedUnitNames = profile.assignedUnitIds
    .map((id) => AMI_UNITS.find((u) => u.id === id)?.shortName || id)
    .join(', ');

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setProfileError(null);
    setProfileSuccess(null);
    try {
      const compressed = await compressAvatarImage(file);
      setPhotoUrl(compressed);
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Gagal memproses foto profil.');
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);
    setProfileSuccess(null);
    if (!displayName.trim()) {
      setProfileError('Nama lengkap wajib diisi.');
      return;
    }

    setSavingProfile(true);
    try {
      const updated = await updateMyUserProfile(firebaseUser, profile, {
        displayName,
        nuptk,
        jabatan,
        photoUrl,
      });
      await onProfileUpdated(updated);
      setProfileSuccess(
        'Profil berhasil disimpan dan disinkronkan untuk tanda tangan QR pada dokumen laporan AMI.'
      );
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Gagal menyimpan profil.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(null);

    if (!oldPassword) {
      setPwError('Password lama wajib diisi.');
      return;
    }
    if (newPassword.length < 6) {
      setPwError('Password baru minimal terdiri dari 6 karakter.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('Konfirmasi password baru tidak sama.');
      return;
    }
    if (oldPassword === newPassword) {
      setPwError('Password baru harus berbeda dari password lama.');
      return;
    }

    setSavingPassword(true);
    try {
      await changeMyPassword(firebaseUser, oldPassword, newPassword);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPwSuccess('Password akun berhasil diperbarui.');
    } catch (err) {
      setPwError(translatePasswordError(err));
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Profil Pengguna & Identitas Tanda Tangan AMI
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Lengkapi foto, nama lengkap, NUPTK, dan jabatan Anda. Nama dan NUPTK disinkronkan otomatis
          ke tanda tangan QR Code pada setiap Dokumen Laporan hasil AMI UNIMEN.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Identity & Photo Card */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <UserIcon className="w-4 h-4 text-[#006837]" />
            <h2 className="text-sm font-semibold text-slate-900">Data Identitas Pengguna</h2>
          </div>

          {/* Photo Row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-20 h-20 rounded-full border-2 border-emerald-100 bg-emerald-50 overflow-hidden flex items-center justify-center shrink-0">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={displayName || 'Foto Profil'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-lg font-bold text-[#006837]">
                  {getInitials(displayName || profile.email)}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-800">Foto Profil</div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#006837] bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{photoUrl ? 'Ganti Foto' : 'Unggah Foto'}</span>
                </button>
                {photoUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoUrl('')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-700 bg-white border border-rose-200 rounded-lg hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Foto</span>
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                Format JPG, PNG, atau WebP. Foto otomatis disesuaikan ke rasio persegi.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nama Lengkap & Gelar
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Contoh: Dr. Ahmad Syarif, M.Pd."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#006837]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                NUPTK
              </label>
              <input
                type="text"
                maxLength={40}
                value={nuptk}
                onChange={(e) => setNuptk(e.target.value)}
                placeholder="Nomor Unik Pendidik dan Tenaga Kependidikan"
                className="w-full px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#006837]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Jabatan
              </label>
              <input
                type="text"
                maxLength={120}
                value={jabatan}
                onChange={(e) => setJabatan(e.target.value)}
                placeholder="Contoh: Kepala LPM / Auditor AMI / Ketua LPPM"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#006837]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Email Terdaftar
              </label>
              <input
                type="text"
                disabled
                value={profile.email}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">
                Peran & Penugasan
              </label>
              <input
                type="text"
                disabled
                value={
                  assignedUnitNames
                    ? `${ROLE_LABELS[profile.role]} (${assignedUnitNames})`
                    : ROLE_LABELS[profile.role]
                }
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
              />
            </div>
          </div>

          {profileError && (
            <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
              {profileError}
            </div>
          )}

          {profileSuccess && (
            <div className="p-3 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#006837] shrink-0" />
              <span>{profileSuccess}</span>
            </div>
          )}

          <div className="flex justify-end pt-2 border-t border-slate-100">
            <button
              type="submit"
              disabled={savingProfile}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg disabled:opacity-60 transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{savingProfile ? 'Menyimpan...' : 'Simpan Profil'}</span>
            </button>
          </div>
        </form>

        {/* Password Change Card */}
        <form
          onSubmit={handleChangePassword}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <KeyRound className="w-4 h-4 text-[#006837]" />
            <h2 className="text-sm font-semibold text-slate-900">Keamanan & Kata Sandi</h2>
          </div>

          {!hasPasswordProvider ? (
            <div className="p-3.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg leading-relaxed">
              Akun Anda masuk menggunakan <strong>Google (Gmail)</strong>. Pengelolaan password
              lama/baru mengikuti keamanan akun Google Anda secara langsung.
            </div>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password Lama
                </label>
                <div className="relative">
                  <input
                    type={showOldPw ? 'text' : 'password'}
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Masukkan password saat ini"
                    className="w-full px-3 py-2 pr-9 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#006837]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowOldPw((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Tampilkan atau sembunyikan password lama"
                  >
                    {showOldPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password Baru
                </label>
                <div className="relative">
                  <input
                    type={showNewPw ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full px-3 py-2 pr-9 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#006837]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPw((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Tampilkan atau sembunyikan password baru"
                  >
                    {showNewPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Konfirmasi Password Baru
                </label>
                <input
                  type={showNewPw ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi password baru"
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#006837]"
                />
              </div>

              {pwError && (
                <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
                  {pwError}
                </div>
              )}

              {pwSuccess && (
                <div className="p-3 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006837] shrink-0" />
                  <span>{pwSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={savingPassword}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded-lg disabled:opacity-60 transition-colors"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>{savingPassword ? 'Memperbarui...' : 'Ubah Password'}</span>
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
