import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  LogOut,
  MailCheck,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { AMI_DRIVE_FOLDER_URL, AMI_UNITS } from '../data/amiUnits';
import {
  REGISTRATION_ROLE_OPTIONS,
  ROLE_LABELS,
  type RequestedRole,
  type UserProfile,
} from '../types/audit';
import {
  registerWithEmail,
  reloadCurrentUser,
  resendVerificationEmail,
  sendPasswordReset,
  signInWithEmail,
  signInWithGoogle,
  signOutAccount,
} from '../lib/firebase';
import { UnimenLogo } from './UnimenLogo';

const GEDUNG_UNIMEN_URL = '/assets/aistudio/Gedung_UNIMEN_a3a8243f.jpg';

interface LoginDashboardProps {
  currentUser: User | null;
  profile: UserProfile | null;
  loadingProfile: boolean;
  profileError?: string | null;
  onProfileReloaded: () => Promise<void>;
}

const ROLE_DESCRIPTIONS = [
  {
    code: '01.',
    title: 'Auditor Mutu Internal',
    desc: 'Menilai skor (0–4 / N/A), memeriksa bukti objektif, mencatat temuan & verifikasi RTL. Aktivasi oleh Staf atau Ketua LPM.',
  },
  {
    code: '02.',
    title: 'Auditee (Lembaga, Biro, UPT)',
    desc: 'Mengisi fakta/bukti aktual, akar masalah, PIC, dan Rencana Tindak Lanjut (RTL) unit. Penugasan unit ditetapkan Ketua LPM.',
  },
  {
    code: '03.',
    title: 'Staf & Ketua LPM UNIMEN',
    desc: 'Mengelola aktivasi pengguna, menetapkan penugasan unit Auditee, serta mengoordinasikan dan memfinalisasi AMI.',
  },
  {
    code: '04.',
    title: 'Pimpinan (Rektor & Wakil Rektor I–III)',
    desc: 'Rektor memantau ketercapaian standar seluruh 14 unit; Wakil Rektor I, II, dan III memantau serta melaksanakan RTM sesuai bidangnya.',
  },
];

function translateAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/operation-not-allowed')) {
    return 'Metode login Email/Kata Sandi belum diaktifkan di Firebase Console (Authentication → Sign-in method → Email/Password → Enable). Anda tetap dapat langsung masuk menggunakan tombol Akun Google (Gmail) di bawah.';
  }
  if (raw.includes('auth/invalid-credential') || raw.includes('auth/wrong-password')) {
    return 'Email atau kata sandi tidak sesuai. Silakan periksa kembali atau gunakan Lupa Kata Sandi.';
  }
  if (raw.includes('auth/user-not-found')) {
    return 'Akun dengan email tersebut belum terdaftar. Silakan buka tab Daftar Akun Baru.';
  }
  if (raw.includes('auth/email-already-in-use')) {
    return 'Email ini sudah terdaftar. Silakan masuk melalui tab Masuk.';
  }
  if (raw.includes('auth/weak-password')) {
    return 'Kata sandi minimal terdiri dari 6 karakter.';
  }
  if (raw.includes('auth/popup-closed-by-user')) {
    return 'Jendela login Google ditutup sebelum proses selesai.';
  }
  if (raw.includes('auth/too-many-requests')) {
    return 'Terlalu banyak percobaan. Silakan tunggu beberapa menit lalu coba lagi.';
  }
  return raw;
}

function formatProfileLoadError(raw: string): string {
  let msg = raw;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.error === 'string') {
      msg = parsed.error;
    }
  } catch {
    // plain string
  }
  const lower = msg.toLowerCase();
  if (lower.includes('client is offline') || lower.includes('unavailable')) {
    return 'Koneksi ke server Cloud Firestore sedang terganggu atau perangkat berada dalam mode offline. Periksa jaringan internet Anda lalu klik Coba Sambung Ulang.';
  }
  if (lower.includes('permission')) {
    return 'Izin akses profil belum terpenuhi pada aturan database. Silakan coba muat ulang atau hubungi pengelola LPM.';
  }
  return msg;
}

