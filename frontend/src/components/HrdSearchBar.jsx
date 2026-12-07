import { Search, X } from 'lucide-react';

const HrdSearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="bg-white border border-[#0A0A0A] px-4 py-3 flex items-center gap-3">
      <Search className="w-4 h-4 text-[#787872] shrink-0 ml-1" />
      <input
        type="text"
        placeholder="Cari berdasarkan nama karyawan..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#787872] focus:outline-none"
      />
      {searchTerm && (
        <button
          type="button"
          onClick={() => setSearchTerm('')}
          className="px-2.5 py-1 bg-[#FAFAF8] hover:bg-[#0A0A0A] border border-[#0A0A0A] text-[#0A0A0A] hover:text-[#F4F4F1] text-[11px] font-mono uppercase font-medium transition-colors cursor-pointer inline-flex items-center gap-1"
        >
          <X className="w-3 h-3" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
};

export default HrdSearchBar;
