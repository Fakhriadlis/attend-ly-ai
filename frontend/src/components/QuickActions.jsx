import { CalendarPlus, FolderClock, Stethoscope } from 'lucide-react';

const QuickActions = ({ onOpenPermit, onOpenLeave, onOpenHistory }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <button
        type="button"
        onClick={onOpenPermit}
        className="group p-4 bg-[#0F1420] border border-slate-800/90 hover:border-blue-500/40 hover:bg-[#151C2C]/80 rounded-2xl text-left flex sm:flex-col items-center sm:items-start gap-3 transition-all cursor-pointer shadow-lg shadow-black/20"
      >
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
          <Stethoscope className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-100">Sakit / Izin</span>
          <span className="block text-[11px] text-slate-400 mt-0.5">
            Ajukan izin atau surat dokter
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenLeave}
        className="group p-4 bg-[#0F1420] border border-slate-800/90 hover:border-amber-500/40 hover:bg-[#151C2C]/80 rounded-2xl text-left flex sm:flex-col items-center sm:items-start gap-3 transition-all cursor-pointer shadow-lg shadow-black/20"
      >
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors shrink-0">
          <CalendarPlus className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-100">Ajukan Cuti</span>
          <span className="block text-[11px] text-slate-400 mt-0.5">
            Kelola rencana cuti tahunan
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenHistory}
        className="group p-4 bg-[#0F1420] border border-slate-800/90 hover:border-cyan-500/40 hover:bg-[#151C2C]/80 rounded-2xl text-left flex sm:flex-col items-center sm:items-start gap-3 transition-all cursor-pointer shadow-lg shadow-black/20"
      >
        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors shrink-0">
          <FolderClock className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-sm font-semibold text-slate-100">Riwayat & Status</span>
          <span className="block text-[11px] text-slate-400 mt-0.5">
            Log presensi & status approval
          </span>
        </div>
      </button>
    </div>
  );
};

export default QuickActions;