export const LoginDashboard: React.FC<LoginDashboardProps> = ({
  currentUser,
  profile,
  loadingProfile,
  profileError,
  onProfileReloaded,
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [requestedRole, setRequestedRole] = useState<RequestedRole>('auditor');
  const [requestedUnitId, setRequestedUnitId] = useState<string>(AMI_UNITS[0].id);
  const [campusImgFailed, setCampusImgFailed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await signInWithEmail(email, password);
    } catch (err) {
      setErrorMsg(translateAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await registerWithEmail({
        email,
        password,
        displayName,
        requestedRole,
        requestedUnitId: requestedRole === 'auditee' ? requestedUnitId : '',
      });
      setInfoMsg(
        'Pendaftaran berhasil. Link verifikasi telah dikirim ke email Anda. Silakan buka kotak masuk email Anda lalu klik Saya Sudah Verifikasi.'
      );
    } catch (err) {
      setErrorMsg(translateAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleAuth = async () => {
    setSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      const intent =
        mode === 'register'
          ? {
              displayName: displayName.trim() || undefined,
              requestedRole,
              requestedUnitId: requestedRole === 'auditee' ? requestedUnitId : '',
            }
          : undefined;
      await signInWithGoogle(intent);
    } catch (err) {
      setErrorMsg(translateAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Masukkan alamat email akun Anda.');
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await sendPasswordReset(email);
      setInfoMsg('Tautan pengaturan ulang kata sandi telah dikirim ke email Anda.');
    } catch (err) {
      setErrorMsg(translateAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleCheckEmailVerified = async () => {
    setSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      const u = await reloadCurrentUser();
      if (u?.emailVerified) {
        await onProfileReloaded();
      } else {
        setErrorMsg(
          'Email Anda belum terverifikasi. Pastikan Anda sudah mengeklik tautan verifikasi di kotak masuk atau folder spam.'
        );
      }
    } catch (err) {
      setErrorMsg(translateAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    setSubmitting(true);
    setErrorMsg(null);
    setInfoMsg(null);
    try {
      await resendVerificationEmail();
      setInfoMsg('Email verifikasi baru telah dikirim ke ' + (currentUser?.email || '') + '.');
    } catch (err) {
      setErrorMsg(translateAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  // Gate 1: User signed in with Email/Password but emailVerified === false
  if (currentUser && !currentUser.emailVerified) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="h-1 w-full flex">
            <div className="flex-1 bg-[#006837]" />
            <div className="w-24 bg-[#D97706]" />
            <div className="w-16 bg-[#4C1D95]" />
          </div>
          <div className="p-6 space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <UnimenLogo className="w-10 h-10" />
              <div>
                <div className="font-display font-bold text-sm text-slate-900">SI-AMI UNIMEN</div>
                <div className="text-[11px] text-slate-500">
                  Lembaga Penjaminan Mutu · Universitas Muhammadiyah Enrekang
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MailCheck className="w-6 h-6 text-[#006837] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h1 className="text-lg font-bold text-slate-900">Verifikasi Alamat Email Anda</h1>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Akun terdaftar atas nama{' '}
                  <strong className="text-slate-900">{currentUser.email}</strong>. Demi keamanan,
                  verifikasi email terlebih dahulu sebelum pengajuan akun diteruskan ke Staf/Ketua
                  LPM.
                </p>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
                {errorMsg}
              </div>
            )}
            {infoMsg && (
              <div className="p-3 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg">
                {infoMsg}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleCheckEmailVerified}
                disabled={submitting}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg disabled:opacity-60 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${submitting ? 'animate-spin' : ''}`} />
                <span>Saya Sudah Verifikasi Email</span>
              </button>
              <button
                type="button"
                onClick={handleResendVerification}
                disabled={submitting}
                className="px-4 py-2.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
              >
                Kirim Ulang Link
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={signOutAccount}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar & Ganti Akun</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Gate 2: Loading profile, Connection Error, or Pending / Suspended activation
  if (
    currentUser &&
    (loadingProfile || !profile || profile.status !== 'active' || profile.role === 'pending')
  ) {
    if (!loadingProfile && !profile && profileError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="h-1 w-full flex">
              <div className="flex-1 bg-[#006837]" />
              <div className="w-24 bg-[#D97706]" />
              <div className="w-16 bg-[#4C1D95]" />
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <UnimenLogo className="w-10 h-10" />
                <div>
                  <div className="font-display font-bold text-sm text-slate-900">SI-AMI UNIMEN</div>
                  <div className="text-[11px] text-slate-500">
                    Lembaga Penjaminan Mutu · Universitas Muhammadiyah Enrekang
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldAlert className="w-6 h-6 text-rose-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h1 className="text-lg font-bold text-slate-900">
                    Koneksi ke Database Terputus
                  </h1>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {formatProfileLoadError(profileError)}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-xs space-y-1">
                <div>
                  <span className="text-slate-500">Akun Terautentikasi: </span>
                  <span className="font-semibold text-slate-900">{currentUser.email}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={async () => {
                    setSubmitting(true);
                    try {
                      await onProfileReloaded();
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg disabled:opacity-60 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${submitting ? 'animate-spin' : ''}`} />
                  <span>Coba Sambung Ulang</span>
                </button>
                <button
                  type="button"
                  onClick={signOutAccount}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const reqUnitName =
      AMI_UNITS.find((u) => u.id === profile?.requestedUnitId)?.shortName ||
      profile?.requestedUnitId ||
      '—';

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="h-1 w-full flex">
            <div className="flex-1 bg-[#006837]" />
            <div className="w-24 bg-[#D97706]" />
            <div className="w-16 bg-[#4C1D95]" />
          </div>
          <div className="p-6 space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <UnimenLogo className="w-10 h-10" />
              <div>
                <div className="font-display font-bold text-sm text-slate-900">SI-AMI UNIMEN</div>
                <div className="text-[11px] text-slate-500">
                  Lembaga Penjaminan Mutu · Universitas Muhammadiyah Enrekang
                </div>
              </div>
            </div>

            {loadingProfile ? (
              <div className="py-8 text-center text-sm text-slate-600">
                Memeriksa status aktivasi akun LPM...
              </div>
            ) : (
              <>
                <div className="flex items-start gap-3">
                  {profile?.status === 'suspended' ? (
                    <ShieldAlert className="w-6 h-6 text-rose-700 shrink-0 mt-0.5" />
                  ) : (
                    <Clock className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <h1 className="text-lg font-bold text-slate-900">
                      {profile?.status === 'suspended'
                        ? 'Akun Dinonaktifkan Sementara'
                        : 'Akun Terdaftar — Menunggu Aktivasi LPM'}
                    </h1>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {profile?.status === 'suspended'
                        ? 'Akses akun Anda saat ini dinonaktifkan oleh pengelola LPM. Hubungi Staf LPM atau Ketua LPM untuk informasi lebih lanjut.'
                        : profile?.requestedRole === 'auditee'
                        ? 'Pendaftaran Akun Auditee Anda telah masuk antrean. Penetapan unit kerja (Lembaga / Biro / UPT) dan aktivasi dilakukan oleh Ketua LPM.'
                        : profile?.requestedRole === 'admin_lpm'
                        ? 'Pendaftaran akun Staf LPM Anda telah masuk antrean. Aktivasi peran dilakukan oleh Ketua LPM.'
                        : 'Pendaftaran Anda telah tercatat. Aktivasi akun Auditor dilakukan oleh Staf LPM atau Ketua LPM.'}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-slate-500">Nama Pengguna</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {profile?.displayName || currentUser.displayName || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Email</div>
                    <div className="font-semibold text-slate-900 mt-0.5">
                      {profile?.email || currentUser.email}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Peran Diajukan</div>
                    <div className="font-semibold text-[#006837] mt-0.5">
                      {profile ? ROLE_LABELS[profile.requestedRole] : 'Auditor'}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Unit Kerja Diajukan</div>
                    <div className="font-semibold text-slate-900 mt-0.5">{reqUnitName}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onProfileReloaded}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Periksa Status Aktivasi</span>
                  </button>
                  <button
                    type="button"
                    onClick={signOutAccount}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Gate 3: Main UNIMEN Login & Registration Dashboard
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between">
      {/* Official UNIMEN Top Institutional Bar */}
      <header className="bg-[#06281B] text-white border-b border-emerald-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 min-w-0">
            <UnimenLogo className="w-10 h-10" />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white whitespace-nowrap truncate">
              SI-AMI UNIMEN
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5 text-xs text-emerald-100/90 whitespace-nowrap">
            <span>Universitas Muhammadiyah Enrekang</span>
            <span aria-hidden="true" className="text-emerald-600">
              ·
            </span>
            <span>Lembaga Penjaminan Mutu (LPM)</span>
          </div>

          <a
            href={AMI_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#06281B] bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Arsip Drive AMI</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
        {/* UNIMEN Institutional Signature Accent Bar: Muhammadiyah Emerald · Golden Sun · Royal Plum */}
        <div className="h-1 w-full flex">
          <div className="flex-1 bg-[#007A3D]" />
          <div className="w-36 bg-[#EAB308]" />
          <div className="w-24 bg-[#581C87]" />
        </div>
      </header>

      {/* Main Split Portal Content */}
      <main className="flex-1 flex items-center py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Campus Showcase & Institutional Column */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
            {/* UNIMEN Campus Building Photo Hero */}
            <div className="relative h-64 sm:h-80 w-full bg-[#06281B] overflow-hidden">
              {!campusImgFailed ? (
                <img
                  src={GEDUNG_UNIMEN_URL}
                  alt="Gedung Utama Universitas Muhammadiyah Enrekang (UNIMEN)"
                  referrerPolicy="no-referrer"
                  onError={() => setCampusImgFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#06281B] via-[#006837] to-[#4C1D95] flex items-center justify-center">
                  <Building2 className="w-16 h-16 text-amber-300/60" />
                </div>
              )}

              {/* Contrast Scrim for Guaranteed WCAG AA Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#041D13]/95 via-[#041D13]/50 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 space-y-2 text-white">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-300 tracking-wide">
                  <span>Kampus I · Universitas Muhammadiyah Enrekang</span>
                  <span aria-hidden="true">·</span>
                  <span>SOTK 2024</span>
                </div>
                <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                  Sistem Informasi Audit Mutu Internal (SI-AMI)
                </h1>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
                  Terintegrasi dengan 14 matriks instrumen resmi Lembaga, Biro, dan UPT UNIMEN
                  (522 butir kriteria audit) berbasis SN Dikti dan IKU 2024–2028.
                </p>
              </div>
            </div>

            {/* Institutional Roles Directory */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold text-slate-800">
                    Struktur Hak Akses Pengguna Portal AMI UNIMEN
                  </h2>
                  <span className="text-[11px] font-mono tabular-nums text-slate-500">
                    14 Unit Kerja · 522 Butir
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ROLE_DESCRIPTIONS.map((item) => (
                    <div
                      key={item.code}
                      className="border border-slate-200 rounded-lg p-3.5 bg-slate-50/70 space-y-1"
                    >
                      <div className="text-xs font-semibold text-slate-900">
                        <span className="font-mono text-[#006837] mr-1.5">{item.code}</span>
                        <span>{item.title}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  Lembaga Penjaminan Mutu (LPM) UNIMEN · Jl. Jenderal Sudirman No. 17 Enrekang
                </span>
                <span className="font-mono tabular-nums text-slate-600">
                  Siklus AMI 2025/2026
                </span>
              </div>
            </div>
          </div>

          {/* Right Auth Panel */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between">
            <div className="h-1 w-full flex">
              <div className="flex-1 bg-[#006837]" />
              <div className="w-20 bg-[#D97706]" />
              <div className="w-14 bg-[#4C1D95]" />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-5">
              <div className="flex items-center gap-3 pb-2 border-b border-slate-100">
                <UnimenLogo className="w-11 h-11" />
                <div>
                  <h2 className="text-base font-bold text-slate-900 tracking-tight">
                    Akses Masuk & Registrasi Akun
                  </h2>
                  <p className="text-xs text-slate-500">
                    Gunakan email institusi atau akun Google (Gmail) Anda
                  </p>
                </div>
              </div>

              {/* Segmented Mode Tabs */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    mode === 'login' || mode === 'forgot'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Masuk Akun
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setErrorMsg(null);
                    setInfoMsg(null);
                  }}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    mode === 'register'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Daftar Akun Baru
                </button>
              </div>

              {errorMsg && (
                <div className="p-3 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded-lg leading-relaxed">
                  {errorMsg}
                </div>
              )}
              {infoMsg && (
                <div className="p-3 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg leading-relaxed flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#006837]" />
                  <span>{infoMsg}</span>
                </div>
              )}

              {mode === 'login' && (
                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Alamat Email / Gmail
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@unimen.ac.id atau gmail.com"
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-medium text-slate-700">Kata Sandi</label>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setErrorMsg(null);
                          setInfoMsg(null);
                        }}
                        className="text-[11px] font-medium text-[#006837] hover:underline"
                      >
                        Lupa kata sandi?
                      </button>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Masukkan kata sandi"
                        className="w-full pl-3 pr-9 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                        aria-label="Tampilkan atau sembunyikan kata sandi"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors disabled:opacity-60"
                  >
                    {submitting ? 'Memproses...' : 'Masuk dengan Email'}
                  </button>
                </form>
              )}

              {mode === 'forgot' && (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div className="text-xs text-slate-600">
                    Masukkan email terdaftar Anda untuk menerima tautan pengaturan ulang kata sandi.
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Alamat Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@unimen.ac.id"
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"
                    >
                      Kembali
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2 px-4 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg disabled:opacity-60"
                    >
                      Kirim Link Reset
                    </button>
                  </div>
                </form>
              )}

              {mode === 'register' && (
                <form onSubmit={handleEmailRegister} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Nama Lengkap & Gelar
                    </label>
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Contoh: Dr. Ahmad Fauzi, M.Pd."
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Pengajuan Peran Pengguna
                    </label>
                    <select
                      value={requestedRole}
                      onChange={(e) => setRequestedRole(e.target.value as RequestedRole)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                    >
                      {REGISTRATION_ROLE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {requestedRole === 'auditee' && (
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Unit Kerja (Lembaga / Biro / UPT) yang Diajukan
                      </label>
                      <select
                        value={requestedUnitId}
                        onChange={(e) => setRequestedUnitId(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                      >
                        {AMI_UNITS.map((u) => (
                          <option key={u.id} value={u.id}>
                            {u.shortName} — {u.fullName}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Alamat Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@unimen.ac.id atau gmail.com"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Kata Sandi (min. 6 karakter)
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimal 6 karakter"
                        className="w-full pl-3 pr-9 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#006837]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                        aria-label="Tampilkan atau sembunyikan kata sandi"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#006837] hover:bg-[#00522b] rounded-lg transition-colors disabled:opacity-60"
                  >
                    {submitting ? 'Mendaftarkan...' : 'Daftar dengan Email'}
                  </button>
                </form>
              )}

              {/* Google / Gmail Divider & Button */}
              <div className="relative flex items-center py-1">
                <div className="flex-grow border-t border-slate-200" />
                <span className="flex-shrink mx-3 text-[11px] text-slate-400">
                  atau via Akun Gmail
                </span>
                <div className="flex-grow border-t border-slate-200" />
              </div>

              <button
                type="button"
                onClick={handleGoogleAuth}
                disabled={submitting}
                className="gsi-material-button w-full h-10"
              >
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      style={{ display: 'block' }}
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                      <path fill="none" d="M0 0h48v48H0z" />
                    </svg>
                  </div>
                  <span>
                    {mode === 'register'
                      ? 'Daftar Menggunakan Akun Gmail'
                      : 'Sign in with Google (Gmail)'}
                  </span>
                </div>
              </button>

              <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                Akun baru berstatus <strong>Menunggu Aktivasi</strong> hingga disetujui Staf LPM
                (untuk Auditor) atau ditetapkan unitnya oleh Ketua LPM (untuk Auditee).
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="py-3.5 px-4 sm:px-6 lg:px-8 border-t border-slate-200 bg-white text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © 2026 Lembaga Penjaminan Mutu · Universitas Muhammadiyah Enrekang
          </span>
          <span>Portal Audit Mutu Internal Terpadu</span>
        </div>
      </footer>
    </div>
  );
};
