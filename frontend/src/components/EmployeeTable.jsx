import { useState, useEffect } from 'react';
import { Eye, Trash2, Users } from 'lucide-react';

const EmployeeTable = ({
  employees = [],
  searchTerm = '',
  onSelectEmployee,
  onDeleteEmployee,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(employees.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentEmployees = employees.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="bg-white border border-[#0A0A0A] p-6">
      <div className="flex justify-between items-center mb-5 pb-4 border-b border-[#DCDCD6]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">Daftar & Detail Karyawan</h3>
        </div>
        {searchTerm && (
          <span className="text-xs font-mono text-[#52524E] bg-[#FAFAF8] px-3 py-1 border border-[#DCDCD6]">
            Ditemukan: <strong className="text-[#0A0A0A]">{employees.length}</strong> karyawan
          </span>
        )}
      </div>

      {employees.length === 0 ? (
        <p className="text-xs font-mono text-[#787872] text-center py-10">
          {searchTerm
            ? `Tidak ada karyawan dengan nama "${searchTerm}".`
            : 'Belum ada data karyawan terdaftar.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-y border-[#0A0A0A] text-[#0A0A0A] font-mono font-semibold text-[10px] tracking-[0.08em] uppercase bg-[#FAFAF8]">
                <th className="py-3 px-4">Nama</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Kuota Cuti</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCDCD6]">
              {currentEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-[#FAFAF8] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-[#0A0A0A]">{emp.name}</td>
                  <td className="py-3.5 px-4 text-xs font-mono text-[#52524E]">{emp.email}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 text-[10px] font-mono font-semibold uppercase bg-[#F4F4F1] text-[#0A0A0A] border border-[#0A0A0A]">
                      {emp.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#0A0A0A] font-mono font-semibold">
                    {emp.leaveQuota ?? '-'} Hari
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectEmployee(emp)}
                        className="px-3 py-1.5 bg-white hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-[#F4F4F1] border border-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.04em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Detail</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteEmployee(emp)}
                        className="px-3 py-1.5 bg-rose-50 hover:bg-rose-600 text-rose-800 hover:text-white border border-rose-600 text-[11px] font-mono uppercase tracking-[0.04em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 mt-4 border-t border-[#DCDCD6] text-xs font-mono">
        <p className="text-[#52524E]">
          Menampilkan{' '}
          <span className="text-[#0A0A0A] font-bold">
            {employees.length > 0 ? indexOfFirstItem + 1 : 0}
          </span>{' '}
          -{' '}
          <span className="text-[#0A0A0A] font-bold">
            {Math.min(indexOfLastItem, employees.length)}
          </span>{' '}
          dari <span className="text-[#0A0A0A] font-bold">{employees.length}</span> data
        </p>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 bg-white border border-[#DCDCD6] hover:border-[#0A0A0A] text-[#0A0A0A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer font-medium uppercase text-[11px]"
          >
            Prev
          </button>

          {Array.from({ length: Math.max(totalPages, 1) }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center border ${
                currentPage === page
                  ? 'bg-[#0A0A0A] text-[#F4F4F1] border-[#0A0A0A]'
                  : 'bg-white border-[#DCDCD6] text-[#52524E] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-3 py-1.5 bg-white border border-[#DCDCD6] hover:border-[#0A0A0A] text-[#0A0A0A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer font-medium uppercase text-[11px]"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeTable;
