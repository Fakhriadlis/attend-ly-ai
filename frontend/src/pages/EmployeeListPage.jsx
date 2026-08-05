import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner'; 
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
          <h2 className="text-sm font-bold text-[#DEE4EA]">Manajemen Data Karyawan</h2>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center font-medium">
            ⚠️ {errorMsg}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64 bg-[#161A1D] border border-[#2C333A] rounded-2xl">
            <p className="text-sm text-[#596773] animate-pulse">Memuat data karyawan...</p>
          </div>
        ) : (
          <>
            <HrdSearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            
            <EmployeeTable
              employees={filteredEmployeeList}
              searchTerm={searchTerm}
              onSelectEmployee={setSelectedEmployee}
              onDeleteEmployee={setEmployeeToDelete}
            />
          </>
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