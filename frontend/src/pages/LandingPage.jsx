import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  BrainCircuit,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Grid3X3,
  LayoutDashboard,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';

const FEATURES = [
  {
    icon: MapPin,
    badge: 'Time & Attendance',
    title: 'Absensi GPS & Geocoding Otomatis',
    description:
      'Catat jam masuk dan keluar karyawan secara real-time lengkap dengan koordinat GPS dan alamat lokasi terverifikasi.',
  },
  {
    icon: BrainCircuit,
    badge: 'Gemini AI Engine',
    title: 'Analisis Sentimen & Ringkasan Harian',
    description:
      'Laporan pekerjaan harian otomatis diringkas oleh Gemini AI untuk mendeteksi beban kerja dan sentimen tim setiap hari.',
  },
  {
    icon: CalendarCheck2,
    badge: 'Mobile Self-Service',
    title: 'Pengajuan Sakit, Izin & Cuti Online',
    description:
      'Karyawan dapat mengajukan izin dan cuti tahunan langsung dari portal dengan pemantauan sisa kuota cuti otomatis.',
  },
  {
    icon: LayoutDashboard,
    badge: 'HRD Command Center',
    title: 'Monitoring Kehadiran Terpusat',
    description:
      'Pantau siapa yang sudah hadir, belum absen, ringkasan sentimen AI, serta histori presensi dalam satu dashboard HRD.',
  },
  {
    icon: BellRing,
    badge: 'Real-Time Socket.io',
    title: 'Notifikasi Approval Seketika',
    description:
      'Setiap persetujuan atau penolakan cuti/izin oleh HRD langsung terkirim sebagai notifikasi real-time ke karyawan.',
  },
  {
    icon: Users,
    badge: 'People Directory',
    title: 'Manajemen Data & Akses Role-Based',
    description:
      'Kelola direktori karyawan, rincian profil, kuota cuti, dan kontrol akses terpisah antara Karyawan dan HRD.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Masuk atau Daftarkan Tim Anda',
    description:
      'Buat akun karyawan atau masuk menggunakan akun HRD untuk mengakses ruang kerja digital perusahaan.',
  },
  {
    step: '02',
    title: 'Clock-In Lokasi & Laporan Harian',
    description:
      'Karyawan melakukan presensi masuk berbasis GPS, lalu mengisi ringkasan kerja saat clock-out untuk dianalisis AI.',
  },
  {
    step: '03',
    title: 'Pantau & Setujui dari Satu Dashboard',
    description:
      'Tim HRD memantau statistik kehadiran, sentimen tim, dan memproses pengajuan izin atau cuti dalam hitungan detik.',
  },
];

