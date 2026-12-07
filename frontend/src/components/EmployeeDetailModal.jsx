import { User, X } from 'lucide-react';

export const EmployeeDetailModal = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0A0A]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-[#0A0A0A] w-full max-w-md p-6 relative space-y-5 animate-fade-up">
        <div className="flex items-center justify-between border-b border-[#DCDCD6] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#0A0A0A]">Detail Profil Karyawan</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 border border-transparent hover:border-[#0A0A0A] text-[#52524E] hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-sm bg-[#FAFAF8] p-4 border border-[#DCDCD6]">
          <div className="flex justify-between border-b border-[#DCDCD6] pb-2.5">
            <span className="text-[#787872] font-mono text-[11px] uppercase">ID Karyawan</span>
            <span className="font-mono text-[#0A0A0A] text-xs font-bold">#{employee.id}</span>
          </div>
          <div className="flex justify-between border-b border-[#DCDCD6] pb-2.5">
            <span className="text-[#787872] font-mono text-[11px] uppercase">Nama Lengkap</span>
            <span className="font-semibold text-[#0A0A0A] text-xs">{employee.name}</span>
          </div>
          <div className="flex justify-between border-b border-[#DCDCD6] pb-2.5">
            <span className="text-[#787872] font-mono text-[11px] uppercase">Email</span>
            <span className="font-mono text-[#52524E] text-xs">{employee.email}</span>
          </div>
          <div className="flex justify-between border-b border-[#DCDCD6] pb-2.5">
            <span className="text-[#787872] font-mono text-[11px] uppercase">Role</span>
            <span className="uppercase font-mono text-[#0A0A0A] font-bold text-xs">{employee.role}</span>
          </div>
          <div className="flex justify-between border-b border-[#DCDCD6] pb-2.5">
            <span className="text-[#787872] font-mono text-[11px] uppercase">Sisa Kuota Cuti</span>
            <span className="font-mono text-emerald-700 font-bold text-xs">
              {employee.leaveQuota ?? 0} Hari
            </span>
          </div>
          {employee.createdAt && (
            <div className="flex justify-between pt-0.5">
              <span className="text-[#787872] font-mono text-[11px] uppercase">Terdaftar Sejak</span>
              <span className="text-xs font-mono text-[#52524E]">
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
            className="px-4 py-2 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
