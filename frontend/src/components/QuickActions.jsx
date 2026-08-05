
const QuickActions = ({ onOpenPermit, onOpenLeave, onOpenHistory }) => {
  return (
    <div className="grid grid-cols-3 gap-2 md:gap-3">
      <button
        onClick={onOpenPermit}
        className="p-3 bg-[#161A1D] border border-[#2C333A] hover:border-blue-500/50 rounded-xl text-xs font-semibold text-[#DEE4EA] flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-md"
      >
        <span className="text-base">💊</span>
        <span>Sakit / Izin</span>
      </button>

      <button
        onClick={onOpenLeave}
        className="p-3 bg-[#161A1D] border border-[#2C333A] hover:border-amber-500/50 rounded-xl text-xs font-semibold text-[#DEE4EA] flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-md"
      >
        <span className="text-base">🏖️</span>
        <span>Ajukan Cuti</span>
      </button>

      <button
        onClick={onOpenHistory}
        className="p-3 bg-[#161A1D] border border-[#2C333A] hover:border-indigo-500/50 rounded-xl text-xs font-semibold text-[#DEE4EA] flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-md"
      >
        <span className="text-base">📂</span>
        <span>Riwayat & Status</span>
      </button>
    </div>
  );
};

export default QuickActions;