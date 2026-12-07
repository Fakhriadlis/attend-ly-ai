import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AlertCircle, ArrowLeft, CalendarDays, Hash, LogOut, Mail, ShieldCheck } from 'lucide-react';
import api from '../api/axios';
import BrandLogo from '../components/BrandLogo';

const UserProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setErrorMsg('');

        const response = await api.get('/my-profile');
        setProfile(response.data.data);
      } catch (error) {
        const msg = error.response?.data?.message || 'Gagal mengambil data profil.';
        setErrorMsg(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    toast.success('Berhasil logout.');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F4F1] text-[#0A0A0A] flex items-center justify-center">
        <div className="flex items-center space-x-3 border border-[#0A0A0A] bg-white px-5 py-3">
          <div className="w-4 h-4 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono uppercase tracking-[0.06em] text-[#0A0A0A]">
            Memuat profil akun...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F4F1] text-[#0A0A0A] p-4 sm:p-8 bg-hris-grid">
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-up">
        <div className="flex items-center justify-between bg-white border border-[#0A0A0A] px-5 py-3.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-xs font-mono uppercase tracking-[0.06em] text-[#52524E] hover:text-[#0A0A0A] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#0A0A0A]" />
            <span>Kembali</span>
          </button>
          <BrandLogo size="sm" />
        </div>

        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-600 text-rose-800 text-xs font-mono flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {profile && (
          <div className="bg-white border border-[#0A0A0A] p-6 sm:p-8 space-y-7">
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-[#DCDCD6]">
              <div className="w-20 h-20 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center text-3xl font-extrabold font-display">
                {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="text-center sm:text-left space-y-1.5">
                <h2 className="text-2xl font-extrabold text-[#0A0A0A] tracking-tight">
                  {profile.name}
                </h2>
                <p className="text-xs font-mono text-[#52524E] inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#787872]" />
                  {profile.email}
                </p>
                <div className="pt-1">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-[0.08em] border ${
                      profile.role === 'hrd'
                        ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#F4F4F1]'
                        : 'bg-[#F4F4F1] border-[#0A0A0A] text-[#0A0A0A]'
                    }`}
                  >
                    <ShieldCheck className="w-3 h-3" />
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#DCDCD6] border border-[#DCDCD6]">
              <div className="bg-[#FAFAF8] p-5 space-y-1.5">
                <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.08em] text-[#787872] flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  ID Pengguna
                </p>
                <p className="text-lg font-mono font-bold text-[#0A0A0A]">#{profile.id}</p>
              </div>

              <div className="bg-[#FAFAF8] p-5 space-y-1.5">
                <p className="text-[10px] font-mono font-semibold uppercase tracking-[0.08em] text-[#787872] flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  Sisa Kuota Cuti
                </p>
                <p className="text-lg font-mono font-bold text-emerald-700">
                  {profile.leaveQuota ?? 0} Hari
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-3.5 bg-white hover:bg-[#0A0A0A] border border-[#0A0A0A] text-[#0A0A0A] hover:text-[#F4F4F1] text-xs font-mono font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout dari Akun</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
