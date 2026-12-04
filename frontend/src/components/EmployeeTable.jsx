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
    <div className="bg-[#0F1420] border border-slate-800/90 p-6 rounded-2xl shadow-xl shadow-black/25">
      <div className="flex justify-between items-center mb-5 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
            <Users className="w-4 h-4" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white">Daftar & Detail Karyawan</h3>
        </div>
        {searchTerm && (
          <span className="text-xs text-slate-400 bg-[#0B0F19] px-3 py-1 rounded-full border border-slate-800">
            Ditemukan: <strong className="text-slate-100">{employees.length}</strong> karyawan
          </span>
        )}
      </div>

      {employees.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-10">
          {searchTerm
            ? `Tidak ada karyawan dengan nama "${searchTerm}".`
            : 'Belum ada data karyawan terdaftar.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold text-[11px] tracking-wider uppercase bg-[#0B0F19]">
                <th className="py-3 px-4 rounded-l-lg">Nama</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Kuota Cuti</th>
                <th className="py-3 px-4 text-center rounded-r-lg">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {currentEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-[#151C2C]/60 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-slate-100">{emp.name}</td>
                  <td className="py-3.5 px-4 text-xs text-slate-300">{emp.email}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/25">
                      {emp.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-200 font-mono">
                    {emp.leaveQuota ?? '-'} Hari
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectEmployee(emp)}
                        className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Detail</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteEmployee(emp)}
                        className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"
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

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 mt-4 border-t border-slate-800 text-xs">
        <p className="text-slate-400">
          Menampilkan{' '}
          <span className="text-slate-100 font-semibold">
            {employees.length > 0 ? indexOfFirstItem + 1 : 0}
          </span>{' '}
          -{' '}
          <span className="text-slate-100 font-semibold">
            {Math.min(indexOfLastItem, employees.length)}
          </span>{' '}
          dari <span className="text-slate-100 font-semibold">{employees.length}</span> data
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-lg bg-[#0B0F19] border border-slate-800 text-slate-200 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-medium"
          >
            Prev
          </button>

          {Array.from({ length: Math.max(totalPages, 1) }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-center ${
                currentPage === page
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                  : 'bg-[#0B0F19] border border-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-800'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-3 py-1.5 rounded-lg bg-[#0B0F19] border border-slate-800 text-slate-200 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-medium"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeTable;
