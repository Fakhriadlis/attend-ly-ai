import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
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
    <div className="min-h-screen bg-[#101214] text-[#C7D1DB] p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        
   
        <HrdHeader 
        userName={userName} 
        onNavigateProfile={() => navigate('/profile')}
        onLogout={handleLogout} />

        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#161A1D] border border-[#2C333A] p-4 rounded-2xl">
          <div>
            <h2 className="text-base font-bold text-[#DEE4EA]">Dashboard Overview</h2>
            
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/hrd/employees')}
              className="px-4 py-2.5 bg-[#2C333A] hover:bg-[#3A434C] text-[#DEE4EA] text-xs font-semibold rounded-xl transition-all cursor-pointer border border-[#3A434C]"
            >
              👥 Kelola Karyawan
            </button>

         
            <button
              onClick={() => navigate('/hrd/permits')}
              className="relative px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-lg shadow-indigo-600/20 flex items-center gap-2"
            >
              <span>📥 Persetujuan Cuti / Izin</span>
              
           
              {pendingPermitsCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-extrabold text-white bg-rose-500 rounded-full animate-pulse border border-rose-400">
                  {pendingPermitsCount}
                </span>
              )}
            </button>
          </div>
        </div>


        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center font-medium">
            ⚠️ {errorMsg}
          </div>
        )}

 
        {loading ? (
          <div className="flex justify-center items-center h-64 bg-[#161A1D] border border-[#2C333A] rounded-2xl">
            <p className="text-sm text-[#596773] animate-pulse">Memuat data dashboard HRD...</p>
          </div>
        ) : (
          <>
            <HrdStatsCards stats={stats} />
          
            <HistoryTableCard
              employeesMonitoring={employeesMonitoring}
              permits={permits}
            />

            <AttendanceTable
              employeesMonitoring={employeesMonitoring}
            />
          </>
        )}

      </div>
    </div>
  );
};

export default HrdDashboard;