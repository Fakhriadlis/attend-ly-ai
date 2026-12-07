import { ArrowUpRight, CalendarPlus, FolderClock, Stethoscope } from 'lucide-react';

const QuickActions = ({ onOpenPermit, onOpenLeave, onOpenHistory }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#DCDCD6] border border-[#0A0A0A]">
      <button
        type="button"
        onClick={onOpenPermit}
        className="group p-5 bg-white hover:bg-[#FAFAF8] text-left flex sm:flex-col items-center sm:items-start justify-between gap-4 transition-colors cursor-pointer"
      >
        <div className="w-full flex items-center justify-between">
          <div className="w-9 h-9 border border-[#0A0A0A] bg-white group-hover:bg-[#0A0A0A] group-hover:text-[#F4F4F1] flex items-center justify-center text-[#0A0A0A] transition-colors shrink-0">
            <Stethoscope className="w-4 h-4" />
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#787872] group-hover:text-[#0A0A0A] transition-colors hidden sm:block" />
        </div>
        <div>
          <span className="block text-sm font-bold text-[#0A0A0A]">Sakit / Izin</span>
          <span className="block text-[11px] font-mono text-[#52524E] mt-1">
            Ajukan izin atau surat dokter
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenLeave}
        className="group p-5 bg-white hover:bg-[#FAFAF8] text-left flex sm:flex-col items-center sm:items-start justify-between gap-4 transition-colors cursor-pointer"
      >
        <div className="w-full flex items-center justify-between">
          <div className="w-9 h-9 border border-[#0A0A0A] bg-white group-hover:bg-[#0A0A0A] group-hover:text-[#F4F4F1] flex items-center justify-center text-[#0A0A0A] transition-colors shrink-0">
            <CalendarPlus className="w-4 h-4" />
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#787872] group-hover:text-[#0A0A0A] transition-colors hidden sm:block" />
        </div>
        <div>
          <span className="block text-sm font-bold text-[#0A0A0A]">Ajukan Cuti</span>
          <span className="block text-[11px] font-mono text-[#52524E] mt-1">
            Kelola rencana cuti tahunan
          </span>
        </div>
      </button>

      <button
        type="button"
        onClick={onOpenHistory}
        className="group p-5 bg-white hover:bg-[#FAFAF8] text-left flex sm:flex-col items-center sm:items-start justify-between gap-4 transition-colors cursor-pointer"
      >
        <div className="w-full flex items-center justify-between">
          <div className="w-9 h-9 border border-[#0A0A0A] bg-white group-hover:bg-[#0A0A0A] group-hover:text-[#F4F4F1] flex items-center justify-center text-[#0A0A0A] transition-colors shrink-0">
            <FolderClock className="w-4 h-4" />
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#787872] group-hover:text-[#0A0A0A] transition-colors hidden sm:block" />
        </div>
        <div>
          <span className="block text-sm font-bold text-[#0A0A0A]">Riwayat & Status</span>
          <span className="block text-[11px] font-mono text-[#52524E] mt-1">
            Log presensi & status approval
          </span>
        </div>
      </button>
    </div>
  );
};

export default QuickActions;
