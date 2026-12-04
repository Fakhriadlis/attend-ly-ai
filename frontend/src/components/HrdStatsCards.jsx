import { BrainCircuit, UserCheck, Users, UserX } from 'lucide-react';

const HrdStatsCards = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-[#0F1420] border border-slate-800/90 p-5 rounded-2xl shadow-lg shadow-black/25 flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Total Karyawan
          </h4>
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <p className="text-3xl font-extrabold text-white font-display">
          {stats.totalEmployees ?? 0}
        </p>
      </div>

      <div className="bg-[#0F1420] border border-emerald-500/25 p-5 rounded-2xl shadow-lg shadow-black/25 flex flex-col justify-between space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider">
            Hadir Hari Ini
          </h4>
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>
        <p className="text-3xl font-extrabold text-emerald-400 font-display">
          {stats.todayPresent ?? 0}
        </p>
      </div>

      <div className="bg-[#0F1420] border border-rose-500/25 p-5 rounded-2xl shadow-lg shadow-black/25 flex flex-col justify-between space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider">
            Belum Absen
          </h4>
          <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400">
            <UserX className="w-4 h-4" />
          </div>
        </div>
        <p className="text-3xl font-extrabold text-rose-400 font-display">
          {stats.todayAbsent ?? 0}
        </p>
      </div>

      <div className="bg-[#0F1420] border border-cyan-500/25 p-5 rounded-2xl shadow-lg shadow-black/25 flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-semibold text-cyan-400 uppercase tracking-wider">
            Sentimen AI Hari Ini
          </h4>
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
            <BrainCircuit className="w-4 h-4" />
          </div>
        </div>
        <div className="text-xs space-y-1.5 text-slate-300">
          <div className="flex justify-between items-center">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Positif
            </span>
            <strong className="font-mono text-slate-100">
              {stats.sentimentStats?.positif ?? 0}
            </strong>
          </div>
          <div className="flex justify-between items-center">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              Netral
            </span>
            <strong className="font-mono text-slate-100">
              {stats.sentimentStats?.netral ?? 0}
            </strong>
          </div>
          <div className="flex justify-between items-center">
            <span className="inline-flex items-center gap-1.5 text-rose-400">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              Negatif/Stres
            </span>
            <strong className="font-mono text-slate-100">
              {stats.sentimentStats?.negatif ?? 0}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HrdStatsCards;
