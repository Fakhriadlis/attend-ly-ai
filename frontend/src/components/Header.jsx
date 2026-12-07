import { CalendarDays, LogOut, User } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Header = ({ userName, leaveQuota, onNavigateProfile, onLogout }) => {
  return (
    <header className="bg-white border border-[#0A0A0A] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <BrandLogo size="sm" showBadge={false} />
        <div className="h-7 w-px bg-[#DCDCD6] hidden sm:block" />
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-base sm:text-lg font-bold text-[#0A0A0A] tracking-tight">
              Halo, {userName}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-[0.06em] bg-[#F4F4F1] text-[#0A0A0A] border border-[#0A0A0A]">
              <span className="w-1.5 h-1.5 bg-emerald-600 animate-pulse" />
              Aktif
            </span>
          </div>
          {leaveQuota !== undefined && leaveQuota !== null ? (
            <p className="text-xs font-mono text-[#52524E] mt-1 flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-[#0A0A0A]" />
              <span>
                Sisa Kuota Cuti:{' '}
                <strong className="text-[#0A0A0A] font-bold">{leaveQuota} Hari</strong>
              </span>
            </p>
          ) : (
            <p className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#787872] mt-0.5">
              HRIS Command Workspace
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-auto">
        {onNavigateProfile && (
          <button
            type="button"
            onClick={onNavigateProfile}
            className="px-3.5 py-2 bg-white hover:bg-[#ECECE8] text-[#0A0A0A] border border-[#DCDCD6] hover:border-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <User className="w-3.5 h-3.5 text-[#0A0A0A]" />
            <span>Profil</span>
          </button>
        )}

        <button
          type="button"
          onClick={onLogout}
          className="px-3.5 py-2 bg-[#0A0A0A] hover:bg-[#262624] text-[#F4F4F1] border border-[#0A0A0A] text-[11px] font-mono uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
