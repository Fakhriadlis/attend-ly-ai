import { CalendarDays, CalendarPlus, FileCheck2, Stethoscope, X } from 'lucide-react';

const HistoryModal = ({
  employee,
  isOpen,
  onClose,
  activeTab = 'attendance',
  setActiveTab = () => {},
  historyList = [],
  permitList = [],
  loadingHistory = false,
  fetchAttendanceHistory = () => {},
  fetchMyPermits = () => {},
}) => {
  const show = isOpen ?? Boolean(employee);
  if (!show) return null;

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

  return (
    <div className="fixed inset-0 bg-[#0A0A0A]/65 backdrop-blur-xs flex items-center justify-center p-4 z-[9999]">
      <div className="bg-white border border-[#0A0A0A] w-full max-w-lg p-6 space-y-4 max-h-[85vh] flex flex-col relative animate-fade-up">
        <div className="border-b border-[#DCDCD6] pb-4 space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-[#0A0A0A]">Riwayat & Aktivitas</h3>
              {employee && (
                <p className="text-xs font-mono text-[#52524E] mt-0.5">
                  {employee.name} — <span className="text-[#0A0A0A]">{employee.email}</span>
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 border border-transparent hover:border-[#0A0A0A] text-[#52524E] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-px bg-[#DCDCD6] border border-[#0A0A0A]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('attendance');
                fetchAttendanceHistory();
              }}
              className={`py-2.5 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                activeTab === 'attendance'
                  ? 'bg-[#0A0A0A] text-[#F4F4F1]'
                  : 'bg-white text-[#52524E] hover:text-[#0A0A0A]'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Riwayat Absen</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('permits');
                fetchMyPermits();
              }}
              className={`py-2.5 text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                activeTab === 'permits'
                  ? 'bg-[#0A0A0A] text-[#F4F4F1]'
                  : 'bg-white text-[#52524E] hover:text-[#0A0A0A]'
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Status Cuti / Izin</span>
            </button>
          </div>
        </div>

        {activeTab === 'attendance' && (
          <div className="overflow-y-auto flex-1 space-y-2 pr-1">
            {loadingHistory ? (
              <p className="text-xs font-mono text-[#787872] text-center py-8 animate-pulse">
                Memuat riwayat absensi...
              </p>
            ) : !historyList || historyList.length === 0 ? (
              <p className="text-xs font-mono text-[#787872] text-center py-8">
                Belum ada riwayat absensi untuk karyawan ini.
              </p>
            ) : (
              historyList.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="p-3.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs flex justify-between items-center"
                >
                  <div>
                    <div className="text-[#0A0A0A] font-bold">
                      {formatDate(item.date || item.createdAt)}
                    </div>
                    <div className="text-[#52524E] mt-1 font-mono">
                      In: <span className="text-emerald-700 font-semibold">{item.clockIn || '-'}</span> | Out:{' '}
                      <span className="text-rose-700 font-semibold">{item.clockOut || '-'}</span>
                    </div>
                  </div>
                  {item.aiSentiment && (
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold border uppercase bg-white text-[#0A0A0A] border-[#0A0A0A]">
                      {item.aiSentiment}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'permits' && (
          <div className="overflow-y-auto flex-1 space-y-2 pr-1">
            {loadingHistory ? (
              <p className="text-xs font-mono text-[#787872] text-center py-8 animate-pulse">
                Memuat data izin...
              </p>
            ) : !permitList || permitList.length === 0 ? (
              <p className="text-xs font-mono text-[#787872] text-center py-8">
                Belum ada riwayat pengajuan izin/cuti.
              </p>
            ) : (
              permitList.map((permit, idx) => {
                const status = String(permit.status || 'PENDING').toUpperCase();
                const isApproved = status.includes('APPROVED') || status.includes('ACC');
                const isRejected = status.includes('REJECTED') || status.includes('TOLAK');
                const isLeave = String(permit.permitType).toLowerCase().includes('cuti');

                return (
                  <div
                    key={permit.id || idx}
                    className="p-3.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#0A0A0A] capitalize inline-flex items-center gap-1.5">
                        {isLeave ? (
                          <CalendarPlus className="w-3.5 h-3.5 text-[#0A0A0A]" />
                        ) : (
                          <Stethoscope className="w-3.5 h-3.5 text-[#0A0A0A]" />
                        )}
                        {permit.permitType}
                      </span>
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
                    </div>
                    <div className="text-[11px] text-[#52524E] font-mono">
                      Periode:{' '}
                      <span className="text-[#0A0A0A]">{formatDate(permit.startDate)}</span> s/d{' '}
                      <span className="text-[#0A0A0A]">{formatDate(permit.endDate)}</span>
                    </div>
                    <p className="text-[11px] text-[#52524E] bg-white p-2.5 border border-[#DCDCD6]">
                      "{permit.reason || '-'}"
                    </p>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryModal;
