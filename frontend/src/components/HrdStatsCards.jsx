import { BrainCircuit, UserCheck, Users, UserX } from 'lucide-react';

const HrdStatsCards = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#DCDCD6] border border-[#0A0A0A]">
      <div className="bg-white p-5 flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-[10px] font-mono font-semibold text-[#787872] uppercase tracking-[0.08em]">
            Total Karyawan
          </h4>
          <div className="w-8 h-8 border border-[#0A0A0A] bg-[#FAFAF8] flex items-center justify-center text-[#0A0A0A]">
            <Users className="w-4 h-4" />
          </div>
        </div>
        <p className="text-3xl font-extrabold text-[#0A0A0A] font-display">
          {stats.totalEmployees ?? 0}
        </p>
      </div>

      <div className="bg-white p-5 flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-[10px] font-mono font-semibold text-emerald-800 uppercase tracking-[0.08em]">
            Hadir Hari Ini
          </h4>
          <div className="w-8 h-8 border border-emerald-600 bg-emerald-50 flex items-center justify-center text-emerald-700">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>
        <p className="text-3xl font-extrabold text-emerald-700 font-display">
          {stats.todayPresent ?? 0}
        </p>
      </div>

      <div className="bg-white p-5 flex flex-col justify-between space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-[10px] font-mono font-semibold text-rose-800 uppercase tracking-[0.08em]">
            Belum Absen
          </h4>
          <div className="w-8 h-8 border border-rose-600 bg-rose-50 flex items-center justify-center text-rose-700">
            <UserX className="w-4 h-4" />
          </div>
        </div>
        <p className="text-3xl font-extrabold text-rose-700 font-display">
          {stats.todayAbsent ?? 0}
        </p>
      </div>

      <div className="bg-white p-5 flex flex-col justify-between space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-[10px] font-mono font-semibold text-[#0A0A0A] uppercase tracking-[0.08em]">
            Sentimen AI Hari Ini
          </h4>
          <div className="w-8 h-8 bg-[#0A0A0A] text-[#F4F4F1] flex items-center justify-center">
            <BrainCircuit className="w-4 h-4" />
          </div>
        </div>
        <div className="text-xs font-mono space-y-1.5 text-[#52524E]">
          <div className="flex justify-between items-center">
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <span className="w-2 h-2 bg-emerald-600" />
              Positif
            </span>
            <strong className="text-[#0A0A0A]">
              {stats.sentimentStats?.positif ?? 0}
            </strong>
          </div>
          <div className="flex justify-between items-center">
            <span className="inline-flex items-center gap-1.5 text-[#52524E]">
              <span className="w-2 h-2 bg-[#787872]" />
              Netral
            </span>
            <strong className="text-[#0A0A0A]">
              {stats.sentimentStats?.netral ?? 0}
            </strong>
          </div>
          <div className="flex justify-between items-center">
            <span className="inline-flex items-center gap-1.5 text-rose-700">
              <span className="w-2 h-2 bg-rose-600" />
              Negatif/Stres
            </span>
            <strong className="text-[#0A0A0A]">
              {stats.sentimentStats?.negatif ?? 0}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HrdStatsCards;