const FAQS = [
  {
    q: 'Bagaimana sistem mencatat lokasi saat karyawan melakukan Clock-In?',
    a: 'Attendly menggunakan Geolocation API browser yang terhubung dengan reverse geocoding untuk menerjemahkan koordinat lintang dan bujur menjadi alamat lengkap secara otomatis.',
  },
  {
    q: 'Apa fungsi Gemini AI saat karyawan melakukan Clock-Out?',
    a: 'Saat karyawan mengisi catatan pekerjaan harian dan menekan Clock-Out, Gemini AI menganalisis sentimen kerja (Positif, Netral, atau Negatif/Stres) serta membuat ringkasan singkat untuk HRD.',
  },
  {
    q: 'Bagaimana alur pengajuan cuti dan perhitungan kuota cuti?',
    a: 'Karyawan memilih tanggal mulai dan selesai cuti di portal mandiri. Sistem otomatis memvalidasi sisa kuota cuti dan mengirimkan notifikasi instan begitu HRD menyetujui atau menolak.',
  },
  {
    q: 'Apakah data antara portal Karyawan dan dashboard HRD terpisah aman?',
    a: 'Ya. Sistem menerapkan autentikasi berbasis token serta pembatasan rute sesuai peran (Role-Based Access) sehingga hanya HRD yang dapat mengelola data karyawan dan approval.',
  },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [showGrid, setShowGrid] = useState(false);

  const rawToken = localStorage.getItem('access_token');
  const rawRole = localStorage.getItem('user_role');
  const token =
    rawToken && rawToken !== 'undefined' && rawToken !== 'null' ? rawToken : null;
  const userRole =
    rawRole && rawRole !== 'undefined' && rawRole !== 'null' ? rawRole : null;
  const isLoggedIn = Boolean(token && userRole);
  const dashboardPath = userRole?.toLowerCase() === 'hrd' ? '/hrd/dashboard' : '/dashboard';

  const handleSwitchAccount = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_id');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#0A0A0A] flex flex-col relative">
      {/* 108.supply Optional Structural 12-Col Grid Overlay */}
      {showGrid && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-40 pointer-events-none max-w-[1360px] mx-auto supply-grid-overlay border-x border-rose-500/20"
        />
      )}

      {/* Minimalist Architectural Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#DCDCD6] bg-[#F4F4F1]/90 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6] px-4 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-[0.06em] text-[#52524E]">
            <a href="#fitur" className="hover:text-[#0A0A0A] transition-colors inline-flex items-center gap-1.5">
              <span className="text-[#787872]">01</span>
              <span>Fitur HRIS</span>
            </a>
            <a href="#cara-kerja" className="hover:text-[#0A0A0A] transition-colors inline-flex items-center gap-1.5">
              <span className="text-[#787872]">02</span>
              <span>Cara Kerja</span>
            </a>
            <a href="#portal" className="hover:text-[#0A0A0A] transition-colors inline-flex items-center gap-1.5">
              <span className="text-[#787872]">03</span>
              <span>Portal & HRD</span>
            </a>
            <a href="#faq" className="hover:text-[#0A0A0A] transition-colors inline-flex items-center gap-1.5">
              <span className="text-[#787872]">04</span>
              <span>FAQ</span>
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowGrid((prev) => !prev)}
              className={`px-3 py-2 text-[11px] font-mono uppercase tracking-[0.06em] border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                showGrid
                  ? 'bg-[#0A0A0A] text-[#F4F4F1] border-[#0A0A0A]'
                  : 'bg-white text-[#52524E] border-[#DCDCD6] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
              }`}
              title="Toggle structural layout grid"
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              <span>{showGrid ? 'Hide grid' : 'Grid'}</span>
            </button>

            {isLoggedIn ? (
              <>
                <button
                  type="button"
                  onClick={handleSwitchAccount}
                  className="px-4 py-2 border border-[#DCDCD6] bg-white hover:border-[#0A0A0A] text-xs font-mono uppercase tracking-[0.05em] text-[#0A0A0A] transition-colors cursor-pointer"
                >
                  Login Akun Lain
                </button>
                <button
                  type="button"
                  onClick={() => navigate(dashboardPath)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.05em] transition-colors cursor-pointer"
                >
                  <span>Buka Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 border border-[#DCDCD6] bg-white hover:border-[#0A0A0A] text-xs font-mono uppercase tracking-[0.05em] text-[#0A0A0A] transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.05em] transition-colors"
                >
                  <span>Daftar Sekarang</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 border border-[#DCDCD6] bg-white text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#DCDCD6] bg-white px-4 py-4 space-y-4">
            <div className="flex flex-col divide-y divide-[#ECECE8] text-xs font-mono uppercase tracking-[0.06em] text-[#52524E]">
              <a href="#fitur" onClick={() => setMobileMenuOpen(false)} className="py-2.5 hover:text-[#0A0A0A]">
                01 / Fitur HRIS
              </a>
              <a href="#cara-kerja" onClick={() => setMobileMenuOpen(false)} className="py-2.5 hover:text-[#0A0A0A]">
                02 / Cara Kerja
              </a>
              <a href="#portal" onClick={() => setMobileMenuOpen(false)} className="py-2.5 hover:text-[#0A0A0A]">
                03 / Portal & HRD
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-2.5 hover:text-[#0A0A0A]">
                04 / FAQ
              </a>
            </div>
            <div className="pt-2 flex flex-col gap-2">
              {isLoggedIn ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate(dashboardPath)}
                    className="w-full py-2.5 bg-[#0A0A0A] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.05em] text-center cursor-pointer"
                  >
                    Buka Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={handleSwitchAccount}
                    className="w-full py-2.5 border border-[#0A0A0A] text-[#0A0A0A] text-xs font-mono uppercase tracking-[0.05em] text-center cursor-pointer"
                  >
                    Login Akun Lain
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="w-full py-2.5 border border-[#0A0A0A] text-[#0A0A0A] text-xs font-mono uppercase tracking-[0.05em] text-center"
                  >
                    Login ke Portal
                  </Link>
                  <Link
                    to="/register"
                    className="w-full py-2.5 bg-[#0A0A0A] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.05em] text-center"
                  >
                    Daftar Akun Baru
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section — Swiss Architectural Split */}
        <section className="border-b border-[#DCDCD6] bg-hris-grid">
          <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6] px-4 sm:px-8 py-14 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-white border border-[#0A0A0A] text-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.06em]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Aplikasi HRIS & Absensi Berbasis Gemini AI</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.04em] text-[#0A0A0A] leading-[1.04]">
                  Kelola Absensi, Cuti & Sentimen Tim dalam{' '}
                  <span className="underline decoration-2 underline-offset-8 decoration-[#0A0A0A]">
                    Satu Ekosistem HRIS
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#52524E] leading-relaxed max-w-xl">
                  Tinggalkan rekap manual dan spreadsheet yang berantakan. Attendly menyatukan presensi GPS real-time,
                  pengajuan cuti mandiri, persetujuan HRD instan, dan analisis laporan kerja harian otomatis.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to={isLoggedIn ? dashboardPath : '/login'}
                    className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] transition-colors"
                  >
                    <span>{isLoggedIn ? 'Buka Dashboard' : 'Login ke Portal HRIS'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  {isLoggedIn ? (
                    <button
                      type="button"
                      onClick={handleSwitchAccount}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-[#ECECE8] border border-[#0A0A0A] text-[#0A0A0A] text-xs font-mono uppercase tracking-[0.06em] transition-colors cursor-pointer"
                    >
                      Login Akun Lain
                    </button>
                  ) : (
                    <Link
                      to="/register"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-[#ECECE8] border border-[#0A0A0A] text-[#0A0A0A] text-xs font-mono uppercase tracking-[0.06em] transition-colors"
                    >
                      Daftar Akun Karyawan
                    </Link>
                  )}
                </div>

                <div className="pt-4 border-t border-[#DCDCD6] flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono uppercase tracking-[0.04em] text-[#52524E]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A]" />
                    Presensi GPS Akurat
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A]" />
                    Notifikasi Socket.io Real-Time
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A]" />
                    AI Work Sentiment Insights
                  </span>
                </div>
              </div>

              {/* Right Specimen Mockup Preview — Hairline Grid Module */}
              <div className="lg:col-span-5">
                <div className="border border-[#0A0A0A] bg-white">
                  {/* Window Header */}
                  <div className="px-4 py-3 border-b border-[#DCDCD6] bg-[#FAFAF8] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-[#0A0A0A]" />
                      <span className="w-2 h-2 border border-[#0A0A0A]" />
                      <span className="w-2 h-2 border border-[#0A0A0A]" />
                    </div>
                    <span className="text-[11px] font-mono text-[#52524E]">
                      attendly-hris / real-time-command
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-mono font-semibold bg-[#0A0A0A] text-[#F4F4F1] uppercase tracking-[0.06em]">
                      LIVE SYNC
                    </span>
                  </div>

                  {/* Mockup Content Grid */}
                  <div className="grid grid-cols-3 gap-px bg-[#DCDCD6] border-b border-[#DCDCD6]">
                    <div className="p-4 bg-white">
                      <p className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#787872]">
                        Total Karyawan
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-2 font-display tracking-tight">
                        128
                      </p>
                      <p className="text-[11px] font-mono text-[#52524E] mt-1">Aktif Terdaftar</p>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#787872]">
                        Hadir Hari Ini
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-emerald-700 mt-2 font-display tracking-tight">
                        119
                      </p>
                      <p className="text-[11px] font-mono text-[#52524E] mt-1">93% Kehadiran</p>
                    </div>
                    <div className="p-4 bg-white">
                      <p className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#787872]">
                        Sentimen Positif
                      </p>
                      <p className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] mt-2 font-display tracking-tight">
                        88%
                      </p>
                      <p className="text-[11px] font-mono text-[#52524E] mt-1">Gemini AI Score</p>
                    </div>
                  </div>

                  <div className="p-5 space-y-4 bg-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
                          <BrainCircuit className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#0A0A0A]">Ringkasan AI Harian</p>
                          <p className="text-[11px] font-mono text-[#787872]">Analisis otomatis saat Clock-Out</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase bg-emerald-50 text-emerald-800 border border-emerald-300">
                        POSITIF
                      </span>
                    </div>
                    <p className="text-xs text-[#52524E] leading-relaxed bg-[#FAFAF8] p-3.5 border border-[#DCDCD6] font-mono">
                      “Menyelesaikan integrasi modul approval cuti dan verifikasi lokasi GPS karyawan tepat waktu
                      tanpa hambatan.”
                    </p>
                  </div>

                  <div className="px-5 py-3.5 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-between border-t border-[#0A0A0A]">
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-3.5 h-3.5 text-[#DCDCD6]" />
                      <span className="text-[11px] font-mono">
                        Pengajuan Cuti & Izin diproses instan via notifikasi real-time
                      </span>
                    </div>
                    <span className="text-[11px] font-mono font-bold pl-3">0.2s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights Strip — Contiguous 1px Hairline Strip */}
        <section className="border-b border-[#DCDCD6] bg-white">
          <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#DCDCD6]">
              <div className="bg-white p-6 sm:p-8 flex flex-col justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#787872]">01 // PRESENSI</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] font-display">100%</p>
                <p className="text-xs text-[#52524E]">Pencatatan Lokasi GPS Real-Time</p>
              </div>
              <div className="bg-white p-6 sm:p-8 flex flex-col justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#787872]">02 // ENGINE</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] font-display">Gemini AI</p>
                <p className="text-xs text-[#52524E]">Analisis Sentimen & Feedback Harian</p>
              </div>
              <div className="bg-white p-6 sm:p-8 flex flex-col justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#787872]">03 // SYNC</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] font-display">Real-Time</p>
                <p className="text-xs text-[#52524E]">Sinkronisasi Approval Cuti & Izin</p>
              </div>
              <div className="bg-white p-6 sm:p-8 flex flex-col justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#787872]">04 // PORTAL</span>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] font-display">2 Portal</p>
                <p className="text-xs text-[#52524E]">Terpadu untuk Karyawan & Tim HRD</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core HRIS Ecosystem Section — Contiguous 1px Modular Grid */}
        <section id="fitur" className="border-b border-[#DCDCD6]">
          <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6]">
            <div className="px-4 sm:px-8 py-14 sm:py-16 border-b border-[#DCDCD6] grid grid-cols-1 lg:grid-cols-12 gap-6 items-end bg-[#F4F4F1]">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-block text-[11px] font-mono uppercase tracking-[0.08em] text-[#52524E]">
                  [01] — Ekosistem HRIS Lengkap
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-[-0.03em] leading-[1.08]">
                  Semua Kebutuhan Operasional Kehadiran & HR dalam Satu Tempat
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-[#52524E] leading-relaxed">
                  Dirancang untuk menghilangkan pencatatan manual, mempercepat persetujuan izin, dan memberi visibilitas
                  penuh bagi tim HRD.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#DCDCD6]">
              {FEATURES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group p-6 sm:p-8 bg-white hover:bg-[#FAFAF8] transition-colors flex flex-col justify-between space-y-8"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono text-[#787872]">
                          0{idx + 1}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-[0.06em] text-[#52524E] bg-[#F4F4F1] px-2.5 py-1 border border-[#DCDCD6]">
                          {item.badge}
                        </span>
                      </div>

                      <div className="w-10 h-10 border border-[#0A0A0A] bg-white group-hover:bg-[#0A0A0A] group-hover:text-[#F4F4F1] flex items-center justify-center text-[#0A0A0A] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-[#0A0A0A] tracking-tight">{item.title}</h3>
                        <p className="text-sm text-[#52524E] leading-relaxed">{item.description}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#ECECE8] flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.06em] text-[#787872] group-hover:text-[#0A0A0A] transition-colors">
                      <span>Modul Terintegrasi</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works (3 Steps) */}
        <section id="cara-kerja" className="border-b border-[#DCDCD6] bg-white">
          <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6]">
            <div className="px-4 sm:px-8 py-14 border-b border-[#DCDCD6] flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52524E]">
                  [02] — Alur Kerja Terstruktur
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-[-0.03em]">
                  Mulai Operasional HRIS dalam 3 Langkah Mudah
                </h2>
              </div>
              <span className="text-xs font-mono text-[#787872] uppercase tracking-[0.06em]">
                SEQUENCE // 01 → 03
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#DCDCD6]">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 sm:p-8 bg-white space-y-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center px-2.5 py-1 bg-[#0A0A0A] text-[#F4F4F1] font-mono text-[11px] font-semibold uppercase tracking-[0.06em]">
                        LANGKAH {item.step}
                      </span>
                      <span className="font-mono text-2xl font-bold text-[#DCDCD6]">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0A0A0A] tracking-tight">{item.title}</h3>
                    <p className="text-sm text-[#52524E] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Role-Based Portal Split — High-Contrast Dual Monochrome */}
        <section id="portal" className="border-b border-[#DCDCD6] bg-[#F4F4F1]">
          <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6]">
            <div className="px-4 sm:px-8 py-10 border-b border-[#DCDCD6]">
              <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52524E]">
                [03] — Arsitektur Portal Berbasis Peran
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#DCDCD6]">
              {/* Light Block: ESS */}
              <div className="p-8 sm:p-12 bg-white space-y-6 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="inline-flex items-center px-2.5 py-1 bg-[#F4F4F1] border border-[#0A0A0A] text-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.06em]">
                    Employee Self-Service (ESS)
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
                    Portal Mandiri Karyawan
                  </h3>
                  <p className="text-sm text-[#52524E] leading-relaxed">
                    Dirancang ringkas dan cepat agar karyawan dapat menyelesaikan presensi harian serta pengajuan izin
                    dalam hitungan detik.
                  </p>
                  <ul className="space-y-3 text-sm text-[#0A0A0A] pt-2 border-t border-[#ECECE8]">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] shrink-0" />
                      Clock-In & Clock-Out dengan verifikasi koordinat GPS
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] shrink-0" />
                      Form pengajuan Sakit, Izin & Cuti dengan cek sisa kuota
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] shrink-0" />
                      Riwayat absensi & status approval real-time
                    </li>
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#0A0A0A] bg-white hover:bg-[#0A0A0A] hover:text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] text-[#0A0A0A] transition-colors"
                  >
                    <span>Login Portal Karyawan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Dark Contrast Block: HRD Command Center */}
              <div className="p-8 sm:p-12 bg-[#0A0A0A] text-[#F4F4F1] space-y-6 flex flex-col justify-between">
                <div className="space-y-5">
                  <div className="inline-flex items-center px-2.5 py-1 bg-[#181816] border border-[#52524E] text-[#F4F4F1] text-[11px] font-mono uppercase tracking-[0.06em]">
                    HRD Command Center
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4F4F1] tracking-tight">
                    Dashboard Pengawasan HRD
                  </h3>
                  <p className="text-sm text-[#A3A39E] leading-relaxed">
                    Kontrol penuh bagi tim HR untuk memonitor kehadiran harian, mengelola akun karyawan, serta memproses
                    permohonan cuti.
                  </p>
                  <ul className="space-y-3 text-sm text-[#E5E5E0] pt-2 border-t border-[#262624]">
                    <li className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#F4F4F1] shrink-0" />
                      Statistik kehadiran & distribusi sentimen AI perusahaan
                    </li>
                    <li className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#F4F4F1] shrink-0" />
                      Persetujuan (Approve / Reject) cuti & izin dengan notifikasi instan
                    </li>
                    <li className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#F4F4F1] shrink-0" />
                      Manajemen direktori & detail kuota cuti seluruh karyawan
                    </li>
                  </ul>
                </div>

                <div className="pt-4">
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#F4F4F1] hover:bg-white text-[#0A0A0A] text-xs font-mono uppercase tracking-[0.06em] transition-colors"
                  >
                    <span>Login Dashboard HRD</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section — Index List */}
        <section id="faq" className="border-b border-[#DCDCD6] bg-white">
          <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6] px-4 sm:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4 space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52524E]">
                  [04] — Pertanyaan Umum
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
                  Informasi Seputar Platform Attendly HRIS
                </h2>
              </div>

              <div className="lg:col-span-8 border-t border-[#DCDCD6]">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="border-b border-[#DCDCD6]">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAFAF8] px-2 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-mono font-semibold text-[#787872]">
                            0{idx + 1}
                          </span>
                          <span className="text-sm sm:text-base font-semibold text-[#0A0A0A]">{item.q}</span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#0A0A0A] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-2 pl-10 pb-5 text-sm text-[#52524E] leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Conversion CTA */}
        <section className="border-b border-[#DCDCD6] bg-[#F4F4F1]">
          <div className="max-w-[1360px] mx-auto border-x border-[#DCDCD6] px-4 sm:px-8 py-16 sm:py-20">
            <div className="border border-[#0A0A0A] bg-white p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#787872]">
                  READY TO DEPLOY // PORTAL ACCESS
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-[-0.03em]">
                  Siap Mengelola Absensi & Tim dengan Lebih Cerdas?
                </h2>
                <p className="text-sm sm:text-base text-[#52524E] leading-relaxed">
                  Masuk ke portal karyawan atau dashboard HRD sekarang untuk mulai mencatat kehadiran dan memantau
                  performa harian secara real-time.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  to={isLoggedIn ? dashboardPath : '/login'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] transition-colors"
                >
                  <span>{isLoggedIn ? 'Buka Dashboard' : 'Login Sekarang'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {!isLoggedIn && (
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-white hover:bg-[#ECECE8] border border-[#0A0A0A] text-[#0A0A0A] text-xs font-mono uppercase tracking-[0.06em] transition-colors"
                  >
                    Buat Akun Karyawan
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 108.supply Signature "Big Type in Footer" */}
      <footer className="bg-[#0A0A0A] text-[#F4F4F1]">
        <div className="max-w-[1360px] mx-auto border-x border-[#262624] px-4 sm:px-8 pt-12 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#262624]">
            <div className="md:col-span-2 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="text-base font-bold tracking-[-0.03em] font-display uppercase text-[#F4F4F1]">
                  Attendly<sup className="text-[9px] font-mono ml-0.5">™</sup>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.08em] bg-[#181816] text-[#A3A39E] border border-[#262624]">
                  HRIS AI
                </span>
              </div>
              <p className="text-xs text-[#A3A39E] max-w-sm leading-relaxed">
                Platform HRIS & Manajemen Presensi Berbasis AI untuk perusahaan modern. Pencatatan lokasi GPS, manajemen
                cuti, dan analisis sentimen harian dalam satu portal terpadu.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#787872]">Navigasi</h4>
              <ul className="space-y-2 text-xs font-mono text-[#D4D4CE]">
                <li>
                  <a href="#fitur" className="hover:text-white transition-colors">
                    01 / Fitur HRIS
                  </a>
                </li>
                <li>
                  <a href="#cara-kerja" className="hover:text-white transition-colors">
                    02 / Cara Kerja
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    03 / Pertanyaan Umum
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#787872]">Akses Portal</h4>
              <ul className="space-y-2 text-xs font-mono text-[#D4D4CE]">
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Login Karyawan & HRD
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white transition-colors">
                    Registrasi Akun Baru
                  </Link>
                </li>
                <li>
                  <Link to="/forgot-password" className="hover:text-white transition-colors">
                    Reset Password
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#787872] border-b border-[#262624]">
            <p>© {new Date().getFullYear()} Attendly HRIS AI. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowGrid((prev) => !prev)}
                className="text-[#D4D4CE] hover:text-white uppercase tracking-[0.06em] cursor-pointer"
              >
                {showGrid ? 'Hide the grid' : 'Show me the grid'}
              </button>
              <span>•</span>
              <span>HRIS System v1.0</span>
            </div>
          </div>

          {/* Big Type Footer Wordmark */}
          <div className="pt-8 pb-2 overflow-hidden select-none">
            <p className="text-[15vw] sm:text-[11vw] lg:text-[9.5rem] font-extrabold tracking-[-0.05em] leading-[0.82] text-[#F4F4F1] font-display uppercase text-center">
              ATTENDLY<span className="text-[#52524E]">™</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
