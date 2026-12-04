import { CalendarPlus, X } from 'lucide-react';

const LeaveModal = ({
  isOpen,
  onClose,
  leaveQuota,
  leaveData,
  setLeaveData,
  onSubmit,
  loadingAction,
  handleDatePickerClick,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#0F1420] border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-black/70 space-y-5 animate-fade-up">
        <div className="flex justify-between items-center border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
              <CalendarPlus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Form Pengajuan Cuti</h3>
              <p className="text-[11px] text-amber-400 font-medium">
                Sisa Kuota: {leaveQuota} Hari
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Mulai Cuti
              </label>
              <input
                type="date"
                required
                value={leaveData.startDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setLeaveData({ ...leaveData, startDate: e.target.value })}
                className="w-full p-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-amber-500 cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Selesai Cuti
              </label>
              <input
                type="date"
                required
                value={leaveData.endDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setLeaveData({ ...leaveData, endDate: e.target.value })}
                className="w-full p-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-amber-500 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Alasan Pengajuan Cuti
            </label>
            <textarea
              rows="3"
              required
              value={leaveData.reason}
              onChange={(e) => setLeaveData({ ...leaveData, reason: e.target.value })}
              placeholder="Tuliskan keperluan cuti Anda..."
              className="w-full p-3 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-amber-500 placeholder:text-slate-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loadingAction}
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-lg shadow-amber-500/20 disabled:opacity-60"
          >
            {loadingAction ? 'Mengajukan...' : 'Kirim Pengajuan Cuti'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeaveModal;
