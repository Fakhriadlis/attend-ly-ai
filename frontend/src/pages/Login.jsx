import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import api from '../api/axios';
import BrandLogo from '../components/BrandLogo';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
      const response = await api.post('/login', formData);
      const { access_token } = response.data;

      localStorage.setItem('access_token', access_token);

      const profileRes = await api.get('/my-profile');

      const { id, _id, name, role } = profileRes.data.data;

      localStorage.setItem('user_id', id || _id);
      localStorage.setItem('user_name', name);
      localStorage.setItem('user_role', role);

      toast.success(`Selamat datang kembali, ${name}!`);

      if (role?.toLowerCase() === 'hrd') {
        navigate('/hrd/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      const msg = !err.response
        ? 'Tidak dapat terhubung ke server backend. Pastikan koneksi internet atau server aktif.'
        : err.response?.data?.message || 'Email atau password salah.';
      setErrorMsg(msg);

      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F4F4F1] text-[#0A0A0A] flex items-center justify-center p-4 sm:p-8 bg-hris-grid">
      <div className="w-full max-w-5xl border border-[#0A0A0A] bg-white grid grid-cols-1 lg:grid-cols-12 animate-fade-up">
        {/* Left Architectural Showcase Panel */}
        <div className="hidden lg:flex lg:col-span-6 flex-col justify-between p-10 bg-[#FAFAF8] border-r border-[#DCDCD6]">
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
                Satu Portal HRIS Terpusat untuk Tim Modern.
              </h2>
              <p className="text-sm text-[#52524E] mt-3 leading-relaxed">
                Pantau kehadiran real-time, proses cuti & izin lebih cepat, dan dapatkan insight sentimen tim berbasis
                Gemini AI.
              </p>
            </div>
          </div>

          <div className="space-y-px bg-[#DCDCD6] border border-[#DCDCD6] mt-8">
            <div className="p-4 bg-white flex items-start gap-3">
              <div className="w-8 h-8 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0A0A0A]">Absensi GPS Real-Time</p>
                <p className="text-[11px] text-[#52524E] mt-0.5">
                  Verifikasi lokasi & alamat otomatis saat karyawan melakukan Clock-In.
                </p>
              </div>
            </div>

            <div className="p-4 bg-white flex items-start gap-3">
              <div className="w-8 h-8 border border-[#0A0A0A] text-[#0A0A0A] flex items-center justify-center shrink-0">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0A0A0A]">Analisis Sentimen Gemini AI</p>
                <p className="text-[11px] text-[#52524E] mt-0.5">
                  Ringkasan laporan kerja harian otomatis untuk mendukung keputusan HRD.
                </p>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#FAFAF8] flex items-center gap-5 text-[11px] font-mono uppercase tracking-[0.05em] text-[#52524E]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0A0A0A]" />
                Role-Based Access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0A0A0A]" />
                Live Socket Sync
              </span>
            </div>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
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

          <div className="mb-8">
            <span className="inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-[0.08em] bg-[#F4F4F1] text-[#0A0A0A] border border-[#0A0A0A] mb-3">
              Portal Autentikasi
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-[-0.03em]">
              Masuk ke Attendly
            </h1>
            <p className="text-sm text-[#52524E] mt-1.5">
              Masukkan email dan password akun Karyawan atau HRD Anda.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-5 p-3.5 bg-rose-50 border border-rose-600 text-rose-800 text-xs font-mono">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#787872] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@perusahaan.com"
                  required
                  className="w-full h-12 pl-10 pr-4 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A]">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] font-mono text-[#52524E] hover:text-[#0A0A0A] underline underline-offset-4 transition-colors"
                >
                  Lupa Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#787872] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Masukkan password"
                  required
                  className="w-full h-12 pl-10 pr-11 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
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
              className="group w-full h-12 mt-2 inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#262624] text-xs font-mono uppercase tracking-[0.06em] text-[#F4F4F1] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>{loading ? 'Memproses...' : 'Masuk ke Portal'}</span>
              {!loading && (
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              )}
            </button>
          </form>

          <p className="mt-7 pt-5 border-t border-[#ECECE8] text-center text-xs text-[#52524E]">
            Belum memiliki akun karyawan?{' '}
            <Link to="/register" className="text-[#0A0A0A] font-semibold underline underline-offset-4 hover:text-[#52524E]">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
