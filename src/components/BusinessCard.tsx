import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { cardFrontImg, cardBackImg } from '../assets/cardImages';

interface BusinessCardProps {
  isFlipped: boolean;
  onFlipToggle: () => void;
  reduceMotion?: boolean;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  isFlipped,
  onFlipToggle,
  reduceMotion = false,
}) => {
  return (
    <div className="w-full flex flex-col items-center">
      {/* Main Business Card Frame */}
      <div
        className="w-full max-w-[1100px] relative cursor-pointer select-none group"
        onClick={onFlipToggle}
        style={{ perspective: reduceMotion ? 'none' : '1200px' }}
      >
        {reduceMotion ? (
          /* Non-animated accessibility view */
          <div className="w-full aspect-[16/9] bg-slate-950 rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-[#0052cc]/20 transition-all border border-slate-800 overflow-hidden relative">
            <img
              src={isFlipped ? cardBackImg : cardFrontImg}
              alt={
                isFlipped
                  ? 'Rexus Digital AI-Powered Services Overview Card'
                  : 'Reagan Nichols - Digital Strategist & AI Engineer Business Card'
              }
              className="w-full h-full object-cover bg-slate-950"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : (
          /* 3D Animated Flip View */
          <div
            className="w-full aspect-[16/9] relative transition-transform duration-700 transform-gpu"
            style={{
              transformStyle: 'preserve-3d',
              transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            }}
          >
            {/* Front Side */}
            <div
              className="absolute inset-0 w-full h-full bg-slate-950 rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-[#0052cc]/20 transition-all border border-slate-800 overflow-hidden flex items-center justify-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <img
                src={cardFrontImg}
                alt="Reagan Nichols - Digital Strategist & AI Engineer - Rexus Digital Card Front"
                className="w-full h-full object-cover bg-slate-950"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Back Side */}
            <div
              className="absolute inset-0 w-full h-full bg-slate-950 rounded-xl sm:rounded-2xl shadow-2xl hover:shadow-[#0052cc]/20 transition-all border border-slate-800 overflow-hidden flex items-center justify-center"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              <img
                src={cardBackImg}
                alt="Rexus Digital - AI-Powered Digital Solutions Services Overview Card Back"
                className="w-full h-full object-cover bg-slate-950"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}
      </div>

      {/* Flip Cue Control Button placed cleanly below the card */}
      <button
        onClick={onFlipToggle}
        className="mt-3 sm:mt-4 inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold border border-slate-700/80 shadow-lg hover:shadow-xl transition-all active:scale-95 cursor-pointer group"
      >
        <RefreshCw className="w-4 h-4 text-blue-400 group-hover:rotate-180 transition-transform duration-500" />
        <span>
          {isFlipped ? 'Tap to Flip — Show Contact Card' : 'Tap to Flip — Show Our Services'}
        </span>
      </button>
    </div>
  );
};

