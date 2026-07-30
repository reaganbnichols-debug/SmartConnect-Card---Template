import React, { useState } from 'react';
import logoSrc from '../assets/images/smartconnectcard-logo.png';

interface RexusLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  variant?: 'full' | 'icon' | 'badge';
  lightMode?: boolean;
}

export const RexusLogo: React.FC<RexusLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'icon',
  lightMode = false,
}) => {
  const [imgError, setImgError] = useState(false);

  // Dimensions based on size prop (height-driven for tight header fit)
  const sizeMap = {
    sm: { icon: 'h-6 w-auto max-w-full', font: 'text-sm', subFont: 'text-[9px]' },
    md: { icon: 'h-8 w-auto max-w-full', font: 'text-lg', subFont: 'text-[10px]' },
    lg: { icon: 'h-20 sm:h-24 w-auto max-w-full', font: 'text-xl', subFont: 'text-[11px]' },
    xl: { icon: 'h-24 sm:h-28 w-auto max-w-full', font: 'text-2xl', subFont: 'text-xs' },
    '2xl': { icon: 'h-28 sm:h-32 w-auto max-w-full', font: 'text-3xl', subFont: 'text-sm' },
    '3xl': { icon: 'h-32 sm:h-40 w-auto max-w-full', font: 'text-4xl', subFont: 'text-base' },
    '4xl': { icon: 'h-40 sm:h-48 w-auto max-w-full', font: 'text-5xl', subFont: 'text-lg' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className={`relative ${currentSize.icon} shrink-0 flex items-center justify-center`}>
        {!imgError ? (
          <img
            src={logoSrc}
            alt="Rexus Digital Logo"
            className="h-full w-auto max-w-full object-contain"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.src.endsWith('/smartconnectcard-logo.png')) {
                target.src = '/smartconnectcard-logo.png';
              } else {
                setImgError(true);
              }
            }}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full bg-[#002c6c] text-white flex items-center justify-center font-black rounded text-xs shadow-sm">
            R
          </div>
        )}
      </div>

      {variant !== 'icon' && (
        <div className="flex flex-col text-left leading-none">
          <span
            className={`font-black tracking-tight ${currentSize.font} ${
              lightMode ? 'text-[#002c6c]' : 'text-white'
            }`}
          >
            REXUS<span className="text-blue-500 font-extrabold ml-1">DIGITAL</span>
          </span>
          <span
            className={`font-bold tracking-widest uppercase mt-0.5 ${currentSize.subFont} ${
              lightMode ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            AI & Digital Solutions
          </span>
        </div>
      )}
    </div>
  );
};
