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
    <div className="min-h-screen bg-[#F4F4F1] text-[#0A0A0A] p-4 sm:p-6 md:p-8 bg-hris-grid">
      <div className="max-w-6xl mx-auto space-y-5">
        <HrdHeader
          userName={userName}
          onNavigateProfile={() => navigate('/profile')}
          onLogout={handleLogout}
        />

        {/* HRD Command Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#0A0A0A] p-5">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center shrink-0">
              <LayoutDashboard className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#0A0A0A]">Dashboard Overview</h2>
              <p className="text-xs font-mono text-[#52524E]">
                Pusat kendali kehadiran, sentimen AI, dan persetujuan HRD
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/hrd/employees')}
              className="px-4 py-2.5 bg-white hover:bg-[#ECECE8] text-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer border border-[#0A0A0A] inline-flex items-center gap-2"
            >
              <Users className="w-3.5 h-3.5 text-[#0A0A0A]" />
              <span>Kelola Karyawan</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/hrd/permits')}
              className="relative px-4 py-2.5 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <Inbox className="w-3.5 h-3.5" />
              <span>Persetujuan Cuti / Izin</span>

              {pendingPermitsCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] font-mono font-extrabold text-[#0A0A0A] bg-[#F4F4F1] border border-[#0A0A0A]">
                  {pendingPermitsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-600 text-rose-800 text-xs font-mono flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col justify-center items-center h-64 bg-white border border-[#0A0A0A] space-y-3">
            <div className="w-6 h-6 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-mono uppercase tracking-[0.06em] text-[#52524E]">
              Memuat data dashboard HRD...
            </p>
          </div>
        ) : (
          <div className="space-y-5 animate-fade-up">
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
