import React, { useState, useEffect } from 'react';

const EmployeeTable = ({ employees = [], searchTerm = '', onSelectEmployee, onDeleteEmployee }) => {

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
    <div className="bg-[#161A1D] border border-[#2C333A] p-6 rounded-2xl shadow-xl font-sans">
    
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-[#DEE4EA] flex items-center gap-2">
          👥 Daftar & Detail Karyawan
        </h3>
        {searchTerm && (
          <span className="text-xs text-[#596773]">
            Ditemukan: {employees.length} karyawan
          </span>
        )}
      </div>

      {employees.length === 0 ? (
        <p className="text-sm text-[#596773] text-center py-8">
          {searchTerm ? `Tidak ada karyawan dengan nama "${searchTerm}".` : 'Belum ada data karyawan terdaftar.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#2C333A] text-[#596773] font-semibold text-xs tracking-wider uppercase">
                <th className="py-3 px-4">Nama</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Kuota Cuti</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2C333A]">
              {currentEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-[#101214]/50 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-[#DEE4EA]">{emp.name}</td>
                  <td className="py-3.5 px-4 text-xs text-[#C7D1DB]">{emp.email}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {emp.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#C7D1DB] font-mono">
                    {emp.leaveQuota ?? '-'} Hari
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectEmployee(emp)}
                        className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                      >
                        Detail
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteEmployee(emp)}
                        className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 mt-4 border-t border-[#2C333A] text-xs">
        <p className="text-[#596773]">
          Menampilkan{' '}
          <span className="text-[#DEE4EA] font-semibold">
            {employees.length > 0 ? indexOfFirstItem + 1 : 0}
          </span>{' '}
          -{' '}
          <span className="text-[#DEE4EA] font-semibold">
            {Math.min(indexOfLastItem, employees.length)}
          </span>{' '}
          dari <span className="text-[#DEE4EA] font-semibold">{employees.length}</span> data
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-lg bg-[#101214] border border-[#2C333A] text-[#DEE4EA] hover:bg-[#2C333A] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-medium"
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
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-[#101214] border border-[#2C333A] text-[#596773] hover:text-[#DEE4EA] hover:bg-[#2C333A]'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="px-3 py-1.5 rounded-lg bg-[#101214] border border-[#2C333A] text-[#DEE4EA] hover:bg-[#2C333A] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-medium"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeTable;