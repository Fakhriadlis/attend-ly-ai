const PermitTable = ({ permits, searchTerm, handleUpdatePermitStatus, actionLoadingId }) => {
  return (
    <div className="bg-[#161A1D] border border-[#2C333A] p-6 rounded-2xl shadow-xl">
      <h3 className="text-lg font-bold text-[#DEE4EA] mb-4 flex items-center gap-2">
        ✉️ Pengajuan Permohonan Karyawan
      </h3>

      {permits.length === 0 ? (
        <p className="text-sm text-[#596773] text-center py-8">
          {searchTerm ? `Tidak ada permohonan dari nama "${searchTerm}".` : 'Belum ada pengajuan permohonan.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#2C333A] text-[#596773] font-semibold text-xs tracking-wider uppercase">
                <th className="py-3 px-4">Karyawan</th>
                <th className="py-3 px-4">Tipe</th>
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Alasan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Aksi (HRD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2C333A]">
              {permits.map((item) => {
                const statusUpper = item.status?.toUpperCase() || 'PENDING';
                const permitUser = item.user || item.User;

                return (
                  <tr key={item.id} className="hover:bg-[#101214]/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <strong className="text-[#DEE4EA] font-medium block">{permitUser?.name || 'Karyawan'}</strong>
                      <span className="text-xs text-[#596773]">{permitUser?.email || '-'}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-md text-xs font-semibold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {item.permitType || item.type || 'IZIN'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-[#C7D1DB] font-mono">
                      {item.startDate} {item.endDate && item.endDate !== item.startDate ? `s/d ${item.endDate}` : ''}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs text-xs text-[#C7D1DB] leading-relaxed">
                      {item.reason || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-bold tracking-wide uppercase border ${
                          statusUpper === 'APPROVED'
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                            : statusUpper === 'REJECTED'
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                            : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        }`}
                      >
                        {statusUpper}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-center">
                      {statusUpper === 'PENDING' ? (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleUpdatePermitStatus(item.id, 'APPROVED')}
                            disabled={actionLoadingId === item.id}
                            className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {actionLoadingId === item.id ? '...' : 'Approve'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdatePermitStatus(item.id, 'REJECTED')}
                            disabled={actionLoadingId === item.id}
                            className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {actionLoadingId === item.id ? '...' : 'Reject'}
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-[#596773] italic">Selesai</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PermitTable;