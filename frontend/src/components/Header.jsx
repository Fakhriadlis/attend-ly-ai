import React from 'react';

const Header = ({ userName, leaveQuota, onNavigateProfile, onLogout }) => {
  return (
    <header className="flex justify-between items-center bg-[#161A1D] border border-[#2C333A] p-5 rounded-2xl shadow-xl">
      <div>
        <h1 className="text-xl font-extrabold text-[#DEE4EA] tracking-tight">
          Halo, {userName}! 👋
        </h1>
       {leaveQuota !== undefined && leaveQuota !== null && (
            <p className="text-xs text-[#596773] mt-1">
                Sisa Kuota Cuti: <span className="text-amber-400 font-semibold">{leaveQuota} Hari</span>
            </p>
            )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onNavigateProfile}
          className="px-3 py-2 bg-[#101214] hover:bg-[#2C333A] text-[#DEE4EA] border border-[#2C333A] rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
        >
          <span>👤</span>
          <span className="hidden sm:inline">Profil</span>
        </button>

        <button
          onClick={onLogout}
          className="px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg text-xs font-semibold transition-all cursor-pointer"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;