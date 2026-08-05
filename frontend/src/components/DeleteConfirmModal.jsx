export const DeleteConfirmModal = ({ employee, onDelete, onClose, deleteLoadingId }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#161A1D] border border-[#2C333A] w-full max-w-sm rounded-2xl p-6 shadow-2xl space-y-4 text-center">
        <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center mx-auto text-rose-400 text-xl font-bold">
          ⚠️
        </div>
        <h3 className="text-base font-bold text-[#DEE4EA]">Konfirmasi Hapus</h3>
        <p className="text-xs text-[#596773] leading-relaxed">
          Apakah Anda yakin ingin menghapus akun karyawan <strong className="text-rose-400">{employee.name}</strong>? Tindakan ini tidak dapat dibatalkan.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#2C333A] hover:bg-[#3d4650] text-[#DEE4EA] rounded-lg text-xs font-semibold transition-all cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={deleteLoadingId === employee.id}
            className="px-4 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-50"
          >
            {deleteLoadingId === employee.id ? 'Menghapus...' : 'Ya, Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
};