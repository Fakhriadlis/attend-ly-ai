import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, KeyRound, Lock, Mail } from 'lucide-react';
import api from '../api/axios';
import BrandLogo from '../components/BrandLogo';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('Konfirmasi password baru tidak cocok!');
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error('Password minimal 6 karakter!');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/forgot-password', {
        email: formData.email,
        newPassword: formData.newPassword,
      });

      toast.success(response.data.message || 'Password berhasil diperbarui!');
      navigate('/login');
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal me-reset password.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F4F4F1] text-[#0A0A0A] flex items-center justify-center p-4 sm:p-6 bg-hris-grid">
      <div className="w-full max-w-md border border-[#0A0A0A] bg-white p-6 sm:p-8 animate-fade-up">
        <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#DCDCD6]">
          <BrandLogo size="sm" showBadge={false} />
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.06em] text-[#52524E] hover:text-[#0A0A0A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Login
          </Link>
        </div>

        <div className="mb-6 space-y-2.5">
          <div className="w-10 h-10 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
            <KeyRound className="w-4 h-4" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0A0A0A] tracking-[-0.03em] pt-1">
            Reset Password
          </h1>
          <p className="text-xs text-[#52524E] leading-relaxed">
            Masukkan email akun Anda yang terdaftar dan tetapkan password baru.
          </p>
        </div>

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
                className="w-full h-11 pl-10 pr-4 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
              Password Baru
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#787872] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Minimal 6 karakter"
                required
                className="w-full h-11 pl-10 pr-4 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
              Konfirmasi Password Baru
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#787872] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Ulangi password baru"
                required
                className="w-full h-11 pl-10 pr-4 bg-[#FAFAF8] border border-[#DCDCD6] text-sm text-[#0A0A0A] placeholder:text-[#787872] outline-none focus:border-[#0A0A0A] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group w-full h-11 mt-2 inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#262624] text-xs font-mono uppercase tracking-[0.06em] text-[#F4F4F1] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>{loading ? 'Memproses...' : 'Perbarui Password'}</span>
            {!loading && (
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
