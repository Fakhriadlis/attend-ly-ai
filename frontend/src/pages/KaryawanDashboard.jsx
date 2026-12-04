import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { toast } from 'sonner';
import { AlertCircle, Clock, ShieldCheck } from 'lucide-react';
import api from '../api/axios';
import Header from '../components/Header';
import QuickActions from '../components/QuickActions';
import AttendanceCard from '../components/AttendanceCard';
import PermitModal from '../components/PermitModal';
import LeaveModal from '../components/LeaveModal';
import HistoryModal from '../components/HistoryModal';

const socket = io('http://localhost:3000', {
  autoConnect: false,
});

const KaryawanDashboard = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('user_name') || 'Karyawan';
  const userId = localStorage.getItem('user_id');
  const [attendance, setAttendance] = useState(null);
  const [status, setStatus] = useState('LOADING');
  const [dailyNotes, setDailyNotes] = useState('');
  const [loadingAction, setLoadingAction] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [leaveQuota, setLeaveQuota] = useState(12);
  const [isPermitModalOpen, setIsPermitModalOpen] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [permitData, setPermitData] = useState({
    permitType: 'sakit',
    startDate: '',
    endDate: '',
    reason: '',
    attachmentUrl: '',
  });

  const [leaveData, setLeaveData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
  });

  const [activeTab, setActiveTab] = useState('attendance');
  const [historyList, setHistoryList] = useState([]);
  const [permitList, setPermitList] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const formatDate = (dateStr) => {
    if (!dateStr || dateStr === '-') return '-';
    try {
      return typeof dateStr === 'string' && dateStr.includes('T') ? dateStr.split('T')[0] : dateStr;
    } catch {
      return dateStr;
    }
  };

  const handleDatePickerClick = (e) => {
    if (e.target.showPicker) {
      try {
        e.target.showPicker();
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const fetchUserProfile = useCallback(async () => {
    try {
      const res = await api.get('/my-profile');
      if (res.data?.data?.leaveQuota !== undefined) setLeaveQuota(res.data.data.leaveQuota);
    } catch {
      console.log('Gagal memuat profil user');
    }
  }, []);

  const fetchTodayAttendance = useCallback(async () => {
    try {
      setErrorMsg('');
      const response = await api.get('/attendance/today');
      setStatus(response.data.status);
      setAttendance(response.data.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        toast.error('Sesi berakhir, silakan login kembali.');
        navigate('/login');
        return;
      }
      setErrorMsg(err.response?.data?.message || 'Gagal mengambil data absensi.');
      setStatus('NOT_CHECKED_IN');
    }
  }, [navigate]);

  const fetchAttendanceHistory = async () => {
    setLoadingHistory(true);
    try {
      const res = await api.get('/attendance/history');
      setHistoryList(res.data.data || []);
    } catch (err) {
      console.error('Gagal mengambil riwayat absensi:', err);
      toast.error('Gagal mengambil riwayat absensi.');
    } finally {
      setLoadingHistory(false);
    }
  };

  const fetchMyPermits = useCallback(async () => {
    setLoadingHistory(true);
    try {
      const res = await api.get(`/attendance/my-permits?_t=${Date.now()}`);
      const rawData = Array.isArray(res.data) ? res.data : res.data?.data || [];
      setPermitList(rawData);
    } catch (err) {
      console.error('Gagal mengambil status pengajuan:', err);
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    fetchTodayAttendance();
    fetchUserProfile();
  }, [fetchTodayAttendance, fetchUserProfile]);

  useEffect(() => {
    if (userId) {
      socket.connect();
      socket.emit('join_room', userId);

      socket.on('permit_status_updated', (data) => {
        toast.info('Notifikasi Realtime', {
          description: data.message,
          duration: 5000,
        });

        fetchUserProfile();
        fetchMyPermits();
      });
    }

    return () => {
      socket.off('permit_status_updated');
      socket.disconnect();
    };
  }, [userId, fetchUserProfile, fetchMyPermits]);

  const handleClockIn = () => {
    if (!navigator.geolocation) {
      const msg = 'Browser tidak mendukung Geolocation.';
      setErrorMsg(msg);
      return toast.error(msg);
    }
    setLoadingAction(true);
    setErrorMsg('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          let formattedAddress = `Lat: ${latitude.toFixed(6)}, Long: ${longitude.toFixed(6)}`;

          try {
            const geoRes = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            if (geoRes.ok) {
              const geoData = await geoRes.json();
              if (geoData.display_name) formattedAddress = geoData.display_name;
            }
          } catch {
            console.warn('Fallback koordinat.');
          }

          await api.post('/attendance/clock-in', { latitude, longitude, formattedAddress });

          toast.success('Berhasil Clock-In hari ini!');
          await fetchTodayAttendance();
        } catch (err) {
          const msg = err.response?.data?.message || 'Gagal melakukan Clock-In.';
          setErrorMsg(msg);
          toast.error(msg);
        } finally {
          setLoadingAction(false);
        }
      },
      () => {
        setLoadingAction(false);
        const msg = 'Gagal mengakses lokasi GPS Anda.';
        setErrorMsg(msg);
        toast.error(msg);
      }
    );
  };

  const handleClockOut = async (e) => {
    e.preventDefault();
    if (!dailyNotes.trim()) {
      const msg = 'Harap isi ringkasan pekerjaan Anda.';
      setErrorMsg(msg);
      return toast.warning(msg);
    }
    setLoadingAction(true);
    setErrorMsg('');

    try {
      await api.patch('/attendance/clock-out', { dailyFeedback: dailyNotes });
      toast.success('Berhasil Clock-Out!');
      setDailyNotes('');
      await fetchTodayAttendance();
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal melakukan Clock-Out.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoadingAction(false);
    }
  };

  const handlePermitSubmit = async (e) => {
    e.preventDefault();
    if (new Date(permitData.startDate) > new Date(permitData.endDate)) {
      return toast.error('Tanggal mulai tidak boleh melebihi tanggal selesai!');
    }
    setLoadingAction(true);
    try {
      await api.post('/attendance/permit', {
        permitType: permitData.permitType.toLowerCase(),
        startDate: permitData.startDate,
        endDate: permitData.endDate,
        reason: permitData.reason,
        attachmentUrl: permitData.attachmentUrl || null,
      });

      toast.success(`Pengajuan ${permitData.permitType.toUpperCase()} berhasil dikirim!`);
      setIsPermitModalOpen(false);
      setPermitData({
        permitType: 'sakit',
        startDate: '',
        endDate: '',
        reason: '',
        attachmentUrl: '',
      });
      await fetchTodayAttendance();
      await fetchMyPermits();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim pengajuan.');
    } finally {
      setLoadingAction(false);
    }
  };

  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    const start = new Date(leaveData.startDate);
    const end = new Date(leaveData.endDate);
    if (start > end) {
      return toast.error('Tanggal mulai tidak boleh melebihi tanggal selesai!');
    }

    const requestedDays = Math.ceil((end - start) / (1000 * 3600 * 24)) + 1;
    if (requestedDays > leaveQuota) {
      return toast.error(`Kuota cuti Anda (${leaveQuota} hari) tidak mencukupi.`);
    }

    setLoadingAction(true);
    try {
      await api.post('/attendance/permit', {
        permitType: 'cuti',
        startDate: leaveData.startDate,
        endDate: leaveData.endDate,
        reason: leaveData.reason,
      });

      toast.success('Pengajuan CUTI berhasil dikirim!');
      setIsLeaveModalOpen(false);
      setLeaveData({ startDate: '', endDate: '', reason: '' });
      await fetchTodayAttendance();
      await fetchUserProfile();
      await fetchMyPermits();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengajukan cuti.');
    } finally {
      setLoadingAction(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    toast.success('Berhasil logout.');
    navigate('/login');
  };

  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#080B12] text-slate-100 p-4 sm:p-6 md:p-8 relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[640px] h-72 bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-6 relative z-10">
        <Header
          userName={userName}
          leaveQuota={leaveQuota}
          onNavigateProfile={() => navigate('/profile')}
          onLogout={handleLogout}
        />

        {/* Employee Self-Service Context Bar */}
        <div className="bg-[#0F1420] border border-slate-800/90 px-5 py-3.5 rounded-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Clock className="w-4 h-4 text-blue-400" />
            <span className="font-medium">{todayFormatted}</span>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Employee Self-Service (ESS) Portal</span>
          </div>
        </div>

        <QuickActions
          onOpenPermit={() => setIsPermitModalOpen(true)}
          onOpenLeave={() => setIsLeaveModalOpen(true)}
          onOpenHistory={() => {
            setIsHistoryModalOpen(true);
            setActiveTab('attendance');
            fetchAttendanceHistory();
          }}
        />

        {errorMsg && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <AttendanceCard
          status={status}
          attendance={attendance}
          loadingAction={loadingAction}
          dailyNotes={dailyNotes}
          setDailyNotes={setDailyNotes}
          onClockIn={handleClockIn}
          onClockOut={handleClockOut}
        />
      </div>

      {isPermitModalOpen && (
        <PermitModal
          isOpen={isPermitModalOpen}
          onClose={() => setIsPermitModalOpen(false)}
          permitData={permitData}
          setPermitData={setPermitData}
          onSubmit={handlePermitSubmit}
          loadingAction={loadingAction}
          handleDatePickerClick={handleDatePickerClick}
        />
      )}

      {isLeaveModalOpen && (
        <LeaveModal
          isOpen={isLeaveModalOpen}
          onClose={() => setIsLeaveModalOpen(false)}
          leaveQuota={leaveQuota}
          leaveData={leaveData}
          setLeaveData={setLeaveData}
          onSubmit={handleLeaveSubmit}
          loadingAction={loadingAction}
          handleDatePickerClick={handleDatePickerClick}
        />
      )}

      {isHistoryModalOpen && (
        <HistoryModal
          isOpen={isHistoryModalOpen}
          onClose={() => setIsHistoryModalOpen(false)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          historyList={historyList}
          permitList={permitList}
          loadingHistory={loadingHistory}
          fetchAttendanceHistory={fetchAttendanceHistory}
          fetchMyPermits={fetchMyPermits}
          fetchUserProfile={fetchUserProfile}
          formatDate={formatDate}
        />
      )}
    </div>
  );
};

export default KaryawanDashboard;
