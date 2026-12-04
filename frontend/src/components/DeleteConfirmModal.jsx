import { AlertTriangle } from 'lucide-react';

export const DeleteConfirmModal = ({ employee, onDelete, onClose, deleteLoadingId }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0F1420] border border-slate-800 w-full max-w-sm rounded-2xl p-6 shadow-2xl shadow-black/70 space-y-4 text-center animate-fade-up">
        <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-center justify-center mx-auto text-rose-400">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-white">Konfirmasi Hapus Karyawan</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Apakah Anda yakin ingin menghapus akun karyawan{' '}
          <strong className="text-rose-300">{employee.name}</strong>? Tindakan ini tidak dapat
          dibatalkan.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#0B0F19] hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={deleteLoadingId === employee.id}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer disabled:opacity-50"
          >
            {deleteLoadingId === employee.id ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
};
