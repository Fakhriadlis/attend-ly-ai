import { CalendarDays, LogOut, User } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Header = ({ userName, leaveQuota, onNavigateProfile, onLogout }) => {
  return (
    <header className="bg-[#0F1420] border border-slate-800/90 px-5 py-4 rounded-2xl shadow-xl shadow-black/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <BrandLogo size="sm" showBadge={false} />
        <div className="h-7 w-px bg-slate-800 hidden sm:block" />
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Halo, {userName}
            </h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Aktif
            </span>
          </div>
          {leaveQuota !== undefined && leaveQuota !== null ? (
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-amber-400" />
              <span>
                Sisa Kuota Cuti:{' '}
                <strong className="text-amber-300 font-semibold">{leaveQuota} Hari</strong>
              </span>
            </p>
          ) : (
            <p className="text-xs text-slate-400 mt-0.5">HRIS Command Workspace</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        {onNavigateProfile && (
          <button
            type="button"
            onClick={onNavigateProfile}
            className="px-3.5 py-2 bg-[#0B0F19] hover:bg-[#151C2C] text-slate-200 border border-slate-800 hover:border-slate-700 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5 text-blue-400" />
            <span>Profil</span>
          </button>
        )}

        <button
          type="button"
          onClick={onLogout}
          className="px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/25 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
