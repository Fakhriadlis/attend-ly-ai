import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AlertCircle, ArrowLeft, Users } from 'lucide-react';
import api from '../api/axios';
import HrdHeader from '../components/Header';
import HrdSearchBar from '../components/HrdSearchBar';
import EmployeeTable from '../components/EmployeeTable';
import { EmployeeDetailModal } from '../components/EmployeeDetailModal';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';

const EmployeeListPage = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem('user_name') || 'HRD Admin';

  const [employeeList, setEmployeeList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);

  const getAuthConfig = useCallback(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      toast.error('Sesi Anda telah berakhir, silakan login kembali.');
      navigate('/login');
      return null;
    }
    return { headers: { access_token: token, Authorization: `Bearer ${token}` } };
  }, [navigate]);

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const config = getAuthConfig();
      if (!config) return;

      const res = await api.get('/hrd/employees', config);
      setEmployeeList(res.data?.data || []);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.clear();
        toast.error('Akses ditolak atau sesi telah kedaluwarsa.');
        navigate('/login');
        return;
      }
      const msg = err.response?.data?.message || 'Gagal mengambil data karyawan.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [getAuthConfig, navigate]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleDeleteEmployee = async () => {
    if (!employeeToDelete) return;
    try {
      setDeleteLoadingId(employeeToDelete.id);
      setErrorMsg('');
      const config = getAuthConfig();
      if (!config) return;

      const response = await api.delete(`/hrd/employees/${employeeToDelete.id}`, config);

      const msg = response.data?.message || `Karyawan ${employeeToDelete.name} berhasil dihapus.`;
      toast.success(msg);

      setEmployeeToDelete(null);
      await fetchEmployees();
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal menghapus akun karyawan.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setDeleteLoadingId(null);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    toast.success('Berhasil logout dari sistem HRD.');
    navigate('/login');
  };

  const filteredEmployeeList = employeeList.filter((emp) =>
    emp.name?.toLowerCase().includes(searchTerm.toLowerCase())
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
            <Users className="w-4 h-4 text-blue-400" />
            <span>Manajemen Data Karyawan</span>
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
            <p className="text-sm text-slate-400">Memuat data karyawan...</p>
          </div>
        ) : (
          <div className="space-y-5 animate-fade-up">
            <HrdSearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            <EmployeeTable
              employees={filteredEmployeeList}
              searchTerm={searchTerm}
              onSelectEmployee={setSelectedEmployee}
              onDeleteEmployee={setEmployeeToDelete}
            />
          </div>
        )}

        <EmployeeDetailModal
          employee={selectedEmployee}
          onClose={() => setSelectedEmployee(null)}
        />

        <DeleteConfirmModal
          employee={employeeToDelete}
          onDelete={handleDeleteEmployee}
          onClose={() => setEmployeeToDelete(null)}
          deleteLoadingId={deleteLoadingId}
        />
      </div>
    </div>
  );
};

export default EmployeeListPage;
