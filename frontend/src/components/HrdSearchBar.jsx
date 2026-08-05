const HrdSearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="bg-[#161A1D] border border-[#2C333A] p-4 rounded-2xl shadow-md flex items-center gap-3">
      <span className="text-lg text-[#596773] pl-2">🔍</span>
      <input
        type="text"
        placeholder="Cari berdasarkan nama karyawan..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full bg-transparent text-sm text-[#DEE4EA] placeholder-[#596773] focus:outline-none"
      />
      {searchTerm && (
        <button
          type="button"
          onClick={() => setSearchTerm('')}
          className="px-2.5 py-1 bg-[#2C333A] hover:bg-[#3d4650] text-[#DEE4EA] rounded-md text-xs transition-all cursor-pointer"
        >
          Reset
        </button>
      )}
    </div>
  );
};

export default HrdSearchBar;