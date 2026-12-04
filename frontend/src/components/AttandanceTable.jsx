import { BrainCircuit, CheckCircle2, ClipboardList, XCircle } from 'lucide-react';

const AttendanceTable = ({ employeesMonitoring, searchTerm }) => {
  return (
    <div className="bg-[#0F1420] border border-slate-800/90 p-6 rounded-2xl shadow-xl shadow-black/25">
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-800">
        <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
          <ClipboardList className="w-4 h-4" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-white">
          Monitoring Absensi Karyawan Hari Ini
        </h3>
      </div>

      {employeesMonitoring.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-10">
          {searchTerm
            ? `Tidak ada absensi untuk nama "${searchTerm}".`
            : 'Belum ada data absensi hari ini.'}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold text-[11px] tracking-wider uppercase bg-[#0B0F19]">
                <th className="py-3 px-4 rounded-l-lg">Nama Karyawan</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Jam Masuk</th>
                <th className="py-3 px-4">Jam Keluar</th>
                <th className="py-3 px-4">Sentimen AI</th>
                <th className="py-3 px-4 rounded-r-lg">Ringkasan AI & Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {employeesMonitoring.map((emp) => {
                const att = emp.Attendances?.[0] || emp.attendances?.[0] || null;
                const sentiment = att?.aiSentiment ? String(att.aiSentiment).toUpperCase() : null;
                const isPositive = sentiment?.includes('POSITIF') || sentiment === 'POSITIVE';
                const isNegative =
                  sentiment?.includes('NEGATIF') ||
                  sentiment?.includes('STRES') ||
                  sentiment === 'NEGATIVE';

                return (
                  <tr key={emp.id} className="hover:bg-[#151C2C]/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <strong className="text-slate-100 font-semibold block">{emp.name}</strong>
                      <span className="text-xs text-slate-400">{emp.email}</span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {att ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Sudah Absen
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/25">
                          <XCircle className="w-3.5 h-3.5" />
                          Belum Absen
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-300 font-mono text-xs">
                      {att?.clockIn || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-slate-300 font-mono text-xs">
                      {att?.clockOut || '-'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {att ? (
                        <span
                          className={`px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase border ${
                            isPositive
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                              : isNegative
                              ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                              : 'bg-slate-500/10 border-slate-500/30 text-slate-300'
                          }`}
                        >
                          {att.aiSentiment || 'NEUTRAL'}
                        </span>
                      ) : (
                        <span className="text-slate-500">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs space-y-1">
                      {att?.aiSummary ? (
                        <div className="text-xs text-slate-200 leading-relaxed flex items-start gap-1.5">
                          <BrainCircuit className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{att.aiSummary}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">
                          {att ? 'Belum ada ringkasan AI' : '-'}
                        </span>
                      )}
                      {att?.dailyFeedback && (
                        <div className="text-xs text-slate-400 italic">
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
