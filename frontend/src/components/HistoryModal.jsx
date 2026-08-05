import React from 'react';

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
  fetchMyPermits = () => {}
}) => {

  const show = isOpen ?? Boolean(employee);
  if (!show) return null;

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

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[9999]">
      <div className="bg-[#161A1D] border border-[#2C333A] w-full max-w-lg rounded-2xl p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col relative">
        
     
        <div className="border-b border-[#2C333A] pb-3 space-y-3">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-[#DEE4EA]">Riwayat & Aktivitas</h3>
              {employee && (
                <p className="text-xs text-[#8C9BA5] font-medium">
                  {employee.name} — <span className="text-emerald-400">{employee.email}</span>
                </p>
              )}
            </div>
            <button 
              type="button"
              onClick={onClose} 
              className="text-[#596773] hover:text-[#DEE4EA] font-bold text-lg p-1 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-[#101214] p-1 rounded-xl border border-[#2C333A]">
            <button
              type="button"
              onClick={() => {
                setActiveTab('attendance');
                fetchAttendanceHistory();
              }}
              className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'attendance'
                  ? 'bg-[#161A1D] text-[#DEE4EA] border border-[#2C333A] shadow'
                  : 'text-[#596773] hover:text-[#C7D1DB]'
              }`}
            >
              📅 Riwayat Absen
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('permits');
                fetchMyPermits();
              }}
              className={`py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'permits'
                  ? 'bg-[#161A1D] text-[#DEE4EA] border border-[#2C333A] shadow'
                  : 'text-[#596773] hover:text-[#C7D1DB]'
              }`}
            >
              📝 Status Cuti / Izin
            </button>
          </div>
        </div>

        {activeTab === 'attendance' && (
          <div className="overflow-y-auto flex-1 space-y-3 pr-1">
            {loadingHistory ? (
              <p className="text-xs text-[#596773] text-center py-8 animate-pulse">Memuat riwayat absensi...</p>
            ) : !historyList || historyList.length === 0 ? (
              <p className="text-xs text-[#596773] text-center py-8">Belum ada riwayat absensi untuk karyawan ini.</p>
            ) : (
              historyList.map((item, idx) => (
                <div key={item.id || idx} className="p-3.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs flex justify-between items-center">
                  <div>
                    <div className="text-[#DEE4EA] font-semibold">{formatDate(item.date || item.createdAt)}</div>
                    <div className="text-[#596773] mt-1 font-mono">
                      In: <span className="text-[#C7D1DB]">{item.clockIn || '-'}</span> | Out: <span className="text-[#C7D1DB]">{item.clockOut || '-'}</span>
                    </div>
                  </div>
                  {item.aiSentiment && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold border uppercase bg-blue-500/10 text-blue-400 border-blue-500/20">
                      {item.aiSentiment}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        )}

   
        {activeTab === 'permits' && (
          <div className="overflow-y-auto flex-1 space-y-3 pr-1">
            {loadingHistory ? (
              <p className="text-xs text-[#596773] text-center py-8 animate-pulse">Memuat data izin...</p>
            ) : !permitList || permitList.length === 0 ? (
              <p className="text-xs text-[#596773] text-center py-8">Belum ada riwayat pengajuan izin/cuti.</p>
            ) : (
              permitList.map((permit, idx) => {
                const status = String(permit.status || 'PENDING').toUpperCase();
                const isApproved = status.includes('APPROVED') || status.includes('ACC');
                const isRejected = status.includes('REJECTED') || status.includes('TOLAK');

                return (
                  <div key={permit.id || idx} className="p-3.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#DEE4EA] capitalize flex items-center gap-1.5">
                        {String(permit.permitType).toLowerCase().includes('cuti') ? '🏖️' : '💊'} {permit.permitType}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                        isApproved
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : isRejected
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      }`}>
                        {isApproved ? '✓ Disetujui' : isRejected ? '✕ Ditolak' : '⏳ Pending'}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#596773] font-mono">
                      Periode: <span className="text-[#C7D1DB]">{formatDate(permit.startDate)}</span> s/d <span className="text-[#C7D1DB]">{formatDate(permit.endDate)}</span>
                    </div>
                    <p className="text-[11px] text-[#8C9BA5] bg-[#161A1D] p-2 rounded-lg border border-[#2C333A]/50">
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