const HrdStatsCards = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-[#161A1D] border border-[#2C333A] p-5 rounded-2xl shadow-lg flex flex-col justify-between">
        <h4 className="text-xs font-medium text-[#596773] uppercase tracking-wider">Total Karyawan</h4>
        <p className="text-3xl font-black text-[#DEE4EA] mt-2">{stats.totalEmployees ?? 0}</p>
      </div>

      <div className="bg-[#161A1D] border border-emerald-500/30 p-5 rounded-2xl shadow-lg flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
        <h4 className="text-xs font-medium text-emerald-400 uppercase tracking-wider">Hadir Hari Ini</h4>
        <p className="text-3xl font-black text-emerald-400 mt-2">{stats.todayPresent ?? 0}</p>
      </div>

      <div className="bg-[#161A1D] border border-rose-500/30 p-5 rounded-2xl shadow-lg flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-rose-500/10 rounded-bl-full pointer-events-none" />
        <h4 className="text-xs font-medium text-rose-400 uppercase tracking-wider">Belum Absen</h4>
        <p className="text-3xl font-black text-rose-400 mt-2">{stats.todayAbsent ?? 0}</p>
      </div>

      <div className="bg-[#161A1D] border border-cyan-500/30 p-5 rounded-2xl shadow-lg flex flex-col justify-between">
        <h4 className="text-xs font-medium text-cyan-400 uppercase tracking-wider">Sentimen AI Hari Ini</h4>
        <div className="text-xs space-y-1 mt-2 text-[#C7D1DB]">
          <div className="flex justify-between">
            <span className="text-emerald-400">🟢 Positif</span>
            <strong>{stats.sentimentStats?.positif ?? 0}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">⚪ Netral</span>
            <strong>{stats.sentimentStats?.netral ?? 0}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-rose-400">🔴 Negatif/Stres</span>
            <strong>{stats.sentimentStats?.negatif ?? 0}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HrdStatsCards;