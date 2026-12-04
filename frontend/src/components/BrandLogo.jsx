import { Fingerprint } from 'lucide-react';

const BrandLogo = ({ size = 'md', showBadge = true }) => {
  const iconBox =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
      ? 'w-11 h-11 rounded-xl'
      : 'w-9 h-9 rounded-xl';

  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-600/25 ring-1 ring-white/15`}
      >
        <Fingerprint className={iconSize} strokeWidth={2.2} />
      </div>
      <div className="flex items-center gap-2">
        <span className={`${textSize} font-bold tracking-tight text-slate-100 font-display`}>
          Attendly
        </span>
        {showBadge && (
          <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/25">
            HRIS AI
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
