import { Check, FileCheck2, X } from 'lucide-react';

const PermitTable = ({ permits, searchTerm, handleUpdatePermitStatus, actionLoadingId }) => {
  return (
    <div className="bg-white border border-[#0A0A0A] p-6">
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#DCDCD6]">
        <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
          <FileCheck2 className="w-4 h-4" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">Pengajuan Permohonan Karyawan</h3>
      </div>

      {permits.length === 0 ? (
        <p className="text-xs font-mono text-[#787872] text-center py-10">
          {searchTerm
            ? `Tidak ada permohonan dari nama "${searchTerm}".`
            : 'Belum ada pengajuan permohonan.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-y border-[#0A0A0A] text-[#0A0A0A] font-mono font-semibold text-[10px] tracking-[0.08em] uppercase bg-[#FAFAF8]">
                <th className="py-3 px-4">Karyawan</th>
                <th className="py-3 px-4">Tipe</th>
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Alasan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Aksi (HRD)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCDCD6]">
              {permits.map((item) => {
                const statusUpper = item.status?.toUpperCase() || 'PENDING';
                const permitUser = item.user || item.User;

                return (
                  <tr key={item.id} className="hover:bg-[#FAFAF8] transition-colors">
                    <td className="py-3.5 px-4">
                      <strong className="text-[#0A0A0A] font-semibold block">
                        {permitUser?.name || 'Karyawan'}
                      </strong>
                      <span className="text-xs font-mono text-[#787872]">{permitUser?.email || '-'}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2 py-0.5 text-[10px] font-mono font-semibold uppercase bg-[#F4F4F1] text-[#0A0A0A] border border-[#0A0A0A]">
                        {item.permitType || item.type || 'IZIN'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-[#52524E] font-mono">
                      {item.startDate}{' '}
                      {item.endDate && item.endDate !== item.startDate ? `s/d ${item.endDate}` : ''}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs text-xs text-[#52524E] leading-relaxed">
                      {item.reason || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-mono font-bold tracking-wide uppercase border ${
                          statusUpper === 'APPROVED'
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                            : statusUpper === 'REJECTED'
                            ? 'bg-rose-50 border-rose-400 text-rose-800'
                            : 'bg-amber-50 border-amber-400 text-amber-800'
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
                            className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-700 text-emerald-800 hover:text-white border border-emerald-600 text-[11px] font-mono uppercase font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{actionLoadingId === item.id ? '...' : 'Approve'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleUpdatePermitStatus(item.id, 'REJECTED')}
                            disabled={actionLoadingId === item.id}
                            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-600 text-rose-800 hover:text-white border border-rose-600 text-[11px] font-mono uppercase font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-1"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>{actionLoadingId === item.id ? '...' : 'Reject'}</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-mono text-[#787872] italic">Selesai</span>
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
