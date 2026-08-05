import React from 'react';

const PermitModal = ({
  isOpen,
  onClose,
  permitData,
  setPermitData,
  onSubmit,
  loadingAction,
  handleDatePickerClick
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#161A1D] border border-[#2C333A] w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex justify-between items-center border-b border-[#2C333A] pb-3">
          <h3 className="text-base font-bold text-[#DEE4EA]">💊 Form Sakit & Izin</h3>
          <button onClick={onClose} className="text-[#596773] hover:text-[#DEE4EA] font-bold cursor-pointer">
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-[#596773] mb-1">Jenis Pengajuan</label>
            <select
              value={permitData.permitType}
              onChange={(e) => setPermitData({ ...permitData, permitType: e.target.value })}
              className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-blue-500"
            >
              <option value="sakit">Sakit</option>
              <option value="izin">Izin Kepentingan Pribadi</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-[#596773] mb-1">Tanggal Mulai</label>
              <input
                type="date"
                required
                value={permitData.startDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setPermitData({ ...permitData, startDate: e.target.value })}
                className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-blue-500 cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs text-[#596773] mb-1">Tanggal Selesai</label>
              <input
                type="date"
                required
                value={permitData.endDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setPermitData({ ...permitData, endDate: e.target.value })}
                className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-blue-500 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#596773] mb-1">Alasan / Keterangan</label>
            <textarea
              rows="3"
              required
              value={permitData.reason}
              onChange={(e) => setPermitData({ ...permitData, reason: e.target.value })}
              placeholder="Tuliskan keluhan sakit atau alasan izin..."
              className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs text-[#596773] mb-1">Link Surat Dokter / Dokumen (Opsional)</label>
            <input
              type="url"
              value={permitData.attachmentUrl}
              onChange={(e) => setPermitData({ ...permitData, attachmentUrl: e.target.value })}
              placeholder="https://drive.google.com/..."
              className="w-full p-2.5 bg-[#101214] border border-[#2C333A] rounded-xl text-xs text-[#C7D1DB] outline-none focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loadingAction}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer disabled:opacity-60"
          >
            {loadingAction ? 'Mengirim...' : 'Kirim Pengajuan Sakit/Izin'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PermitModal;