export const EmployeeDetailModal = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#161A1D] border border-[#2C333A] w-full max-w-md rounded-2xl p-6 shadow-2xl relative space-y-4">
        <h3 className="text-lg font-bold text-[#DEE4EA] border-b border-[#2C333A] pb-3 flex items-center gap-2">
          👤 Detail Profil Karyawan
        </h3>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between border-b border-[#2C333A]/50 pb-2">
            <span className="text-[#596773]">ID Karyawan</span>
            <span className="font-mono text-[#DEE4EA]">{employee.id}</span>
          </div>
          <div className="flex justify-between border-b border-[#2C333A]/50 pb-2">
            <span className="text-[#596773]">Nama Lengkap</span>
            <span className="font-semibold text-[#DEE4EA]">{employee.name}</span>
          </div>
          <div className="flex justify-between border-b border-[#2C333A]/50 pb-2">
            <span className="text-[#596773]">Email</span>
            <span className="text-[#DEE4EA]">{employee.email}</span>
          </div>
          <div className="flex justify-between border-b border-[#2C333A]/50 pb-2">
            <span className="text-[#596773]">Role</span>
            <span className="uppercase text-indigo-400 font-semibold">{employee.role}</span>
          </div>
          <div className="flex justify-between border-b border-[#2C333A]/50 pb-2">
            <span className="text-[#596773]">Sisa Kuota Cuti</span>
            <span className="font-mono text-emerald-400 font-bold">{employee.leaveQuota ?? 0} Hari</span>
          </div>
          {employee.createdAt && (
            <div className="flex justify-between pb-2">
              <span className="text-[#596773]">Terdaftar Sejak</span>
              <span className="text-xs text-[#C7D1DB]">
                {new Date(employee.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>
          )}
        </div>

        <div className="pt-2 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#2C333A] hover:bg-[#3d4650] text-[#DEE4EA] rounded-lg text-xs font-semibold transition-all cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

