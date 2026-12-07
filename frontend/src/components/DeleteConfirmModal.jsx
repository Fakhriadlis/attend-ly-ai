import { AlertTriangle } from 'lucide-react';

export const DeleteConfirmModal = ({ employee, onDelete, onClose, deleteLoadingId }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0A0A]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-[#0A0A0A] w-full max-w-sm p-6 space-y-4 text-center animate-fade-up">
        <div className="w-11 h-11 bg-rose-50 border border-rose-600 flex items-center justify-center mx-auto text-rose-700">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <h3 className="text-base font-bold text-[#0A0A0A]">Konfirmasi Hapus Karyawan</h3>
        <p className="text-xs text-[#52524E] leading-relaxed">
          Apakah Anda yakin ingin menghapus akun karyawan{' '}
          <strong className="text-[#0A0A0A]">{employee.name}</strong>? Tindakan ini tidak dapat
          dibatalkan.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white hover:bg-[#ECECE8] border border-[#0A0A0A] text-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={deleteLoadingId === employee.id}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer disabled:opacity-50"
          >
            {deleteLoadingId === employee.id ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
};
