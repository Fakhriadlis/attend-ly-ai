import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BellRing,
  BrainCircuit,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Clock,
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
    <div className="min-h-screen bg-[#080B12] text-slate-100 flex flex-col">
      {/* Sticky Enterprise Dark Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#080B12]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg">
            <BrandLogo />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#fitur" className="hover:text-white transition-colors">
              Fitur HRIS
            </a>
            <a href="#cara-kerja" className="hover:text-white transition-colors">
              Cara Kerja
            </a>
            <a href="#portal" className="hover:text-white transition-colors">
              Portal & HRD
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <button
                  type="button"
                  onClick={handleSwitchAccount}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/70 transition-all cursor-pointer"
                >
                  Login Akun Lain
                </button>
                <button
                  type="button"
                  onClick={() => navigate(dashboardPath)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/25 cursor-pointer"
                >
                  <span>Buka Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-300 hover:text-white hover:bg-slate-800/70 transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/25"
                >
                  <span>Daftar Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#0B0F19] px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-medium text-slate-300">
              <a href="#fitur" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-white">
                Fitur HRIS
              </a>
              <a href="#cara-kerja" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-white">
                Cara Kerja
              </a>
              <a href="#portal" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-white">
                Portal & HRD
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-white">
                FAQ
              </a>
            </div>
            <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
              {isLoggedIn ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate(dashboardPath)}
                    className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold text-center cursor-pointer"
                  >
                    Buka Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={handleSwitchAccount}
                    className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-200 text-sm font-semibold text-center cursor-pointer"
                  >
                    Login Akun Lain
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="w-full py-2.5 rounded-xl border border-slate-700 text-slate-200 text-sm font-semibold text-center"
                  >
                    Login ke Portal
                  </Link>
                  <Link
                    to="/register"
                    className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold text-center"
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
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-800/80 bg-hris-grid">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-blue-600/15 blur-[130px] rounded-full pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Aplikasi HRIS & Absensi Berbasis Gemini AI</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
                  Kelola Absensi, Cuti & Sentimen Tim dalam{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    Satu Ekosistem HRIS
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
                  Tinggalkan rekap manual dan spreadsheet yang berantakan. Attendly menyatukan presensi GPS real-time,
                  pengajuan cuti mandiri, persetujuan HRD instan, dan analisis laporan kerja harian otomatis.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={isLoggedIn ? dashboardPath : '/login'}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/25"
                  >
                    <span>{isLoggedIn ? 'Buka Dashboard' : 'Login ke Portal HRIS'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  {isLoggedIn ? (
                    <button
                      type="button"
                      onClick={handleSwitchAccount}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F1420] hover:bg-[#151C2C] border border-slate-700/80 text-slate-200 text-sm font-semibold transition-all cursor-pointer"
                    >
                      Login Akun Lain
                    </button>
                  ) : (
                    <Link
                      to="/register"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F1420] hover:bg-[#151C2C] border border-slate-700/80 text-slate-200 text-sm font-semibold transition-all"
                    >
                      Daftar Akun Karyawan
                    </Link>
                  )}
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Presensi GPS Akurat
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Notifikasi Socket.io Real-Time
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    AI Work Sentiment Insights
                  </span>
                </div>
              </div>

              {/* Right Dark HRIS Dashboard Mockup Preview */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-800 bg-[#0F1420]/95 shadow-2xl shadow-black/60 overflow-hidden">
                  {/* Window Header */}
                  <div className="px-4 py-3 border-b border-slate-800 bg-[#0B0F19] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      attendly-hris / real-time-command
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      LIVE SYNC
                    </span>
                  </div>

                  {/* Mockup Content */}
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-slate-800/90">
                        <p className="text-[11px] text-slate-400 font-medium">Total Karyawan</p>
                        <p className="text-2xl font-bold text-white mt-1 font-display">128</p>
                        <p className="text-[10px] text-blue-400 mt-1">Aktif Terdaftar</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-emerald-500/20">
                        <p className="text-[11px] text-emerald-400 font-medium">Hadir Hari Ini</p>
                        <p className="text-2xl font-bold text-emerald-300 mt-1 font-display">119</p>
                        <p className="text-[10px] text-slate-400 mt-1">93% Kehadiran</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#0B0F19] border border-cyan-500/20">
                        <p className="text-[11px] text-cyan-400 font-medium">Sentimen Positif</p>
                        <p className="text-2xl font-bold text-cyan-300 mt-1 font-display">88%</p>
                        <p className="text-[10px] text-slate-400 mt-1">Gemini AI Score</p>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800/90 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                            <BrainCircuit className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-100">Ringkasan AI Harian</p>
                            <p className="text-[11px] text-slate-400">Analisis otomatis saat Clock-Out</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                          POSITIF
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed bg-[#0F1420] p-3 rounded-lg border border-slate-800/80">
                        “Menyelesaikan integrasi modul approval cuti dan verifikasi lokasi GPS karyawan tepat waktu
                        tanpa hambatan.”
                      </p>
                    </div>

                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-blue-600/15 to-cyan-500/10 border border-blue-500/25">
                      <div className="flex items-center gap-2.5">
                        <Clock className="w-4 h-4 text-blue-400" />
                        <span className="text-xs font-medium text-slate-200">
                          Pengajuan Cuti & Izin diproses instan via notifikasi real-time
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-cyan-300 font-semibold">0.2s</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights Strip */}
        <section className="border-b border-slate-800/80 bg-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-2xl font-extrabold text-white font-display">100%</p>
                <p className="text-xs text-slate-400 mt-1">Pencatatan Lokasi GPS Real-Time</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-blue-400 font-display">Gemini AI</p>
                <p className="text-xs text-slate-400 mt-1">Analisis Sentimen & Feedback Harian</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-cyan-400 font-display">Real-Time</p>
                <p className="text-xs text-slate-400 mt-1">Sinkronisasi Approval Cuti & Izin</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-emerald-400 font-display">2 Portal</p>
                <p className="text-xs text-slate-400 mt-1">Terpadu untuk Karyawan & Tim HRD</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core HRIS Ecosystem Section */}
        <section id="fitur" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Ekosistem HRIS Lengkap
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Semua Kebutuhan Operasional Kehadiran & HR dalam Satu Tempat
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Dirancang untuk menghilangkan pencatatan manual, mempercepat persetujuan izin, dan memberi visibilitas
              penuh bagi tim HRD.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group p-6 rounded-2xl bg-[#0F1420] border border-slate-800/90 hover:border-blue-500/40 transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400 bg-[#0B0F19] px-2.5 py-1 rounded-full border border-slate-800">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works (3 Steps) */}
        <section id="cara-kerja" className="py-20 border-y border-slate-800/80 bg-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Alur Kerja Terstruktur
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Mulai Operasional HRIS dalam 3 Langkah Mudah
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-[#0F1420] border border-slate-800/90 space-y-4 relative"
                >
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-blue-600/15 border border-blue-500/30 text-blue-400 font-mono text-xs font-bold">
                    LANGKAH {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Role-Based Portal Split */}
        <section id="portal" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-[#0F1420] border border-slate-800/90 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-semibold">
                Employee Self-Service (ESS)
              </div>
              <h3 className="text-2xl font-bold text-white">Portal Mandiri Karyawan</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Dirancang ringkas dan cepat agar karyawan dapat menyelesaikan presensi harian serta pengajuan izin dalam
                hitungan detik.
              </p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  Clock-In & Clock-Out dengan verifikasi koordinat GPS
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  Form pengajuan Sakit, Izin & Cuti dengan cek sisa kuota
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  Riwayat absensi & status approval real-time
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <span>Login Portal Karyawan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#0F1420] border border-cyan-500/25 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-semibold">
                HRD Command Center
              </div>
              <h3 className="text-2xl font-bold text-white">Dashboard Pengawasan HRD</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Kontrol penuh bagi tim HR untuk memonitor kehadiran harian, mengelola akun karyawan, serta memproses
                permohonan cuti.
              </p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  Statistik kehadiran & distribusi sentimen AI perusahaan
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  Persetujuan (Approve / Reject) cuti & izin dengan notifikasi instan
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  Manajemen direktori & detail kuota cuti seluruh karyawan
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <span>Login Dashboard HRD</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 border-t border-slate-800/80 bg-[#0B0F19]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Pertanyaan Umum
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Informasi Seputar Platform Attendly HRIS
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[#0F1420] border border-slate-800/90 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#151C2C]/60 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-blue-400">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-slate-100">{item.q}</span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-blue-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm text-slate-400 leading-relaxed border-t border-slate-800/60">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom Conversion CTA */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0B1324] border border-blue-500/25 p-8 sm:p-12 text-center space-y-6">
            <div className="absolute -top-24 right-1/4 w-72 h-72 bg-blue-600/20 blur-[100px] rounded-full pointer-events-none" />
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight relative z-10">
              Siap Mengelola Absensi & Tim dengan Lebih Cerdas?
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto relative z-10">
              Masuk ke portal karyawan atau dashboard HRD sekarang untuk mulai mencatat kehadiran dan memantau performa
              harian secara real-time.
            </p>
            <div className="flex flex-wrap justify-center gap-3 relative z-10">
              <Link
                to={isLoggedIn ? dashboardPath : '/login'}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/25"
              >
                <span>{isLoggedIn ? 'Buka Dashboard' : 'Login Sekarang'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              {!isLoggedIn && (
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B0F19] hover:bg-slate-800 border border-slate-700 text-slate-200 text-sm font-semibold transition-all"
                >
                  Buat Akun Karyawan
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Enterprise Dark Footer */}
      <footer className="border-t border-slate-800/80 bg-[#06090F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800/80">
            <div className="md:col-span-2 space-y-3">
              <BrandLogo />
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Platform HRIS & Manajemen Presensi Berbasis AI untuk perusahaan modern. Pencatatan lokasi GPS, manajemen
                cuti, dan analisis sentimen harian dalam satu portal terpadu.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Navigasi</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <a href="#fitur" className="hover:text-white transition-colors">
                    Fitur HRIS
                  </a>
                </li>
                <li>
                  <a href="#cara-kerja" className="hover:text-white transition-colors">
                    Cara Kerja
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Pertanyaan Umum
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Akses Portal</h4>
              <ul className="space-y-2 text-xs text-slate-400">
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

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Attendly HRIS AI. All rights reserved.</p>
            <p>Dark Enterprise HRIS Workspace</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
