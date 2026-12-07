import { BrainCircuit, CheckCircle2, ClipboardList, XCircle } from 'lucide-react';

const AttendanceTable = ({ employeesMonitoring, searchTerm }) => {
  return (
    <div className="bg-white border border-[#0A0A0A] p-6">
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#DCDCD6]">
        <div className="w-9 h-9 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
          <ClipboardList className="w-4 h-4" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
          Monitoring Absensi Karyawan Hari Ini
        </h3>
      </div>

      {employeesMonitoring.length === 0 ? (
        <p className="text-xs font-mono text-[#787872] text-center py-10">
          {searchTerm
            ? `Tidak ada absensi untuk nama "${searchTerm}".`
            : 'Belum ada data absensi hari ini.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-y border-[#0A0A0A] text-[#0A0A0A] font-mono font-semibold text-[10px] tracking-[0.08em] uppercase bg-[#FAFAF8]">
                <th className="py-3 px-4">Nama Karyawan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Jam Masuk</th>
                <th className="py-3 px-4">Jam Keluar</th>
                <th className="py-3 px-4">Sentimen AI</th>
                <th className="py-3 px-4">Ringkasan AI & Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCDCD6]">
              {employeesMonitoring.map((emp) => {
                const att = emp.Attendances?.[0] || emp.attendances?.[0] || null;
                const sentiment = att?.aiSentiment ? String(att.aiSentiment).toUpperCase() : null;
                const isPositive = sentiment?.includes('POSITIF') || sentiment === 'POSITIVE';
                const isNegative =
                  sentiment?.includes('NEGATIF') ||
                  sentiment?.includes('STRES') ||
                  sentiment === 'NEGATIVE';

                return (
                  <tr key={emp.id} className="hover:bg-[#FAFAF8] transition-colors">
                    <td className="py-3.5 px-4">
                      <strong className="text-[#0A0A0A] font-semibold block">{emp.name}</strong>
                      <span className="text-xs font-mono text-[#787872]">{emp.email}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {att ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase bg-emerald-50 text-emerald-800 border border-emerald-400">
                          <CheckCircle2 className="w-3 h-3" />
                          Sudah Absen
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase bg-rose-50 text-rose-800 border border-rose-400">
                          <XCircle className="w-3 h-3" />
                          Belum Absen
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-[#0A0A0A] font-mono text-xs">
                      {att?.clockIn || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-[#0A0A0A] font-mono text-xs">
                      {att?.clockOut || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {att ? (
                        <span
                          className={`px-2 py-0.5 text-[10px] font-mono font-bold tracking-wide uppercase border ${
                            isPositive
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                              : isNegative
                              ? 'bg-rose-50 border-rose-400 text-rose-800'
                              : 'bg-[#FAFAF8] border-[#DCDCD6] text-[#52524E]'
                          }`}
                        >
                          {att.aiSentiment || 'NEUTRAL'}
                        </span>
                      ) : (
                        <span className="text-[#787872]">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs space-y-1">
                      {att?.aiSummary ? (
                        <div className="text-xs text-[#0A0A0A] leading-relaxed flex items-start gap-1.5">
                          <BrainCircuit className="w-3.5 h-3.5 text-[#0A0A0A] shrink-0 mt-0.5" />
                          <span>{att.aiSummary}</span>
                        </div>
                      ) : (
                        <span className="text-xs font-mono text-[#787872]">
                          {att ? 'Belum ada ringkasan AI' : '-'}
                        </span>
                      )}
                      {att?.dailyFeedback && (
                        <div className="text-xs text-[#52524E] italic">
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
