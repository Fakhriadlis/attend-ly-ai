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
    <div className="min-h-screen bg-[#F4F4F1] text-[#0A0A0A] p-4 sm:p-6 md:p-8 bg-hris-grid">
      <div className="max-w-6xl mx-auto space-y-5">
        <HrdHeader userName={userName} onLogout={handleLogout} />

        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 border border-[#0A0A0A]">
          <button
            type="button"
            onClick={() => navigate('/hrd/dashboard')}
            className="px-4 py-2 bg-[#FAFAF8] hover:bg-[#ECECE8] border border-[#DCDCD6] hover:border-[#0A0A0A] text-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#0A0A0A]" />
            <span>Kembali ke Dashboard</span>
          </button>
          <div className="flex items-center gap-2 text-sm font-bold text-[#0A0A0A]">
            <FileCheck2 className="w-4 h-4 text-[#0A0A0A]" />
            <span>Manajemen Pengajuan Cuti & Izin</span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-600 text-rose-800 text-xs font-mono flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="bg-white border border-[#0A0A0A] px-4 py-3 flex items-center gap-3">
          <Search className="w-4 h-4 text-[#787872] shrink-0 ml-1" />
          <input
            type="text"
            placeholder="Cari permohonan berdasarkan nama karyawan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#787872] focus:outline-none"
          />
        </div>

        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 bg-white border border-[#0A0A0A] space-y-3">
            <div className="w-6 h-6 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-mono uppercase tracking-[0.06em] text-[#52524E]">
              Memuat daftar permohonan...
            </p>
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
