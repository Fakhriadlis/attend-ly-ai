import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner'; 
import api from '../api/axios';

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
      <div className="min-h-screen bg-[#101214] text-[#C7D1DB] flex items-center justify-center font-sans">
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-medium">Memuat profil...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#101214] text-[#C7D1DB] p-4 sm:p-8 font-sans">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-xs font-semibold text-[#596773] hover:text-[#DEE4EA] transition-all flex items-center gap-2 cursor-pointer"
          >
            ← Kembali
          </button>
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
            Attendly Profile
          </span>
        </div>
        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center font-medium">
            ⚠️ {errorMsg}
          </div>
        )}
        {profile && (
          <div className="bg-[#161A1D] border border-[#2C333A] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-8">
            
            {/* HEADER PROFIL & AVATAR */}
            <div className="flex flex-col sm:flex-row items-center gap-5 pb-6 border-b border-[#2C333A]">
              <div className="w-20 h-20 bg-indigo-600/20 border-2 border-indigo-500/40 rounded-full flex items-center justify-center text-3xl font-bold text-indigo-400 shadow-inner">
                {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="text-center sm:text-left space-y-1">
                <h2 className="text-2xl font-extrabold text-[#DEE4EA]">
                  {profile.name}
                </h2>
                <p className="text-xs text-[#596773]">{profile.email}</p>
                <div className="inline-block mt-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    profile.role === 'hrd' 
                      ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400' 
                      : 'bg-indigo-500/10 border border-indigo-500/30 text-indigo-400'
                  }`}>
                    {profile.role}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-[#101214] border border-[#2C333A] p-4 rounded-xl space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#596773]">
                  ID Pengguna
                </p>
                <p className="text-sm font-mono font-medium text-[#DEE4EA]">
                  #{profile.id}
                </p>
              </div>

              <div className="bg-[#101214] border border-[#2C333A] p-4 rounded-xl space-y-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#596773]">
                  Sisa Kuota Cuti
                </p>
                <p className="text-sm font-mono font-bold text-emerald-400">
                  {profile.leaveQuota ?? 0} Hari
                </p>
              </div>

            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleLogout}
                className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                Logout dari Akun
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default UserProfile;