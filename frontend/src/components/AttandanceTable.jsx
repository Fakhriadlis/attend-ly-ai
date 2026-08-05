const AttendanceTable = ({ employeesMonitoring, searchTerm }) => {
  return (
    <div className="bg-[#161A1D] border border-[#2C333A] p-6 rounded-2xl shadow-xl">
      <h3 className="text-lg font-bold text-[#DEE4EA] mb-4 flex items-center gap-2">
        📋 Monitoring Absensi Karyawan Hari Ini
      </h3>

      {employeesMonitoring.length === 0 ? (
        <p className="text-sm text-[#596773] text-center py-8">
          {searchTerm ? `Tidak ada absensi untuk nama "${searchTerm}".` : 'Belum ada data absensi hari ini.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#2C333A] text-[#596773] font-semibold text-xs tracking-wider uppercase">
                <th className="py-3 px-4">Nama Karyawan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Jam Masuk</th>
                <th className="py-3 px-4">Jam Keluar</th>
                <th className="py-3 px-4">Sentimen AI</th>
                <th className="py-3 px-4">Ringkasan AI & Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2C333A]">
              {employeesMonitoring.map((emp) => {
                const att = emp.Attendances?.[0] || emp.attendances?.[0] || null;
                const sentiment = att?.aiSentiment ? String(att.aiSentiment).toUpperCase() : null;
                const isPositive = sentiment?.includes('POSITIF') || sentiment === 'POSITIVE';
                const isNegative = sentiment?.includes('NEGATIF') || sentiment?.includes('STRES') || sentiment === 'NEGATIVE';

                return (
                  <tr key={emp.id} className="hover:bg-[#101214]/50 transition-colors">
                    <td className="py-3.5 px-4">
                      <strong className="text-[#DEE4EA] font-medium block">{emp.name}</strong>
                      <span className="text-xs text-[#596773]">{emp.email}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {att ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          ✓ Sudah Absen
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          ✗ Belum Absen
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-[#C7D1DB] font-mono text-xs">
                      {att?.clockIn || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-[#C7D1DB] font-mono text-xs">
                      {att?.clockOut || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {att ? (
                        <span
                          className={`px-2.5 py-1 rounded-md text-xs font-bold tracking-wide uppercase border ${
                            isPositive
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : isNegative
                              ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                              : 'bg-gray-500/10 border-gray-500/30 text-gray-400'
                          }`}
                        >
                          {att.aiSentiment || 'NEUTRAL'}
                        </span>
                      ) : (
                        <span className="text-[#596773]">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs space-y-1">
                      {att?.aiSummary ? (
                        <div className="text-xs text-[#DEE4EA] leading-relaxed">
                          🤖 {att.aiSummary}
                        </div>
                      ) : (
                        <span className="text-xs text-[#596773]">
                          {att ? 'Belum ada ringkasan AI' : '-'}
                        </span>
                      )}
                      {att?.dailyFeedback && (
                        <div className="text-xs text-[#596773] italic">
                          "{att.dailyFeedback}"
                        </div>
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

export default AttendanceTable;