import { Search, X } from 'lucide-react';

const HrdSearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="bg-[#0F1420] border border-slate-800/90 px-4 py-3 rounded-2xl shadow-lg shadow-black/20 flex items-center gap-3 focus-within:border-blue-500/50 transition-colors">
      <Search className="w-4 h-4 text-slate-400 shrink-0 ml-1" />
      <input
        type="text"
        placeholder="Cari berdasarkan nama karyawan..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
      />
      {searchTerm && (
        <button
          type="button"
          onClick={() => setSearchTerm('')}
          className="px-2.5 py-1 bg-[#0B0F19] hover:bg-slate-800 border border-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-all cursor-pointer inline-flex items-center gap-1"
        >
          <X className="w-3 h-3" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
};

export default HrdSearchBar;
