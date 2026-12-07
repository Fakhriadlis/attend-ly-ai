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
    <div className="bg-white border border-[#0A0A0A] p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#DCDCD6] pb-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center shrink-0 mt-0.5">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
              Rekapitulasi Riwayat Presensi & Cuti
            </h3>
            <p className="text-xs text-[#52524E] mt-0.5">
              Pantau seluruh log aktivitas presensi harian dan status permohonan semua karyawan secara menyeluruh.
            </p>
          </div>
        </div>

        <div className="flex bg-[#DCDCD6] gap-px border border-[#0A0A0A] self-start md:self-auto">
          <button
            type="button"
            onClick={() => handleTabChange('attendance')}
            className={`px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeTab === 'attendance'
                ? 'bg-[#0A0A0A] text-[#F4F4F1]'
                : 'bg-white text-[#52524E] hover:text-[#0A0A0A]'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Presensi Hari Ini</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('permits')}
            className={`px-3.5 py-2 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              activeTab === 'permits'
                ? 'bg-[#0A0A0A] text-[#F4F4F1]'
                : 'bg-white text-[#52524E] hover:text-[#0A0A0A]'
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
            <p className="text-xs font-mono text-[#787872] text-center py-10">Belum ada data presensi.</p>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-y border-[#0A0A0A] text-[#0A0A0A] font-mono font-semibold text-[10px] tracking-[0.08em] uppercase bg-[#FAFAF8]">
                  <th className="py-3 px-4">Karyawan</th>
                  <th className="py-3 px-4">Jam Masuk (In)</th>
                  <th className="py-3 px-4">Jam Keluar (Out)</th>
                  <th className="py-3 px-4">Sentimen AI</th>
                  <th className="py-3 px-4">Catatan Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCDCD6]">
                {currentAttendance.map((emp) => {
                  const att = emp.attendance || emp.attendances?.[0] || emp;
                  return (
                    <tr key={emp.id} className="hover:bg-[#FAFAF8] transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#0A0A0A]">{emp.name}</div>
                        <div className="text-xs font-mono text-[#787872]">{emp.email}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-emerald-700 font-semibold">
                        {att.clockIn || att.clock_in || '-'}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-rose-700 font-semibold">
                        {att.clockOut || att.clock_out || '-'}
                      </td>
                      <td className="py-3.5 px-4">
                        {att.aiSentiment ? (
                          <span className="px-2 py-0.5 text-[10px] font-mono font-bold border uppercase bg-[#FAFAF8] text-[#0A0A0A] border-[#0A0A0A]">
                            {att.aiSentiment}
                          </span>
                        ) : (
                          <span className="text-xs font-mono text-[#787872]">-</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#52524E] max-w-xs">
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
            <p className="text-xs font-mono text-[#787872] text-center py-10">
              Belum ada riwayat permohonan cuti/izin.
            </p>
          ) : (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-y border-[#0A0A0A] text-[#0A0A0A] font-mono font-semibold text-[10px] tracking-[0.08em] uppercase bg-[#FAFAF8]">
                  <th className="py-3 px-4">Karyawan</th>
                  <th className="py-3 px-4">Tipe</th>
                  <th className="py-3 px-4">Periode</th>
                  <th className="py-3 px-4">Alasan</th>
                  <th className="py-3 px-4 text-center">Status Approval</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCDCD6]">
                {currentPermits.map((item) => {
                  const empName = item.user?.name || item.User?.name || 'Karyawan';
                  const empEmail = item.user?.email || item.User?.email || '-';
                  const status = String(item.status || 'PENDING').toUpperCase();
                  const isApproved = status.includes('APPROVED') || status.includes('ACC');
                  const isRejected = status.includes('REJECTED') || status.includes('TOLAK');

                  return (
                    <tr key={item.id} className="hover:bg-[#FAFAF8] transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-[#0A0A0A]">{empName}</div>
                        <div className="text-xs font-mono text-[#787872]">{empEmail}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 text-[10px] font-mono font-semibold uppercase bg-[#F4F4F1] text-[#0A0A0A] border border-[#0A0A0A]">
                          {item.permitType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs font-mono text-[#52524E] whitespace-nowrap">
                        {formatDate(item.startDate)} s/d {formatDate(item.endDate)}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#52524E] max-w-xs">
                        "{item.reason || '-'}"
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase border ${
                            isApproved
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-400'
                              : isRejected
                              ? 'bg-rose-50 text-rose-800 border-rose-400'
                              : 'bg-amber-50 text-amber-800 border-amber-400'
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

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#DCDCD6] text-xs font-mono">
        <p className="text-[#52524E]">
          Menampilkan{' '}
          <span className="text-[#0A0A0A] font-bold">
            {activeData.length > 0 ? indexOfFirstItem + 1 : 0}
          </span>{' '}
          -{' '}
          <span className="text-[#0A0A0A] font-bold">
            {Math.min(indexOfLastItem, activeData.length)}
          </span>{' '}
          dari <span className="text-[#0A0A0A] font-bold">{activeData.length}</span> data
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
              type="button"
              key={page}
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

export default HistoryTableCard;
