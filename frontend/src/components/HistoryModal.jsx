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
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[9999]">
      <div className="bg-[#0F1420] border border-slate-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl shadow-black/70 space-y-4 max-h-[85vh] flex flex-col relative animate-fade-up">
        <div className="border-b border-slate-800 pb-4 space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-white">Riwayat & Aktivitas</h3>
              {employee && (
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  {employee.name} — <span className="text-emerald-400">{employee.email}</span>
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-[#0B0F19] p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => {
                setActiveTab('attendance');
                fetchAttendanceHistory();
              }}
              className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                activeTab === 'attendance'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-slate-200'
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
              className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                activeTab === 'permits'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Status Cuti / Izin</span>
            </button>
          </div>
        </div>

        {activeTab === 'attendance' && (
          <div className="overflow-y-auto flex-1 space-y-2.5 pr-1">
            {loadingHistory ? (
              <p className="text-xs text-slate-400 text-center py-8 animate-pulse">
                Memuat riwayat absensi...
              </p>
            ) : !historyList || historyList.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">
                Belum ada riwayat absensi untuk karyawan ini.
              </p>
            ) : (
              historyList.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="p-3.5 bg-[#0B0F19] border border-slate-800/90 rounded-xl text-xs flex justify-between items-center"
                >
                  <div>
                    <div className="text-slate-100 font-semibold">
                      {formatDate(item.date || item.createdAt)}
                    </div>
                    <div className="text-slate-400 mt-1 font-mono">
                      In: <span className="text-emerald-400">{item.clockIn || '-'}</span> | Out:{' '}
                      <span className="text-rose-400">{item.clockOut || '-'}</span>
                    </div>
                  </div>
                  {item.aiSentiment && (
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold border uppercase bg-blue-500/10 text-blue-400 border-blue-500/25">
                      {item.aiSentiment}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'permits' && (
          <div className="overflow-y-auto flex-1 space-y-2.5 pr-1">
            {loadingHistory ? (
              <p className="text-xs text-slate-400 text-center py-8 animate-pulse">
                Memuat data izin...
              </p>
            ) : !permitList || permitList.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">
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
                    className="p-3.5 bg-[#0B0F19] border border-slate-800/90 rounded-xl text-xs space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-100 capitalize inline-flex items-center gap-1.5">
                        {isLeave ? (
                          <CalendarPlus className="w-3.5 h-3.5 text-amber-400" />
                        ) : (
                          <Stethoscope className="w-3.5 h-3.5 text-blue-400" />
                        )}
                        {permit.permitType}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${
                          isApproved
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : isRejected
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                        }`}
                      >
                        {isApproved ? 'Disetujui' : isRejected ? 'Ditolak' : 'Pending'}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      Periode:{' '}
                      <span className="text-slate-200">{formatDate(permit.startDate)}</span> s/d{' '}
                      <span className="text-slate-200">{formatDate(permit.endDate)}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 bg-[#0F1420] p-2.5 rounded-lg border border-slate-800/80">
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
