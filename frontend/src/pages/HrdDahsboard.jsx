import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AlertCircle, Inbox, LayoutDashboard, Users } from 'lucide-react';
import api from '../api/axios';
import HrdHeader from '../components/Header';
import HrdStatsCards from '../components/HrdStatsCards';
import HistoryTableCard from '../components/HistoryTableCard';
import AttendanceTable from '../components/AttendanceCard';

const HrdDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('user_name') || 'HRD Admin';

  const [stats, setStats] = useState(null);
  const [employeesMonitoring, setEmployeesMonitoring] = useState([]);
  const [permits, setPermits] = useState([]);
  const [loading, setLoading] = useState(true);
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

  const fetchHrdData = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const config = getAuthConfig();
      if (!config) return;

      const [statsRes, monitoringRes, permitsRes] = await Promise.all([
        api.get('/hrd/dashboard-stats', config),
        api.get('/hrd/today-monitoring', config),
        api.get('/hrd/permits', config),
      ]);

      setStats(statsRes.data?.data || null);
      setEmployeesMonitoring(monitoringRes.data?.data || []);
      setPermits(permitsRes.data?.data || []);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        toast.error('Akses ditolak atau sesi telah kedaluwarsa.');
        navigate('/login');
        return;
      }
      const msg = err.response?.data?.message || 'Gagal mengambil data dashboard HRD.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [getAuthConfig, navigate]);

  useEffect(() => {
    fetchHrdData();
  }, [fetchHrdData]);

  const handleLogout = () => {
    localStorage.clear();
    toast.success('Berhasil logout dari sistem HRD.');
    navigate('/login');
  };

  const pendingPermitsCount = permits.filter((item) => {
    const status = String(item.status || 'PENDING').toUpperCase();
    return status === 'PENDING' || status === 'WAITING';
  }).length;

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-100 p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-72 bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-6 relative z-10">
        <HrdHeader
          userName={userName}
          onNavigateProfile={() => navigate('/profile')}
          onLogout={handleLogout}
        />

        {/* HRD Command Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0F1420] border border-slate-800/90 p-5 rounded-2xl shadow-lg shadow-black/25">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Dashboard Overview</h2>
              <p className="text-xs text-slate-400">
                Pusat kendali kehadiran, sentimen AI, dan persetujuan HRD
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/hrd/employees')}
              className="px-4 py-2.5 bg-[#0B0F19] hover:bg-[#151C2C] text-slate-200 text-xs font-semibold rounded-xl transition-all cursor-pointer border border-slate-800 hover:border-slate-700 inline-flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-blue-400" />
              <span>Kelola Karyawan</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/hrd/permits')}
              className="relative px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-600/25 inline-flex items-center gap-2"
            >
              <Inbox className="w-4 h-4" />
              <span>Persetujuan Cuti / Izin</span>

              {pendingPermitsCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-extrabold text-white bg-rose-500 rounded-full animate-pulse border border-rose-400">
                  {pendingPermitsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm font-medium flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 bg-[#0F1420] border border-slate-800/90 rounded-2xl space-y-3">
            <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
            <p className="text-sm text-slate-400">Memuat data dashboard HRD...</p>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-up">
            <HrdStatsCards stats={stats} />

            <HistoryTableCard
              employeesMonitoring={employeesMonitoring}
              permits={permits}
            />

            <AttendanceTable employeesMonitoring={employeesMonitoring} />
          </div>
        )}
      </div>
    </div>
  );
};

export default HrdDashboard;
