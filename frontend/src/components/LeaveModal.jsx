import React from 'react';

const LeaveModal = ({
  isOpen,
  onClose,
  leaveQuota,
  leaveData,
  setLeaveData,
  onSubmit,
  loadingAction,
  handleDatePickerClick
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#161A1D] border border-[#2C333A] w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex justify-between items-center border-b border-[#2C333A] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#DEE4EA]">🏖️ Form Pengajuan Cuti</h3>
            <p className="text-[11px] text-amber-400 font-medium">Sisa Kuota: {leaveQuota} Hari</p>
          </div>
          <button onClick={onClose} className="text-[#596773] hover:text-[#DEE4EA] font-bold cursor-pointer">
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#596773] mb-1">Mulai Cuti</label>
              <input
                type="date"
                required
                value={leaveData.startDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setLeaveData({ ...leaveData, startDate: e.target.value })}
                className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-amber-500 cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs text-[#596773] mb-1">Selesai Cuti</label>
              <input
                type="date"
                required
                value={leaveData.endDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setLeaveData({ ...leaveData, endDate: e.target.value })}
                className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-amber-500 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#596773] mb-1">Alasan Pengajuan Cuti</label>
            <textarea
              rows="3"
              required
              value={leaveData.reason}
              onChange={(e) => setLeaveData({ ...leaveData, reason: e.target.value })}
              placeholder="Tuliskan keperluan cuti Anda..."
              className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-amber-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loadingAction}
            className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer disabled:opacity-60"
          >
            {loadingAction ? 'Mengajukan...' : 'Kirim Pengajuan Cuti'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeaveModal;