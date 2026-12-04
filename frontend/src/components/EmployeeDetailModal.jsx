import { User, X } from 'lucide-react';

export const EmployeeDetailModal = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0F1420] border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-black/70 relative space-y-5 animate-fade-up">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
              <User className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-white">Detail Profil Karyawan</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm bg-[#0B0F19] p-4 rounded-xl border border-slate-800/80">
          <div className="flex justify-between border-b border-slate-800/70 pb-2.5">
            <span className="text-slate-400 text-xs">ID Karyawan</span>
            <span className="font-mono text-slate-100 text-xs">#{employee.id}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800/70 pb-2.5">
            <span className="text-slate-400 text-xs">Nama Lengkap</span>
            <span className="font-semibold text-white text-xs">{employee.name}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800/70 pb-2.5">
            <span className="text-slate-400 text-xs">Email</span>
            <span className="text-slate-200 text-xs">{employee.email}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800/70 pb-2.5">
            <span className="text-slate-400 text-xs">Role</span>
            <span className="uppercase text-blue-400 font-semibold text-xs">{employee.role}</span>
          </div>
          <div className="flex justify-between border-b border-slate-800/70 pb-2.5">
            <span className="text-slate-400 text-xs">Sisa Kuota Cuti</span>
            <span className="font-mono text-emerald-400 font-bold text-xs">
              {employee.leaveQuota ?? 0} Hari
            </span>
          </div>
          {employee.createdAt && (
            <div className="flex justify-between pt-0.5">
              <span className="text-slate-400 text-xs">Terdaftar Sejak</span>
              <span className="text-xs text-slate-300">
                {new Date(employee.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#0B0F19] hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
