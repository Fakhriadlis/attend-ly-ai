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
    <div className="min-h-screen w-full bg-[#080B12] text-slate-100 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <div className="absolute -top-32 -left-24 w-96 h-96 bg-blue-600/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -right-24 w-96 h-96 bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="w-full max-w-5xl rounded-3xl border border-slate-800/90 bg-[#0F1420] shadow-2xl shadow-black/70 overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10 animate-fade-up">
        {/* Left HRIS Enterprise Showcase Panel */}
        <div className="hidden lg:flex lg:col-span-6 flex-col justify-between p-10 bg-[#0B0F19] border-r border-slate-800/80 bg-hris-grid relative overflow-hidden">
          <div className="space-y-6 relative z-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda</span>
            </Link>

            <div>
              <BrandLogo size="lg" />
              <h2 className="text-2xl font-extrabold text-white mt-6 leading-snug tracking-tight">
                Satu Portal HRIS Terpusat untuk Tim Modern.
              </h2>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                Pantau kehadiran real-time, proses cuti & izin lebih cepat, dan dapatkan insight sentimen tim berbasis
                Gemini AI.
              </p>
            </div>
          </div>

          <div className="space-y-3 relative z-10 pt-8">
            <div className="p-4 rounded-2xl bg-[#0F1420]/90 border border-slate-800 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-100">Absensi GPS Real-Time</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Verifikasi lokasi & alamat otomatis saat karyawan melakukan Clock-In.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#0F1420]/90 border border-slate-800 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0">
                <BrainCircuit className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-100">Analisis Sentimen Gemini AI</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Ringkasan laporan kerja harian otomatis untuk mendukung keputusan HRD.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Role-Based Access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Live Socket Sync
              </span>
            </div>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="lg:hidden mb-6 flex items-center justify-between">
            <BrandLogo size="sm" />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </Link>
          </div>

          <div className="mb-8">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-3">
              Portal Autentikasi
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Masuk ke Attendly
            </h1>
            <p className="text-sm text-slate-400 mt-1.5">
              Masukkan email dan password akun Karyawan atau HRD Anda.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@perusahaan.com"
                  required
                  className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#0B0F19] border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 hover:underline transition-colors"
                >
                  Lupa Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Masukkan password"
                  required
                  className="w-full h-12 pl-10 pr-11 rounded-xl bg-[#0B0F19] border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group w-full h-12 mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white transition-all shadow-lg shadow-blue-600/25 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>{loading ? 'Memproses...' : 'Masuk ke Portal'}</span>
              {!loading && (
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-xs text-slate-400">
            Belum memiliki akun karyawan?{' '}
            <Link to="/register" className="text-blue-400 font-semibold hover:text-blue-300 hover:underline">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
