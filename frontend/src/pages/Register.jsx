import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';
import api from '../api/axios';
import BrandLogo from '../components/BrandLogo';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'karyawan',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      await api.post('/register', formData);

      toast.success('Registrasi Berhasil!', {
        description: 'Silakan login dengan akun yang telah dibuat.',
      });

      navigate('/login');
    } catch (error) {
      const msg = error.response?.data?.message || 'Gagal melakukan registrasi.';
      setErrorMsg(msg);

      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F4F4F1] text-[#0A0A0A] flex items-center justify-center p-4 sm:p-8 bg-hris-grid">
      <div className="w-full max-w-5xl border border-[#0A0A0A] bg-white grid grid-cols-1 lg:grid-cols-12 animate-fade-up">
        {/* Left Architectural Info Panel */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-10 bg-[#FAFAF8] border-r border-[#DCDCD6]">
          <div className="space-y-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.06em] text-[#52524E] hover:text-[#0A0A0A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda</span>
            </Link>

            <div>
              <BrandLogo size="lg" />
              <h2 className="text-3xl font-extrabold text-[#0A0A0A] mt-6 leading-[1.1] tracking-[-0.03em]">
                Onboarding Karyawan dalam Hitungan Detik.
              </h2>
              <p className="text-sm text-[#52524E] mt-3 leading-relaxed">
                Daftarkan akun karyawan Anda untuk langsung mengakses fitur presensi GPS, laporan kerja harian AI, dan
                pengajuan cuti mandiri.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#DCDCD6]">
            <div className="flex items-center gap-2.5 text-xs text-[#0A0A0A]">
              <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] shrink-0" />
              <span>Kuota cuti tahunan terkelola otomatis</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#0A0A0A]">
              <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] shrink-0" />
              <span>Riwayat presensi & approval tersimpan aman</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[#0A0A0A]">
              <CheckCircle2 className="w-4 h-4 text-[#0A0A0A] shrink-0" />
              <span>Notifikasi real-time langsung ke akun Anda</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          <div className="lg:hidden mb-6 pb-4 border-b border-[#DCDCD6] flex items-center justify-between">
            <BrandLogo size="sm" />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.05em] text-[#52524E] hover:text-[#0A0A0A]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </Link>
          </div>

          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.08em] bg-[#F4F4F1] text-[#0A0A0A] border border-[#0A0A0A] mb-3">
                <UserPlus className="w-3 h-3" />
                Registrasi Karyawan
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-[-0.03em]">
                Buat Akun Attendly
              </h1>
              <p className="text-sm text-[#52524E] mt-1">
                Lengkapi data diri berikut untuk mulai menggunakan portal HRIS.
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="mb-5 p-3.5 bg-rose-50 border border-rose-600 text-rose-800 text-xs font-mono">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#787872] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  name="name"
                  placeholder="Contoh: Budi Santoso"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-12 pl-10 pr-4 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] focus:outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#787872] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  placeholder="nama@perusahaan.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-12 pl-10 pr-4 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] focus:outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#787872] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Minimal 6 karakter"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full h-12 pl-10 pr-11 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] focus:outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#787872] hover:text-[#0A0A0A] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group w-full h-12 mt-2 inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{loading ? 'Memproses Registrasi...' : 'Daftar Sekarang'}</span>
              {!loading && (
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              )}
            </button>
          </form>

          <p className="mt-7 pt-5 border-t border-[#ECECE8] text-xs text-center text-[#52524E]">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-[#0A0A0A] font-semibold underline underline-offset-4 hover:text-[#52524E]">
              Login di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
