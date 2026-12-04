import { Stethoscope, X } from 'lucide-react';

const PermitModal = ({
  isOpen,
  onClose,
  permitData,
  setPermitData,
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
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Form Sakit & Izin</h3>
              <p className="text-[11px] text-slate-400">Pengajuan izin ketidakhadiran kerja</p>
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
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Jenis Pengajuan
            </label>
            <select
              value={permitData.permitType}
              onChange={(e) => setPermitData({ ...permitData, permitType: e.target.value })}
              className="w-full p-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-blue-500"
            >
              <option value="sakit">Sakit</option>
              <option value="izin">Izin Kepentingan Pribadi</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Tanggal Mulai
              </label>
              <input
                type="date"
                required
                value={permitData.startDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setPermitData({ ...permitData, startDate: e.target.value })}
                className="w-full p-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-blue-500 cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Tanggal Selesai
              </label>
              <input
                type="date"
                required
                value={permitData.endDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setPermitData({ ...permitData, endDate: e.target.value })}
                className="w-full p-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-blue-500 cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Alasan / Keterangan
            </label>
            <textarea
              rows="3"
              required
              value={permitData.reason}
              onChange={(e) => setPermitData({ ...permitData, reason: e.target.value })}
              placeholder="Tuliskan keluhan sakit atau alasan izin..."
              className="w-full p-3 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-blue-500 placeholder:text-slate-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Link Surat Dokter / Dokumen (Opsional)
            </label>
            <input
              type="url"
              value={permitData.attachmentUrl}
              onChange={(e) => setPermitData({ ...permitData, attachmentUrl: e.target.value })}
              placeholder="https://drive.google.com/..."
              className="w-full p-2.5 bg-[#0B0F19] border border-slate-800 rounded-xl text-xs text-slate-100 outline-none focus:border-blue-500 placeholder:text-slate-500"
            />
          </div>

          <button
            type="submit"
            disabled={loadingAction}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-lg shadow-blue-600/20 disabled:opacity-60"
          >
            {loadingAction ? 'Mengirim...' : 'Kirim Pengajuan Sakit/Izin'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PermitModal;
