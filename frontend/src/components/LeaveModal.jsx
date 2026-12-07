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
    <div className="fixed inset-0 bg-[#0A0A0A]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-[#0A0A0A] w-full max-w-md p-6 space-y-5 animate-fade-up">
        <div className="flex justify-between items-center border-b border-[#DCDCD6] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
              <CalendarPlus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0A0A0A]">Form Pengajuan Cuti</h3>
              <p className="text-[11px] font-mono text-[#52524E] font-medium">
                Sisa Kuota: <strong className="text-[#0A0A0A]">{leaveQuota} Hari</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 border border-transparent hover:border-[#0A0A0A] text-[#52524E] hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Mulai Cuti
              </label>
              <input
                type="date"
                required
                value={leaveData.startDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setLeaveData({ ...leaveData, startDate: e.target.value })}
                className="w-full p-2.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Selesai Cuti
              </label>
              <input
                type="date"
                required
                value={leaveData.endDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setLeaveData({ ...leaveData, endDate: e.target.value })}
                className="w-full p-2.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
              Alasan Pengajuan Cuti
            </label>
            <textarea
              rows="3"
              required
              value={leaveData.reason}
              onChange={(e) => setLeaveData({ ...leaveData, reason: e.target.value })}
              placeholder="Tuliskan keperluan cuti Anda..."
              className="w-full p-3 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white placeholder:text-[#787872] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loadingAction}
            className="w-full py-3 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] font-bold transition-colors cursor-pointer disabled:opacity-60"
          >
            {loadingAction ? 'Mengajukan...' : 'Kirim Pengajuan Cuti'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeaveModal;
