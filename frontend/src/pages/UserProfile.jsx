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
      <div className="min-h-screen bg-[#080B12] text-slate-100 flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium text-slate-300">Memuat profil akun...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-100 p-4 sm:p-8 relative overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-72 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-2xl mx-auto space-y-6 relative z-10 animate-fade-up">
        <div className="flex items-center justify-between bg-[#0F1420] border border-slate-800/90 px-5 py-3.5 rounded-2xl">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-xs font-semibold text-slate-300 hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-blue-400" />
            <span>Kembali</span>
          </button>
          <BrandLogo size="sm" />
        </div>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {profile && (
          <div className="bg-[#0F1420] border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/50 space-y-7">
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-slate-800">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600/25 to-cyan-500/20 border-2 border-blue-500/40 rounded-2xl flex items-center justify-center text-3xl font-extrabold text-blue-300 font-display">
                {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="text-center sm:text-left space-y-1.5">
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  {profile.name}
                </h2>
                <p className="text-xs text-slate-400 inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  {profile.email}
                </p>
                <div className="pt-1">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                      profile.role === 'hrd'
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                        : 'bg-blue-500/10 border-blue-500/30 text-blue-300'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#0B0F19] border border-slate-800/90 p-4 rounded-2xl space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-blue-400" />
                  ID Pengguna
                </p>
                <p className="text-base font-mono font-semibold text-white">#{profile.id}</p>
              </div>

              <div className="bg-[#0B0F19] border border-slate-800/90 p-4 rounded-2xl space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-emerald-400" />
                  Sisa Kuota Cuti
                </p>
                <p className="text-base font-mono font-bold text-emerald-400">
                  {profile.leaveQuota ?? 0} Hari
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-3.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center justify-center gap-2"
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
