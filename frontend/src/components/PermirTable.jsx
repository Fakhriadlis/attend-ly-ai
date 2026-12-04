import { Check, FileCheck2, X } from 'lucide-react';

const PermitTable = ({ permits, searchTerm, handleUpdatePermitStatus, actionLoadingId }) => {
  return (
    <div className="bg-[#0F1420] border border-slate-800/90 p-6 rounded-2xl shadow-xl shadow-black/25">
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-800">
        <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
          <FileCheck2 className="w-4 h-4" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-white">Pengajuan Permohonan Karyawan</h3>
      </div>

      {permits.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-10">
          {searchTerm
            ? `Tidak ada permohonan dari nama "${searchTerm}".`
            : 'Belum ada pengajuan permohonan.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold text-[11px] tracking-wider uppercase bg-[#0B0F19]">
                <th className="py-3 px-4 rounded-l-lg">Karyawan</th>
                <th className="py-3 px-4">Tipe</th>
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Alasan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center rounded-r-lg">Aksi (HRD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {permits.map((item) => {
                const statusUpper = item.status?.toUpperCase() || 'PENDING';
                const permitUser = item.user || item.User;

                return (
                  <tr key={item.id} className="hover:bg-[#151C2C]/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <strong className="text-slate-100 font-semibold block">
                        {permitUser?.name || 'Karyawan'}
                      </strong>
                      <span className="text-xs text-slate-400">{permitUser?.email || '-'}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/25">
                        {item.permitType || item.type || 'IZIN'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-300 font-mono">
                      {item.startDate}{' '}
                      {item.endDate && item.endDate !== item.startDate ? `s/d ${item.endDate}` : ''}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs text-xs text-slate-300 leading-relaxed">
                      {item.reason || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase border ${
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
                            className="px-3 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/35 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{actionLoadingId === item.id ? '...' : 'Approve'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdatePermitStatus(item.id, 'REJECTED')}
                            disabled={actionLoadingId === item.id}
                            className="px-3 py-1.5 bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/35 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>{actionLoadingId === item.id ? '...' : 'Reject'}</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500 italic">Selesai</span>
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
