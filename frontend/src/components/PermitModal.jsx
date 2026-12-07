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
    <div className="fixed inset-0 bg-[#0A0A0A]/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-[#0A0A0A] w-full max-w-md p-6 space-y-5 animate-fade-up">
        <div className="flex justify-between items-center border-b border-[#DCDCD6] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
              <Stethoscope className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0A0A0A]">Form Sakit & Izin</h3>
              <p className="text-[11px] font-mono text-[#787872]">Pengajuan izin ketidakhadiran kerja</p>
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
          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
              Jenis Pengajuan
            </label>
            <select
              value={permitData.permitType}
              onChange={(e) => setPermitData({ ...permitData, permitType: e.target.value })}
              className="w-full p-2.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white"
            >
              <option value="sakit">Sakit</option>
              <option value="izin">Izin Kepentingan Pribadi</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Tanggal Mulai
              </label>
              <input
                type="date"
                required
                value={permitData.startDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setPermitData({ ...permitData, startDate: e.target.value })}
                className="w-full p-2.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
                Tanggal Selesai
              </label>
              <input
                type="date"
                required
                value={permitData.endDate}
                onClick={handleDatePickerClick}
                onChange={(e) => setPermitData({ ...permitData, endDate: e.target.value })}
                className="w-full p-2.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white cursor-pointer"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
              Alasan / Keterangan
            </label>
            <textarea
              rows="3"
              required
              value={permitData.reason}
              onChange={(e) => setPermitData({ ...permitData, reason: e.target.value })}
              placeholder="Tuliskan keluhan sakit atau alasan izin..."
              className="w-full p-3 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white placeholder:text-[#787872] resize-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] mb-1.5">
              Link Surat Dokter / Dokumen (Opsional)
            </label>
            <input
              type="url"
              value={permitData.attachmentUrl}
              onChange={(e) => setPermitData({ ...permitData, attachmentUrl: e.target.value })}
              placeholder="https://drive.google.com/..."
              className="w-full p-2.5 bg-[#FAFAF8] border border-[#DCDCD6] text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A] focus:bg-white placeholder:text-[#787872]"
            />
          </div>

          <button
            type="submit"
            disabled={loadingAction}
            className="w-full py-3 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-xs font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            {loadingAction ? 'Mengirim...' : 'Kirim Pengajuan Sakit/Izin'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PermitModal;
