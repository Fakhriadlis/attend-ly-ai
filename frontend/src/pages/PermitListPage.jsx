import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AlertCircle, ArrowLeft, FileCheck2, Search } from 'lucide-react';
import api from '../api/axios';
import HrdHeader from '../components/Header';
import PermitTable from '../components/PermirTable';

const PermitListPage = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('user_name') || 'HRD Admin';

  const [permits, setPermits] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const getAuthConfig = useCallback(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      toast.error('Sesi Anda telah berakhir, silakan login kembali.');
      navigate('/login');
      return null;
    }
    return { headers: { access_token: token, Authorization: `Bearer ${token}` } };
  }, [navigate]);

  const fetchPermits = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const config = getAuthConfig();
      if (!config) return;

      const res = await api.get('/hrd/permits', config);
      setPermits(res.data?.data || []);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        toast.error('Akses ditolak atau sesi telah kedaluwarsa.');
        navigate('/login');
        return;
      }
      const msg = err.response?.data?.message || 'Gagal mengambil data permohonan.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [getAuthConfig, navigate]);

  useEffect(() => {
    fetchPermits();
  }, [fetchPermits]);

  const handleUpdatePermitStatus = async (permitId, newStatus) => {
    try {
      setActionLoadingId(permitId);
      setErrorMsg('');
      const config = getAuthConfig();
      if (!config) return;

      const response = await api.patch(`/hrd/permits/${permitId}`, { status: newStatus }, config);

      const msg = response.data?.message || `Berhasil memperbarui status menjadi ${newStatus}.`;
      toast.success(msg);

      await fetchPermits();
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal memperbarui status permohonan.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    toast.success('Berhasil logout dari sistem HRD.');
    navigate('/login');
  };

  const filteredPermits = permits.filter((item) =>
    (item.user || item.User)?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-100 p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-72 bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-6 relative z-10">
        <HrdHeader userName={userName} onLogout={handleLogout} />

        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F1420] p-4 rounded-2xl border border-slate-800/90 shadow-lg shadow-black/25">
          <button
            type="button"
            onClick={() => navigate('/hrd/dashboard')}
            className="px-4 py-2 bg-[#0B0F19] hover:bg-[#151C2C] border border-slate-800 text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-blue-400" />
            <span>Kembali ke Dashboard</span>
          </button>
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <FileCheck2 className="w-4 h-4 text-blue-400" />
            <span>Manajemen Pengajuan Cuti & Izin</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm font-medium flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="bg-[#0F1420] border border-slate-800/90 px-4 py-3 rounded-2xl shadow-lg shadow-black/20 flex items-center gap-3 focus-within:border-blue-500/50 transition-colors">
          <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
          <input
            type="text"
            placeholder="Cari permohonan berdasarkan nama karyawan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </div>

        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 bg-[#0F1420] border border-slate-800/90 rounded-2xl space-y-3">
            <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
            <p className="text-sm text-slate-400">Memuat daftar permohonan...</p>
          </div>
        ) : (
          <div className="animate-fade-up">
            <PermitTable
              permits={filteredPermits}
              searchTerm={searchTerm}
              handleUpdatePermitStatus={handleUpdatePermitStatus}
              actionLoadingId={actionLoadingId}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default PermitListPage;
