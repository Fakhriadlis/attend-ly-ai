import { Fingerprint } from 'lucide-react';

const BrandLogo = ({ size = 'md', showBadge = true }) => {
  const iconBox =
    size === 'sm'
      ? 'w-7 h-7'
      : size === 'lg'
      ? 'w-10 h-10'
      : 'w-8 h-8';

  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
  const textSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-[#0A0A0A] flex items-center justify-center text-[#F4F4F1] border border-[#0A0A0A]`}
      >
        <Fingerprint className={iconSize} strokeWidth={1.9} />
      </div>
      <div className="flex items-center gap-2">
        <span className={`${textSize} font-bold tracking-[-0.03em] text-[#0A0A0A] font-display uppercase`}>
          Attendly<sup className="text-[9px] font-mono ml-0.5 font-medium">™</sup>
        </span>
        {showBadge && (
          <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono font-medium uppercase tracking-[0.08em] bg-[#ECECE8] text-[#52524E] border border-[#DCDCD6]">
            HRIS AI
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
