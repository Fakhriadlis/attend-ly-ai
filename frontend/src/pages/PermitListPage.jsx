import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner'; 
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
    <div className="min-h-screen bg-[#101214] text-[#C7D1DB] p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        <HrdHeader userName={userName} onLogout={handleLogout} />
        <div className="flex items-center justify-between bg-[#161A1D] p-4 rounded-xl border border-[#2C333A]">
          <button
            onClick={() => navigate('/hrd/dashboard')}
            className="px-4 py-2 bg-[#2C333A] hover:bg-[#3A434C] text-[#DEE4EA] text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2"
          >
            ← Kembali ke Dashboard
          </button>
          <h2 className="text-sm font-bold text-[#DEE4EA]">Manajemen Pengajuan Cuti & Izin</h2>
        </div>
        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center font-medium">
            ⚠️ {errorMsg}
          </div>
        )}
        <div className="flex justify-between items-center bg-[#161A1D] p-4 rounded-xl border border-[#2C333A]">
          <input
            type="text"
            placeholder="Cari permohonan berdasarkan nama karyawan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#101214] border border-[#2C333A] text-sm text-[#DEE4EA] px-4 py-2 rounded-xl focus:outline-none focus:border-indigo-500 placeholder-[#596773]"
          />
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64 bg-[#161A1D] border border-[#2C333A] rounded-2xl">
            <p className="text-sm text-[#596773] animate-pulse">Memuat daftar permohonan...</p>
          </div>
        ) : (
          <PermitTable
            permits={filteredPermits}
            handleUpdatePermitStatus={handleUpdatePermitStatus}
            actionLoadingId={actionLoadingId}
          />
        )}
      </div>
    </div>
  );
};

export default PermitListPage;