import { useState } from 'react';
import { BarChart3, CalendarDays, FileCheck2 } from 'lucide-react';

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
        year: 'numeric',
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
    <div className="bg-[#0F1420] border border-slate-800/90 p-6 rounded-2xl shadow-xl shadow-black/25 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Rekapitulasi Riwayat Presensi & Cuti
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Pantau seluruh log aktivitas presensi harian dan status permohonan semua karyawan secara menyeluruh.
            </p>
          </div>
        </div>

        <div className="flex bg-[#0B0F19] p-1 rounded-xl border border-slate-800 self-start md:self-auto">
          <button
            type="button"
            onClick={() => handleTabChange('attendance')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
              activeTab === 'attendance'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Presensi Hari Ini</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('permits')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
              activeTab === 'permits'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>Riwayat Cuti/Izin</span>
          </button>
        </div>
      </div>

      {activeTab === 'attendance' && (
        <div className="overflow-x-auto">
          {employeesMonitoring.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-10">Belum ada data presensi.</p>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold text-[11px] tracking-wider uppercase bg-[#0B0F19]">
                  <th className="py-3 px-4 rounded-l-lg">Karyawan</th>
                  <th className="py-3 px-4">Jam Masuk (In)</th>
                  <th className="py-3 px-4">Jam Keluar (Out)</th>
                  <th className="py-3 px-4">Sentimen AI</th>
                  <th className="py-3 px-4 rounded-r-lg">Catatan Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {currentAttendance.map((emp) => {
                  const att = emp.attendance || emp.attendances?.[0] || emp;
                  return (
                    <tr key={emp.id} className="hover:bg-[#151C2C]/60 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-100">{emp.name}</div>
                        <div className="text-xs text-slate-400">{emp.email}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-emerald-400">
                        {att.clockIn || att.clock_in || '-'}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-rose-400">
                        {att.clockOut || att.clock_out || '-'}
                      </td>
                      <td className="py-3.5 px-4">
                        {att.aiSentiment ? (
                          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold border uppercase bg-blue-500/10 text-blue-400 border-blue-500/25">
                            {att.aiSentiment}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500">-</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-300 max-w-xs">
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
            <p className="text-sm text-slate-400 text-center py-10">
              Belum ada riwayat permohonan cuti/izin.
            </p>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold text-[11px] tracking-wider uppercase bg-[#0B0F19]">
                  <th className="py-3 px-4 rounded-l-lg">Karyawan</th>
                  <th className="py-3 px-4">Tipe</th>
                  <th className="py-3 px-4">Periode</th>
                  <th className="py-3 px-4">Alasan</th>
                  <th className="py-3 px-4 text-center rounded-r-lg">Status Approval</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {currentPermits.map((item) => {
                  const empName = item.user?.name || item.User?.name || 'Karyawan';
                  const empEmail = item.user?.email || item.User?.email || '-';
                  const status = String(item.status || 'PENDING').toUpperCase();
                  const isApproved = status.includes('APPROVED') || status.includes('ACC');
                  const isRejected = status.includes('REJECTED') || status.includes('TOLAK');

                  return (
                    <tr key={item.id} className="hover:bg-[#151C2C]/60 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-100">{empName}</div>
                        <div className="text-xs text-slate-400">{empEmail}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/25">
                          {item.permitType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-slate-300 whitespace-nowrap">
                        {formatDate(item.startDate)} s/d {formatDate(item.endDate)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-300 max-w-xs">
                        "{item.reason || '-'}"
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <span
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase border ${
                            isApproved
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                              : isRejected
                              ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                              : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                          }`}
                        >
                          {isApproved ? 'Disetujui' : isRejected ? 'Ditolak' : 'Pending'}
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

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-800 text-xs">
        <p className="text-slate-400">
          Menampilkan{' '}
          <span className="text-slate-100 font-semibold">
            {activeData.length > 0 ? indexOfFirstItem + 1 : 0}
          </span>{' '}
          -{' '}
          <span className="text-slate-100 font-semibold">
            {Math.min(indexOfLastItem, activeData.length)}
          </span>{' '}
          dari <span className="text-slate-100 font-semibold">{activeData.length}</span> data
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
              type="button"
              key={page}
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

export default HistoryTableCard;
