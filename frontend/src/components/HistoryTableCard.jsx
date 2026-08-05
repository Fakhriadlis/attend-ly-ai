import React, { useState } from 'react';

const HistoryTableCard = ({ employeesMonitoring = [], permits = [] }) => {
  const [activeTab, setActiveTab] = useState('attendance'); 
 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; 


  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  const formatDate = (d) => {
    if (!d) return '-';
    try {
      return new Date(d).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return String(d);
    }
  };

  const activeData = activeTab === 'attendance' ? employeesMonitoring : permits;
  const totalPages = Math.ceil(activeData.length / itemsPerPage);
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentAttendance = employeesMonitoring.slice(indexOfFirstItem, indexOfLastItem);
  const currentPermits = permits.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="bg-[#161A1D] border border-[#2C333A] p-6 rounded-2xl shadow-xl space-y-4 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2C333A] pb-4">
        <div>
          <h3 className="text-lg font-bold text-[#DEE4EA] flex items-center gap-2">
            📊 Rekapitulasi Riwayat Presensi & Cuti
          </h3>
          <p className="text-xs text-[#596773] mt-1">
            Pantau seluruh log aktivitas presensi harian dan status permohonan semua karyawan secara menyeluruh.
          </p>
        </div>

        <div className="flex bg-[#101214] p-1 rounded-xl border border-[#2C333A] self-start md:self-auto">
          <button
            type="button"
            onClick={() => handleTabChange('attendance')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'attendance'
                ? 'bg-[#161A1D] text-[#DEE4EA] border border-[#2C333A] shadow'
                : 'text-[#596773] hover:text-[#C7D1DB]'
            }`}
          >
            📅 Presensi Hari Ini
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('permits')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'permits'
                ? 'bg-[#161A1D] text-[#DEE4EA] border border-[#2C333A] shadow'
                : 'text-[#596773] hover:text-[#C7D1DB]'
            }`}
          >
            📝 Riwayat Pengajuan Cuti/Izin
          </button>
        </div>
      </div>

      {activeTab === 'attendance' && (
        <div className="overflow-x-auto">
          {employeesMonitoring.length === 0 ? (
            <p className="text-sm text-[#596773] text-center py-8">Belum ada data presensi.</p>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#2C333A] text-[#596773] font-semibold text-xs tracking-wider uppercase">
                  <th className="py-3 px-4">Karyawan</th>
                  <th className="py-3 px-4">Jam Masuk (In)</th>
                  <th className="py-3 px-4">Jam Keluar (Out)</th>
                  <th className="py-3 px-4">Sentimen AI</th>
                  <th className="py-3 px-4">Catatan Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2C333A]">
                {currentAttendance.map((emp) => {
                  const att = emp.attendance || emp.attendances?.[0] || emp;
                  return (
                    <tr key={emp.id} className="hover:bg-[#101214]/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#DEE4EA]">{emp.name}</div>
                        <div className="text-xs text-[#596773]">{emp.email}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-emerald-400">
                        {att.clockIn || att.clock_in || '-'}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-rose-400">
                        {att.clockOut || att.clock_out || '-'}
                      </td>
                      <td className="py-3.5 px-4">
                        {att.aiSentiment ? (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold border uppercase bg-blue-500/10 text-blue-400 border-blue-500/20">
                            {att.aiSentiment}
                          </span>
                        ) : (
                          <span className="text-xs text-[#596773]">-</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#8C9BA5]">
                        {att.dailyFeedback || att.aiSummary || '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'permits' && (
        <div className="overflow-x-auto">
          {permits.length === 0 ? (
            <p className="text-sm text-[#596773] text-center py-8">Belum ada riwayat permohonan cuti/izin.</p>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#2C333A] text-[#596773] font-semibold text-xs tracking-wider uppercase">
                  <th className="py-3 px-4">Karyawan</th>
                  <th className="py-3 px-4">Tipe</th>
                  <th className="py-3 px-4">Periode</th>
                  <th className="py-3 px-4">Alasan</th>
                  <th className="py-3 px-4 text-center">Status Approval</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2C333A]">
                {currentPermits.map((item) => {
                  const empName = item.user?.name || item.User?.name || 'Karyawan';
                  const empEmail = item.user?.email || item.User?.email || '-';
                  const status = String(item.status || 'PENDING').toUpperCase();
                  const isApproved = status.includes('APPROVED') || status.includes('ACC');
                  const isRejected = status.includes('REJECTED') || status.includes('TOLAK');

                  return (
                    <tr key={item.id} className="hover:bg-[#101214]/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-[#DEE4EA]">{empName}</div>
                        <div className="text-xs text-[#596773]">{empEmail}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {item.permitType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-[#C7D1DB]">
                        {formatDate(item.startDate)} s/d {formatDate(item.endDate)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#8C9BA5]">
                        "{item.reason || '-'}"
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase border ${
                          isApproved
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : isRejected
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        }`}>
                          {isApproved ? '✓ Disetujui' : isRejected ? '✕ Ditolak' : '⏳ Pending'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#2C333A] text-xs">
        <p className="text-[#596773]">
          Menampilkan{' '}
          <span className="text-[#DEE4EA] font-semibold">
            {activeData.length > 0 ? indexOfFirstItem + 1 : 0}
          </span>{' '}
          -{' '}
          <span className="text-[#DEE4EA] font-semibold">
            {Math.min(indexOfLastItem, activeData.length)}
          </span>{' '}
          dari <span className="text-[#DEE4EA] font-semibold">{activeData.length}</span> data
        </p>

        <div className="flex items-center gap-1.5">

          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-lg bg-[#101214] border border-[#2C333A] text-[#DEE4EA] hover:bg-[#2C333A] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer font-medium"
          >
            Prev
          </button>

          {Array.from({ length: Math.max(totalPages, 1) }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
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

export default HistoryTableCard;